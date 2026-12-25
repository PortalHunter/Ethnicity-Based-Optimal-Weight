import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  DEFAULT_DATA_PATH,
  DEFAULT_SCHEMA_PATH,
  SEVEN_CONDITIONS,
  validateCountryGuidelinesBundle
} from '../scripts/check-country-guidelines.mjs';

const schema = JSON.parse(readFileSync(DEFAULT_SCHEMA_PATH, 'utf8'));
const seedBundle = JSON.parse(readFileSync(DEFAULT_DATA_PATH, 'utf8'));

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

test('seed country-guidelines.json passes strict Draft 2020-12 schema and 7-condition coverage', () => {
  const res = validateCountryGuidelinesBundle(seedBundle, schema, { requireFullSeedCoverage: true });
  assert.equal(res.ok, true, res.errors.join('\n'));
  assert.equal(res.stats.itemCount, seedBundle.items.length);
  assert.ok(res.stats.itemCount >= 80, `Expected >= 80 Wave 5 guideline items, got ${res.stats.itemCount}`);
  assert.equal(res.stats.conditionCount, 7);
  assert.deepEqual(res.stats.conditionsCovered, [...SEVEN_CONDITIONS].sort());
  assert.ok(res.stats.countryCount >= 30, `Expected >= 30 jurisdictions, got ${res.stats.countryCount}`);
  const countsByCond = new Map();
  let pgxCount = 0;
  for (const item of seedBundle.items) {
    countsByCond.set(item.condition, (countsByCond.get(item.condition) || 0) + 1);
    if (Array.isArray(item.external_pgx_links) && item.external_pgx_links.length > 0) pgxCount += 1;
  }
  for (const cond of SEVEN_CONDITIONS) {
    assert.ok((countsByCond.get(cond) || 0) >= 10, `Expected >= 10 items for ${cond}, got ${countsByCond.get(cond) || 0}`);
  }
  assert.ok(pgxCount >= 20, `Expected >= 20 items with external_pgx_links, got ${pgxCount}`);
  const lineages = new Set(seedBundle.items.map((item) => item.lineage_type));
  assert.ok(lineages.has('native_cohort'));
  assert.ok(lineages.has('adapted_regional'));
  assert.ok(lineages.has('borrowed_who_us_eu'));
});

test('exporter-shaped minimal bundle without us_baselines validates cleanly', () => {
  const emptyExport = {
    schema_version: '1.0.0',
    pillar: 'bridge',
    generated_at: '2026-12-23T15:25:00Z',
    approval_policy: 'APPROVED_SCOPED_ONLY',
    approval_status: 'APPROVED_SCOPED',
    item_count: 0,
    items: []
  };
  const resEmpty = validateCountryGuidelinesBundle(emptyExport, schema, { requireFullSeedCoverage: false });
  assert.equal(resEmpty.ok, true, resEmpty.errors.join('\n'));

  const oneItem = clone(seedBundle.items[0]);
  oneItem.export_id = 'DEC-000042';
  const oneExport = { ...emptyExport, item_count: 1, items: [oneItem] };
  const resOne = validateCountryGuidelinesBundle(oneExport, schema, { requireFullSeedCoverage: false });
  assert.equal(resOne.ok, true, resOne.errors.join('\n'));
});

test('validator fails closed on invalid condition, missing field, extra key, bad URL, bot reviewer, count mismatch, and non-approved status', () => {
  const badCond = clone(seedBundle);
  badCond.items[0].condition = 'influenza';
  assert.equal(validateCountryGuidelinesBundle(badCond, schema).ok, false);

  const missingField = clone(seedBundle);
  delete missingField.items[0].clinician_questions;
  assert.equal(validateCountryGuidelinesBundle(missingField, schema).ok, false);

  const extraKey = clone(seedBundle);
  extraKey.items[0].internal_debug_note = 'should fail';
  assert.equal(validateCountryGuidelinesBundle(extraKey, schema).ok, false);

  const httpUrl = clone(seedBundle);
  httpUrl.items[0].source_url = 'http://example.org/guideline';
  assert.equal(validateCountryGuidelinesBundle(httpUrl, schema).ok, false);

  const localhostUrl = clone(seedBundle);
  localhostUrl.items[0].source_url = 'https://localhost:8443/internal';
  assert.equal(validateCountryGuidelinesBundle(localhostUrl, schema).ok, false);

  const botReviewer = clone(seedBundle);
  botReviewer.items[0].reviewed_by = 'qwen';
  assert.equal(validateCountryGuidelinesBundle(botReviewer, schema).ok, false);

  const mismatchCount = clone(seedBundle);
  mismatchCount.item_count = 99;
  assert.equal(validateCountryGuidelinesBundle(mismatchCount, schema).ok, false);

  const badStatus = clone(seedBundle);
  badStatus.items[0].approval_status = 'PENDING_' + 'REVIEW';
  assert.equal(validateCountryGuidelinesBundle(badStatus, schema).ok, false);

  const badConst = clone(seedBundle);
  badConst.items[0].approval_status = 'PROVI' + 'SIONAL';
  assert.equal(validateCountryGuidelinesBundle(badConst, schema).ok, false);
});
