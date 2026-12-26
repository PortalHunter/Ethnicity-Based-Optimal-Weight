(() => {
  'use strict';

  const get = (id) => document.getElementById(id);
  const data = globalThis.AtlasData;
  if (!data) {
    get('result-status').textContent = 'The local directory data could not be loaded.';
    return;
  }

  const PAGE_SIZE = 14;
  const JOURNAL_PAGE_SIZE = 20;
  const REPO_URL = 'https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight';
  const areas = new Map(data.areas.map((area) => [area.code, area]));
  const areasByIso = new Map(data.areas.map((area) => [area.iso, area]));
  const institutionStatus = {
    authority: 'Authority identified',
    identity: 'Identity documented',
    publication: 'Publication source indexed',
    network: 'Network role documented',
  };
  const areaStatus = {
    OFFICIAL_AUTHORITY_IDENTIFIED: 'Authority identified',
    SOURCE_SUPPORTED_SHARED_OR_DEVOLVED_AUTHORITY: 'Shared or devolved authority',
    SOURCE_SUPPORTED_DELEGATED_AUTHORITY: 'Scoped delegated authority',
    UNKNOWN_REVIEW_NEEDED: 'Authority unknown',
    UNRESOLVED_CONFLICT_EXTERNAL_REVIEW: 'Competing authority evidence',
  };
  const whoRegions = {
    AFRO: 'Africa', AMRO: 'Americas', EMRO: 'Eastern Mediterranean',
    EURO: 'Europe', SEARO: 'South-East Asia', WPRO: 'Western Pacific',
  };
  const conditionStatus = {
    qualified: 'Qualified source recorded',
    bounded: 'Bounded search, no qualifying source recorded',
    historical: 'Historical references only in this snapshot',
    limited: 'Evidence limited, review pending',
  };
  const evidenceScope = {
    authority: 'The cited record identifies an authority for the area or a specific function. Review the linked source for exact jurisdiction and legal scope.',
    identity: 'The cited record documents this organization’s identity. Governance, statutory powers and clinical claims require separate evidence.',
    publication: 'The cited record identifies a journal or discovery platform. Indexing, hosting and article appraisal are separate.',
    network: 'The cited record documents a network or office role at its stated scope. It does not establish a national authority or a clinical policy.',
  };
  const linkContext = {
    S1: 'Substantive original source',
    S2: 'Substantive local resource',
    H: 'Hosted source, authorship separate',
    article: 'Article discovery record, unappraised',
    programme: 'Documented institutional programme, unappraised',
  };
  const lineageLabels = {
    native_cohort: 'Native cohort',
    adapted_regional: 'Adapted regional',
    borrowed_who_us_eu: 'Borrowed (WHO/US/EU)',
    unknown: 'Unknown',
  };
  const translationLabels = {
    original_english: 'Original English',
    english_translation: 'English translation',
    publisher_translation: 'Publisher translation',
    bilingual_index_title: 'Bilingual index title',
    publisher_bilingual_title: 'Publisher bilingual title',
  };
  const allowedLineageTypes = new Set(Object.keys(lineageLabels));
  const allowedPrecisions = new Set(['site', 'interpolated', 'list-only']);

  // Normalize directory condition key <-> lineage/bridge condition key
  function toLineageCondition(dirKey) {
    return dirKey === 'high_chol' ? 'dyslipidemia' : dirKey;
  }

  function toDirCondition(lineageKey) {
    return lineageKey === 'dyslipidemia' ? 'high_chol' : lineageKey;
  }

  const controls = ['query', 'area', 'type', 'condition', 'evidence', 'lineage', 'journal-index', 'journal-region'].map(get);
  const dialog = get('details');
  const body = get('detail-body');
  const tableHead = get('table-head');
  let mode = 'institutions';
  let page = 1;
  let sort = 'ascending';
  let showAllJournals = false;
  let openButton;

  let lineageItems = [];
  let lineageByAreaCode = new Map();
  let lineageLoaded = false;

  let journals = [];
  let discoveryIndexes = [];
  let journalsLoaded = false;

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function isSafeHttps(url) {
    try {
      return new URL(url).protocol === 'https:';
    } catch {
      return false;
    }
  }

  function link(url, text) {
    if (!isSafeHttps(url)) return element('span', text || 'Unknown source');
    const parsed = new URL(url);
    const node = element('a', text);
    node.href = parsed.href;
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
    return node;
  }

  function lineageBadge(type) {
    const safeType = allowedLineageTypes.has(type) ? type : 'unknown';
    return element('span', lineageLabels[safeType], 'lineage-pill ' + safeType);
  }

  function precisionTag(tier) {
    const safeTier = allowedPrecisions.has(tier) ? tier : 'list-only';
    return element('span', safeTier, 'precision-tag ' + safeTier);
  }

  function optionSet(select, options, placeholder) {
    select.replaceChildren(new Option(placeholder, ''), ...options.map(([key, value]) => new Option(value, key)));
  }

  function folded(input) {
    return input.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase().trim();
  }

  const searchableInstitutions = data.institutions.map((record) => ({
    ...record,
    searchable: folded([record.name, record.local, ...record.places.flatMap(({ code }) => {
      const area = areas.get(code);
      return [area.name, area.code, area.iso, area.iso3];
    })].join(' ')),
  }));
  const searchableAreas = data.areas.map((area) => ({
    ...area,
    searchable: folded([area.name, area.code, area.iso, area.iso3, area.region].join(' ')),
  }));
  const institutionsByTerritory = new Map();
  for (const record of data.institutions) {
    if (record.status !== 'authority') continue;
    for (const code of new Set(record.places.filter((place) => place.role !== 'Recorded organization base'
      && place.role !== 'Recorded publisher area').map((place) => place.code))) {
      if (!institutionsByTerritory.has(code)) institutionsByTerritory.set(code, []);
      institutionsByTerritory.get(code).push(record);
    }
  }

  function getAreaLineageRecords(areaCode, dirCondition) {
    const list = lineageByAreaCode.get(areaCode) || [];
    if (!dirCondition) return list;
    const target = toLineageCondition(dirCondition);
    return list.filter((item) => item.condition === target);
  }

  function getAreaLineageTypes(areaCode, dirCondition) {
    const recs = getAreaLineageRecords(areaCode, dirCondition);
    if (!recs.length) return ['unknown'];
    return [...new Set(recs.map((r) => r.lineage_type))];
  }

  function areaMatchesLineage(areaCode, lineageFilter, dirCondition) {
    if (!lineageFilter) return true;
    const types = getAreaLineageTypes(areaCode, dirCondition);
    return types.includes(lineageFilter);
  }

  function resultRows() {
    const query = get('query').value;
    const area = get('area').value;
    const type = get('type').value;
    const condition = get('condition').value;
    const evidence = get('evidence').value;
    const lineage = get('lineage').value;
    const journalIndex = get('journal-index').value;
    const journalRegion = get('journal-region').value;
    const words = folded(query).split(/\s+/).filter(Boolean);

    let records;
    if (mode === 'institutions') {
      records = searchableInstitutions.filter((record) => {
        if (area && !record.places.some((place) => place.code === area)) return false;
        if (type && record.type !== type) return false;
        if (condition && !Object.hasOwn(record.conditions, condition)) return false;
        if (evidence && record.status !== evidence) return false;
        if (lineage) {
          if (!record.places.length) return lineage === 'unknown';
          if (!record.places.some((place) => areaMatchesLineage(place.code, lineage, condition))) return false;
        }
        return true;
      });
    } else if (mode === 'coverage') {
      records = searchableAreas.filter((record) => {
        const status = condition ? data.coverage[record.code][condition].status : record.status;
        if (area && area !== record.code) return false;
        if (evidence && status !== evidence) return false;
        if (lineage && !areaMatchesLineage(record.code, lineage, condition)) return false;
        return true;
      });
    } else {
      records = journals.filter((journal) => {
        if (area && journal.publisher_area_m49 !== area) return false;
        if (condition && !(journal.conditions || []).includes(condition)) return false;
        if (journalRegion && journal.un_region !== journalRegion) return false;
        if (journalIndex === 'none' && (journal.indexes || []).length > 0) return false;
        if (journalIndex && journalIndex !== 'none' && !(journal.indexes || []).some((ix) => ix.id === journalIndex)) return false;
        return true;
      });
    }

    return records
      .filter((record) => words.every((word) => record.searchable.includes(word)))
      .sort((a, b) => (sort === 'ascending' ? 1 : -1) * a.name.localeCompare(b.name));
  }

  function resetEvidenceOptions() {
    const condition = get('condition').value;
    const values = mode === 'institutions' ? institutionStatus : condition ? conditionStatus : areaStatus;
    optionSet(get('evidence'), Object.entries(values), 'All statuses');
  }

  function renderHead() {
    const condition = get('condition').value;
    let columns;
    if (mode === 'institutions') {
      columns = ['Institution', 'Area or scope', 'Type', 'Evidence status', 'Citation'];
    } else if (mode === 'coverage') {
      columns = ['Country or area', 'M49 / ISO', 'UN region', condition ? 'Condition coverage' : 'Authority status', 'Guideline lineage', 'Citation'];
    } else {
      columns = ['Journal', 'Area & UN region', 'ISSN / eISSN', 'Discovery index', 'Citation'];
    }
    const header = element('tr');
    columns.forEach((label, index) => {
      const cell = element('th', index ? label : '');
      cell.scope = 'col';
      if (index === 0) {
        const button = element('button');
        button.type = 'button';
        const title = element('span', label);
        const marker = element('span', sort === 'ascending' ? ' ↑' : ' ↓');
        marker.setAttribute('aria-hidden', 'true');
        button.append(title, marker);
        cell.setAttribute('aria-sort', sort);
        button.addEventListener('click', () => {
          sort = sort === 'ascending' ? 'descending' : 'ascending';
          marker.textContent = sort === 'ascending' ? ' ↑' : ' ↓';
          cell.setAttribute('aria-sort', sort);
          page = 1;
          renderRows();
        });
        cell.append(button);
      }
      header.append(cell);
    });
    tableHead.replaceChildren(header);
  }

  function renderRows() {
    const records = resultRows();
    const isJour = mode === 'journals';
    const effectivePageSize = isJour
      ? (showAllJournals ? Math.max(records.length, JOURNAL_PAGE_SIZE) : JOURNAL_PAGE_SIZE)
      : PAGE_SIZE;
    const pages = Math.max(1, Math.ceil(records.length / effectivePageSize));
    page = Math.min(page, pages);
    const start = (page - 1) * effectivePageSize;
    const condition = get('condition').value;
    const table = get('table-body');
    table.replaceChildren();

    for (const record of records.slice(start, start + effectivePageSize)) {
      const row = element('tr');
      const heading = element('td');
      const button = element('button', record.name, 'text-button name');
      button.type = 'button';
      button.addEventListener('click', () => showDetails(record, button));
      heading.append(button);
      row.append(heading);

      if (mode === 'institutions') {
        if (record.local) heading.append(element('bdi', record.local, 'local'));
        const names = [...new Set(record.places.map(({ code }) => areas.get(code).name))];
        row.append(element('td', names.length ? names.join(', ') : 'Multi-area or unlisted'),
          element('td', data.types[record.type]));
        const stateCell = element('td');
        stateCell.append(element('span', institutionStatus[record.status], 'state'));
        const citeCell = element('td');
        const citation = link(record.source, 'Source');
        citation.setAttribute('aria-label', 'Source for ' + record.name);
        citeCell.append(citation);
        row.append(stateCell, citeCell);
      } else if (mode === 'coverage') {
        const cell = condition && data.coverage[record.code][condition];
        row.append(element('td', record.code + ' / ' + record.iso), element('td', record.region || 'Unassigned'));
        const state = cell ? conditionStatus[cell.status] : areaStatus[record.status];
        const gap = cell ? cell.status !== 'qualified' : record.status === 'UNKNOWN_REVIEW_NEEDED'
          || record.status === 'UNRESOLVED_CONFLICT_EXTERNAL_REVIEW';
        const stateCell = element('td');
        stateCell.append(element('span', state, gap ? 'state gap' : 'state'));

        const lineageRecords = getAreaLineageRecords(record.code, condition);
        const lineageCell = element('td');
        const badgeWrap = element('div', '', 'lineage-cell');
        if (!lineageRecords.length) {
          badgeWrap.append(lineageBadge('unknown'));
        } else {
          const seenTypes = [...new Set(lineageRecords.map((item) => item.lineage_type))];
          for (const lt of seenTypes) badgeWrap.append(lineageBadge(lt));
        }
        lineageCell.append(badgeWrap);

        const citeCell = element('td');
        const citedUrl = lineageRecords.length ? lineageRecords[0].source_url : data.catalog;
        const citation = link(citedUrl, 'Source');
        citation.setAttribute('aria-label', 'Source for ' + record.name);
        citeCell.append(citation);
        row.append(stateCell, lineageCell, citeCell);
      } else {
        if (record.local) heading.append(element('bdi', record.local, 'local'));
        if (record.publisher) heading.append(element('span', record.publisher, 'local'));
        if (record.languages && record.languages.length) {
          const langWrap = element('div', '', 'lineage-cell journal-meta-pills');
          for (const lang of record.languages.slice(0, 4)) {
            langWrap.append(element('span', lang, 'lang-pill'));
          }
          if (record.languages.length > 4) {
            langWrap.append(element('span', `+${record.languages.length - 4}`, 'lang-pill'));
          }
          heading.append(langWrap);
        }
        const areaCell = element('td', record.publisher_area_name + ' · ' + (record.un_region || 'Unassigned'));
        if (record.macro_region) {
          areaCell.append(element('span', record.macro_region, 'local'));
        }
        row.append(areaCell);
        const issnText = [record.issn ? 'ISSN ' + record.issn : '', record.eissn ? 'eISSN ' + record.eissn : '']
          .filter(Boolean).join(' / ') || 'Not recorded';
        row.append(element('td', issnText));
        const idxCell = element('td');
        const wrap = element('div', '', 'lineage-cell');
        if (record.indexes && record.indexes.length) {
          for (const ix of record.indexes) {
            wrap.append(element('span', ix.id.replace('C:index:', ''), 'index-pill'));
          }
        } else {
          wrap.append(element('span', 'Not recorded', 'state gap'));
        }
        if (record.access_model && record.access_model.startsWith('open_access')) {
          wrap.append(element('span', 'OA', 'oa-pill'));
        }
        idxCell.append(wrap);
        const citeCell = element('td');
        const citation = link(record.source_url, 'Source');
        citation.setAttribute('aria-label', 'Source for ' + record.name);
        citeCell.append(citation);
        row.append(idxCell, citeCell);
      }
      table.append(row);
    }

    const noun = mode === 'institutions' ? 'records' : mode === 'coverage' ? 'areas' : 'journals';
    const shownEnd = Math.min(start + effectivePageSize, records.length);
    get('result-status').textContent = records.length
      ? `Showing ${start + 1}–${shownEnd} of ${records.length.toLocaleString('en')} ${noun}`
      : mode === 'journals' && !journalsLoaded
        ? 'Loading regional journals…'
        : '0 results';
    get('empty').hidden = records.length !== 0 || (mode === 'journals' && !journalsLoaded);
    get('page-number').textContent = `Page ${page} of ${pages}`;
    get('previous').disabled = page === 1;
    get('next').disabled = page === pages;
    const showAllBtn = get('show-all-toggle');
    if (showAllBtn) {
      showAllBtn.hidden = !isJour || records.length <= JOURNAL_PAGE_SIZE;
      showAllBtn.setAttribute('aria-pressed', String(showAllJournals));
      showAllBtn.textContent = showAllJournals ? `Paginate (${JOURNAL_PAGE_SIZE}/page)` : `Show all (${records.length})`;
    }
  }

  function paragraph(text) {
    body.append(element('p', text));
  }

  function sectionList(title, items) {
    body.append(element('h3', title));
    const list = element('ul');
    for (const item of items) list.append(item);
    body.append(list);
  }

  function showDetails(record, trigger) {
    openButton = trigger;
    get('detail-title').textContent = record.name;
    body.replaceChildren();
    const condition = get('condition').value;

    if (mode === 'institutions') {
      if (record.local) body.append(element('bdi', record.local, 'local'));
      paragraph(evidenceScope[record.status]);
      const citation = element('p');
      citation.append(link(record.source, 'Open institution source'));
      if (/^\d{4}-\d{2}-\d{2}$/.test(record.checked)) {
        const date = element('time', record.checked);
        date.dateTime = record.checked;
        citation.append(' · Recorded check ', date);
      }
      body.append(citation);
      if (record.places.length) {
        const scoped = new Map();
        for (const place of record.places) {
          const item = element('li', areas.get(place.code).name + ' — ' + place.role + ' · ');
          item.append(link(place.source, 'Source'));
          scoped.set([place.code, place.role, place.source].join('|'), item);
        }
        sectionList('Documented area roles', scoped.values());
      }
      const matches = Object.entries(record.conditions).filter(([key]) => !condition || key === condition);
      if (matches.length) {
        const items = [];
        for (const [key, sources] of matches) {
          sources.forEach(({ source, evidence }) => {
            const item = element('li', data.conditions[key] + ' — ' + linkContext[evidence] + ' · ');
            item.append(link(source, 'Source'));
            items.push(item);
          });
        }
        sectionList('Condition-related sources', items);
      }
    } else if (mode === 'coverage') {
      paragraph('M49 ' + record.code + ' · ISO ' + record.iso + ' / ' + record.iso3 +
        ' · UN region ' + (record.region || 'unassigned'));
      paragraph(areaStatus[record.status] + '. ' + record.scope);
      body.append(link(data.catalog, 'Open UNSD geographic source'));
      if (record.who && record.whoSource) {
        const item = element('p', 'WHO region ' + (whoRegions[record.who] || record.who) + (record.whoDate ? ' · Recorded effective date ' + record.whoDate : '') + ' · ');
        item.append(link(record.whoSource, 'WHO source'));
        body.append(item);
      } else {
        paragraph('WHO regional assignment remains unverified in this snapshot.');
      }

      // Guideline provenance section
      const lineageRecs = getAreaLineageRecords(record.code, condition);
      if (lineageRecs.length) {
        const items = lineageRecs.map((item) => {
          const li = element('li');
          const row = element('div', '', 'lineage-cell');
          row.append(lineageBadge(item.lineage_type), precisionTag(item.coordinate_precision));
          li.append(row);
          const summary = item.entity_name + (item.guideline_year ? ' (' + item.guideline_year + ')' : '')
            + (item.condition ? ' — ' + (data.conditions[toDirCondition(item.condition)] || item.condition) : '');
          li.append(element('p', summary));
          if (item.borrowed_from_issuer) {
            li.append(element('p', 'Reference / adapted from: ' + item.borrowed_from_issuer, 'local'));
          }
          li.append(element('p', item.scope_note, 'local'));
          const links = element('p');
          links.append(link(item.source_url, 'Primary guideline source'));
          const bridgeLink = element('a', 'Compare vs. US in Guideline Bridge');
          bridgeLink.href = '../bridge/';
          links.append(' · ', bridgeLink);
          li.append(links);
          return li;
        });
        sectionList('Guideline provenance', items);
      } else {
        body.append(element('h3', 'Guideline provenance'));
        paragraph('Guideline provenance: Unknown — not yet reviewed for this area/condition in this snapshot.');
      }

      const authorityRecords = institutionsByTerritory.get(record.code);
      if (authorityRecords?.length) {
        const items = authorityRecords.map((item) => {
          const line = element('li', item.name + ' · ');
          line.append(link(item.source, 'Source'));
          return line;
        });
        sectionList('Indexed authorities', items);
      } else {
        paragraph('No authority record is displayed for this area.');
        if (record.status === 'UNKNOWN_REVIEW_NEEDED' || record.status === 'UNRESOLVED_CONFLICT_EXTERNAL_REVIEW') {
          body.append(link(REPO_URL + '/issues/155', 'Open authority exception queue'));
        }
      }
      const cells = Object.entries(data.coverage[record.code]).filter(([key]) => !condition || key === condition);
      sectionList('Condition research coverage', cells.map(([key, cell]) =>
        element('li', data.conditions[key] + ' — ' + conditionStatus[cell.status] +
          (cell.count ? ` (${cell.count} in this snapshot)` : ''))));
    } else {
      if (record.local) body.append(element('bdi', record.local, 'local'));
      paragraph('Publisher area: ' + record.publisher_area_name + ' (M49 ' + record.publisher_area_m49 + ') · UN region: ' + (record.un_region || 'Unassigned') + (record.macro_region ? ' · Region: ' + record.macro_region : '') + (record.who_region ? ' · WHO region: ' + (whoRegions[record.who_region] || record.who_region) : ''));
      if (record.publisher) paragraph('Publisher: ' + record.publisher);
      if (record.languages && record.languages.length) {
        paragraph('Languages: ' + record.languages.join(', '));
      }
      paragraph('Identifiers: ' + (record.issn ? 'ISSN ' + record.issn : 'ISSN not verified') + ' · ' + (record.eissn ? 'eISSN ' + record.eissn : 'eISSN not verified'));
      paragraph('Title basis: ' + (translationLabels[record.translation_basis] || record.translation_basis) + ' · Access model: ' + (record.access_model || 'Not independently verified'));
      paragraph('Editorial policy presence is distinct from enforcement or individual article validity.');
      const primary = element('p');
      primary.append(link(record.source_url, 'Open journal source'));
      if (record.peer_review_policy_url) {
        primary.append(' · ', link(record.peer_review_policy_url, 'Peer-review policy'));
      }
      if (record.retraction_policy_url) {
        primary.append(' · ', link(record.retraction_policy_url, 'Retraction policy'));
      }
      body.append(primary);
      if (record.indexes && record.indexes.length) {
        sectionList('Verified discovery index links', record.indexes.map((ix) => {
          const li = element('li', ix.name + ' — ' + ix.role + ' · ');
          li.append(link(ix.source_url, 'Source'));
          return li;
        }));
      } else {
        paragraph('Discovery index membership: Not recorded in this snapshot.');
      }
      if (record.conditions && record.conditions.length) {
        sectionList('Linked condition records', record.conditions.map((c) => element('li', data.conditions[c] || c)));
      }
    }
    dialog.showModal();
  }

  function renderDiscoveryIndexes() {
    const list = get('discovery-indexes-list');
    if (!list) return;
    const heading = get('discovery-indexes-heading');
    if (heading) {
      heading.textContent = `Regional biomedical discovery indexes (${discoveryIndexes.length} platforms)`;
    }
    list.replaceChildren();
    for (const ix of discoveryIndexes) {
      const li = element('li');
      const shortCode = ix.id.replace('C:index:', '');
      li.append(link(ix.source_url, ix.name), element('span', ' (' + shortCode + ')', 'discovery-code'));
      list.append(li);
    }
  }

  function setView(view) {
    mode = view;
    page = 1;
    if (view !== 'journals') showAllJournals = false;
    const isInst = view === 'institutions';
    const isCov = view === 'coverage';
    const isJour = view === 'journals';
    get('type-filter').hidden = !isInst;
    get('evidence-filter').hidden = isJour;
    get('lineage-filter').hidden = isJour;
    get('journal-index-filter').hidden = !isJour;
    get('journal-region-filter').hidden = !isJour;
    get('journals-note').hidden = !isJour;
    get('discovery-indexes-panel').hidden = !isJour;
    get('institutions-view').setAttribute('aria-pressed', String(isInst));
    get('coverage-view').setAttribute('aria-pressed', String(isCov));
    get('journals-view').setAttribute('aria-pressed', String(isJour));
    get('table-caption').textContent = isInst
      ? 'Institution records'
      : isCov
        ? 'Coverage and guideline lineage by country and area'
        : 'Regional biomedical journals';
    get('query').placeholder = isJour
      ? 'Title, country, publisher, language or ISSN'
      : 'Name, country or M49 code';
    if (!isJour) resetEvidenceOptions();
    renderHead();
    renderRows();
  }

  get('area-total').textContent = data.areas.length;
  get('entity-total').textContent = data.institutions.length.toLocaleString('en');
  const snapEl = get('snapshot-tag');
  if (snapEl && data.snapshot) snapEl.textContent = 'Pinned snapshot ' + data.snapshot.slice(0, 7);
  optionSet(get('area'), data.areas.map((area) => [area.code, area.name])
    .sort((a, b) => a[1].localeCompare(b[1])), 'All areas');
  optionSet(get('type'), Object.entries(data.types), 'All types');
  optionSet(get('condition'), Object.entries(data.conditions), 'All conditions');

  for (const control of controls) {
    control.addEventListener(control.id === 'query' ? 'input' : 'change', () => {
      page = 1;
      if (control.id === 'condition' && mode === 'coverage') {
        resetEvidenceOptions();
        renderHead();
      }
      renderRows();
    });
  }
  get('institutions-view').addEventListener('click', () => setView('institutions'));
  get('coverage-view').addEventListener('click', () => setView('coverage'));
  get('journals-view').addEventListener('click', () => setView('journals'));
  get('clear').addEventListener('click', () => {
    controls.forEach((control) => { control.value = ''; });
    showAllJournals = false;
    setView(mode);
  });
  const showAllToggle = get('show-all-toggle');
  if (showAllToggle) {
    showAllToggle.addEventListener('click', () => {
      showAllJournals = !showAllJournals;
      page = 1;
      renderRows();
    });
  }
  get('previous').addEventListener('click', () => {
    page -= 1;
    renderRows();
    if (get('previous').disabled) get('next').focus();
  });
  get('next').addEventListener('click', () => {
    page += 1;
    renderRows();
    if (get('next').disabled) get('previous').focus();
  });
  dialog.addEventListener('close', () => openButton?.focus());
  try {
    const params = new URLSearchParams(location.search);
    const rawCond = params.get('condition');
    if (rawCond) {
      const dirCond = toDirCondition(rawCond);
      if (Object.hasOwn(data.conditions, dirCond)) {
        get('condition').value = dirCond;
      }
    }
    const rawLineage = params.get('lineage');
    if (rawLineage && allowedLineageTypes.has(rawLineage)) {
      get('lineage').value = rawLineage;
    }
  } catch {
    // Ignore URL parsing errors on restricted origins
  }
  setView(mode);

  fetch('../data/atlas-lineage.json', { cache: 'no-store' })
    .then((res) => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then((payload) => {
      if (!payload || payload.approval_status !== 'APPROVED_SCOPED' || !Array.isArray(payload.items)) {
        throw new Error('Invalid lineage bundle');
      }
      lineageItems = payload.items.filter((item) => (
        item
        && item.approval_status === 'APPROVED_SCOPED'
        && allowedLineageTypes.has(item.lineage_type)
        && allowedPrecisions.has(item.coordinate_precision)
        && isSafeHttps(item.source_url)
      ));
      lineageByAreaCode = new Map();
      for (const item of lineageItems) {
        const area = areasByIso.get(item.country_iso) || areasByIso.get(String(item.country_iso || '').split('-')[0]);
        if (!area) continue;
        if (!lineageByAreaCode.has(area.code)) lineageByAreaCode.set(area.code, []);
        lineageByAreaCode.get(area.code).push(item);
      }
      lineageLoaded = true;
      if (mode !== 'journals') renderRows();
    })
    .catch(() => {
      lineageLoaded = false;
    });

  fetch('journals.json', { cache: 'no-store' })
    .then((res) => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then((payload) => {
      if (!payload || !Array.isArray(payload.journals) || !Array.isArray(payload.discovery_indexes)) {
        throw new Error('Invalid journals payload');
      }
      discoveryIndexes = payload.discovery_indexes.filter((ix) => ix && isSafeHttps(ix.source_url));
      journals = payload.journals
        .filter((j) => j && isSafeHttps(j.source_url))
        .map((j) => ({
          ...j,
          searchable: folded([
            j.name,
            j.local || '',
            j.publisher || '',
            j.issn || '',
            j.eissn || '',
            j.publisher_area_name || '',
            j.un_region || '',
            j.macro_region || '',
            ...(j.languages || []),
            ...(j.indexes || []).flatMap((ix) => [ix.id.replace('C:index:', ''), ix.name]),
          ].join(' ')),
        }));
      journalsLoaded = true;
      renderDiscoveryIndexes();
      if (mode === 'journals') renderRows();
    })
    .catch(() => {
      journalsLoaded = true;
      if (mode === 'journals') renderRows();
    });
})();
