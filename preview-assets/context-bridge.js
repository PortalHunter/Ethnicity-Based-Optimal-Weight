/* Ancestry Health — Read-Only Guideline Bridge & World Atlas Context Panel
   Classic browser IIFE (zero dependencies, zero external runtime fetches, XSS-safe DOM rendering).
   Fail-closed: renders ONLY records with approval_status === 'APPROVED_SCOPED'. */
(function () {
  'use strict';

  var APPROVED_STATUS = 'APPROVED_SCOPED';
  var GUIDELINES_URL = './data/country-guidelines.json';
  var SUBGROUP_NOTES_URL = './data/subgroup-notes.json';
  var ATLAS_SCRIPT_URL = './atlas/data.js';

  var CONDITION_TO_GUIDELINE = {
    diabetes: 'diabetes',
    hypertension: 'hypertension',
    high_chol: 'dyslipidemia',
    gout: 'gout',
    lactose: 'lactose',
    celiac: 'celiac',
    hemochromatosis: 'hemochromatosis'
  };

  var CONDITION_TO_ATLAS = {
    diabetes: 'diabetes',
    hypertension: 'hypertension',
    high_chol: 'high_chol',
    dyslipidemia: 'high_chol',
    gout: 'gout',
    lactose: 'lactose',
    celiac: 'celiac',
    hemochromatosis: 'hemochromatosis'
  };

  var CONDITION_LABELS = {
    diabetes: 'Type 2 diabetes & screening',
    hypertension: 'Hypertension (high blood pressure)',
    dyslipidemia: 'Dyslipidemia / high cholesterol',
    high_chol: 'Dyslipidemia / high cholesterol',
    gout: 'Gout & hyperuricemia',
    lactose: 'Lactose intolerance & lactase persistence',
    celiac: 'Celiac disease',
    hemochromatosis: 'Hemochromatosis & iron overload'
  };

  var COUNTRY_LABELS = {
    AE: 'United Arab Emirates',
    AG: 'Antigua & Barbuda',
    AL: 'Albania',
    AM: 'Armenia',
    AO: 'Angola',
    AR: 'Argentina',
    AT: 'Austria',
    AU: 'Australia',
    AW: 'Aruba',
    AZ: 'Azerbaijan',
    BA: 'Bosnia and Herzegovina',
    BB: 'Barbados',
    BD: 'Bangladesh',
    BE: 'Belgium',
    BF: 'Burkina Faso',
    BG: 'Bulgaria',
    BH: 'Bahrain',
    BJ: 'Benin',
    BN: 'Brunei',
    BO: 'Bolivia',
    BR: 'Brazil',
    BS: 'Bahamas',
    BT: 'Bhutan',
    BW: 'Botswana',
    BY: 'Belarus',
    BZ: 'Belize',
    CA: 'Canada',
    'CA-BC': 'Canada — British Columbia',
    'CA-ON': 'Canada — Ontario',
    'CA-QC': 'Canada — Québec',
    CD: 'Democratic Republic of the Congo',
    CG: 'Congo - Brazzaville',
    CH: 'Switzerland',
    CI: 'Côte d’Ivoire',
    CL: 'Chile',
    CM: 'Cameroon',
    CN: 'China',
    CO: 'Colombia',
    CR: 'Costa Rica',
    CU: 'Cuba',
    CV: 'Cape Verde',
    CW: 'Curaçao',
    CY: 'Cyprus',
    CZ: 'Czechia',
    DE: 'Germany',
    DK: 'Denmark',
    DM: 'Dominica',
    DO: 'Dominican Republic',
    DZ: 'Algeria',
    EC: 'Ecuador',
    EE: 'Estonia',
    EG: 'Egypt',
    ES: 'Spain',
    ET: 'Ethiopia',
    EU: 'European Union / Europe',
    FI: 'Finland',
    FJ: 'Fiji',
    FR: 'France',
    GA: 'Gabon',
    GB: 'United Kingdom',
    'GB-ENG': 'United Kingdom — England',
    'GB-NIR': 'United Kingdom — Northern Ireland',
    'GB-SCT': 'United Kingdom — Scotland',
    'GB-WLS': 'United Kingdom — Wales',
    GD: 'Grenada',
    GE: 'Georgia',
    GH: 'Ghana',
    GL: 'Greenland',
    GM: 'Gambia',
    GR: 'Greece',
    GT: 'Guatemala',
    GY: 'Guyana',
    HK: 'Hong Kong SAR',
    HN: 'Honduras',
    HR: 'Croatia',
    HT: 'Haiti',
    HU: 'Hungary',
    ID: 'Indonesia',
    IE: 'Ireland',
    IL: 'Israel',
    IN: 'India',
    IQ: 'Iraq',
    IR: 'Iran',
    IS: 'Iceland',
    IT: 'Italy',
    JM: 'Jamaica',
    JO: 'Jordan',
    JP: 'Japan',
    KE: 'Kenya',
    KG: 'Kyrgyzstan',
    KH: 'Cambodia',
    KN: 'St. Kitts & Nevis',
    KR: 'South Korea',
    KW: 'Kuwait',
    KZ: 'Kazakhstan',
    LA: 'Laos',
    LB: 'Lebanon',
    LC: 'Saint Lucia',
    LK: 'Sri Lanka',
    LR: 'Liberia',
    LS: 'Lesotho',
    LT: 'Lithuania',
    LU: 'Luxembourg',
    LV: 'Latvia',
    LY: 'Libya',
    MA: 'Morocco',
    MD: 'Moldova',
    ME: 'Montenegro',
    MG: 'Madagascar',
    MH: 'Marshall Islands',
    MK: 'North Macedonia',
    ML: 'Mali',
    MN: 'Mongolia',
    MO: 'Macao SAR China',
    MT: 'Malta',
    MU: 'Mauritius',
    MV: 'Maldives',
    MW: 'Malawi',
    MX: 'Mexico',
    MY: 'Malaysia',
    MZ: 'Mozambique',
    NA: 'Namibia',
    NE: 'Niger',
    NG: 'Nigeria',
    NI: 'Nicaragua',
    NL: 'Netherlands',
    NO: 'Norway',
    NP: 'Nepal',
    NZ: 'New Zealand',
    OM: 'Oman',
    PA: 'Panama',
    PE: 'Peru',
    PG: 'Papua New Guinea',
    PH: 'Philippines',
    PK: 'Pakistan',
    PL: 'Poland',
    PR: 'Puerto Rico',
    PS: 'Palestine',
    PT: 'Portugal',
    PW: 'Palau',
    PY: 'Paraguay',
    QA: 'Qatar',
    RO: 'Romania',
    RS: 'Serbia',
    RW: 'Rwanda',
    SA: 'Saudi Arabia',
    SB: 'Solomon Islands',
    SC: 'Seychelles',
    SD: 'Sudan',
    SE: 'Sweden',
    SG: 'Singapore',
    SI: 'Slovenia',
    SK: 'Slovakia',
    SL: 'Sierra Leone',
    SN: 'Senegal',
    SR: 'Suriname',
    SV: 'El Salvador',
    SZ: 'Eswatini',
    TG: 'Togo',
    TH: 'Thailand',
    TJ: 'Tajikistan',
    TL: 'Timor-Leste',
    TN: 'Tunisia',
    TO: 'Tonga',
    TR: 'Türkiye',
    TT: 'Trinidad and Tobago',
    TW: 'Taiwan',
    TZ: 'Tanzania',
    UA: 'Ukraine',
    UG: 'Uganda',
    UK: 'United Kingdom',
    US: 'United States',
    UY: 'Uruguay',
    UZ: 'Uzbekistan',
    VC: 'St. Vincent & Grenadines',
    VE: 'Venezuela',
    VN: 'Vietnam',
    VU: 'Vanuatu',
    WS: 'Samoa',
    YE: 'Yemen',
    ZA: 'South Africa',
    ZM: 'Zambia',
    ZW: 'Zimbabwe'
  };

  var ANCESTRY_TO_COUNTRIES = {
    ea_korea: ['KR'],
    ea_japan: ['JP'],
    ea_china: ['CN', 'TW', 'HK', 'MO'],
    ea_other: ['MN', 'KZ', 'UZ', 'TW', 'CN', 'JP', 'KR', 'TJ', 'KG'],
    east_asian: ['KR', 'JP', 'CN', 'TW', 'HK', 'MO'],
    sa_india: ['IN'],
    sa_pakistan: ['PK'],
    sa_bangladesh: ['BD'],
    sa_srilanka: ['LK'],
    sa_nepal: ['NP'],
    sa_other: ['IN', 'PK', 'BD', 'LK', 'NP', 'BT', 'MV'],
    south_asian: ['IN', 'PK', 'BD', 'LK', 'NP', 'BT', 'MV'],
    sea_philippines: ['PH'],
    sea_vietnam: ['VN'],
    sea_thai: ['TH'],
    sea_cambodia: ['KH'],
    sea_lao: ['LA'],
    sea_indomalay: ['ID', 'MY', 'SG', 'BN'],
    sea_other: ['SG', 'MY', 'ID', 'TH', 'VN', 'PH', 'TL'],
    se_asian: ['PH', 'VN', 'TH', 'MY', 'SG', 'ID', 'TL'],
    mixed_asian: ['KR', 'JP', 'CN', 'IN', 'PH', 'SG', 'MY', 'TH', 'VN', 'KZ', 'MN'],
    af_west: ['GH', 'NG', 'SN', 'CI', 'CM', 'BF', 'GM', 'ML', 'NE', 'BJ', 'CV', 'LR', 'SL', 'TG'],
    af_central: ['CD', 'CG', 'CM', 'GA', 'AO'],
    af_east: ['KE', 'ET', 'UG', 'TZ', 'RW', 'SD', 'MU', 'MG', 'MW', 'MZ', 'SC'],
    af_south: ['ZA', 'BW', 'NA', 'ZW', 'ZM', 'MU', 'LS', 'SZ', 'MG', 'MW', 'MZ'],
    af_american: ['US'],
    af_caribbean: ['JM', 'TT', 'BB', 'HT', 'GB', 'BS', 'BZ', 'DM', 'GY', 'LC', 'SR', 'AG', 'AW', 'CW', 'GD', 'KN', 'VC'],
    african: ['ZA', 'KE', 'GH', 'NG', 'ET', 'UG', 'TZ', 'RW', 'SN', 'BW', 'SD', 'MU', 'US', 'BF', 'GM', 'ML', 'NE', 'LS', 'SZ', 'MG', 'MW', 'MZ'],
    me_gulf: ['SA', 'AE', 'QA', 'KW', 'BH', 'OM', 'YE'],
    me_levant: ['JO', 'LB', 'PS', 'SY', 'IQ', 'IL'],
    me_iran: ['IR'],
    me_turkey: ['TR'],
    me_armenia: ['AM', 'GE', 'AZ', 'KZ', 'TJ', 'KG'],
    me_northafrica: ['EG', 'MA', 'DZ', 'TN', 'SD', 'LY'],
    middle_eastern: ['SA', 'EG', 'IR', 'TR', 'MA', 'AE', 'JO', 'LB', 'PS', 'YE'],
    eu_finn: ['FI', 'EU'],
    eu_balkan: ['AL', 'HR', 'RS', 'SI', 'MK', 'BG', 'GR', 'EU', 'BA', 'ME'],
    eu_scandi: ['SE', 'NO', 'DK', 'IS', 'FI', 'EU'],
    eu_brit: ['GB', 'IE', 'EU'],
    eu_west: ['DE', 'FR', 'NL', 'BE', 'AT', 'CH', 'EU', 'LU'],
    eu_east: ['PL', 'CZ', 'SK', 'HU', 'RO', 'UA', 'EE', 'LT', 'MD', 'EU', 'LV', 'BY'],
    eu_medit: ['ES', 'IT', 'PT', 'GR', 'CY', 'EU', 'MT'],
    european: ['EU', 'GB', 'DE', 'FR', 'ES', 'IT', 'PT', 'PL', 'SE', 'FI', 'AL', 'HR', 'RS', 'SI', 'EE', 'LT', 'BA', 'LU', 'LV', 'MT'],
    pi_maori: ['NZ'],
    pi_samoa: ['WS', 'NZ'],
    pi_tonga: ['TO', 'NZ', 'WS'],
    pi_fiji: ['FJ', 'NZ', 'AU'],
    pi_hawaii: ['US', 'NZ'],
    pi_chamorro: ['GU', 'US'],
    pi_marshall: ['MH', 'FM', 'PW', 'US'],
    pi_other: ['NZ', 'WS', 'FJ', 'TO', 'AU', 'PG', 'SB', 'VU'],
    pacific: ['NZ', 'WS', 'AU', 'FJ', 'TO', 'PG', 'SB', 'VU'],
    au_aboriginal: ['AU'],
    au_torres: ['AU'],
    australian_indigenous: ['AU'],
    lat_mexico: ['MX'],
    lat_puerto: ['PR', 'US'],
    lat_cuba: ['CU'],
    lat_dominican: ['DO'],
    lat_central: ['GT', 'HN', 'SV', 'NI', 'CR', 'PA', 'MX', 'BZ'],
    lat_south: ['BR', 'AR', 'CL', 'CO', 'PE', 'EC', 'UY', 'PY', 'BO', 'GY', 'SR', 'VE'],
    lat_other: ['MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'UY', 'PY', 'EC', 'BS', 'AW', 'CW'],
    hispanic: ['MX', 'BR', 'AR', 'CL', 'CO', 'PE', 'CU', 'DO', 'CR', 'UY', 'PY', 'EC', 'VE'],
    ind_us: ['US'],
    ind_firstnations: ['CA', 'CA-BC'],
    ind_greenland: ['GL', 'DK'],
    ind_caninuit: ['CA', 'CA-BC'],
    ind_inupiat: ['US'],
    ind_alaska: ['US'],
    ind_meso: ['MX', 'GT'],
    ind_andean: ['PE', 'BO', 'EC', 'CL'],
    ind_south: ['BR', 'AR', 'CL', 'CO', 'PE', 'PY', 'BO', 'EC'],
    native_american: ['US', 'CA', 'CA-BC', 'MX', 'PE', 'BR']
  };

  var HERITAGE_TO_COUNTRIES = {
    finnish: ['FI', 'EU'],
    frenchcanadian: ['CA-QC', 'CA-BC', 'CA', 'FR'],
    ashkenazi: ['IL', 'US', 'EU'],
    sephardic: ['IL', 'ES', 'PT', 'MA', 'TR']
  };

  var regionDisplayNames = null;
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
      regionDisplayNames = new Intl.DisplayNames(['en'], { type: 'region' });
    }
  } catch (ignore) {
    regionDisplayNames = null;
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
          return subPart ? (resolved + ' — ' + subPart) : resolved;
        }
      } catch (ignore) {
        // fall through to ISO code
      }
    }
    return String(iso || '');
  }

  var ATLAS_PRIORITY_TYPES = {
    government_authority: 0,
    public_health_institute: 1,
    specialist_society_or_organization: 2
  };

  var guidelinesPromise = null;
  var subgroupNotesPromise = null;
  var atlasPromise = null;
  var lastRenderSeq = 0;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function safeHttpsUrl(url) {
    if (typeof url !== 'string') return '';
    var trimmed = url.trim();
    if (!trimmed || /[\s\u0000-\u001f\u007f]/.test(trimmed)) return '';
    try {
      var parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:') return '';
      if (parsed.username || parsed.password) return '';
      var host = (parsed.hostname || '').toLowerCase();
      if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return '';
      return trimmed;
    } catch (ignore) {
      return '';
    }
  }

  function canSameOriginFetch() {
    if (typeof window === 'undefined' || !window.location) return false;
    return window.location.protocol === 'http:' || window.location.protocol === 'https:';
  }

  function filterApprovedGuidelines(items) {
    if (!Array.isArray(items)) return [];
    return items.filter(function (item) {
      return item && typeof item === 'object' && item.approval_status === APPROVED_STATUS;
    });
  }

  function normalizePayload(payload) {
    if (!payload || typeof payload !== 'object') return [];
    if (payload.approval_policy && payload.approval_policy !== 'APPROVED_SCOPED_ONLY') return [];
    if (payload.approval_status && payload.approval_status !== APPROVED_STATUS) return [];
    return filterApprovedGuidelines(payload.items);
  }

  function loadGuidelines() {
    if (guidelinesPromise) return guidelinesPromise;
    if (Array.isArray(globalThis.AncestryGuidelinesOverride)) {
      guidelinesPromise = Promise.resolve(filterApprovedGuidelines(globalThis.AncestryGuidelinesOverride));
      return guidelinesPromise;
    }
    if (globalThis.AncestryGuidelinesPayload) {
      guidelinesPromise = Promise.resolve(normalizePayload(globalThis.AncestryGuidelinesPayload));
      return guidelinesPromise;
    }
    if (!canSameOriginFetch() || typeof fetch !== 'function') {
      guidelinesPromise = Promise.resolve([]);
      return guidelinesPromise;
    }
    guidelinesPromise = fetch(GUIDELINES_URL, { credentials: 'same-origin' })
      .then(function (res) {
        if (!res || !res.ok) return [];
        return res.json().then(normalizePayload);
      })
      .catch(function () {
        return [];
      });
    return guidelinesPromise;
  }

  function loadAtlasData() {
    if (globalThis.AtlasData && Array.isArray(globalThis.AtlasData.areas)) {
      return Promise.resolve(globalThis.AtlasData);
    }
    if (atlasPromise) return atlasPromise;
    if (!canSameOriginFetch() || typeof document === 'undefined') {
      atlasPromise = Promise.resolve(null);
      return atlasPromise;
    }
    atlasPromise = new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = ATLAS_SCRIPT_URL;
      script.async = true;
      script.onload = function () {
        resolve(globalThis.AtlasData && Array.isArray(globalThis.AtlasData.areas) ? globalThis.AtlasData : null);
      };
      script.onerror = function () {
        resolve(null);
      };
      document.head.appendChild(script);
    });
    return atlasPromise;
  }

  function getSelectedCountries(values, heritageProfile) {
    var seen = {};
    var out = [];
    function add(iso) {
      if (iso && !seen[iso]) {
        seen[iso] = true;
        out.push(iso);
      }
    }
    var list = values && Array.isArray(values.ancestries) ? values.ancestries : [];
    for (var i = 0; i < list.length; i++) {
      var key = list[i] && list[i].key;
      var mapped = key && ANCESTRY_TO_COUNTRIES[key];
      if (mapped) {
        for (var j = 0; j < mapped.length; j++) add(mapped[j]);
      }
    }
    if (heritageProfile && HERITAGE_TO_COUNTRIES[heritageProfile]) {
      var h = HERITAGE_TO_COUNTRIES[heritageProfile];
      for (var k = 0; k < h.length; k++) add(h[k]);
    }
    return out;
  }

  function getSelectedConditions(values) {
    var seen = {};
    var out = [];
    var raw = values && Array.isArray(values.conditions) ? values.conditions : [];
    for (var i = 0; i < raw.length; i++) {
      var mapped = CONDITION_TO_GUIDELINE[raw[i]] || '';
      if (mapped && !seen[mapped]) {
        seen[mapped] = true;
        out.push(mapped);
      }
    }
    return out;
  }

  function matchGuidelines(items, countries, conditions) {
    var approved = filterApprovedGuidelines(items);
    if (!approved.length) return [];
    var countryRank = {};
    var condSet = {};
    for (var i = 0; i < countries.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(countryRank, countries[i])) {
        countryRank[countries[i]] = i;
      }
      var baseIso = String(countries[i] || '').split('-')[0];
      if (baseIso && !Object.prototype.hasOwnProperty.call(countryRank, baseIso)) {
        countryRank[baseIso] = i + 0.5;
      }
    }
    for (var j = 0; j < conditions.length; j++) condSet[conditions[j]] = true;

    var hasCountries = countries.length > 0;
    var hasConds = conditions.length > 0;
    if (!hasCountries && !hasConds) return [];

    function itemCountryRank(it) {
      var iso = String(it.country_iso || '');
      if (Object.prototype.hasOwnProperty.call(countryRank, iso)) return countryRank[iso];
      var base = iso.split('-')[0];
      if (base && Object.prototype.hasOwnProperty.call(countryRank, base)) return countryRank[base] + 0.25;
      return -1;
    }

    var exact = [];
    var countryOnly = [];
    var condOnly = [];

    for (var k = 0; k < approved.length; k++) {
      var it = approved[k];
      var rank = hasCountries ? itemCountryRank(it) : -1;
      var cMatch = rank >= 0;
      var dMatch = hasConds && !!condSet[it.condition];
      if (cMatch && dMatch) exact.push({ item: it, rank: rank, idx: k });
      else if (cMatch) countryOnly.push({ item: it, rank: rank, idx: k });
      else if (dMatch && !hasCountries) condOnly.push({ item: it, rank: 0, idx: k });
    }

    function sortRanked(list) {
      list.sort(function (a, b) {
        if (a.rank !== b.rank) return a.rank - b.rank;
        var aSeed = String(a.item.export_id || '').indexOf('SEED-BRIDGE-') === 0 ? 0 : 1;
        var bSeed = String(b.item.export_id || '').indexOf('SEED-BRIDGE-') === 0 ? 0 : 1;
        if (aSeed !== bSeed) return aSeed - bSeed;
        return a.idx - b.idx;
      });
      return list.map(function (entry) { return entry.item; });
    }

    if (exact.length) return sortRanked(exact).slice(0, 6);
    if (countryOnly.length) return sortRanked(countryOnly).slice(0, 6);
    return sortRanked(condOnly).slice(0, 4);
  }

  function matchAtlasAuthorities(atlasData, countries, conditions) {
    if (!atlasData || !Array.isArray(atlasData.areas) || !Array.isArray(atlasData.institutions)) return [];
    var isoSet = {};
    for (var i = 0; i < countries.length; i++) {
      var rawIso = countries[i];
      if (rawIso && rawIso !== 'EU') {
        isoSet[rawIso] = true;
        var baseIso = String(rawIso).split('-')[0];
        if (baseIso && baseIso !== 'EU') isoSet[baseIso] = true;
      }
    }
    var areaByCode = {};
    for (var a = 0; a < atlasData.areas.length; a++) {
      var area = atlasData.areas[a];
      if (area && isoSet[area.iso]) areaByCode[String(area.code)] = area;
    }
    var matchedCodes = Object.keys(areaByCode);
    if (!matchedCodes.length) return [];

    var atlasConds = {};
    for (var c = 0; c < conditions.length; c++) {
      var mapped = CONDITION_TO_ATLAS[conditions[c]];
      if (mapped) atlasConds[mapped] = true;
    }
    var typeLabels = atlasData.types || {};
    var results = [];
    var seen = {};

    for (var idx = 0; idx < atlasData.institutions.length; idx++) {
      var inst = atlasData.institutions[idx];
      if (!inst || !ATLAS_PRIORITY_TYPES.hasOwnProperty(inst.type)) continue;
      if (seen[inst.id]) continue;
      var places = Array.isArray(inst.places) ? inst.places : [];
      var hitArea = null;
      for (var p = 0; p < places.length; p++) {
        var code = String(places[p] && places[p].code);
        if (areaByCode[code]) {
          hitArea = areaByCode[code];
          break;
        }
      }
      if (!hitArea) continue;
      var instConds = inst.conditions && typeof inst.conditions === 'object' ? Object.keys(inst.conditions) : [];
      var condHits = instConds.filter(function (ck) { return !!atlasConds[ck]; });
      if (inst.type === 'specialist_society_or_organization' && Object.keys(atlasConds).length > 0 && !condHits.length) {
        continue;
      }
      seen[inst.id] = true;
      results.push({
        id: inst.id,
        name: inst.name,
        local: inst.local || '',
        typeLabel: typeLabels[inst.type] || inst.type,
        countryName: hitArea.name,
        iso: hitArea.iso,
        priority: ATLAS_PRIORITY_TYPES[inst.type],
        condMatch: condHits.length > 0,
        source: safeHttpsUrl(inst.source)
      });
    }

    results.sort(function (x, y) {
      if (x.condMatch !== y.condMatch) return x.condMatch ? -1 : 1;
      if (x.priority !== y.priority) return x.priority - y.priority;
      return String(x.name).localeCompare(String(y.name), 'en', { sensitivity: 'base' });
    });

    return results.slice(0, 6);
  }

  function loadSubgroupNotes() {
    if (subgroupNotesPromise) return subgroupNotesPromise;
    if (globalThis.AncestrySubgroupNotesOverride && typeof globalThis.AncestrySubgroupNotesOverride === 'object') {
      subgroupNotesPromise = Promise.resolve(globalThis.AncestrySubgroupNotesOverride);
      return subgroupNotesPromise;
    }
    if (!canSameOriginFetch() || typeof fetch !== 'function') {
      subgroupNotesPromise = Promise.resolve(null);
      return subgroupNotesPromise;
    }
    subgroupNotesPromise = fetch(SUBGROUP_NOTES_URL, { credentials: 'same-origin' })
      .then(function (res) {
        if (!res || !res.ok) return null;
        return res.json().then(function (payload) {
          return payload && typeof payload === 'object' && payload.subgroups && typeof payload.subgroups === 'object'
            ? payload.subgroups
            : null;
        });
      })
      .catch(function () {
        return null;
      });
    return subgroupNotesPromise;
  }

  function matchSubgroupNotes(notesMap, values) {
    if (!notesMap || typeof notesMap !== 'object') return [];
    var list = values && Array.isArray(values.ancestries) ? values.ancestries : [];
    var seen = {};
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var key = list[i] && list[i].key;
      if (!key || seen[key] || !notesMap[key]) continue;
      seen[key] = true;
      out.push(notesMap[key]);
    }
    return out;
  }

  function renderSubgroupNotesHtml(matchedNotes) {
    if (!matchedNotes || !matchedNotes.length) return '';
    var html = '<div class="subgroup-notes-block" id="subgroupNotesBlock">' +
      '<h4>Selected subgroup evidence status &amp; notes <small>(display-only · does not alter weight calculations)</small></h4>';
    for (var i = 0; i < matchedNotes.length; i++) {
      var n = matchedNotes[i];
      var isGap = n.basis_status === 'evidence_gap';
      var pillClass = isGap ? 'subgroup-pill subgroup-pill-gap' : 'subgroup-pill subgroup-pill-cited';
      var pillText = isGap ? 'Evidence gap' : 'Cited context';
      html += '<article class="subgroup-note-card" data-subgroup-key="' + esc(n.key) + '" data-basis-status="' + esc(n.basis_status) + '">' +
        '<div class="subgroup-note-head">' +
        '<span class="' + pillClass + '">' + pillText + '</span>' +
        '<strong>' + esc(n.label) + '</strong>' +
        '</div>' +
        '<p>' + esc(n.summary) + '</p>' +
        (n.gap_note ? '<p class="subgroup-note-gap"><strong>Scope / limit:</strong> ' + esc(n.gap_note) + '</p>' : '');
      var srcs = Array.isArray(n.sources) ? n.sources : [];
      if (srcs.length) {
        var links = [];
        for (var s = 0; s < srcs.length; s++) {
          var u = safeHttpsUrl(srcs[s] && srcs[s].url);
          if (u) {
            links.push('<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(srcs[s].title || 'Source') + '</a>');
          }
        }
        if (links.length) {
          html += '<p class="subgroup-note-sources"><strong>Sources:</strong> ' + links.join(' · ') + '</p>';
        }
      }
      html += '</article>';
    }
    html += '</div>';
    return html;
  }

  function buildGlobeLaunchUrl(atlasData, matchedAuthorities, countries, conditions, basePath) {
    var params = new URLSearchParams();
    params.set('boot', '1');

    var focus = '';
    if (Array.isArray(matchedAuthorities) && matchedAuthorities.length > 0) {
      var mappedAuthority = matchedAuthorities.find(function (a) {
        return a && typeof a.id === 'string' && a.id.trim().indexOf('A:') === 0;
      });
      if (mappedAuthority) {
        focus = mappedAuthority.id.trim();
      }
    }
    if (!focus && Array.isArray(countries) && countries.length > 0) {
      var iso = countries[0];
      if (iso === 'EU') {
        focus = 'D:EC';
      } else if (iso && atlasData && Array.isArray(atlasData.areas)) {
        var baseFocusIso = String(iso).split('-')[0];
        for (var i = 0; i < atlasData.areas.length; i++) {
          var area = atlasData.areas[i];
          if (area && (area.iso === iso || area.iso === baseFocusIso) && area.code != null && String(area.code).trim()) {
            focus = 'm49:' + String(area.code).trim();
            break;
          }
        }
      }
    }

    var cond = '';
    if (Array.isArray(conditions) && conditions.length > 0 && typeof conditions[0] === 'string') {
      cond = conditions[0].trim();
    }

    if (focus) params.set('focus', focus);
    if (cond) params.set('condition', cond);

    return (basePath || './atlas/') + '?' + params.toString();
  }

  function updateTopGlobeCta(url) {
    if (typeof document === 'undefined') return;
    var cta = document.getElementById('launchGlobeTopCta');
    if (cta) cta.setAttribute('href', url || './atlas/?boot=1');
  }

  function renderPanel(panel, matchedGuidelines, matchedAuthorities, matchedSubgroupNotes, countries, conditions, hasLoaded, atlasData) {
    var globeUrl = buildGlobeLaunchUrl(atlasData, matchedAuthorities, countries, conditions, './atlas/');
    updateTopGlobeCta(globeUrl);

    var html = '<div class="context-bridge-head">' +
      '<p class="eyebrow">Clinical context · Approved scoped comparisons</p>' +
      '<h3 id="homelandGuidelinesTitle">Homeland Clinical Guidelines &amp; Local Authorities for Your Selections</h3>' +
      '<p class="context-bridge-note">Educational comparisons between US clinical screening defaults and approved homeland guidelines (<code>APPROVED_SCOPED</code> only). These are separate from the exploratory frame heuristic above and do not constitute a diagnosis or individualized medical order.</p>' +
      '</div>';

    html += renderSubgroupNotesHtml(matchedSubgroupNotes);

    if (matchedGuidelines.length) {
      html += '<div class="bridge-card-grid">';
      for (var i = 0; i < matchedGuidelines.length; i++) {
        var g = matchedGuidelines[i];
        var condTitle = CONDITION_LABELS[g.condition] || g.condition;
        var countryName = countryLabel(g.country_iso);
        var srcUrl = safeHttpsUrl(g.source_url);
        var questions = Array.isArray(g.clinician_questions) ? g.clinician_questions : [];

        html += '<article class="bridge-card" data-export-id="' + esc(g.export_id) + '" data-approval-status="' + esc(g.approval_status) + '">' +
          '<div class="bridge-card-top">' +
          '<span class="bridge-pill bridge-pill-approved">' + esc(g.approval_status) + '</span>' +
          '<span class="bridge-meta">' + esc(countryName) + ' · ' + esc(condTitle) + '</span>' +
          '</div>' +
          '<h4>' + esc(g.issuer) + ' (' + esc(g.guideline_year) + ')</h4>' +
          '<div class="bridge-compare">' +
          '<div><strong>US baseline:</strong> ' + esc(g.us_baseline_value) + '</div>' +
          '<div><strong>' + esc(countryName) + ' guidance:</strong> ' + esc(g.country_value) + '</div>' +
          '</div>' +
          '<div class="bridge-why"><strong>Why they differ:</strong> ' + esc(g.difference_summary) + ' ' + esc(g.biological_or_method_rationale) + '</div>';

        if (questions.length) {
          html += '<div class="bridge-questions"><strong>Questions for your clinician:</strong><ul>';
          for (var q = 0; q < questions.length; q++) {
            html += '<li>' + esc(questions[q]) + '</li>';
          }
          html += '</ul></div>';
        }

        html += '<p class="bridge-scope">' + esc(g.scope_note) +
          (srcUrl ? ' <a href="' + esc(srcUrl) + '" target="_blank" rel="noopener noreferrer">Source</a>' : '') +
          '</p></article>';
      }
      html += '</div>';
    } else if (hasLoaded) {
      html += '<p class="context-bridge-empty">No scoped homeland guideline comparison currently matches this exact ancestry and condition combination. ' +
        (countries.length || conditions.length ? 'Only human-reviewed <code>APPROVED_SCOPED</code> comparisons are displayed here.' : 'Select a specific region or health condition to surface scoped comparisons.') +
        '</p>';
    }

    if (matchedAuthorities.length) {
      html += '<div class="atlas-authority-block"><h4>National health authorities &amp; specialist societies</h4><ul class="atlas-authority-list">';
      for (var a = 0; a < matchedAuthorities.length; a++) {
        var auth = matchedAuthorities[a];
        html += '<li><strong>' + esc(auth.name) + '</strong>' +
          (auth.local ? ' <span class="atlas-local">(' + esc(auth.local) + ')</span>' : '') +
          ' · <span class="atlas-meta">' + esc(auth.countryName) + ' — ' + esc(auth.typeLabel) + '</span>' +
          (auth.source ? ' · <a href="' + esc(auth.source) + '" target="_blank" rel="noopener noreferrer">Official source</a>' : '') +
          '</li>';
      }
      html += '</ul></div>';
    }

    html += '<div class="context-bridge-cta no-print">' +
      '<a class="atlas-launch-cta" href="' + esc(globeUrl) + '">Launch Interconnected Agency Globe</a>' +
      '</div>';

    html += '<p class="context-bridge-links">Explore full directories: <a href="./bridge/">Guideline Bridge</a> · <a href="./atlas/">World Atlas of Health Authorities</a> · <a href="./folklore/">Folklore</a></p>';

    panel.innerHTML = html;
    panel.hidden = false;
  }

  function clear() {
    var panel = document.getElementById('homelandGuidelinesPanel');
    if (panel) {
      panel.innerHTML = '';
      panel.hidden = true;
    }
    updateTopGlobeCta('./atlas/?boot=1');
  }

  function update(values, calcResult, heritageProfile) {
    var panel = document.getElementById('homelandGuidelinesPanel');
    if (!panel) return Promise.resolve();
    if (calcResult && calcResult.noRange === 'pregnancy') {
      clear();
      return Promise.resolve();
    }

    var seq = ++lastRenderSeq;
    var countries = getSelectedCountries(values, heritageProfile);
    var conditions = getSelectedConditions(values);

    return Promise.all([loadGuidelines(), loadAtlasData(), loadSubgroupNotes()])
      .then(function (loaded) {
        if (seq !== lastRenderSeq) return;
        var approvedItems = loaded[0];
        var atlasData = loaded[1];
        var subgroupNotesMap = loaded[2];
        var matchedG = matchGuidelines(approvedItems, countries, conditions);
        var matchedA = matchAtlasAuthorities(atlasData, countries, conditions);
        var matchedN = matchSubgroupNotes(subgroupNotesMap, values);
        renderPanel(panel, matchedG, matchedA, matchedN, countries, conditions, true, atlasData);
      })
      .catch(function () {
        if (seq !== lastRenderSeq) return;
        renderPanel(panel, [], [], [], countries, conditions, true, null);
      });
  }

  function wirePrintButton() {
    updateTopGlobeCta('./atlas/?boot=1');
    var btn = document.getElementById('printSummaryBtn');
    if (!btn || btn.dataset.wired === '1') return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', function () {
      if (typeof window.print === 'function') window.print();
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', wirePrintButton);
    } else {
      wirePrintButton();
    }
  }

  globalThis.AncestryContextBridge = {
    APPROVED_STATUS: APPROVED_STATUS,
    filterApprovedGuidelines: filterApprovedGuidelines,
    getSelectedCountries: getSelectedCountries,
    getSelectedConditions: getSelectedConditions,
    matchGuidelines: matchGuidelines,
    matchAtlasAuthorities: matchAtlasAuthorities,
    matchSubgroupNotes: matchSubgroupNotes,
    buildGlobeLaunchUrl: buildGlobeLaunchUrl,
    update: update,
    clear: clear
  };
})();
