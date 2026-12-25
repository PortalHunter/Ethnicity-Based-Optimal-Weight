/* Ancestry Health — Cultural Folklore & Historical Health Signals Showcase
   Classic browser IIFE (zero dependencies, zero external runtime fetches, XSS-safe DOM rendering). */
(function () {
  'use strict';

  var CONDITION_LABELS = {
    diabetes: 'Type 2 diabetes',
    hypertension: 'Hypertension',
    dyslipidemia: 'Dyslipidemia',
    gout: 'Gout',
    lactose: 'Lactose intolerance',
    celiac: 'Celiac disease',
    hemochromatosis: 'Hemochromatosis'
  };

  var CLUSTER_PRIMARY_M49 = {
    'bangungot-lai-tai-pokkuri-nocturnal-death': 'm49:608',
    'alpdrucken-batibat-pisadeira-sleep-pressure': 'm49:276',
    'pythagorean-mediterranean-fava-bean-g6pd': 'm49:300',
    'pastoralist-milk-traditions-lactase-persistence': 'm49:404',
    'polished-rice-kakke-beriberi-thiamine': 'm49:392',
    'winter-evergreen-anneda-scurvy-ascorbate': 'm49:124',
    'mesoamerican-nixtamal-maize-vs-pellagra': 'm49:484',
    'southern-african-iron-brewing-ferroportin': 'm49:716',
    'podagra-king-disease-lore-vs-urate-genetics': 'm49:554',
    'andean-soroche-mountain-lore-hypoxia-epas1': 'm49:604',
    'irish-falling-sickness-holy-well-lexicon': 'm49:372',
    'literary-magical-cure-and-animal-fable-controls': 'm49:578',
    'south-asian-madhumeha-honey-urine-lore': 'm49:356',
    'east-asian-xiao-ke-and-seaweed-ying-lore': 'm49:156',
    'west-african-ogbanje-abiku-recurrent-crisis-lore': 'm49:566',
    'ethiopian-kosso-raw-beef-vermifuge-tradition': 'm49:231',
    'nile-levant-aaa-hematuria-water-spirit-lore': 'm49:818',
    'persian-anatolian-sard-o-garm-humoral-diet-lore': 'm49:364',
    'caribbean-ackee-smiling-pod-vomiting-sickness-lore': 'm49:388',
    'melanesian-polynesian-noble-kava-preparation-lore': 'm49:548',
    'slavic-baltic-koltun-plica-and-pallor-lore': 'm49:616',
    'circumpolar-arctic-pibloktoq-and-polar-liver-lore': 'm49:304'
  };

  var VALID_ROLES = ['all', 'signal', 'control', 'bridge_linked'];
  var REQUIRED_STRINGS = [
    'cluster_id',
    'title',
    'reported_experience',
    'narrative_explanation',
    'practice_or_remedy',
    'biomedical_hypothesis',
    'non_clinical_disclaimer'
  ];

  var state = {
    items: [],
    droppedCount: 0,
    role: 'all',
    region: 'ALL',
    condition: 'ALL',
    query: '',
    compareA: '',
    compareB: ''
  };

  function $(id) {
    return document.getElementById(id);
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function isNonEmptyString(val) {
    return typeof val === 'string' && val.trim().length > 0;
  }

  function isSafeHttpsUrl(raw) {
    if (!isNonEmptyString(raw)) return false;
    var parsed;
    try {
      parsed = new URL(raw);
    } catch (ignore) {
      return false;
    }
    if (parsed.protocol !== 'https:') return false;
    var host = (parsed.hostname || '').toLowerCase();
    if (!host || host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]') {
      return false;
    }
    if (/^10\./.test(host) || /^192\.168\./.test(host) || /^127\./.test(host)) {
      return false;
    }
    if (/^172\.(?:1[6-9]|2[0-9]|3[01])\./.test(host)) {
      return false;
    }
    return true;
  }

  function isSafeRelativeDataUrl(raw) {
    if (!isNonEmptyString(raw)) return false;
    if (raw.indexOf('://') !== -1 || raw.indexOf('//') === 0 || raw.charAt(0) === '/' || raw.indexOf('\\') !== -1) {
      return false;
    }
    if (!/^(?:\.\.\/|\.\/)?[A-Za-z0-9._/-]+\.json$/.test(raw)) {
      return false;
    }
    if (raw.indexOf('../') === 0) {
      if (raw.indexOf('../data/') !== 0 && raw.indexOf('../__test__/') !== 0) {
        return false;
      }
      if (raw.slice(3).indexOf('..') !== -1) {
        return false;
      }
    } else if (raw.indexOf('..') !== -1) {
      return false;
    }
    return true;
  }

  function isNegativeControl(item) {
    if (!item || typeof item !== 'object') return false;
    return /negative[-_\s]control/i.test((item.cluster_id || '') + ' ' + (item.title || ''));
  }

  function validateAttestation(att) {
    if (!att || typeof att !== 'object') return false;
    if (!isNonEmptyString(att.label) || !isNonEmptyString(att.date_or_period) || !isNonEmptyString(att.region)) {
      return false;
    }
    return isSafeHttpsUrl(att.source_url);
  }

  function validateCluster(item) {
    if (!item || typeof item !== 'object') return false;
    if (item.approval_status !== 'APPROVED_SCOPED') return false;
    var care = item.care_stewardship;
    if (!care || typeof care !== 'object') return false;
    if (care.copyright_status !== 'metadata_and_brief_paraphrase_only') return false;
    if (care.indigenous_restricted !== false) return false;
    if (!isSafeHttpsUrl(item.source_url)) return false;

    for (var i = 0; i < REQUIRED_STRINGS.length; i++) {
      if (!isNonEmptyString(item[REQUIRED_STRINGS[i]])) return false;
    }

    if (!Array.isArray(item.regions) || item.regions.length < 1) return false;
    if (!Array.isArray(item.alternative_nonmedical_explanations) || item.alternative_nonmedical_explanations.length < 1) {
      return false;
    }
    if (!Array.isArray(item.attestations) || item.attestations.length < 2) return false;
    for (var j = 0; j < item.attestations.length; j++) {
      if (!validateAttestation(item.attestations[j])) return false;
    }
    return true;
  }

  function buildExternalLink(href, label) {
    var a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    return a;
  }

  function updateSummaryStats() {
    var regionSet = {};
    var attCount = 0;
    var controlCount = 0;
    state.items.forEach(function (item) {
      attCount += item.attestations.length;
      if (isNegativeControl(item)) controlCount++;
      item.regions.forEach(function (r) {
        if (isNonEmptyString(r)) regionSet[r.trim()] = true;
      });
    });

    $('statClusters').textContent = String(state.items.length);
    $('statAttestations').textContent = String(attCount);
    $('statRegions').textContent = String(Object.keys(regionSet).length);
    $('statControls').textContent = String(controlCount);
  }

  function populateFilterControls() {
    var regionSet = {};
    var conditionSet = {};
    state.items.forEach(function (item) {
      item.regions.forEach(function (r) {
        if (isNonEmptyString(r)) regionSet[r.trim()] = true;
      });
      if (Array.isArray(item.related_conditions)) {
        item.related_conditions.forEach(function (c) {
          if (isNonEmptyString(c)) conditionSet[c.trim()] = true;
        });
      }
    });

    var regionSelect = $('regionSelect');
    clearNode(regionSelect);
    regionSelect.appendChild(new Option('All regions', 'ALL'));
    Object.keys(regionSet).sort().forEach(function (reg) {
      regionSelect.appendChild(new Option(reg, reg));
    });
    if (state.region !== 'ALL' && !regionSet[state.region]) state.region = 'ALL';
    regionSelect.value = state.region;

    var condSelect = $('conditionSelect');
    clearNode(condSelect);
    condSelect.appendChild(new Option('All clusters (including unlinked)', 'ALL'));
    Object.keys(conditionSet).sort().forEach(function (cond) {
      condSelect.appendChild(new Option(CONDITION_LABELS[cond] || cond, cond));
    });
    if (state.condition !== 'ALL' && !conditionSet[state.condition]) state.condition = 'ALL';
    condSelect.value = state.condition;

    var selectA = $('compareSelectA');
    var selectB = $('compareSelectB');
    clearNode(selectA);
    clearNode(selectB);
    state.items.forEach(function (item) {
      var shortTitle = (item.export_id ? item.export_id + ' · ' : '') + item.title;
      selectA.appendChild(new Option(shortTitle, item.cluster_id));
      selectB.appendChild(new Option(shortTitle, item.cluster_id));
    });

    if (state.items.length >= 2) {
      if (!findCluster(state.compareA)) state.compareA = state.items[0].cluster_id;
      if (!findCluster(state.compareB)) state.compareB = state.items[1].cluster_id;
    } else if (state.items.length === 1) {
      state.compareA = state.items[0].cluster_id;
      state.compareB = state.items[0].cluster_id;
    }
    selectA.value = state.compareA;
    selectB.value = state.compareB;
  }

  function findCluster(id) {
    if (!id) return null;
    for (var i = 0; i < state.items.length; i++) {
      if (state.items[i].cluster_id === id || state.items[i].export_id === id) {
        return state.items[i];
      }
    }
    return null;
  }

  function matchesFilters(item) {
    if (state.role === 'control' && !isNegativeControl(item)) return false;
    if (state.role === 'signal' && isNegativeControl(item)) return false;
    if (state.role === 'bridge_linked') {
      if (!Array.isArray(item.related_conditions) || item.related_conditions.length === 0) return false;
    }

    if (state.region !== 'ALL' && item.regions.indexOf(state.region) === -1) return false;

    if (state.condition !== 'ALL') {
      if (!Array.isArray(item.related_conditions) || item.related_conditions.indexOf(state.condition) === -1) {
        return false;
      }
    }

    if (state.query.trim()) {
      var q = state.query.trim().toLowerCase();
      var haystack = [
        item.export_id || '',
        item.cluster_id,
        item.title,
        item.regions.join(' '),
        item.reported_experience,
        item.narrative_explanation,
        item.practice_or_remedy,
        item.biomedical_hypothesis,
        item.alternative_nonmedical_explanations.join(' '),
        (item.negative_controls || []).join(' '),
        item.uncertainty_note || '',
        item.attestations.map(function (a) {
          return a.label + ' ' + a.region + ' ' + a.date_or_period + ' ' + a.source_url;
        }).join(' ')
      ].join(' ').toLowerCase();
      if (haystack.indexOf(q) === -1) return false;
    }

    return true;
  }

  function syncRoleChips() {
    var chips = document.querySelectorAll('#roleChips .role-chip');
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i];
      var pressed = chip.getAttribute('data-role') === state.role;
      chip.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  }

  function buildComparatorColumn(item, slotLabel) {
    var isCtrl = isNegativeControl(item);
    var col = el('article', 'compare-col' + (isCtrl ? ' compare-col-control' : ''));
    var header = el('div', 'compare-col-header');
    header.appendChild(el('span', 'badge ' + (isCtrl ? 'badge-control' : 'badge-signal'), isCtrl ? 'Negative control' : 'Exploratory signal'));
    header.appendChild(el('span', 'badge badge-export', slotLabel + (item.export_id ? ' · ' + item.export_id : '')));
    col.appendChild(header);
    col.appendChild(el('h3', '', item.title));

    function addField(label, text) {
      var wrap = el('div', 'compare-field');
      wrap.appendChild(el('span', 'compare-field-label', label));
      wrap.appendChild(el('p', '', text));
      col.appendChild(wrap);
    }

    addField('Regions', item.regions.join(' · '));
    addField('Reported experience', item.reported_experience);
    addField('Cultural / narrative explanation', item.narrative_explanation);
    addField('Candidate biomedical hypothesis', item.biomedical_hypothesis);

    var altWrap = el('div', 'compare-field');
    altWrap.appendChild(el('span', 'compare-field-label', 'Alternative nonmedical explanations'));
    var altList = el('ul');
    item.alternative_nonmedical_explanations.forEach(function (alt) {
      altList.appendChild(el('li', '', alt));
    });
    altWrap.appendChild(altList);
    col.appendChild(altWrap);

    if (Array.isArray(item.negative_controls) && item.negative_controls.length > 0) {
      var ctrlWrap = el('div', 'compare-field');
      ctrlWrap.appendChild(el('span', 'compare-field-label', 'Negative controls'));
      var ctrlList = el('ul');
      item.negative_controls.forEach(function (nc) {
        ctrlList.appendChild(el('li', '', nc));
      });
      ctrlWrap.appendChild(ctrlList);
      col.appendChild(ctrlWrap);
    }

    return col;
  }

  function renderComparator() {
    var grid = $('comparatorGrid');
    clearNode(grid);
    var itemA = findCluster(state.compareA);
    var itemB = findCluster(state.compareB);
    if (!itemA || !itemB) {
      grid.appendChild(el('p', 'empty-state', 'Need at least one approved cluster to display the comparator.'));
      return;
    }
    grid.appendChild(buildComparatorColumn(itemA, 'A'));
    grid.appendChild(buildComparatorColumn(itemB, 'B'));
  }

  function buildLayerBox(titleText, bodyText, extraClass, showNonAdviceBadge) {
    var box = el('div', 'layer-box ' + extraClass);
    var heading = el('h4', 'layer-title', titleText);
    if (showNonAdviceBadge) {
      heading.appendChild(el('span', 'badge-non-advice', 'Historical only · Not advice'));
    }
    box.appendChild(heading);
    box.appendChild(el('p', '', bodyText));
    return box;
  }

  function buildClusterCard(item) {
    var isCtrl = isNegativeControl(item);
    var card = el('article', 'cluster-card' + (isCtrl ? ' cluster-card-control' : ''));
    card.id = 'cluster-' + item.cluster_id;
    card.setAttribute('data-cluster-id', item.cluster_id);

    var headerTop = el('div', 'cluster-header-top');
    var badges = el('div', 'cluster-badges');
    badges.appendChild(el('span', 'badge ' + (isCtrl ? 'badge-control' : 'badge-signal'), isCtrl ? 'Negative-control calibration' : 'Exploratory hypothesis cluster'));
    if (item.export_id) {
      badges.appendChild(el('span', 'badge badge-export', item.export_id));
    }
    headerTop.appendChild(badges);
    headerTop.appendChild(el('span', 'attestation-region', item.attestations.length + ' dated attestation' + (item.attestations.length === 1 ? '' : 's')));
    card.appendChild(headerTop);

    card.appendChild(el('h3', 'cluster-title', item.title));
    card.appendChild(el('p', 'cluster-slug', item.cluster_id));

    var regionsUl = el('ul', 'region-tags');
    regionsUl.setAttribute('aria-label', 'Regions');
    item.regions.forEach(function (r) {
      regionsUl.appendChild(el('li', 'region-tag', r));
    });
    card.appendChild(regionsUl);

    var layers = el('div', 'cluster-layers');
    layers.appendChild(buildLayerBox('1. Reported experience', item.reported_experience, 'layer-box-experience', false));
    layers.appendChild(buildLayerBox('2. Cultural / narrative explanation', item.narrative_explanation, 'layer-box-narrative', false));
    layers.appendChild(buildLayerBox('3. Historical practice or remedy', item.practice_or_remedy, 'layer-box-practice', true));

    var grid = el('div', 'layer-grid');
    grid.appendChild(buildLayerBox('4. Candidate biomedical hypothesis', item.biomedical_hypothesis, 'layer-box-hypothesis', false));

    var altBox = el('div', 'layer-box layer-box-alternatives');
    altBox.appendChild(el('h4', 'layer-title', '5. Alternative nonmedical explanations'));
    var altUl = el('ul');
    item.alternative_nonmedical_explanations.forEach(function (alt) {
      altUl.appendChild(el('li', '', alt));
    });
    altBox.appendChild(altUl);
    grid.appendChild(altBox);
    layers.appendChild(grid);
    card.appendChild(layers);

    var hasControls = Array.isArray(item.negative_controls) && item.negative_controls.length > 0;
    var hasUncertainty = isNonEmptyString(item.uncertainty_note);
    if (hasControls || hasUncertainty) {
      var cu = el('div', 'controls-uncertainty');
      if (hasControls) {
        cu.appendChild(el('div', 'controls-heading', 'Negative controls & non-conflation notes'));
        var ncUl = el('ul');
        item.negative_controls.forEach(function (nc) {
          ncUl.appendChild(el('li', '', nc));
        });
        cu.appendChild(ncUl);
      }
      if (hasUncertainty) {
        var uP = el('p');
        var uStrong = el('strong', '', 'Uncertainty: ');
        uP.appendChild(uStrong);
        uP.appendChild(document.createTextNode(item.uncertainty_note));
        cu.appendChild(uP);
      }
      card.appendChild(cu);
    }

    var attSection = el('div', 'attestations-section');
    attSection.appendChild(el('h4', 'attestations-heading', 'Dated attestation timeline'));
    var timeline = el('ol', 'attestation-timeline');
    item.attestations.forEach(function (att) {
      var li = el('li', 'attestation-item');
      var meta = el('div', 'attestation-meta');
      meta.appendChild(el('span', 'attestation-date', att.date_or_period));
      meta.appendChild(el('span', 'attestation-region', att.region));
      li.appendChild(meta);
      li.appendChild(el('p', 'attestation-label', att.label));
      var linkLabel = att.source_url;
      try {
        linkLabel = 'Source: ' + new URL(att.source_url).hostname;
      } catch (ignore) {
        linkLabel = 'Open citation';
      }
      li.appendChild(buildExternalLink(att.source_url, linkLabel));
      timeline.appendChild(li);
    });
    attSection.appendChild(timeline);
    card.appendChild(attSection);

    var cross = el('div', 'cluster-crosslinks no-print');
    if (Array.isArray(item.related_conditions) && item.related_conditions.length > 0) {
      cross.appendChild(el('span', 'crosslink-note', 'Related clinical education (separate track):'));
      item.related_conditions.forEach(function (cond) {
        var bridgeLink = el('a', '', (CONDITION_LABELS[cond] || cond) + ' in Guideline Bridge');
        bridgeLink.href = '../bridge/?condition=' + encodeURIComponent(cond);
        cross.appendChild(bridgeLink);
      });
    }
    var globeLink = el('a', 'cluster-globe-link', 'View on Globe');
    globeLink.href = buildGlobeUrl(item.cluster_id);
    cross.appendChild(globeLink);
    card.appendChild(cross);

    var footer = el('div', 'cluster-footer');
    var careP = el('div');
    careP.appendChild(el('strong', '', 'CARE stewardship: '));
    careP.appendChild(document.createTextNode(
      'Metadata and brief paraphrase only (indigenous_restricted: false). ' +
      (item.care_stewardship.attribution_note || '')
    ));
    footer.appendChild(careP);

    if (isNonEmptyString(item.reviewed_by) && isNonEmptyString(item.reviewed_at)) {
      var revP = el('div');
      revP.appendChild(el('strong', '', 'Review status: '));
      revP.appendChild(document.createTextNode('APPROVED_SCOPED · ' + item.reviewed_by + ' · ' + item.reviewed_at.slice(0, 10)));
      footer.appendChild(revP);
    }

    footer.appendChild(el('div', 'cluster-disclaimer-line', item.non_clinical_disclaimer));
    card.appendChild(footer);

    return card;
  }

  function renderClusters() {
    var container = $('clustersContainer');
    clearNode(container);

    var filtered = state.items.filter(matchesFilters);
    var summary = 'Showing ' + filtered.length + ' of ' + state.items.length + ' approved folklore cluster' + (state.items.length === 1 ? '' : 's') + '.';
    if (state.droppedCount > 0) {
      summary += ' (' + state.droppedCount + ' record' + (state.droppedCount === 1 ? '' : 's') + ' excluded by client safety checks.)';
    }
    $('resultSummary').textContent = summary;

    if (filtered.length === 0) {
      container.appendChild(el('p', 'empty-state', 'No curated clusters match these filters. Try clearing your search or selecting "All clusters".'));
      return;
    }

    filtered.forEach(function (item) {
      container.appendChild(buildClusterCard(item));
    });
  }

  function buildGlobeUrl(clusterId) {
    var m49 = Object.prototype.hasOwnProperty.call(CLUSTER_PRIMARY_M49, clusterId)
      ? CLUSTER_PRIMARY_M49[clusterId]
      : '';
    if (m49) {
      return '../atlas/?focus=' + m49 + '&layer=folklore&folklore=' + encodeURIComponent(clusterId);
    }
    return '../atlas/?layer=folklore&folklore=' + encodeURIComponent(clusterId);
  }

  function parseHashClusterId() {
    var raw = window.location.hash || '';
    if (!raw || raw === '#') return '';
    var val = raw.charAt(0) === '#' ? raw.slice(1) : raw;
    try {
      val = decodeURIComponent(val);
    } catch (ignore) {
      // Keep raw hash fragment if percent-encoding is malformed.
    }
    val = val.trim();
    if (!val) return '';
    if (val.indexOf('cluster-') === 0) {
      val = val.slice('cluster-'.length);
    }
    return val;
  }

  function resolveDeepLinkClusterId(preferHash) {
    var params = new URLSearchParams(window.location.search);
    var queryCluster = params.get('cluster');
    if (queryCluster) queryCluster = queryCluster.trim();
    var hashCluster = parseHashClusterId();
    if (preferHash) {
      return hashCluster || queryCluster || '';
    }
    return queryCluster || hashCluster || '';
  }

  function focusClusterById(rawId) {
    if (!isNonEmptyString(rawId)) return;
    var item = findCluster(rawId.trim());
    if (!item) return;

    if (!matchesFilters(item)) {
      state.role = 'all';
      state.region = 'ALL';
      state.condition = 'ALL';
      state.query = '';
      var searchInput = $('searchInput');
      var regionSelect = $('regionSelect');
      var conditionSelect = $('conditionSelect');
      if (searchInput) searchInput.value = '';
      if (regionSelect) regionSelect.value = 'ALL';
      if (conditionSelect) conditionSelect.value = 'ALL';
      syncRoleChips();
      renderClusters();
    }

    var target = document.getElementById('cluster-' + item.cluster_id);
    if (!target) return;

    var prevFocused = document.querySelectorAll('.cluster-card-focused');
    for (var i = 0; i < prevFocused.length; i++) {
      prevFocused[i].classList.remove('cluster-card-focused');
    }
    target.classList.add('cluster-card-focused');

    var prefersReduced = false;
    if (typeof window.matchMedia === 'function') {
      prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }

  function renderAll() {
    syncRoleChips();
    renderComparator();
    renderClusters();
  }

  function applyInitialParams() {
    var params = new URLSearchParams(window.location.search);
    var role = params.get('role');
    if (role && VALID_ROLES.indexOf(role) !== -1) state.role = role;
    var region = params.get('region');
    if (isNonEmptyString(region)) state.region = region;
    var cond = params.get('condition');
    if (isNonEmptyString(cond)) state.condition = cond;
    var q = params.get('q');
    if (typeof q === 'string') state.query = q;
    var cA = params.get('compareA');
    if (isNonEmptyString(cA)) state.compareA = cA;
    var cB = params.get('compareB');
    if (isNonEmptyString(cB)) state.compareB = cB;
  }

  function wireEvents() {
    var chips = document.querySelectorAll('#roleChips .role-chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function (ev) {
        var nextRole = ev.currentTarget.getAttribute('data-role') || 'all';
        if (VALID_ROLES.indexOf(nextRole) !== -1) {
          state.role = nextRole;
          renderAll();
        }
      });
    }

    $('searchInput').addEventListener('input', function (ev) {
      state.query = ev.target.value || '';
      renderClusters();
    });
    $('regionSelect').addEventListener('change', function (ev) {
      state.region = ev.target.value || 'ALL';
      renderClusters();
    });
    $('conditionSelect').addEventListener('change', function (ev) {
      state.condition = ev.target.value || 'ALL';
      renderClusters();
    });
    $('resetFiltersBtn').addEventListener('click', function () {
      state.role = 'all';
      state.region = 'ALL';
      state.condition = 'ALL';
      state.query = '';
      $('searchInput').value = '';
      $('regionSelect').value = 'ALL';
      $('conditionSelect').value = 'ALL';
      renderAll();
    });

    $('compareSelectA').addEventListener('change', function (ev) {
      state.compareA = ev.target.value;
      renderComparator();
    });
    $('compareSelectB').addEventListener('change', function (ev) {
      state.compareB = ev.target.value;
      renderComparator();
    });
    $('presetSundsVsSleep').addEventListener('click', function () {
      var a = findCluster('SEED-FOLKLORE-001');
      var b = findCluster('SEED-FOLKLORE-002');
      if (a && b) {
        state.compareA = a.cluster_id;
        state.compareB = b.cluster_id;
        $('compareSelectA').value = state.compareA;
        $('compareSelectB').value = state.compareB;
        renderComparator();
      }
    });
    $('presetFavaVsControl').addEventListener('click', function () {
      var a = findCluster('SEED-FOLKLORE-003');
      var b = findCluster('SEED-FOLKLORE-012');
      if (a && b) {
        state.compareA = a.cluster_id;
        state.compareB = b.cluster_id;
        $('compareSelectA').value = state.compareA;
        $('compareSelectB').value = state.compareB;
        renderComparator();
      }
    });

    window.addEventListener('hashchange', function () {
      var targetId = resolveDeepLinkClusterId(true);
      if (targetId) {
        focusClusterById(targetId);
      }
    });
  }

  function showLoadError(message) {
    var box = $('loadError');
    box.textContent = message;
    box.hidden = false;
    $('resultSummary').textContent = 'Unable to load folklore dataset.';
    clearNode($('clustersContainer'));
    clearNode($('comparatorGrid'));
  }

  function resolveDataUrl() {
    var defaultUrl = '../data/folklore-clusters.json';
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('data');
    if (requested && isSafeRelativeDataUrl(requested)) {
      return requested;
    }
    return defaultUrl;
  }

  function ingestBundle(bundle) {
    if (!bundle || typeof bundle !== 'object' || bundle.pillar !== 'folklore' || bundle.approval_status !== 'APPROVED_SCOPED' || !Array.isArray(bundle.items)) {
      showLoadError('Folklore dataset failed client safety verification (expected approved folklore bundle).');
      return;
    }

    state.items = [];
    state.droppedCount = 0;

    bundle.items.forEach(function (item) {
      if (validateCluster(item)) {
        state.items.push(item);
      } else {
        state.droppedCount++;
      }
    });

    updateSummaryStats();
    populateFilterControls();
    $('searchInput').value = state.query;
    renderAll();

    var focusCluster = resolveDeepLinkClusterId(false);
    if (focusCluster) {
      focusClusterById(focusCluster);
    }
  }

  function init() {
    var jsNotice = $('jsNotice');
    if (jsNotice) jsNotice.hidden = true;

    applyInitialParams();
    wireEvents();

    var dataUrl = resolveDataUrl();
    if (typeof window.fetch !== 'function') {
      showLoadError('This browser does not support loading the local folklore dataset.');
      return;
    }

    window.fetch(dataUrl, { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(ingestBundle)
      .catch(function (err) {
        showLoadError('Could not load the approved folklore dataset (' + (err && err.message ? err.message : 'network error') + '). If viewing locally as a file:// URL, serve the site over HTTP or open the live GitHub Pages URL.');
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
