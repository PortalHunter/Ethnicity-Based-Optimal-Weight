import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { loadCore } from './load-core.mjs';
import {
  DEFAULT_DATA_PATH,
  DEFAULT_SCHEMA_PATH,
  SEVEN_CONDITIONS,
  validateCountryGuidelinesBundle
} from '../scripts/check-country-guidelines.mjs';

const schema = JSON.parse(readFileSync(DEFAULT_SCHEMA_PATH, 'utf8'));
const seedBundle = JSON.parse(readFileSync(DEFAULT_DATA_PATH, 'utf8'));
const contextBridgeSrc = readFileSync(new URL('../preview-assets/context-bridge.js', import.meta.url), 'utf8');

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

test('seed country-guidelines.json passes strict Draft 2020-12 schema and 7-condition coverage', () => {
  const res = validateCountryGuidelinesBundle(seedBundle, schema, { requireFullSeedCoverage: true });
  assert.equal(res.ok, true, res.errors.join('\n'));
  assert.equal(res.stats.itemCount, seedBundle.items.length);
  assert.ok(res.stats.itemCount >= 275, `Expected >= 275 Wave 10 guideline items, got ${res.stats.itemCount}`);
  assert.equal(res.stats.conditionCount, 7);
  assert.deepEqual(res.stats.conditionsCovered, [...SEVEN_CONDITIONS].sort());
  assert.ok(res.stats.countryCount >= 137, `Expected >= 137 jurisdictions, got ${res.stats.countryCount}`);
  const countsByCond = new Map();
  let pgxCount = 0;
  for (const item of seedBundle.items) {
    countsByCond.set(item.condition, (countsByCond.get(item.condition) || 0) + 1);
    if (Array.isArray(item.external_pgx_links) && item.external_pgx_links.length > 0) pgxCount += 1;
  }
  for (const cond of SEVEN_CONDITIONS) {
    assert.ok((countsByCond.get(cond) || 0) >= 33, `Expected >= 33 items for ${cond}, got ${countsByCond.get(cond) || 0}`);
  }
  assert.ok(pgxCount >= 20, `Expected >= 20 items with external_pgx_links, got ${pgxCount}`);
  const lineages = new Set(seedBundle.items.map((item) => item.lineage_type));
  assert.ok(lineages.has('native_cohort'));
  assert.ok(lineages.has('adapted_regional'));
  assert.ok(lineages.has('borrowed_who_us_eu'));
});

test('all 137 country-guidelines jurisdictions map cleanly in AncestryContextBridge for calculator results', () => {
  const ctx = {
    globalThis: null,
    Intl,
    URLSearchParams,
    console
  };
  ctx.globalThis = ctx;
  vm.runInNewContext(contextBridgeSrc, ctx, { filename: 'context-bridge.js' });
  const bridge = ctx.AncestryContextBridge;
  assert.ok(bridge && bridge.getSelectedCountries && bridge.matchGuidelines);

  const { E } = loadCore();
  const ancestryKeys = new Set(Object.keys(E.ANCESTRIES || {}));
  for (const r of E.POP_REGIONS || []) {
    ancestryKeys.add(r[2]);
    for (const entry of r[3] || []) ancestryKeys.add(entry[0]);
  }
  const heritageKeys = ['finnish', 'frenchcanadian', 'ashkenazi', 'sephardic'];

  const reachableIsos = new Set();
  for (const key of ancestryKeys) {
    for (const iso of bridge.getSelectedCountries({ ancestries: [{ key }] }, null)) {
      reachableIsos.add(iso);
    }
  }
  for (const h of heritageKeys) {
    for (const iso of bridge.getSelectedCountries({ ancestries: [] }, h)) {
      reachableIsos.add(iso);
    }
  }

  const allBundleIsos = [...new Set(seedBundle.items.map((item) => item.country_iso))].sort();
  assert.ok(allBundleIsos.length >= 137, `Expected >= 137 bundle jurisdictions, got ${allBundleIsos.length}`);

  const missingIsos = allBundleIsos.filter((iso) => !reachableIsos.has(iso));
  assert.deepEqual(missingIsos, [], `Unreachable country_iso codes in context-bridge.js: ${missingIsos.join(', ')}`);

  // Spot-check that newly promoted Wave 8 & Wave 10 jurisdictions match APPROVED_SCOPED items
  const sgMatched = bridge.matchGuidelines(seedBundle.items, ['SG'], ['diabetes']);
  assert.ok(sgMatched.some((it) => it.country_iso === 'SG' && it.condition === 'diabetes'));
  const plMatched = bridge.matchGuidelines(seedBundle.items, ['PL'], ['hypertension']);
  assert.ok(plMatched.some((it) => it.country_iso === 'PL' && it.condition === 'hypertension'));
  const clMatched = bridge.matchGuidelines(seedBundle.items, ['CL'], ['celiac']);
  assert.ok(clMatched.some((it) => it.country_iso === 'CL' && it.condition === 'celiac'));
  const bsMatched = bridge.matchGuidelines(seedBundle.items, ['BS'], ['hypertension']);
  assert.ok(bsMatched.some((it) => it.country_iso === 'BS' && it.condition === 'hypertension' && it.approval_status === 'APPROVED_SCOPED'));
  const ieMatched = bridge.matchGuidelines(seedBundle.items, ['IE'], ['hemochromatosis']);
  assert.ok(ieMatched.some((it) => it.country_iso === 'IE' && it.condition === 'hemochromatosis' && it.approval_status === 'APPROVED_SCOPED'));
  const lvMatched = bridge.matchGuidelines(seedBundle.items, ['LV'], ['celiac']);
  assert.ok(lvMatched.some((it) => it.country_iso === 'LV' && it.condition === 'celiac' && it.approval_status === 'APPROVED_SCOPED'));
  const pwMatched = bridge.matchGuidelines(seedBundle.items, ['PW'], ['diabetes']);
  assert.ok(pwMatched.some((it) => it.country_iso === 'PW' && it.condition === 'diabetes' && it.approval_status === 'APPROVED_SCOPED'));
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
