/* Ancestry Health — US vs. Country Clinical Guideline Bridge
   Classic browser IIFE (zero dependencies, zero external runtime fetches, XSS-safe DOM rendering). */
(function () {
  'use strict';

  var CONDITIONS = [
    { key: 'diabetes', chip: 'Type 2 Diabetes', label: 'Type 2 diabetes & screening' },
    { key: 'hypertension', chip: 'Hypertension', label: 'Hypertension (high blood pressure)' },
    { key: 'dyslipidemia', chip: 'Dyslipidemia', label: 'Dyslipidemia / high cholesterol' },
    { key: 'gout', chip: 'Gout', label: 'Gout & hyperuricemia' },
    { key: 'lactose', chip: 'Lactose', label: 'Lactose intolerance & lactase persistence' },
    { key: 'celiac', chip: 'Celiac', label: 'Celiac disease' },
    { key: 'hemochromatosis', chip: 'Hemochromatosis', label: 'Hemochromatosis & iron overload' }
  ];

  var CONDITION_KEYS = CONDITIONS.map(function (c) { return c.key; });

  var FALLBACK_US_BASELINES = {
    diabetes: {
      condition_label: 'Type 2 diabetes & screening',
      scope_clarification: 'Distinguishes diagnosed type 2 diabetes, prediabetes, and family history; family history alone does not constitute a diagnosis or justify an ancestry-blended weight cap.',
      us_issuer: 'American Diabetes Association (ADA) Standards of Care in Diabetes',
      us_guideline_year: 2026,
      us_default_summary: 'General adult screening starts at age 35, or earlier with overweight/obesity (BMI >= 25 kg/m2, or >= 23 kg/m2 for Asian American adults) plus additional risk factors; diagnostic cut-offs include HbA1c >= 6.5%, FPG >= 126 mg/dL, or 2-hour 75-g OGTT >= 200 mg/dL.',
      source_url: 'https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926'
    },
    hypertension: {
      condition_label: 'Hypertension (high blood pressure)',
      scope_clarification: 'Separates office clinic measurements, standardized home blood pressure readings, and diagnostic versus treatment-target thresholds.',
      us_issuer: 'AHA/ACC Multisociety Guideline for High Blood Pressure in Adults',
      us_guideline_year: 2025,
      us_default_summary: 'Defines stage 1 hypertension starting at office blood pressure 130-139/80-89 mmHg (stage 2 >= 140/90 mmHg), with elevated blood pressure at 120-129/<80 mmHg; general treatment goals commonly target < 130/80 mmHg.',
      source_url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356'
    },
    dyslipidemia: {
      condition_label: 'Dyslipidemia / high cholesterol',
      scope_clarification: 'Distinguishes nonspecific elevated LDL-C from monogenic familial hypercholesterolemia (FH) and hypertriglyceridemia; incorporates June and September 2026 published errata context (ApoB TG criterion >= 150 mg/dL).',
      us_issuer: 'ACC/AHA Guideline on the Management of Dyslipidemia (with Jun/Sep 2026 errata)',
      us_guideline_year: 2026,
      us_default_summary: 'Frames lipid management around global 10-year ASCVD risk estimation (fatal + nonfatal events), emphasizes LDL-C >= 190 mg/dL and/or apoB >= 140 mg/dL as severe hypercholesterolemia context, endorses selective apoB testing for discordance, and recommends once-in-adulthood Lp(a) measurement.',
      source_url: 'https://doi.org/10.1161/CIR.0000000000001423'
    },
    gout: {
      condition_label: 'Gout & hyperuricemia',
      scope_clarification: 'Separates symptomatic crystal-proven or clinical gout flares from asymptomatic elevated serum urate; elevated urate alone does not equal gout.',
      us_issuer: 'American College of Rheumatology (ACR) Gout Management Guideline',
      us_guideline_year: 2020,
      us_default_summary: 'Conditionally recommends against initiating urate-lowering therapy (ULT) for asymptomatic hyperuricemia alone; recommends allopurinol as first-line ULT for clinical gout targeting serum urate < 6 mg/dL (~357 umol/L), and conditionally advises pre-treatment HLA-B*58:01 testing in Southeast Asian and African American patients.',
      source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10563586/'
    },
    lactose: {
      condition_label: 'Lactose intolerance & lactase persistence',
      scope_clarification: 'Separates inherited lactase non-persistence (genotype), objective lactose malabsorption, symptomatic lactose intolerance, and secondary intestinal enteropathy.',
      us_issuer: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK / NIH)',
      us_guideline_year: 2024,
      us_default_summary: 'Emphasizes symptom-guided evaluation and hydrogen breath testing (or elimination/rechallenge) rather than inferring intolerance from ancestry alone; standard commercial panels often test only the European-origin MCM6 -13910C>T locus.',
      source_url: 'https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance/diagnosis'
    },
    celiac: {
      condition_label: 'Celiac disease',
      scope_clarification: 'Distinguishes HLA-DQ2/DQ8 genetic susceptibility, positive celiac serology (tTG-IgA/EmA), and confirmed mucosal disease; gluten should not be removed before clinician-directed testing.',
      us_issuer: 'American College of Gastroenterology (ACG) Celiac Disease Guidelines Update',
      us_guideline_year: 2023,
      us_default_summary: 'Recommends tTG-IgA with total IgA on a gluten-containing diet as initial screening, followed by upper endoscopy with duodenal biopsies to confirm celiac disease in most adults (recognizing biopsy-sparing pathways primarily in pediatric populations or exceptional adult cases).',
      source_url: 'https://pubmed.ncbi.nlm.nih.gov/36602836/'
    },
    hemochromatosis: {
      condition_label: 'Hemochromatosis & iron overload',
      scope_clarification: 'Distinguishes HFE carrier status, biallelic pathogenic genotypes with incomplete penetrance, biochemical hyperferritinemia from secondary causes, and clinical organ iron overload.',
      us_issuer: 'NIDDK / NCBI GeneReviews: HFE-Related Hemochromatosis',
      us_guideline_year: 2024,
      us_default_summary: 'Focuses initial workup on transferrin saturation (TSAT) and serum ferritin followed by targeted HFE C282Y/H63D genotyping; primary treatment for confirmed overload is therapeutic phlebotomy rather than restrictive dietary iron avoidance.',
      source_url: 'https://www.ncbi.nlm.nih.gov/books/NBK1440/'
    }
  };

  var PAGE_SIZE = 8;
  var QUESTIONS_SCROLL_THRESHOLD = 10;

  var REGIONS = [
    { key: 'africa', label: 'Africa' },
    { key: 'central_asia', label: 'Central Asia' },
    { key: 'east_asia', label: 'East Asia' },
    { key: 'europe', label: 'Europe' },
    { key: 'latin_america', label: 'Latin America' },
    { key: 'mena', label: 'MENA' },
    { key: 'north_america', label: 'North America' },
    { key: 'pacific_oceania', label: 'Pacific/Oceania' },
    { key: 'south_asia', label: 'South Asia' },
    { key: 'southeast_asia', label: 'Southeast Asia' }
  ];

  var REGION_KEYS = REGIONS.map(function (r) { return r.key; });
  var REGION_LABELS = {};
  REGIONS.forEach(function (r) { REGION_LABELS[r.key] = r.label; });

  var REGION_ISO_GROUPS = {
    africa: [
      'AO', 'BF', 'BI', 'BJ', 'BW', 'CD', 'CF', 'CG', 'CI', 'CM', 'CV', 'DJ', 'ER', 'ET',
      'GA', 'GH', 'GM', 'GN', 'GQ', 'GW', 'KE', 'KM', 'LR', 'LS', 'MG', 'ML', 'MR', 'MU',
      'MW', 'MZ', 'NA', 'NE', 'NG', 'RW', 'SC', 'SD', 'SL', 'SN', 'SO', 'SS', 'ST', 'SZ',
      'TD', 'TG', 'TZ', 'UG', 'ZA', 'ZM', 'ZW'
    ],
    central_asia: ['KG', 'KZ', 'TJ', 'TM', 'UZ'],
    east_asia: ['CN', 'HK', 'JP', 'KP', 'KR', 'MN', 'MO', 'TW'],
    europe: [
      'AD', 'AL', 'AT', 'BA', 'BE', 'BG', 'BY', 'CH', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES',
      'EU', 'FI', 'FO', 'FR', 'GB', 'GI', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT', 'LI', 'LT',
      'LU', 'LV', 'MC', 'MD', 'ME', 'MK', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'RS', 'RU',
      'SE', 'SI', 'SK', 'SM', 'UA', 'UK', 'VA', 'XK'
    ],
    latin_america: [
      'AG', 'AI', 'AR', 'AW', 'BB', 'BL', 'BO', 'BQ', 'BR', 'BS', 'BZ', 'CL', 'CO', 'CR',
      'CU', 'CW', 'DM', 'DO', 'EC', 'FK', 'GD', 'GF', 'GP', 'GT', 'GY', 'HN', 'HT', 'JM',
      'KN', 'KY', 'LC', 'MF', 'MQ', 'MS', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SR', 'SV',
      'SX', 'TC', 'TT', 'UY', 'VC', 'VE', 'VG', 'VI'
    ],
    mena: [
      'AE', 'AM', 'AZ', 'BH', 'DZ', 'EG', 'EH', 'GE', 'IL', 'IQ', 'IR', 'JO', 'KW', 'LB',
      'LY', 'MA', 'OM', 'PS', 'QA', 'SA', 'SY', 'TN', 'TR', 'YE'
    ],
    north_america: ['BM', 'CA', 'GL', 'PM', 'US'],
    pacific_oceania: [
      'AS', 'AU', 'CK', 'FJ', 'FM', 'GU', 'KI', 'MH', 'MP', 'NC', 'NF', 'NR', 'NU', 'NZ',
      'PF', 'PG', 'PN', 'PW', 'SB', 'TK', 'TO', 'TV', 'VU', 'WF', 'WS'
    ],
    south_asia: ['AF', 'BD', 'BT', 'IN', 'LK', 'MV', 'NP', 'PK'],
    southeast_asia: ['BN', 'ID', 'KH', 'LA', 'MM', 'MY', 'PH', 'SG', 'TH', 'TL', 'VN']
  };

  var ISO_TO_REGION = {};
  Object.keys(REGION_ISO_GROUPS).forEach(function (regionKey) {
    REGION_ISO_GROUPS[regionKey].forEach(function (code) {
      ISO_TO_REGION[code] = regionKey;
    });
  });

  var COUNTRY_LABELS = {
    AL: 'Albania (AL)',
    BR: 'Brazil (BR)',
    'CA-BC': 'Canada — British Columbia (CA-BC)',
    'CA-ON': 'Canada — Ontario (CA-ON)',
    'CA-QC': 'Canada — Québec (CA-QC)',
    CN: 'China (CN)',
    EU: 'European Union / Europe (EU)',
    FI: 'Finland (FI)',
    GB: 'United Kingdom (GB)',
    'GB-ENG': 'United Kingdom — England (GB-ENG)',
    'GB-NIR': 'United Kingdom — Northern Ireland (GB-NIR)',
    'GB-SCT': 'United Kingdom — Scotland (GB-SCT)',
    'GB-WLS': 'United Kingdom — Wales (GB-WLS)',
    HK: 'Hong Kong SAR (HK)',
    IN: 'India (IN)',
    JP: 'Japan (JP)',
    KE: 'Kenya (KE)',
    KR: 'South Korea (KR)',
    NZ: 'New Zealand (NZ)',
    PS: 'Palestine (PS)',
    TW: 'Taiwan (TW)',
    UK: 'United Kingdom (UK)',
    US: 'United States (US)',
    ZA: 'South Africa (ZA)'
  };

  var LINEAGE_META = {
    native_cohort: {
      label: 'Native Homogeneous Cohort',
      className: 'lineage-native',
      description: 'Derived primarily from domestic or regionally homogeneous cohort epidemiology and outcomes.'
    },
    adapted_regional: {
      label: 'Adapted Regional / Admixed',
      className: 'lineage-adapted',
      description: 'Adapted to local healthcare delivery realities or extensively admixed populations.'
    },
    borrowed_who_us_eu: {
      label: 'Borrowed External Standard (WHO/US/EU)',
      className: 'lineage-borrowed',
      description: 'Adopts an external international or regional society standard where domestic outcome cohorts are unavailable.'
    }
  };

  var LINEAGE_KEYS = Object.keys(LINEAGE_META);
  var regionDisplayNames = null;
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
      regionDisplayNames = new Intl.DisplayNames(['en'], { type: 'region' });
    }
  } catch (ignore) {
    regionDisplayNames = null;
  }

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function isSafeHttpsUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return false;
    var trimmed = rawUrl.trim();
    if (!trimmed || /[\s\u0000-\u001f\u007f]/.test(trimmed)) return false;
    try {
      var parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:') return false;
      if (parsed.username || parsed.password) return false;
      var host = (parsed.hostname || '').toLowerCase();
      if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return false;
      return true;
    } catch (ignore) {
      return false;
    }
  }

  function isSafeRelativeDataUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return false;
    var trimmed = rawUrl.trim();
    if (!trimmed || /^([a-z]+:|\/\/)/i.test(trimmed)) return false;
    if (trimmed.indexOf('\\') !== -1 || /[\u0000-\u001f\u007f]/.test(trimmed)) return false;
    try {
      var resolved = new URL(trimmed, window.location.href);
      return resolved.origin === window.location.origin;
    } catch (ignore) {
      return false;
    }
  }

  function makeExternalLink(href, text, className) {
    var a = el('a', className || '', text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function regionForIso(iso) {
    var baseIso = String(iso || '').toUpperCase().split('-')[0];
    return Object.prototype.hasOwnProperty.call(ISO_TO_REGION, baseIso) ? ISO_TO_REGION[baseIso] : '';
  }

  function countryLabel(iso) {
    if (Object.prototype.hasOwnProperty.call(COUNTRY_LABELS, iso)) {
      return COUNTRY_LABELS[iso];
    }
    var parts = String(iso || '').split('-');
    var baseIso = parts[0];
    var subPart = parts.length > 1 ? parts.slice(1).join('-') : '';
    if (regionDisplayNames && /^[A-Z]{2}$/.test(baseIso)) {
      try {
        var resolved = regionDisplayNames.of(baseIso);
        if (resolved && resolved !== baseIso) {
          return subPart ? (resolved + ' — ' + subPart + ' (' + iso + ')') : (resolved + ' (' + iso + ')');
        }
      } catch (ignore) {
        // fall through to ISO code
      }
    }
    return String(iso || '');
  }

  function shortDate(isoTs) {
    if (typeof isoTs !== 'string') return '';
    return isoTs.slice(0, 10);
  }

  function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function validateItem(item) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
    if (item.approval_status !== 'APPROVED_SCOPED') return false;
    if (CONDITION_KEYS.indexOf(item.condition) === -1) return false;
    if (!Object.prototype.hasOwnProperty.call(LINEAGE_META, item.lineage_type)) return false;
    if (!isSafeHttpsUrl(item.source_url)) return false;
    if (!isNonEmptyString(item.country_iso) || !/^[A-Z]{2}(?:-[A-Z0-9]{2,8})?$/.test(item.country_iso)) return false;
    if (!isNonEmptyString(item.issuer) || !isNonEmptyString(item.cohort_description)) return false;
    if (!isNonEmptyString(item.us_baseline_value) || !isNonEmptyString(item.country_value)) return false;
    if (!isNonEmptyString(item.difference_summary) || !isNonEmptyString(item.biological_or_method_rationale)) return false;
    if (!isNonEmptyString(item.scope_note) || !isNonEmptyString(item.reviewed_by)) return false;
    if (typeof item.guideline_year !== 'number' || !isFinite(item.guideline_year)) return false;
    if (!Array.isArray(item.clinician_questions) || item.clinician_questions.length === 0) return false;
    for (var i = 0; i < item.clinician_questions.length; i++) {
      if (!isNonEmptyString(item.clinician_questions[i])) return false;
    }
    return true;
  }

  function sanitizeExternalLinks(links) {
    if (!Array.isArray(links)) return [];
    var out = [];
    for (var i = 0; i < links.length; i++) {
      var lk = links[i];
      if (!lk || typeof lk !== 'object') continue;
      if (!isNonEmptyString(lk.source) || !isNonEmptyString(lk.label) || !isSafeHttpsUrl(lk.url)) continue;
      out.push({ source: lk.source.trim(), label: lk.label.trim(), url: lk.url.trim() });
    }
    return out;
  }

  function getBaseline(condition) {
    var source = state.usBaselines[condition];
    if (source && isNonEmptyString(source.us_issuer) && isNonEmptyString(source.us_default_summary) && isSafeHttpsUrl(source.source_url)) {
      return source;
    }
    return FALLBACK_US_BASELINES[condition];
  }

  var state = {
    items: [],
    usBaselines: {},
    droppedCount: 0,
    condition: 'diabetes',
    country: 'ALL',
    compareCountry: '',
    lineage: 'ALL',
    region: 'ALL',
    searchQuery: '',
    page: 1,
    showAll: false,
    compact: false,
    questionsExpanded: false,
    checkedQuestions: {},
    activeQuestionRecords: [],
    activeCards: []
  };

  function getConditionCount(condition) {
    var count = 0;
    for (var i = 0; i < state.items.length; i++) {
      if (state.items[i].condition === condition) count++;
    }
    return count;
  }

  function getCoveredConditionCount() {
    var seen = {};
    var count = 0;
    for (var i = 0; i < state.items.length; i++) {
      var cond = state.items[i].condition;
      if (!seen[cond]) {
        seen[cond] = true;
        count++;
      }
    }
    return count;
  }

  function getConditionCountries(condition) {
    var seen = {};
    var out = [];
    for (var i = 0; i < state.items.length; i++) {
      var item = state.items[i];
      if (item.condition === condition && !seen[item.country_iso]) {
        seen[item.country_iso] = true;
        out.push(item.country_iso);
      }
    }
    out.sort(function (a, b) {
      return countryLabel(a).localeCompare(countryLabel(b));
    });
    return out;
  }

  function getAllCountries() {
    var seen = {};
    var out = [];
    for (var i = 0; i < state.items.length; i++) {
      var iso = state.items[i].country_iso;
      if (!seen[iso]) {
        seen[iso] = true;
        out.push(iso);
      }
    }
    out.sort(function (a, b) {
      return countryLabel(a).localeCompare(countryLabel(b));
    });
    return out;
  }

  function buildConditionControls() {
    var chipsBox = $('conditionChips');
    var select = $('conditionSelect');
    clearNode(chipsBox);
    clearNode(select);
    var hasLoadedItems = state.items.length > 0;

    CONDITIONS.forEach(function (cond, idx) {
      var count = hasLoadedItems ? getConditionCount(cond.key) : 0;
      var chip = el('button', 'condition-chip');
      chip.type = 'button';
      chip.dataset.condition = cond.key;
      chip.setAttribute('aria-pressed', cond.key === state.condition ? 'true' : 'false');
      chip.appendChild(el('span', 'chip-label', cond.chip));
      if (hasLoadedItems) {
        var countBadge = el('span', 'chip-count', String(count));
        countBadge.setAttribute('aria-hidden', 'true');
        chip.appendChild(countBadge);
        chip.appendChild(el('span', 'sr-only', ' (' + count + ' guideline' + (count === 1 ? '' : 's') + ')'));
      }
      chip.addEventListener('click', function () {
        setCondition(cond.key);
      });
      chip.addEventListener('keydown', function (ev) {
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
          ev.preventDefault();
          var nextIdx = (idx + 1) % CONDITIONS.length;
          var nextBtn = chipsBox.querySelectorAll('.condition-chip')[nextIdx];
          if (nextBtn) nextBtn.focus();
        } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          var prevIdx = (idx - 1 + CONDITIONS.length) % CONDITIONS.length;
          var prevBtn = chipsBox.querySelectorAll('.condition-chip')[prevIdx];
          if (prevBtn) prevBtn.focus();
        }
      });
      chipsBox.appendChild(chip);

      var optLabel = hasLoadedItems ? (cond.label + ' (' + count + ')') : cond.label;
      var opt = el('option', '', optLabel);
      opt.value = cond.key;
      select.appendChild(opt);
    });

    select.value = state.condition;
  }

  function buildRegionSelect() {
    var regionSelect = $('regionSelect');
    if (!regionSelect) return;

    var bundleCounts = {};
    var conditionCounts = {};
    for (var i = 0; i < state.items.length; i++) {
      var item = state.items[i];
      var reg = regionForIso(item.country_iso);
      if (!reg) continue;
      bundleCounts[reg] = (bundleCounts[reg] || 0) + 1;
      if (item.condition === state.condition) {
        conditionCounts[reg] = (conditionCounts[reg] || 0) + 1;
      }
    }

    clearNode(regionSelect);
    var allOpt = el('option', '', 'All regions');
    allOpt.value = 'ALL';
    regionSelect.appendChild(allOpt);

    REGIONS.forEach(function (reg) {
      if (!bundleCounts[reg.key] && state.region !== reg.key) return;
      var cCount = conditionCounts[reg.key] || 0;
      var label = cCount > 0
        ? (reg.label + ' (' + cCount + ')')
        : (reg.label + ' — no entry yet');
      var opt = el('option', '', label);
      opt.value = reg.key;
      regionSelect.appendChild(opt);
    });

    if (state.region !== 'ALL' && REGION_KEYS.indexOf(state.region) === -1) {
      state.region = 'ALL';
    }
    regionSelect.value = state.region;
  }

  function buildCountrySelects() {
    var primary = $('countrySelect');
    var secondary = $('compareCountrySelect');
    var availableForCondition = {};
    getConditionCountries(state.condition).forEach(function (iso) {
      availableForCondition[iso] = true;
    });
    var allCountries = getAllCountries();
    var scopedCountries = state.region === 'ALL'
      ? allCountries
      : allCountries.filter(function (iso) { return regionForIso(iso) === state.region; });

    clearNode(primary);
    var allOptLabel = state.region === 'ALL'
      ? 'All approved cohorts for this condition'
      : 'All approved cohorts in ' + (REGION_LABELS[state.region] || state.region);
    var allOpt = el('option', '', allOptLabel);
    allOpt.value = 'ALL';
    primary.appendChild(allOpt);

    clearNode(secondary);
    var noneOpt = el('option', '', 'None (single filter)');
    noneOpt.value = '';
    secondary.appendChild(noneOpt);

    scopedCountries.forEach(function (iso) {
      var suffix = availableForCondition[iso] ? '' : ' — no entry yet';
      var opt1 = el('option', '', countryLabel(iso) + suffix);
      opt1.value = iso;
      primary.appendChild(opt1);

      var opt2 = el('option', '', countryLabel(iso) + suffix);
      opt2.value = iso;
      secondary.appendChild(opt2);
    });

    if (state.country !== 'ALL' && scopedCountries.indexOf(state.country) === -1) {
      state.country = 'ALL';
    }
    if (state.compareCountry && scopedCountries.indexOf(state.compareCountry) === -1) {
      state.compareCountry = '';
    }
    primary.value = state.country;
    secondary.value = state.compareCountry;
  }

  function syncControlsAndUrl() {
    $('conditionSelect').value = state.condition;
    $('lineageFilter').value = state.lineage;
    var searchEl = $('searchInput');
    if (searchEl && searchEl.value !== state.searchQuery) {
      searchEl.value = state.searchQuery;
    }
    var densityBtn = $('densityToggleBtn');
    if (densityBtn) {
      densityBtn.setAttribute('aria-pressed', state.compact ? 'true' : 'false');
      densityBtn.textContent = state.compact ? 'Detailed view' : 'Compact view';
    }
    var cardsContainer = $('countryCardsContainer');
    if (cardsContainer) {
      if (state.compact) cardsContainer.classList.add('cards-compact');
      else cardsContainer.classList.remove('cards-compact');
    }

    var chips = $('conditionChips').querySelectorAll('.condition-chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute('aria-pressed', chips[i].dataset.condition === state.condition ? 'true' : 'false');
    }
    buildRegionSelect();
    buildCountrySelects();

    if (/^https?:$/.test(window.location.protocol) && window.history && typeof window.history.replaceState === 'function') {
      var params = new URLSearchParams(window.location.search);
      params.set('condition', state.condition);
      if (state.country !== 'ALL') params.set('country', state.country);
      else params.delete('country');
      if (state.compareCountry) params.set('compare', state.compareCountry);
      else params.delete('compare');
      if (state.lineage !== 'ALL') params.set('lineage', state.lineage);
      else params.delete('lineage');
      if (state.region !== 'ALL') params.set('region', state.region);
      else params.delete('region');
      var trimmedQuery = state.searchQuery.trim();
      if (trimmedQuery) params.set('q', trimmedQuery);
      else params.delete('q');
      var query = params.toString();
      var nextUrl = window.location.pathname + (query ? '?' + query : '') + window.location.hash;
      window.history.replaceState(null, '', nextUrl);
    }
  }

  function resetPagination() {
    state.page = 1;
    state.showAll = false;
  }

  function setCondition(conditionKey) {
    if (CONDITION_KEYS.indexOf(conditionKey) === -1) return;
    state.condition = conditionKey;
    resetPagination();
    clearStatus();
    renderAll();
  }

  function isUnfilteredBrowse() {
    return state.country === 'ALL' &&
      !state.compareCountry &&
      state.lineage === 'ALL' &&
      state.region === 'ALL' &&
      !state.searchQuery.trim();
  }

  function matchesSearchQuery(item, tokens) {
    if (tokens.length === 0) return true;
    var haystack = [
      countryLabel(item.country_iso),
      item.country_iso,
      item.issuer,
      item.cohort_description,
      item.difference_summary,
      item.country_value,
      item.citation_title || ''
    ].join(' ').toLowerCase();
    for (var i = 0; i < tokens.length; i++) {
      if (haystack.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function filterActiveItems() {
    var selectedCountries = [];
    if (state.country !== 'ALL') {
      selectedCountries.push(state.country);
    }
    if (state.compareCountry && selectedCountries.indexOf(state.compareCountry) === -1) {
      selectedCountries.push(state.compareCountry);
    }

    var trimmedQuery = state.searchQuery.trim().toLowerCase();
    var tokens = trimmedQuery ? trimmedQuery.split(/\s+/).filter(Boolean) : [];

    var matching = [];
    for (var i = 0; i < state.items.length; i++) {
      var item = state.items[i];
      if (item.condition !== state.condition) continue;
      if (state.lineage !== 'ALL' && item.lineage_type !== state.lineage) continue;
      if (state.region !== 'ALL' && regionForIso(item.country_iso) !== state.region) continue;
      if (selectedCountries.length > 0 && selectedCountries.indexOf(item.country_iso) === -1) continue;
      if (!matchesSearchQuery(item, tokens)) continue;
      matching.push(item);
    }

    return {
      matching: matching,
      selectedCountries: selectedCountries
    };
  }

  function paginateItems(matching) {
    var canPaginate = isUnfilteredBrowse() && matching.length > PAGE_SIZE;
    if (canPaginate && !state.showAll) {
      var totalPages = Math.ceil(matching.length / PAGE_SIZE);
      if (state.page < 1) state.page = 1;
      if (state.page > totalPages) state.page = totalPages;
      var startIdx = (state.page - 1) * PAGE_SIZE;
      var endIdx = Math.min(startIdx + PAGE_SIZE, matching.length);
      return {
        visible: matching.slice(startIdx, endIdx),
        paginated: true,
        canPaginate: true,
        page: state.page,
        totalPages: totalPages,
        start: startIdx + 1,
        end: endIdx,
        total: matching.length
      };
    }
    return {
      visible: matching,
      paginated: false,
      canPaginate: canPaginate,
      page: 1,
      totalPages: 1,
      start: matching.length ? 1 : 0,
      end: matching.length,
      total: matching.length
    };
  }

  function renderScopeAndBaseline() {
    var baseline = getBaseline(state.condition);
    $('activeConditionTitle').textContent = baseline.condition_label;
    $('activeScopeClarification').textContent = baseline.scope_clarification;

    $('usBaselineHeading').textContent = baseline.condition_label + ' — US Baseline';
    $('usBaselineMeta').textContent = baseline.us_issuer + ' · ' + baseline.us_guideline_year;
    $('usBaselineSummary').textContent = baseline.us_default_summary;

    var linkRow = $('usBaselineLinkRow');
    clearNode(linkRow);
    linkRow.appendChild(el('strong', '', 'Primary US source: '));
    linkRow.appendChild(makeExternalLink(baseline.source_url, baseline.source_url));
  }

  function renderGapCard(missingIsoLabel, availableIsos) {
    var card = el('article', 'gap-card');
    var headingText = missingIsoLabel
      ? 'Evidence coverage gap: no approved ' + missingIsoLabel + ' guideline published yet'
      : 'No approved guideline matches your current filters';
    card.appendChild(el('h3', '', headingText));
    card.appendChild(el(
      'p',
      '',
      'Ancestry Health openly reports evidence gaps instead of extrapolating or blending thresholds from another population. No human-reviewed primary-source record is currently published for this combination.'
    ));

    var actions = el('div', 'gap-actions no-print');
    availableIsos.forEach(function (iso) {
      var btn = el('button', 'btn-secondary btn-compact', 'View ' + countryLabel(iso));
      btn.type = 'button';
      btn.addEventListener('click', function () {
        state.country = iso;
        state.compareCountry = '';
        state.lineage = 'ALL';
        state.region = 'ALL';
        state.searchQuery = '';
        resetPagination();
        renderAll();
      });
      actions.appendChild(btn);
    });

    var showAllBtn = el('button', 'btn-primary btn-compact', 'Show all approved cohorts');
    showAllBtn.type = 'button';
    showAllBtn.addEventListener('click', function () {
      state.country = 'ALL';
      state.compareCountry = '';
      state.lineage = 'ALL';
      state.region = 'ALL';
      state.searchQuery = '';
      resetPagination();
      renderAll();
    });
    actions.appendChild(showAllBtn);
    card.appendChild(actions);

    var submitRow = el('p', 'citation-row');
    submitRow.appendChild(el('span', '', 'Know of a primary national guideline for this cohort? '));
    submitRow.appendChild(makeExternalLink(
      'https://github.com/PortalHunter/Ethnicity-Based-Optimal-Weight/issues/new?template=01-scientific-evidence.md',
      'Submit a scientific citation'
    ));
    submitRow.appendChild(el('span', '', '.'));
    card.appendChild(submitRow);

    return card;
  }

  function renderComparisonCard(item) {
    var card = el('article', 'comparison-card');
    card.dataset.exportId = item.export_id || '';
    card.dataset.countryIso = item.country_iso;
    card.dataset.lineageType = item.lineage_type;

    var header = el('div', 'card-header');
    var titleGroup = el('div', 'card-title-group');
    titleGroup.appendChild(el('h3', '', countryLabel(item.country_iso) + ' · ' + item.guideline_year));
    titleGroup.appendChild(el('p', 'card-issuer', item.issuer));
    header.appendChild(titleGroup);

    var badgeRow = el('div', 'badge-row');
    var lineage = LINEAGE_META[item.lineage_type];
    var lineagePill = el('span', 'pill-badge ' + lineage.className, lineage.label);
    lineagePill.title = lineage.description;
    badgeRow.appendChild(lineagePill);
    badgeRow.appendChild(el('span', 'pill-badge approved-pill', 'Human-Reviewed · Scoped'));
    header.appendChild(badgeRow);
    card.appendChild(header);

    var cohortLine = el('p', 'cohort-line');
    cohortLine.appendChild(el('strong', '', 'Studied cohort: '));
    cohortLine.appendChild(document.createTextNode(item.cohort_description));
    card.appendChild(cohortLine);

    var diffGrid = el('div', 'threshold-diff-grid');
    var usBox = el('div', 'threshold-box threshold-us');
    usBox.appendChild(el('h4', '', 'US Baseline Context'));
    usBox.appendChild(el('p', '', item.us_baseline_value));
    diffGrid.appendChild(usBox);

    var countryBox = el('div', 'threshold-box threshold-country');
    countryBox.appendChild(el('h4', '', countryLabel(item.country_iso) + ' Guideline'));
    countryBox.appendChild(el('p', '', item.country_value));
    diffGrid.appendChild(countryBox);
    card.appendChild(diffGrid);

    var diffSummary = el('div', 'diff-summary-box');
    diffSummary.appendChild(el('strong', '', 'Key difference summary: '));
    diffSummary.appendChild(document.createTextNode(item.difference_summary));
    card.appendChild(diffSummary);

    var rationale = el('div', 'rationale-box');
    rationale.appendChild(el('strong', '', 'Why these guidelines differ: '));
    rationale.appendChild(document.createTextNode(item.biological_or_method_rationale));
    card.appendChild(rationale);

    var scopeNote = el('p', 'scope-note');
    scopeNote.appendChild(el('strong', '', 'Jurisdiction & applicability scope: '));
    scopeNote.appendChild(document.createTextNode(item.scope_note));
    card.appendChild(scopeNote);

    var extLinks = sanitizeExternalLinks(item.external_pgx_links);
    if (extLinks.length > 0) {
      var pgxBox = el('div', 'pgx-links');
      pgxBox.appendChild(el('h4', '', 'Related external pharmacogenetic & dietary references'));
      var list = el('ul', 'pgx-link-list');
      var hasPgx = false;
      extLinks.forEach(function (lk) {
        if (lk.source === 'CPIC' || lk.source === 'PharmGKB') hasPgx = true;
        var li = document.createElement('li');
        li.appendChild(el('span', 'source-tag', lk.source));
        li.appendChild(makeExternalLink(lk.url, lk.label));
        list.appendChild(li);
      });
      pgxBox.appendChild(list);
      if (hasPgx) {
        pgxBox.appendChild(el(
          'p',
          'pgx-caution',
          'Pharmacogenetic guidance applies only to tested individual genotypes — never infer genotype or change medication from ancestry.'
        ));
      }
      card.appendChild(pgxBox);
    }

    var citationRow = el('p', 'citation-row primary-citation');
    citationRow.appendChild(el('strong', '', 'Primary guideline source: '));
    citationRow.appendChild(makeExternalLink(
      item.source_url,
      isNonEmptyString(item.citation_title) ? item.citation_title : item.source_url
    ));
    card.appendChild(citationRow);

    var details = el('details', 'source-details');
    details.appendChild(el('summary', '', 'Evidence excerpt & review provenance'));
    if (isNonEmptyString(item.evidence_quote)) {
      var quote = el('blockquote', 'evidence-quote', '“' + item.evidence_quote + '”');
      details.appendChild(quote);
    }
    var metaParts = [];
    if (isNonEmptyString(item.export_id)) metaParts.push('Record ' + item.export_id);
    metaParts.push('Reviewed by ' + item.reviewed_by);
    if (isNonEmptyString(item.reviewed_at)) metaParts.push('on ' + shortDate(item.reviewed_at));
    details.appendChild(el('p', 'provenance-meta', metaParts.join(' · ') + ' · Status: ' + item.approval_status));
    card.appendChild(details);

    return card;
  }

  function scrollToComparisonTop() {
    var section = $('comparisonSection');
    if (section && typeof section.scrollIntoView === 'function') {
      section.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  function renderPaginationBar(pageInfo) {
    var bar = el('nav', 'pagination-bar no-print');
    bar.id = 'paginationBar';
    bar.setAttribute('aria-label', 'Comparison pages');

    var nav = el('div', 'pagination-nav');
    if (pageInfo.paginated) {
      bar.appendChild(el(
        'p',
        'pagination-info',
        'Page ' + pageInfo.page + ' of ' + pageInfo.totalPages + ' · Showing ' + pageInfo.start + '–' + pageInfo.end + ' of ' + pageInfo.total
      ));

      var prevBtn = el('button', 'btn-secondary btn-compact', 'Previous');
      prevBtn.type = 'button';
      prevBtn.id = 'prevPageBtn';
      prevBtn.disabled = pageInfo.page <= 1;
      prevBtn.addEventListener('click', function () {
        if (state.page > 1) {
          state.page--;
          renderAll();
          scrollToComparisonTop();
        }
      });
      nav.appendChild(prevBtn);

      var nextBtn = el('button', 'btn-secondary btn-compact', 'Next');
      nextBtn.type = 'button';
      nextBtn.id = 'nextPageBtn';
      nextBtn.disabled = pageInfo.page >= pageInfo.totalPages;
      nextBtn.addEventListener('click', function () {
        if (state.page < pageInfo.totalPages) {
          state.page++;
          renderAll();
          scrollToComparisonTop();
        }
      });
      nav.appendChild(nextBtn);

      var showAllBtn = el('button', 'btn-primary btn-compact', 'Show all ' + pageInfo.total);
      showAllBtn.type = 'button';
      showAllBtn.id = 'toggleShowAllBtn';
      showAllBtn.addEventListener('click', function () {
        state.showAll = true;
        renderAll();
      });
      nav.appendChild(showAllBtn);
    } else {
      bar.appendChild(el('p', 'pagination-info', 'Showing all ' + pageInfo.total + ' comparisons'));

      var paginateBtn = el('button', 'btn-secondary btn-compact', 'Paginate (' + PAGE_SIZE + ' per page)');
      paginateBtn.type = 'button';
      paginateBtn.id = 'toggleShowAllBtn';
      paginateBtn.addEventListener('click', function () {
        state.showAll = false;
        state.page = 1;
        renderAll();
        scrollToComparisonTop();
      });
      nav.appendChild(paginateBtn);
    }

    bar.appendChild(nav);
    return bar;
  }

  function renderComparisonColumn(matching, pageInfo, selectedCountries) {
    var container = $('countryCardsContainer');
    clearNode(container);

    var isMultiSelect = state.compareCountry && state.country !== 'ALL' && state.compareCountry !== state.country;
    if (isMultiSelect) {
      var banner = el(
        'div',
        'mixed-banner',
        'Multi-background comparison: each selected jurisdiction (' + countryLabel(state.country) + ' and ' + countryLabel(state.compareCountry) + ') is shown independently below — clinical thresholds are never averaged or percentage-blended.'
      );
      banner.id = 'mixedIndependentBanner';
      banner.setAttribute('role', 'note');
      container.appendChild(banner);
    }

    var availableIsos = getConditionCountries(state.condition);

    if (matching.length === 0) {
      var missingLabel = selectedCountries.length === 1
        ? countryLabel(selectedCountries[0])
        : (selectedCountries.length > 1 ? selectedCountries.map(countryLabel).join(' or ') : '');
      if (!missingLabel && state.region !== 'ALL') {
        missingLabel = REGION_LABELS[state.region] || state.region;
      }
      container.appendChild(renderGapCard(missingLabel, availableIsos));
      return;
    }

    pageInfo.visible.forEach(function (item) {
      container.appendChild(renderComparisonCard(item));
    });

    if (isMultiSelect) {
      var presentMap = {};
      matching.forEach(function (item) { presentMap[item.country_iso] = true; });
      selectedCountries.forEach(function (iso) {
        if (!presentMap[iso]) {
          container.appendChild(renderGapCard(countryLabel(iso), availableIsos));
        }
      });
    }

    if (pageInfo.canPaginate) {
      container.appendChild(renderPaginationBar(pageInfo));
    }
  }

  function updateQuestionCount() {
    var total = state.activeQuestionRecords.length;
    var checked = 0;
    state.activeQuestionRecords.forEach(function (rec) {
      if (state.checkedQuestions[rec.text] !== false) checked++;
    });
    if (total === 0) {
      $('questionCount').textContent = 'No clinician questions for the current filter selection.';
    } else {
      $('questionCount').textContent = checked + ' of ' + total + ' clinician discussion question' + (total === 1 ? '' : 's') + ' selected for copy/print.';
    }
    var copyBtn = $('copyQuestionsBtn');
    copyBtn.disabled = checked === 0;
  }

  function syncQuestionScaleControls(questionCount, activeCardCount) {
    var list = $('clinicianQuestionsList');
    var scaleBar = $('questionsScaleBar');
    var scaleHint = $('questionsScaleHint');
    var expandBtn = $('toggleQuestionsExpandBtn');
    if (!scaleBar || !scaleHint || !expandBtn) return;

    if (questionCount > QUESTIONS_SCROLL_THRESHOLD) {
      scaleBar.hidden = false;
      scaleHint.textContent = 'Showing ' + questionCount + ' questions from ' + activeCardCount + ' active card' + (activeCardCount === 1 ? '' : 's') + ' — filter by country for a focused worksheet.';
      list.classList.add('is-scrollable');
      if (state.questionsExpanded) list.classList.add('is-expanded');
      else list.classList.remove('is-expanded');
      expandBtn.setAttribute('aria-expanded', state.questionsExpanded ? 'true' : 'false');
      expandBtn.textContent = state.questionsExpanded ? 'Compact scroll view' : 'Expand full list';
    } else {
      scaleBar.hidden = true;
      list.classList.remove('is-scrollable');
      list.classList.remove('is-expanded');
    }
  }

  function renderClinicianQuestions(activeCards) {
    var list = $('clinicianQuestionsList');
    clearNode(list);

    var byText = {};
    var records = [];

    activeCards.forEach(function (item) {
      var tag = item.country_iso + ' · ' + item.guideline_year;
      item.clinician_questions.forEach(function (q) {
        var cleaned = q.trim();
        if (!byText[cleaned]) {
          byText[cleaned] = { text: cleaned, tags: [tag] };
          records.push(byText[cleaned]);
        } else if (byText[cleaned].tags.indexOf(tag) === -1) {
          byText[cleaned].tags.push(tag);
        }
      });
    });

    state.activeQuestionRecords = records;
    syncQuestionScaleControls(records.length, activeCards.length);

    if (records.length === 0) {
      list.appendChild(el('p', 'questions-empty', 'Select a condition and country with an approved comparison card above to load tailored clinician discussion questions.'));
      updateQuestionCount();
      return;
    }

    records.forEach(function (rec, idx) {
      var isChecked = state.checkedQuestions[rec.text] !== false;
      state.checkedQuestions[rec.text] = isChecked;

      var inputId = 'clinicianQ-' + idx;
      var row = el('label', 'question-item' + (isChecked ? '' : ' is-unchecked'));
      row.setAttribute('for', inputId);
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.className = 'question-check';
      input.id = inputId;
      input.checked = isChecked;
      input.addEventListener('change', function () {
        state.checkedQuestions[rec.text] = input.checked;
        if (input.checked) row.classList.remove('is-unchecked');
        else row.classList.add('is-unchecked');
        updateQuestionCount();
      });

      var wrap = el('span', 'question-text-wrap');
      wrap.appendChild(el('span', 'question-text', rec.text));
      wrap.appendChild(el('span', 'question-source-tag', 'From: ' + rec.tags.join(', ')));

      row.appendChild(input);
      row.appendChild(wrap);
      list.appendChild(row);
    });

    updateQuestionCount();
  }

  function updateSummary(matching, pageInfo) {
    var available = getConditionCountries(state.condition);
    var baseline = getBaseline(state.condition);
    var totalVerified = state.items.length;
    var coveredConds = getCoveredConditionCount();
    var corpusSuffix = totalVerified > 0
      ? (' · ' + totalVerified + ' verified guideline' + (totalVerified === 1 ? '' : 's') + ' across ' + coveredConds + ' condition' + (coveredConds === 1 ? '' : 's') + '.')
      : '.';
    var lead = pageInfo.paginated
      ? ('Showing ' + pageInfo.start + '–' + pageInfo.end + ' of ' + matching.length + ' comparisons for ' + baseline.condition_label)
      : ('Showing ' + matching.length + ' approved comparison' + (matching.length === 1 ? '' : 's') +
        ' for ' + baseline.condition_label +
        ' (' + available.length + ' jurisdiction' + (available.length === 1 ? '' : 's') + ' covered)');
    var parts = [lead + corpusSuffix];
    if (state.droppedCount > 0) {
      parts.push(state.droppedCount + ' record(s) excluded by client safety validation.');
    }
    $('resultSummary').textContent = parts.join(' ');
  }

  function renderAll() {
    syncControlsAndUrl();
    renderScopeAndBaseline();
    var filtered = filterActiveItems();
    var pageInfo = paginateItems(filtered.matching);
    state.activeCards = pageInfo.visible;
    updateSummary(filtered.matching, pageInfo);
    renderComparisonColumn(filtered.matching, pageInfo, filtered.selectedCountries);
    renderClinicianQuestions(pageInfo.visible);
  }

  function buildClinicianWorksheetText() {
    var baseline = getBaseline(state.condition);
    var lines = [
      'Ancestry Health — Clinician Discussion Worksheet (Educational Aid)',
      'Condition: ' + baseline.condition_label,
      'US Reference Baseline: ' + baseline.us_issuer + ' (' + baseline.us_guideline_year + ') — ' + baseline.source_url,
      ''
    ];

    if (state.activeCards.length > 0) {
      lines.push('Compared Country / Cohort Guidelines:');
      state.activeCards.forEach(function (item) {
        lines.push('- ' + countryLabel(item.country_iso) + ' — ' + item.issuer + ' (' + item.guideline_year + '): ' + item.source_url);
      });
      lines.push('');
    }

    var checked = state.activeQuestionRecords.filter(function (rec) {
      return state.checkedQuestions[rec.text] !== false;
    });
    lines.push('Questions to Discuss With My Clinician:');
    checked.forEach(function (rec, idx) {
      lines.push((idx + 1) + '. ' + rec.text);
    });

    var noteText = $('clinicianNotes').value.trim();
    if (noteText) {
      lines.push('');
      lines.push('My Notes:');
      lines.push(noteText);
    }

    lines.push('');
    lines.push('Disclaimer: Educational comparison only — not medical advice, diagnosis, or prescribing guidance. National guidelines apply to their studied jurisdictions and do not replace individual testing or clinical judgment. Accredited clinical-grade (CLIA/CAP) confirmation is required before any medication or medical change; never alter or stop medications based on this worksheet, and non-actionable consumer markers (FTO, APOA2, OPRM1, COMT, SLC6A4, HTR2A, SLC22A1) must not drive diet or prescribing changes.');
    return lines.join('\n');
  }

  function clearStatus() {
    var status = $('actionStatus');
    status.textContent = '';
    status.classList.remove('is-error');
  }

  function setStatus(message, isError) {
    var status = $('actionStatus');
    status.textContent = message;
    if (isError) status.classList.add('is-error');
    else status.classList.remove('is-error');
  }

  function fallbackCopyText(text) {
    var temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.left = '-9999px';
    document.body.appendChild(temp);
    temp.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (ignore) {
      ok = false;
    }
    document.body.removeChild(temp);
    return ok;
  }

  function handleCopyQuestions() {
    var checkedCount = state.activeQuestionRecords.filter(function (rec) {
      return state.checkedQuestions[rec.text] !== false;
    }).length;
    if (checkedCount === 0) {
      setStatus('Select at least one question to copy.', true);
      return;
    }

    var text = buildClinicianWorksheetText();
    $('copyQuestionsBtn').dataset.lastCopied = text;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(function () {
        setStatus('Copied ' + checkedCount + ' clinician discussion question' + (checkedCount === 1 ? '' : 's') + ' to clipboard.', false);
      }, function () {
        if (fallbackCopyText(text)) {
          setStatus('Copied ' + checkedCount + ' clinician discussion question' + (checkedCount === 1 ? '' : 's') + ' to clipboard.', false);
        } else {
          setStatus('Worksheet prepared, but clipboard access was blocked by the browser. Use Print instead.', true);
        }
      });
    } else if (fallbackCopyText(text)) {
      setStatus('Copied ' + checkedCount + ' clinician discussion question' + (checkedCount === 1 ? '' : 's') + ' to clipboard.', false);
    } else {
      setStatus('Worksheet prepared, but clipboard access is unavailable. Use Print instead.', true);
    }
  }

  function handlePrintQuestions() {
    setStatus('Opened browser print dialog for clinician worksheet.', false);
    if (typeof window.print === 'function') {
      window.print();
    }
  }

  function applyInitialParams() {
    var params = new URLSearchParams(window.location.search);
    var cond = params.get('condition');
    if (cond && CONDITION_KEYS.indexOf(cond) !== -1) {
      state.condition = cond;
    }
    var country = params.get('country');
    if (country && /^[A-Z]{2}(?:-[A-Z0-9]{2,8})?$/.test(country)) {
      state.country = country;
    }
    var compare = params.get('compare');
    if (compare && /^[A-Z]{2}(?:-[A-Z0-9]{2,8})?$/.test(compare)) {
      state.compareCountry = compare;
    }
    var lineage = params.get('lineage');
    if (lineage && LINEAGE_KEYS.indexOf(lineage) !== -1) {
      state.lineage = lineage;
    }
    var region = params.get('region');
    if (region && REGION_KEYS.indexOf(region) !== -1) {
      state.region = region;
    }
    var q = params.get('q');
    if (typeof q === 'string' && q.trim()) {
      state.searchQuery = q.trim().slice(0, 120);
    }
  }

  function wireEvents() {
    var searchInput = $('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function (ev) {
        state.searchQuery = String(ev.target.value || '').slice(0, 120);
        resetPagination();
        clearStatus();
        renderAll();
      });
    }
    var regionSelect = $('regionSelect');
    if (regionSelect) {
      regionSelect.addEventListener('change', function (ev) {
        state.region = ev.target.value || 'ALL';
        if (state.region !== 'ALL') {
          if (state.country !== 'ALL' && regionForIso(state.country) !== state.region) {
            state.country = 'ALL';
          }
          if (state.compareCountry && regionForIso(state.compareCountry) !== state.region) {
            state.compareCountry = '';
          }
        }
        resetPagination();
        clearStatus();
        renderAll();
      });
    }
    $('conditionSelect').addEventListener('change', function (ev) {
      setCondition(ev.target.value);
    });
    $('countrySelect').addEventListener('change', function (ev) {
      state.country = ev.target.value || 'ALL';
      resetPagination();
      clearStatus();
      renderAll();
    });
    $('compareCountrySelect').addEventListener('change', function (ev) {
      state.compareCountry = ev.target.value || '';
      resetPagination();
      clearStatus();
      renderAll();
    });
    $('lineageFilter').addEventListener('change', function (ev) {
      state.lineage = ev.target.value || 'ALL';
      resetPagination();
      clearStatus();
      renderAll();
    });
    var densityBtn = $('densityToggleBtn');
    if (densityBtn) {
      densityBtn.addEventListener('click', function () {
        state.compact = !state.compact;
        syncControlsAndUrl();
      });
    }
    $('resetFiltersBtn').addEventListener('click', function () {
      state.condition = 'diabetes';
      state.country = 'ALL';
      state.compareCountry = '';
      state.lineage = 'ALL';
      state.region = 'ALL';
      state.searchQuery = '';
      resetPagination();
      clearStatus();
      renderAll();
    });
    var toggleExpandBtn = $('toggleQuestionsExpandBtn');
    if (toggleExpandBtn) {
      toggleExpandBtn.addEventListener('click', function () {
        state.questionsExpanded = !state.questionsExpanded;
        syncQuestionScaleControls(state.activeQuestionRecords.length, state.activeCards.length);
      });
    }
    $('selectAllQuestionsBtn').addEventListener('click', function () {
      state.activeQuestionRecords.forEach(function (rec) {
        state.checkedQuestions[rec.text] = true;
      });
      renderClinicianQuestions(state.activeCards);
      clearStatus();
    });
    $('clearAllQuestionsBtn').addEventListener('click', function () {
      state.activeQuestionRecords.forEach(function (rec) {
        state.checkedQuestions[rec.text] = false;
      });
      renderClinicianQuestions(state.activeCards);
      clearStatus();
    });
    $('copyQuestionsBtn').addEventListener('click', handleCopyQuestions);
    $('printQuestionsBtn').addEventListener('click', handlePrintQuestions);
  }

  function showLoadError(message) {
    var box = $('loadError');
    box.textContent = message;
    box.hidden = false;
    $('resultSummary').textContent = 'Unable to load guideline dataset.';
    clearNode($('countryCardsContainer'));
  }

  function resolveDataUrl() {
    var defaultUrl = '../data/country-guidelines.json';
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('data');
    if (requested && isSafeRelativeDataUrl(requested)) {
      return requested;
    }
    return defaultUrl;
  }

  function ingestBundle(bundle) {
    if (!bundle || typeof bundle !== 'object' || bundle.pillar !== 'bridge' || bundle.approval_status !== 'APPROVED_SCOPED' || !Array.isArray(bundle.items)) {
      showLoadError('Guideline dataset failed client safety verification (expected approved bridge bundle).');
      return;
    }

    state.usBaselines = (bundle.us_baselines && typeof bundle.us_baselines === 'object') ? bundle.us_baselines : {};
    state.items = [];
    state.droppedCount = 0;

    bundle.items.forEach(function (item) {
      if (validateItem(item)) {
        state.items.push(item);
      } else {
        state.droppedCount++;
      }
    });

    buildConditionControls();
    buildRegionSelect();
    buildCountrySelects();
    renderAll();
  }

  function init() {
    var jsNotice = $('jsNotice');
    if (jsNotice) jsNotice.hidden = true;

    applyInitialParams();
    buildConditionControls();
    wireEvents();
    renderScopeAndBaseline();

    var dataUrl = resolveDataUrl();
    if (typeof window.fetch !== 'function') {
      showLoadError('This browser does not support loading the local guideline dataset.');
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
        showLoadError('Could not load the approved guideline dataset (' + (err && err.message ? err.message : 'network error') + '). If viewing locally as a file:// URL, serve the site over HTTP or open the live GitHub Pages URL.');
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
