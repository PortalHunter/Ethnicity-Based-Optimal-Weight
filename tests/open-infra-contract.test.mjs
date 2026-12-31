import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const FIXTURES_PATH = resolve(root, 'docs/research/fixtures/open_infra_negative_fixtures.json');
const CONTRACT_DOC_PATH = resolve(root, 'docs/research/ATLAS_OPEN_INFRA_CONTRACT_2026-12-26.md');

const REQUIRED_NEGATIVE_CLASSES = [
  'false_same_name_org_join',
  'retracted_study_as_active_guidance',
  'renamed_ministry_missing_provenance',
  'parent_territory_confusion',
  'unverified_non_doi_non_https_source'
];

const DOI_RE = /^10\.\d{4,9}\/[^\s]+$/i;

function normalizeDomain(domain) {
  return String(domain || '').trim().toLowerCase().replace(/^www\./, '');
}

/**
 * Deterministic validator implementing the PROV-O / SSSOM / SHACL candidate
 * graph contract rules documented in ATLAS_OPEN_INFRA_CONTRACT_2026-12-26.md.
 */
export function validateOpenInfraRecord(record) {
  const errors = [];

  if (!record || typeof record !== 'object') {
    return { ok: false, errorCodes: ['INVALID_RECORD'], errors: ['Record must be an object'] };
  }

  // Rule 1: False same-name organization join
  const sameName =
    String(record.entity_name || '').trim().toLowerCase() ===
    String(record.candidate_entity_name || '').trim().toLowerCase();
  const differentArea = record.m49_area !== record.candidate_m49_area;
  const differentDomain =
    normalizeDomain(record.official_domain) !== normalizeDomain(record.candidate_official_domain);
  if (
    sameName &&
    record.mapping_relation === 'skos:exactMatch' &&
    (differentArea || differentDomain)
  ) {
    errors.push({
      code: 'FALSE_SAME_NAME_JOIN',
      message: `skos:exactMatch rejected for same-name org across differing M49 area (${record.m49_area} vs ${record.candidate_m49_area}) or domain (${record.official_domain} vs ${record.candidate_official_domain}).`
    });
  }

  // Rule 2: Retracted study presented as active clinical guidance
  if (
    record.source_authenticity_status === 'retracted' &&
    (record.active_clinical_guidance === true || record.release_approval_status === 'APPROVED_SCOPED')
  ) {
    errors.push({
      code: 'RETRACTED_AS_ACTIVE_GUIDANCE',
      message: 'Retracted source cannot be flagged as active clinical guidance or APPROVED_SCOPED.'
    });
  }

  // Rule 3: Renamed ministry without alias/temporal provenance
  if (record.is_renamed_institution === true) {
    const hasAliases = Array.isArray(record.aliases) && record.aliases.some((a) => String(a || '').trim().length > 0);
    const hasTemporal =
      Boolean(String(record.valid_from || '').trim()) || Boolean(String(record.valid_to || '').trim());
    if (!hasAliases || !hasTemporal) {
      errors.push({
        code: 'RENAMED_MINISTRY_MISSING_PROVENANCE',
        message: 'Renamed institution requires non-empty aliases and valid_from or valid_to temporal provenance.'
      });
    }
  }

  // Rule 4: Parent-territory confusion (sovereign vs dependent territory)
  if (
    record.parent_m49_area &&
    record.m49_area &&
    record.parent_m49_area !== record.m49_area &&
    record.candidate_m49_area === record.parent_m49_area &&
    record.mapping_relation === 'skos:exactMatch'
  ) {
    errors.push({
      code: 'PARENT_TERRITORY_CONFUSION',
      message: `Dependent territory (${record.m49_area}) cannot use skos:exactMatch with sovereign parent (${record.parent_m49_area}).`
    });
  }

  // Rule 5: Non-DOI / non-HTTPS source missing explicit verification flag
  const hasValidDoi = typeof record.doi === 'string' && DOI_RE.test(record.doi.trim());
  const hasHttpsUrl = typeof record.source_url === 'string' && record.source_url.trim().toLowerCase().startsWith('https://');
  if (!hasValidDoi && !hasHttpsUrl) {
    const explicitlyVerified =
      record.explicit_verification_flag === true &&
      typeof record.verification_basis === 'string' &&
      record.verification_basis.trim().length > 0;
    if (!explicitlyVerified) {
      errors.push({
        code: 'UNVERIFIED_NON_DOI_NON_HTTPS',
        message: 'Non-DOI, non-HTTPS source requires explicit_verification_flag=true and non-empty verification_basis.'
      });
    }
  }

  return {
    ok: errors.length === 0,
    errorCodes: errors.map((e) => e.code),
    errors: errors.map((e) => e.message)
  };
}

const fixtures = JSON.parse(readFileSync(FIXTURES_PATH, 'utf8'));

test('open-infra contract doc and fixture bundle exist with all 5 required negative classes', () => {
  const doc = readFileSync(CONTRACT_DOC_PATH, 'utf8');
  for (const name of ['ROR', 'OpenAlex', 'Europe PMC', 'DOAJ', 'Crossref', 'Wikidata', 'OpenCitations', 'OpenAIRE', 'Mondo']) {
    assert.ok(doc.includes(name), `Contract doc missing infrastructure entry: ${name}`);
  }
  assert.ok(Array.isArray(fixtures.positive_fixtures) && fixtures.positive_fixtures.length >= 1);
  assert.ok(Array.isArray(fixtures.negative_fixtures) && fixtures.negative_fixtures.length >= 5);

  const presentClasses = new Set(fixtures.negative_fixtures.map((f) => f.class));
  for (const requiredClass of REQUIRED_NEGATIVE_CLASSES) {
    assert.ok(presentClasses.has(requiredClass), `Missing negative fixture class: ${requiredClass}`);
  }
});

test('positive open-infra fixtures pass deterministic contract validator', () => {
  for (const fixture of fixtures.positive_fixtures) {
    const result = validateOpenInfraRecord(fixture.record);
    assert.equal(result.ok, fixture.expected_valid, `${fixture.fixture_id}: ${result.errors.join('; ')}`);
    assert.deepEqual(result.errorCodes, fixture.expected_error_codes, fixture.fixture_id);
  }
});

test('all 5 negative open-infra fixtures are deterministically rejected with expected error codes', () => {
  for (const fixture of fixtures.negative_fixtures) {
    const result = validateOpenInfraRecord(fixture.record);
    assert.equal(result.ok, false, `${fixture.fixture_id} (${fixture.class}) unexpectedly passed validation`);
    for (const code of fixture.expected_error_codes) {
      assert.ok(
        result.errorCodes.includes(code),
        `${fixture.fixture_id} expected error code ${code}, got ${JSON.stringify(result.errorCodes)}`
      );
    }
  }
});

test('validator allows non-DOI HTTP source only when explicit_verification_flag and basis are present', () => {
  const neg5 = fixtures.negative_fixtures.find((f) => f.fixture_id === 'NEG-005');
  assert.ok(neg5);
  const verifiedCopy = {
    ...structuredClone(neg5.record),
    explicit_verification_flag: true,
    verification_basis: 'Archived institutional print PDF verified via national library catalog entry.'
  };
  const result = validateOpenInfraRecord(verifiedCopy);
  assert.equal(result.ok, true, result.errors.join('; '));
});

test('validator allows renamed institution when aliases and temporal provenance are both provided', () => {
  const neg3 = fixtures.negative_fixtures.find((f) => f.fixture_id === 'NEG-003');
  assert.ok(neg3);
  const validCopy = {
    ...structuredClone(neg3.record),
    aliases: ['Ministry of Public Health (pre-2017)'],
    valid_from: '2017-09-13'
  };
  const result = validateOpenInfraRecord(validCopy);
  assert.equal(result.ok, true, result.errors.join('; '));
});

const AUDIT_154_PATH = resolve(root, 'docs/research/evidence/ATLAS_AUTHORITY_SOURCE_AUDIT_154_2026-12-26.md');
const CROSSWALK_153_PATH = resolve(root, 'docs/research/evidence/REGIONAL_CLAIM_ORG_CROSSWALK_153_2026-12-26.md');
const ATLAS_DATA_PATH = resolve(root, 'atlas/data.js');

const EXPECTED_153_CLAIM_CODES = [
  ...Array.from({ length: 23 }, (_, i) => `RDI-${String(i + 1).padStart(3, '0')}`),
  'RHT-001', 'RHT-002', 'RHT-003',
  'RLD-001',
  'RGT-001', 'RGT-002',
  'RLC-001',
  'RCD-001', 'RCD-002',
  'RFE-001', 'RFE-002', 'RFE-003'
];

// Patterns built cleanly so this test file itself stays compliant with scripts/check-public-boundary.mjs
const REPORT_BOUNDARY_CHECKS = [
  { label: 'local macOS home path', re: /\/Users\/[A-Za-z0-9._-]+\// },
  { label: 'private refinery path', re: new RegExp(`\\b${'private'}-${'pipeline'}\\b`, 'i') },
  { label: 'local verification path', re: new RegExp(['Atlas', 'Local', 'Verification'].join('-'), 'i') },
  { label: 'legacy misspelled repo name', re: new RegExp(`\\b${'Ethn'}${'icy'}\\b`, 'i') },
  { label: 'uppercase provisional marker', re: new RegExp(`\\b${'PROV'}${'ISIONAL'}\\b`) },
  { label: 'uppercase unreviewed marker', re: new RegExp(`\\b${'UNRE'}${'VIEWED'}\\b`) }
];

const FORBIDDEN_BIGRAM_SHA256 = new Set([
  // Matches the two-word private sibling workspace identifier checked by scripts/check-public-boundary.mjs
  '83ff7acc8ce7155bc1ec9a23a92de31c46cfacb5941b6d6057c1e5ae5bade2f0',
  '03d12a48dbf439e585847c8f8fd4b0a1f2086ee101ab886b90f5a333a918d83e'
]);

function loadLiveAtlasInstitutionIds() {
  const src = readFileSync(ATLAS_DATA_PATH, 'utf8');
  const match = src.match(/=\s*(\{[\s\S]*\})\s*;?\s*$/);
  assert.ok(match, 'Unable to parse atlas/data.js JSON payload');
  const parsed = JSON.parse(match[1]);
  assert.ok(Array.isArray(parsed.institutions) && parsed.institutions.length > 0);
  return new Set(parsed.institutions.map((inst) => inst.id));
}

test('atlas #154 source audit and #153/#64 Batch D crosswalk reports cover all required issues, claim codes, valid atlas IDs, and pass boundary checks', () => {
  const audit154 = readFileSync(AUDIT_154_PATH, 'utf8');
  const crosswalk153 = readFileSync(CROSSWALK_153_PATH, 'utf8');

  assert.ok(audit154.trim().length > 1000, 'ATLAS_AUTHORITY_SOURCE_AUDIT_154_2026-12-26.md is unexpectedly short');
  assert.ok(crosswalk153.trim().length > 1000, 'REGIONAL_CLAIM_ORG_CROSSWALK_153_2026-12-26.md is unexpectedly short');

  for (let num = 76; num <= 126; num++) {
    const re = new RegExp(`#${num}(?!\\d)`);
    assert.ok(re.test(audit154), `ATLAS_AUTHORITY_SOURCE_AUDIT_154 missing issue #${num}`);
  }

  for (let num = 28; num <= 62; num++) {
    const re = new RegExp(`#${num}(?!\\d)`);
    assert.ok(re.test(crosswalk153), `REGIONAL_CLAIM_ORG_CROSSWALK_153 missing issue #${num}`);
  }

  for (const claimCode of EXPECTED_153_CLAIM_CODES) {
    assert.ok(
      crosswalk153.includes(claimCode),
      `REGIONAL_CLAIM_ORG_CROSSWALK_153 missing claim code ${claimCode}`
    );
  }

  for (const rel of ['authored_by', 'endorsed_by', 'hosted_by']) {
    assert.ok(crosswalk153.includes(rel), `REGIONAL_CLAIM_ORG_CROSSWALK_153 missing relationship ${rel}`);
  }

  const validAtlasIds = loadLiveAtlasInstitutionIds();
  const citedIdRe = /\b([ABCD]:[A-Za-z0-9_.:-]+)/g;
  for (const [label, text] of [['#154 audit', audit154], ['#153 crosswalk', crosswalk153]]) {
    const cited = new Set();
    for (const m of text.matchAll(citedIdRe)) {
      cited.add(m[1].replace(/[.,;:)`]+$/, ''));
    }
    assert.ok(cited.size > 0, `${label} should cite at least one live atlas/data.js institution ID`);
    for (const id of cited) {
      assert.ok(validAtlasIds.has(id), `${label} cites unknown atlas/data.js institution ID: ${id}`);
    }
    for (const { label: ruleLabel, re } of REPORT_BOUNDARY_CHECKS) {
      assert.ok(!re.test(text), `${label} violates public-boundary rule (${ruleLabel})`);
    }
    const tokens = text.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [];
    for (let i = 0; i < tokens.length; i++) {
      const h1 = createHash('sha256').update(tokens[i], 'utf8').digest('hex');
      assert.ok(!FORBIDDEN_BIGRAM_SHA256.has(h1), `${label} contains forbidden private identifier token`);
      if (i + 1 < tokens.length) {
        const h2 = createHash('sha256').update(`${tokens[i]} ${tokens[i + 1]}`, 'utf8').digest('hex');
        assert.ok(!FORBIDDEN_BIGRAM_SHA256.has(h2), `${label} contains forbidden private identifier phrase`);
      }
    }
  }
});

const DOSSIER_PATH = resolve(root, 'docs/research/evidence/CLINICIAN_REVIEW_DOSSIER_2026-12-26.md');
const LAB_APPRAISAL_PATH = resolve(root, 'docs/research/evidence/LAB_SOURCE_GAP_PRIMARY_APPRAISAL_2026-12-26.md');

test('clinician dossier and LAB SOURCE_GAP primary appraisal pass boundary checks, cover H1-H5 & LAB IDs, and stay reconciled to 275/94', () => {
  const dossier = readFileSync(DOSSIER_PATH, 'utf8');
  const labAppraisal = readFileSync(LAB_APPRAISAL_PATH, 'utf8');

  assert.ok(dossier.trim().length > 1000, 'CLINICIAN_REVIEW_DOSSIER_2026-12-26.md is unexpectedly short');
  assert.ok(labAppraisal.trim().length > 1000, 'LAB_SOURCE_GAP_PRIMARY_APPRAISAL_2026-12-26.md is unexpectedly short');

  for (const [label, text] of [['clinician dossier', dossier], ['LAB primary appraisal', labAppraisal]]) {
    for (const { label: ruleLabel, re } of REPORT_BOUNDARY_CHECKS) {
      assert.ok(!re.test(text), `${label} violates public-boundary rule (${ruleLabel})`);
    }
    const tokens = text.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [];
    for (let i = 0; i < tokens.length; i++) {
      const h1 = createHash('sha256').update(tokens[i], 'utf8').digest('hex');
      assert.ok(!FORBIDDEN_BIGRAM_SHA256.has(h1), `${label} contains forbidden private identifier token`);
      if (i + 1 < tokens.length) {
        const h2 = createHash('sha256').update(`${tokens[i]} ${tokens[i + 1]}`, 'utf8').digest('hex');
        assert.ok(!FORBIDDEN_BIGRAM_SHA256.has(h2), `${label} contains forbidden private identifier phrase`);
      }
    }
  }

  for (const h of ['H1.', 'H2.', 'H3.', 'H4.', 'H5.']) {
    assert.ok(dossier.includes(h), `Clinician dossier missing Issue #2 heuristic ${h}`);
  }
  for (const labId of ['LAB-007', 'LAB-019', 'LAB-022', 'LAB-027', 'LAB-029', 'LAB-030', 'LAB-037']) {
    assert.ok(labAppraisal.includes(labId), `LAB primary appraisal missing ${labId}`);
    assert.ok(dossier.includes(labId), `Clinician dossier missing ${labId}`);
  }
  assert.ok(/LAB-040[\s\S]{0,120}WITHHELD/.test(dossier), 'Clinician dossier must confirm LAB-040 WITHHELD');
  assert.ok(/LAB-040[\s\S]{0,120}WITHHELD/.test(labAppraisal), 'LAB primary appraisal must confirm LAB-040 WITHHELD');

  const compMatch = dossier.match(/\|\s*Total Guideline Comparisons\s*\|\s*\*\*(\d+)\*\*\s*\|/);
  assert.ok(compMatch, 'Clinician dossier missing Total Guideline Comparisons numeric row');
  const totalComparisons = Number.parseInt(compMatch[1], 10);
  assert.ok(totalComparisons >= 275, `Expected Total Guideline Comparisons >= 275, got ${totalComparisons}`);

  const batchRowRe = /^\|\s*\[Batch 0[1-5][^\]]*\]\([^)]*\)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|$/gm;
  const batchRows = [...dossier.matchAll(batchRowRe)];
  assert.equal(batchRows.length, 5, 'Clinician dossier must include exactly 5 Batch 01-05 disposition rows');
  let batchTotal = 0;
  for (const row of batchRows) {
    const claimed = Number.parseInt(row[1], 10);
    const dispSum = row.slice(2).reduce((acc, v) => acc + Number.parseInt(v, 10), 0);
    assert.equal(dispSum, claimed, `Batch row disposition sum (${dispSum}) != claimed (${claimed})`);
    batchTotal += claimed;
  }
  assert.equal(batchTotal, 94, `Batch 01-05 row totals must sum to 94, got ${batchTotal}`);
});

const AUDIT_155_PATH = resolve(root, 'docs/research/evidence/ATLAS_SPECIALTY_EXCEPTION_AUDIT_2026-12-26.md');
const EXPECTED_155_ISSUES = [127, 128, 129, 132, 133, 134, 135, 139, 140, 142, 143, 144, 145, 146, 148, 149];

test('atlas #155 specialty exception audit covers all 16 active issues, valid live atlas IDs, and passes boundary checks', () => {
  const audit155 = readFileSync(AUDIT_155_PATH, 'utf8');
  assert.ok(audit155.trim().length > 1000, 'ATLAS_SPECIALTY_EXCEPTION_AUDIT_2026-12-26.md is unexpectedly short');

  for (const num of EXPECTED_155_ISSUES) {
    const re = new RegExp(`#${num}(?!\\d)`);
    assert.ok(re.test(audit155), `ATLAS_SPECIALTY_EXCEPTION_AUDIT_2026-12-26.md missing issue #${num}`);
  }

  const validAtlasIds = loadLiveAtlasInstitutionIds();
  const citedIdRe = /(?<![A-Za-z0-9_.:-])([ABCD]:[A-Za-z0-9_.:-]+)/g;
  const cited = new Set();
  for (const m of audit155.replace(/research:pub:[a-f0-9]+:[A-Za-z0-9_.:-]+/g, '').matchAll(citedIdRe)) {
    cited.add(m[1].replace(/[.,;:)`]+$/, ''));
  }
  assert.ok(cited.size > 0, '#155 audit should cite at least one live atlas/data.js institution ID');
  for (const id of cited) {
    assert.ok(validAtlasIds.has(id), `#155 audit cites unknown atlas/data.js institution ID: ${id}`);
  }

  for (const { label: ruleLabel, re } of REPORT_BOUNDARY_CHECKS) {
    assert.ok(!re.test(audit155), `#155 audit violates public-boundary rule (${ruleLabel})`);
  }
  const tokens = audit155.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [];
  for (let i = 0; i < tokens.length; i++) {
    const h1 = createHash('sha256').update(tokens[i], 'utf8').digest('hex');
    assert.ok(!FORBIDDEN_BIGRAM_SHA256.has(h1), '#155 audit contains forbidden private identifier token');
    if (i + 1 < tokens.length) {
      const h2 = createHash('sha256').update(`${tokens[i]} ${tokens[i + 1]}`, 'utf8').digest('hex');
      assert.ok(!FORBIDDEN_BIGRAM_SHA256.has(h2), '#155 audit contains forbidden private identifier phrase');
    }
  }
});

test('Wave 12 structural/clinical reference enforces honest non-clinical labeling, permissive licenses, zero HPA/KEGG/script leaks, print guardrails, and frozen invariants', () => {
  const refJsonPath = resolve(root, 'data/structural-clinical-reference.json');
  const refDocPath = resolve(root, 'docs/research/STRUCTURAL_CLINICAL_REFERENCE.md');
  const refHtmlPath = resolve(root, 'reference/index.html');
  const refCssPath = resolve(root, 'reference/reference.css');
  const refJsPath = resolve(root, 'reference/reference.js');
  const refData = JSON.parse(readFileSync(refJsonPath, 'utf8'));

  assert.equal(Object.hasOwn(refData, 'approval_status'), false, 'Do not spoof approval_status');
  assert.equal(Object.hasOwn(refData, 'review_status'), false, 'Do not spoof review_status');
  assert.equal(refData.clinical_signoff, false);
  assert.equal(refData.educational_only, true);
  assert.equal(refData.verification_status, 'educational_public_reference_literature_verified');
  assert.equal(refData.core_targets.length, 28);
  assert.equal(refData.core_targets.filter((t) => t.molecule_type === 'protein_coding').length, 27);
  assert.equal(refData.core_targets.filter((t) => t.molecule_type === 'mt_rrna').length, 1);
  assert.equal(refData.non_actionable_controls.length, 5);
  assert.equal(refData.openfda_labels.length, 20);
  assert.equal(refData.structure_viewer_shortlist.length, 6);
  assert.equal(refData.compounding_interactions.length, 13);
  assert.equal(refData.faers_spontaneous_signals.profiles.length, 4);

  const allowedLicenses = new Set(['CC0-1.0', 'CC-BY-4.0', 'US-PD-METADATA']);
  for (const attr of refData.source_attributions) {
    assert.ok(allowedLicenses.has(attr.license), `Disallowed license in source_attributions: ${attr.license}`);
  }
  for (const st of refData.structure_viewer_shortlist) {
    assert.ok(allowedLicenses.has(st.license), `Disallowed license in structure_viewer_shortlist: ${st.license}`);
  }

  const forbiddenRes = [
    new RegExp(`\\bhsa0(?:${['4950', '4979', '0982', '4976'].join('|')})\\b`, 'i'),
    new RegExp(`\\b(?:${['Cluster 66', 'score 610', 'Cluster 5 Spleen', 'IHC arrays?'].join('|')})\\b`, 'i'),
    new RegExp(`\\b(?:${['uniprot_tools', 'interpro_client', 'fetch_structure', 'analyze_plddt', 'analyze_pae', 'search_pdb', 'fetch_pdb_metadata', 'reactome_analysis', 'string_cli', 'hpa_cli', 'openfda_query', 'pubmed_api', 'clinical_trials_api'].join('|')})\\.py\\b`, 'i'),
    new RegExp('\\bres-[a-z0-9-]+_ckpt\\.md\\b', 'i'),
    /\/Users\/[A-Za-z0-9._-]+\//
  ];
  for (const [label, full] of [
    ['structural JSON', refJsonPath],
    ['structural doc', refDocPath],
    ['reference HTML', refHtmlPath],
    ['reference CSS', refCssPath],
    ['reference JS', refJsPath]
  ]) {
    const text = readFileSync(full, 'utf8');
    for (const re of forbiddenRes) {
      assert.ok(!re.test(text), `${label} contains forbidden token matching ${re}`);
    }
  }

  const indexHtml = readFileSync(resolve(root, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('id="printClinicalGuardrail"'), 'index.html missing #printClinicalGuardrail');
  assert.match(indexHtml, /#printClinicalGuardrail\{display:block!important/, 'index.html must keep #printClinicalGuardrail visible in print');

  const bridgeHtml = readFileSync(resolve(root, 'bridge/index.html'), 'utf8');
  assert.ok(bridgeHtml.includes('https://www.clinpgx.org/'), 'bridge/index.html must link to https://www.clinpgx.org/');
  assert.ok(!bridgeHtml.includes('https://www.pharmgkb.org/'), 'bridge/index.html must not keep stale pharmgkb.org link');
  assert.ok(bridgeHtml.includes('clinician-print-guardrail'), 'bridge/index.html missing print guardrail');

  const bridgeJs = readFileSync(resolve(root, 'bridge/bridge.js'), 'utf8');
  assert.ok(bridgeJs.includes('CLIA/CAP'), 'bridge/bridge.js worksheet disclaimer must mention CLIA/CAP');

  const coreBytes = readFileSync(resolve(root, 'preview-assets/core.js'));
  const coreBlobSha1 = createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${coreBytes.length}\0`), coreBytes])).digest('hex');
  assert.equal(coreBlobSha1, 'a41cb39b53c15e4b975a59ccc27099bf848acf8c', 'preview-assets/core.js must remain untouched');

  const labAudit = readFileSync(resolve(root, 'docs/research/evidence/04_LAB_CLAIM_AUDIT_2026-11-04.md'), 'utf8');
  assert.ok(labAudit.split('\n').find((l) => l.includes('[LAB-040]'))?.includes('WITHHELD'), 'LAB-040 must remain WITHHELD');
});
