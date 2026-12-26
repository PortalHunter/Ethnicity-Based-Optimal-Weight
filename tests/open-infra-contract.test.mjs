import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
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
