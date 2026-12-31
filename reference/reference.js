/* Ancestry Health — Structural & Clinical Evidence Reference UI
   Classic ES5-compatible IIFE; zero external runtime fetches; XSS-safe DOM rendering. */
(function () {
  'use strict';

  var DATA_URL = '../data/structural-clinical-reference.json';
  var state = {
    data: null,
    tier: 'all',
    query: '',
    checked: {}
  };

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function extLink(href, label) {
    var a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    return a;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function tierLabel(tier) {
    if (tier === 'tier_1') return 'Tier 1';
    if (tier === 'tier_2') return 'Tier 2';
    return 'Tier 3 / Caveat';
  }

  function tierClass(tier) {
    if (tier === 'tier_1') return 'pill pill-tier1';
    if (tier === 'tier_2') return 'pill pill-tier2';
    return 'pill pill-tier3';
  }

  function matchesQuery(parts) {
    if (!state.query) return true;
    var hay = parts.join(' ').toLowerCase();
    return hay.indexOf(state.query) !== -1;
  }

  function renderCoreTargets() {
    var grid = $('coreTargetsGrid');
    clear(grid);
    var items = state.data.core_targets.filter(function (t) {
      if (state.tier !== 'all' && t.evidence_tier !== state.tier) return false;
      return matchesQuery([
        t.gene,
        t.uniprot_id || '',
        t.clinical_domain,
        t.summary,
        t.reference_variants.join(' '),
        t.reactome_ids.join(' '),
        t.pmids.join(' '),
        t.nct_ids.join(' '),
        t.fda_label_status
      ]);
    });

    items.forEach(function (t) {
      var card = el('article', 'ref-card');
      card.setAttribute('data-gene', t.gene);
      card.setAttribute('data-tier', t.evidence_tier);

      var head = el('div', 'card-head');
      head.appendChild(el('h3', 'card-title', t.gene + (t.molecule_type === 'mt_rrna' ? ' (12S mt-rRNA)' : '')));
      head.appendChild(el('span', tierClass(t.evidence_tier), tierLabel(t.evidence_tier)));
      card.appendChild(head);

      var metaParts = [t.clinical_domain];
      if (t.uniprot_id) metaParts.push('UniProt: ' + t.uniprot_id);
      if (t.co_mentioned_context_markers.length) {
        metaParts.push('Context: ' + t.co_mentioned_context_markers.join(', '));
      }
      card.appendChild(el('p', 'card-meta', metaParts.join(' · ')));
      card.appendChild(el('p', 'card-body', t.summary));
      card.appendChild(el('p', 'card-meta', 'Variants: ' + t.reference_variants.join('; ')));

      var idsText = [];
      if (t.reactome_ids.length) idsText.push('Reactome: ' + t.reactome_ids.join(', '));
      if (t.pmids.length) idsText.push('PMIDs: ' + t.pmids.join(', '));
      if (t.nct_ids.length) idsText.push('NCTs: ' + t.nct_ids.join(', '));
      card.appendChild(el('p', 'card-meta', idsText.join(' · ')));
      card.appendChild(el('p', 'card-meta', 'FDA Label Status: ' + t.fda_label_status));
      card.appendChild(el('p', 'card-note', t.boundary_note));
      grid.appendChild(card);
    });

    if (!items.length) {
      grid.appendChild(el('p', 'muted', 'No core targets match the current filter.'));
    }
    return items.length;
  }

  function renderControls() {
    var grid = $('controlsGrid');
    clear(grid);
    state.data.non_actionable_controls.forEach(function (c) {
      var card = el('article', 'ref-card ref-card-control');
      var head = el('div', 'card-head');
      head.appendChild(el('h3', 'card-title', c.id + ' · ' + c.genes.join(' + ')));
      head.appendChild(el('span', 'pill pill-danger', 'DO NOT ACT ON · ' + c.verdict));
      card.appendChild(head);
      card.appendChild(el('p', 'card-meta', 'Variants: ' + c.variants.join(', ')));
      card.appendChild(el('p', 'card-body', 'Claim checked: ' + c.marketed_claim));
      card.appendChild(el('p', 'card-body', c.rationale));
      var refBits = ['PMIDs: ' + c.pmids.join(', ')];
      if (c.nct_ids.length) refBits.push('NCTs: ' + c.nct_ids.join(', '));
      refBits.push('openFDA: ' + c.openfda_status);
      card.appendChild(el('p', 'card-meta', refBits.join(' · ')));
      grid.appendChild(card);
    });

    var list = $('boundaryCaveatsList');
    clear(list);
    state.data.boundary_caveats.forEach(function (item) {
      list.appendChild(el('li', '', item));
    });
  }

  function renderOpenFda() {
    var body = $('openFdaBody');
    clear(body);
    var rows = state.data.openfda_labels.filter(function (l) {
      return matchesQuery([
        l.gene_group,
        l.generic_name,
        l.brand_or_title,
        l.set_id,
        l.effective_time,
        l.label_sections.join(' '),
        l.regulatory_summary
      ]);
    });

    rows.forEach(function (l) {
      var tr = document.createElement('tr');
      tr.appendChild(el('td', '', l.gene_group));

      var drugTd = document.createElement('td');
      drugTd.appendChild(el('strong', '', l.generic_name));
      drugTd.appendChild(document.createElement('br'));
      drugTd.appendChild(el('span', 'muted', l.brand_or_title));
      tr.appendChild(drugTd);

      var flagTd = document.createElement('td');
      if (l.boxed_warning) {
        flagTd.appendChild(el('span', 'pill pill-danger', 'Boxed Warning'));
        flagTd.appendChild(document.createTextNode(' '));
      }
      if (l.contraindicated) {
        flagTd.appendChild(el('span', 'pill pill-tier3', 'Contraindicated'));
      }
      if (!l.boxed_warning && !l.contraindicated) {
        flagTd.appendChild(el('span', 'pill pill-muted', 'Labeled'));
      }
      tr.appendChild(flagTd);

      var idTd = document.createElement('td');
      idTd.appendChild(extLink(l.source_url, l.set_id));
      idTd.appendChild(document.createElement('br'));
      idTd.appendChild(el('span', 'muted', 'Effective: ' + l.effective_time));
      tr.appendChild(idTd);

      var sumTd = document.createElement('td');
      sumTd.appendChild(el('div', '', l.regulatory_summary));
      sumTd.appendChild(el('div', 'muted', 'Sections: ' + l.label_sections.join(', ')));
      tr.appendChild(sumTd);

      body.appendChild(tr);
    });
    return rows.length;
  }

  function renderStructures() {
    $('apol1WarningText').textContent = state.data.disclaimers.apol1_disorder_warning;
    var grid = $('structuresGrid');
    clear(grid);
    state.data.structure_viewer_shortlist.forEach(function (s) {
      var card = el('article', 'ref-card ref-card-structure');
      var head = el('div', 'card-head');
      head.appendChild(el('h3', 'card-title', '#' + s.rank + ' ' + s.gene + ' · ' + s.primary_structure_id));
      head.appendChild(el('span', 'pill pill-license', s.license));
      card.appendChild(head);

      var meta = [s.source_db, s.method];
      if (s.resolution_angstrom !== null) meta.push(s.resolution_angstrom.toFixed(2) + ' A');
      meta.push('AFDB pLDDT ' + s.afdb_global_plddt.toFixed(2));
      if (s.paired_structure_ids.length) meta.push('Pair: ' + s.paired_structure_ids.join(', '));
      card.appendChild(el('p', 'card-meta', meta.join(' · ')));
      card.appendChild(el('p', 'card-body', s.variant_context));
      card.appendChild(el('p', 'card-body', 'Residues & ligands: ' + s.residues_and_ligands));
      card.appendChild(el('p', 'card-body', s.educational_rationale));

      var linkRow = el('p', 'card-meta');
      linkRow.appendChild(extLink(s.viewer_url, 'Open in ' + (s.source_db === 'RCSB_PDB' ? 'RCSB PDB' : 'AlphaFold DB v6')));
      card.appendChild(linkRow);
      card.appendChild(el('p', 'card-note', s.attribution));
      grid.appendChild(card);
    });
  }

  function renderPathways() {
    var r = state.data.pathway_convergence.reactome_v99;
    $('reactomeMeta').textContent =
      'Mapped ' + r.mapped_proteins + ' protein-coding targets · ' +
      r.pathways_matched + ' pathways matched · ' +
      r.significant_fdr_le_005 + ' significant (FDR <= 0.05).';

    var rBody = $('reactomeBody');
    clear(rBody);
    r.top_pathways.forEach(function (pw) {
      var tr = document.createElement('tr');
      var nameTd = document.createElement('td');
      nameTd.appendChild(el('strong', '', pw.reactome_id));
      nameTd.appendChild(document.createTextNode(' ' + pw.name));
      tr.appendChild(nameTd);
      tr.appendChild(el('td', '', pw.found + '/' + pw.total));
      tr.appendChild(el('td', '', pw.fdr.toExponential(2)));
      tr.appendChild(el('td', '', pw.genes.join(', ')));
      rBody.appendChild(tr);
    });

    var s = state.data.pathway_convergence.string_ppi_core;
    $('stringMeta').textContent =
      'Mapped ' + s.mapped_proteins + ' proteins · ' +
      s.observed_edges + ' observed edges vs ' + s.expected_edges + ' expected · ' +
      'avg degree ' + s.avg_node_degree + ' · clustering ' + s.clustering_coefficient +
      ' · ' + s.high_confidence_edges + ' high-confidence · ' + s.physical_edges + ' physical edges.';

    var clusters = $('stringClusters');
    clear(clusters);
    s.physical_clusters.forEach(function (cl) {
      var box = el('div', 'cluster-item');
      box.appendChild(el('strong', '', cl.name));
      box.appendChild(el('span', '', cl.edges.join(', ')));
      clusters.appendChild(box);
    });
    $('stringCaveat').textContent = s.caveat;

    var exList = $('excludedPathwaysList');
    clear(exList);
    state.data.pathway_convergence.excluded_pathway_sources.forEach(function (ex) {
      exList.appendChild(el('li', '', ex.source + ' (' + ex.license + '): ' + ex.reason));
    });
  }

  function renderInteractionsAndFaers() {
    var body = $('interactionsBody');
    clear(body);
    state.data.compounding_interactions.forEach(function (it) {
      var tr = document.createElement('tr');
      tr.appendChild(el('td', '', it.id));

      var axisTd = document.createElement('td');
      axisTd.appendChild(el('strong', '', it.axis));
      axisTd.appendChild(document.createElement('br'));
      axisTd.appendChild(el('span', 'muted', it.genes_or_exposures));
      tr.appendChild(axisTd);

      var tagClass = 'pill pill-tier3';
      if (it.evidence_tag === 'Clinically Validated') tagClass = 'pill pill-tier1';
      else if (it.evidence_tag.indexOf('Replicated') === 0) tagClass = 'pill pill-tier2';
      var tagTd = document.createElement('td');
      tagTd.appendChild(el('span', tagClass, it.evidence_tag));
      tr.appendChild(tagTd);

      var refsTd = document.createElement('td');
      refsTd.appendChild(el('div', '', it.reactome_ids.join(', ')));
      if (it.pmids.length) refsTd.appendChild(el('div', 'muted', 'PMIDs: ' + it.pmids.join(', ')));
      tr.appendChild(refsTd);

      tr.appendChild(el('td', '', it.takeaway));
      body.appendChild(tr);
    });

    $('faersDisclaimerText').textContent = state.data.faers_spontaneous_signals.disclaimer;
    var fGrid = $('faersGrid');
    clear(fGrid);
    state.data.faers_spontaneous_signals.profiles.forEach(function (p) {
      var card = el('article', 'faers-card');
      card.appendChild(el('h3', '', p.generic_name));
      var ul = document.createElement('ul');
      p.top_reactions.forEach(function (rx) {
        ul.appendChild(el('li', '', rx.term + ': ' + rx.count.toLocaleString('en-US') + ' reports'));
      });
      card.appendChild(ul);
      fGrid.appendChild(card);
    });
  }

  function renderChecklist() {
    var dc = state.data.doctor_discussion_checklist;
    $('checklistPrintDisclaimer').textContent = dc.print_disclaimer;
    var container = $('checklistContainer');
    clear(container);

    dc.sections.forEach(function (sec) {
      var grp = el('div', 'checklist-group' + (sec.id === 'do_not_act' ? ' checklist-group-warn' : ''));
      grp.appendChild(el('h3', '', sec.title));
      sec.items.forEach(function (text, idx) {
        var key = sec.id + ':' + idx;
        if (state.checked[key] === undefined) state.checked[key] = true;
        var label = el('label', 'checklist-item');
        var cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!state.checked[key];
        cb.setAttribute('data-check-key', key);
        cb.addEventListener('change', function () {
          state.checked[key] = cb.checked;
        });
        label.appendChild(cb);
        label.appendChild(el('span', '', text));
        grp.appendChild(label);
      });
      container.appendChild(grp);
    });
  }

  function renderAttributions() {
    var list = $('attributionsList');
    clear(list);
    state.data.source_attributions.forEach(function (a) {
      var li = document.createElement('li');
      li.appendChild(extLink(a.url, a.name));
      li.appendChild(document.createTextNode(' [' + a.license + '] — ' + a.verbatim_attribution));
      list.appendChild(li);
    });

    var exList = $('excludedSourcesList');
    clear(exList);
    state.data.excluded_sources.forEach(function (e) {
      exList.appendChild(el('li', '', e.disposition + ': ' + e.name + ' (' + e.license + ') — ' + e.reason));
    });
  }

  function buildChecklistText() {
    var dc = state.data.doctor_discussion_checklist;
    var lines = [
      'Ancestry Health — Doctor / Genetic Counselor Discussion Checklist',
      dc.print_disclaimer,
      ''
    ];
    dc.sections.forEach(function (sec) {
      var selected = [];
      sec.items.forEach(function (text, idx) {
        if (state.checked[sec.id + ':' + idx] !== false) selected.push(text);
      });
      if (selected.length) {
        lines.push('## ' + sec.title);
        selected.forEach(function (t) {
          lines.push('[ ] ' + t);
        });
        lines.push('');
      }
    });
    return lines.join('\n');
  }

  function setStatus(msg, isErr) {
    var st = $('checklistStatus');
    st.textContent = msg;
    if (isErr) st.classList.add('is-error');
    else st.classList.remove('is-error');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (ignore) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function updateFilteredViews() {
    if (!state.data) return;
    var shownTargets = renderCoreTargets();
    var shownLabels = renderOpenFda();
    $('filterStatus').textContent =
      'Showing ' + shownTargets + ' of ' + state.data.core_targets.length +
      ' core targets and ' + shownLabels + ' of ' + state.data.openfda_labels.length + ' openFDA labels.';
  }

  function bindEvents() {
    var chips = document.querySelectorAll('.tier-chip');
    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener('click', function () {
        state.tier = chip.getAttribute('data-tier') || 'all';
        Array.prototype.forEach.call(chips, function (c) {
          var active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateFilteredViews();
      });
    });

    $('searchInput').addEventListener('input', function () {
      state.query = $('searchInput').value.trim().toLowerCase();
      updateFilteredViews();
    });

    $('copyChecklistBtn').addEventListener('click', function () {
      var text = buildChecklistText();
      copyText(text).then(function (ok) {
        if (ok) setStatus('Copied checklist with CLIA/CAP disclaimers.', false);
        else setStatus('Copy unavailable in this browser context; use Print instead.', true);
      });
    });

    $('printChecklistBtn').addEventListener('click', function () {
      window.print();
    });

    $('checkAllBtn').addEventListener('click', function () {
      var boxes = document.querySelectorAll('[data-check-key]');
      Array.prototype.forEach.call(boxes, function (cb) {
        cb.checked = true;
        state.checked[cb.getAttribute('data-check-key')] = true;
      });
      setStatus('All checklist items selected.', false);
    });

    $('uncheckAllBtn').addEventListener('click', function () {
      var boxes = document.querySelectorAll('[data-check-key]');
      Array.prototype.forEach.call(boxes, function (cb) {
        cb.checked = false;
        state.checked[cb.getAttribute('data-check-key')] = false;
      });
      setStatus('Checklist selection cleared.', false);
    });
  }

  function showError(msg) {
    var box = $('loadError');
    box.textContent = msg;
    box.hidden = false;
    $('filterStatus').textContent = 'Reference bundle unavailable.';
  }

  function init() {
    var jsNotice = $('jsNotice');
    if (jsNotice) jsNotice.hidden = true;
    bindEvents();

    fetch(DATA_URL, { credentials: 'same-origin' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (payload) {
        state.data = payload;
        $('scopeNoteText').textContent = payload.scope_note;
        $('statCoreTargets').textContent = String(payload.counts.core_targets_total);
        $('statControls').textContent = String(payload.counts.non_actionable_controls);
        $('statFdaLabels').textContent = String(payload.counts.openfda_labels);
        $('statStructures').textContent = String(payload.counts.structure_shortlist);
        $('statInteractions').textContent = String(payload.counts.compounding_interactions);
        $('statFaers').textContent = String(payload.counts.faers_profiles);
        updateFilteredViews();
        renderControls();
        renderStructures();
        renderPathways();
        renderInteractionsAndFaers();
        renderChecklist();
        renderAttributions();
      })
      .catch(function (err) {
        showError('Unable to load structural-clinical-reference.json: ' + (err && err.message ? err.message : String(err)));
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
