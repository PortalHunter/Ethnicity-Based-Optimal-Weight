import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const audit = read('docs/research/evidence/ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_01_2026-11-04.md');
const rows = read('docs/research/UNIFIED_CLAIM_INDEX_2026-11-04.csv').trim().split(/\r?\n/);
const expected = [
  ['ANC-001', 'CORROBORATED_NARROW', '10.1016/S0140-6736(03)15268-3'],
  ['ANC-002', 'CORROBORATED_NARROW', '1.9.11'],
  ['NUT-001', 'CORROBORATED_NARROW', '10.1056/NEJMoa012512'],
  ['PGX-002', 'QUALIFIED', '10.1001/jama.2020.12443'],
  ['PGX-003', 'CORROBORATED_NARROW', '10.1002/cpt.1004']
];
assert.equal(rows.length, 137, 'Unified claim inventory must retain all 136 rows');
assert.equal(new Set(expected.map(x => x[0])).size, expected.length, 'Duplicate reviewed ID');
for (const [id, status, anchor] of expected) {
  const row = rows.find(line => line.startsWith('"' + id + '",'));
  assert.ok(row && row.includes('"NOT_AUDITED_IN_THIS_PASS"'),
    'Historical Team-4-era registry must remain unaltered: ' + id);
  const heading = audit.indexOf('### ' + id + ' —');
  assert.ok(heading >= 0, 'Missing substantive individual review: ' + id);
  const next = audit.indexOf('\n### ', heading + 1);
  const section = audit.slice(heading, next < 0 ? audit.length : next);
  assert.ok(section.includes(anchor), 'Missing exact source anchor for ' + id);
  assert.ok(section.includes('Disposition:') && section.includes(status),
    'Missing narrow appraisal disposition for ' + id);
  assert.ok(section.length > 700, 'Appraisal too short to verify source/population/limits: ' + id);
}
assert.ok(audit.includes('**89 other original ANC/NUT/PGX claims**'),
  'Remaining independent-review backlog must be explicit');
assert.ok(audit.includes('LAB-040') && audit.includes('WITHHELD'),
  'Lab-adjusted ideal-weight claim must remain withheld');
for (const n of [7, 19, 22, 27, 29, 30, 37]) {
  const id = 'LAB-' + String(n).padStart(3, '0');
  assert.ok(audit.includes(id), 'Missing unresolved laboratory evidence gap: ' + id);
}
assert.ok(audit.includes('No public diet, lab, BMI or drug logic was changed.'),
  'Audit must not authorize public clinical changes');
console.log('Independent audit batch 01: five bounded appraisals, 89 pending, seven LAB gaps and LAB-040 withheld.');

// Extended coverage check: verify all 94 ANC/NUT/PGX claims across Batches 01-05
const batchFiles = [
  'docs/research/evidence/ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_01_2026-11-04.md',
  'docs/research/evidence/ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_02_2026-11-04.md',
  'docs/research/evidence/ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_03_2026-12-26.md',
  'docs/research/evidence/ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_04_2026-12-26.md',
  'docs/research/evidence/ANC_NUT_PGX_INDEPENDENT_AUDIT_BATCH_05_2026-12-26.md'
];
const expectedAll94 = new Set(
  rows
    .slice(1)
    .map(line => line.match(/^"((?:ANC|NUT|PGX)-\d{3})",/)?.[1])
    .filter(Boolean)
);
assert.equal(expectedAll94.size, 94, 'Unified claim index must contain exactly 94 ANC/NUT/PGX claims');

const seen = new Map();
const validDisps = [
  'CORROBORATED_NARROW',
  'QUALIFIED_GUIDELINE_SCOPE',
  'QUALIFIED_OBSERVATIONAL',
  'EXPLORATORY_ONLY',
  'PENDING_PRIMARY_CHECK',
  'SOURCE_GAP',
  'QUALIFIED'
];

for (const file of batchFiles) {
  const text = read(file);
  const re = /^### ((?:ANC|NUT|PGX)-\d{3}) —/gm;
  let match;
  while ((match = re.exec(text)) !== null) {
    const id = match[1];
    assert.ok(!seen.has(id), `Duplicate appraisal heading for ${id} in ${file} (already in ${seen.get(id)})`);
    assert.ok(expectedAll94.has(id), `Unexpected claim ID ${id} in ${file}`);
    const next = text.indexOf('\n### ', match.index + 1);
    const section = text.slice(match.index, next < 0 ? text.length : next).trim();
    assert.ok(section.includes('Disposition:'), `Missing Disposition: in ${id} (${file})`);
    assert.ok(validDisps.some(d => section.includes(d)), `Missing valid disposition label in ${id} (${file})`);
    assert.ok(section.length >= 450, `Appraisal section too short for ${id} (${file}): ${section.length} chars`);
    seen.set(id, file);
  }
}

for (const id of expectedAll94) {
  assert.ok(seen.has(id), `Missing appraisal for legacy claim ${id} across Batches 01-05`);
}
assert.equal(seen.size, 94, 'Batches 01-05 must cover exactly 94 unique ANC/NUT/PGX claims');
console.log('Independent audit coverage Batches 01-05: 94/94 unique ANC/NUT/PGX claims verified.');
