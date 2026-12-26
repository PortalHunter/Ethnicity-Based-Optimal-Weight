// Phase 1 population regression tests. Run: node tests/population-phase1.test.mjs
// Uses Node built-ins only and executes the calculator core with no browser or network.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../optimal_body_weight_calculator-9.html', import.meta.url), 'utf8');
const core = html.match(/<script id="calc-core">([\s\S]*?)<\/script>/)?.[1];
const ui = html.match(/<script id="calc-ui">([\s\S]*?)<\/script>/)?.[1];
assert.ok(core, 'calculation core exists');
assert.ok(ui, 'UI script exists');
new Function('window', 'document', ui); // syntax validation without executing browser APIs
const ctx = { window: {} };
vm.runInNewContext(core, ctx, { filename: 'calc-core.js' });
const E = ctx.window.EBOW;
assert.ok(E && E.calculate && E.POP_REGIONS && E.populationNote);

const all = E.POP_REGIONS.flatMap(r => r[3].map(entry => ({ key: entry[0], parent: r[2] })));
assert.equal(E.POP_REGIONS.length, 11);
assert.equal(all.length, 62);
assert.equal(new Set(all.map(s => s.key)).size, all.length, 'subgroup keys unique');
for (const { key, parent } of all) {
  assert.equal(E.ANCESTRIES[key].parent, parent);
  assert.equal(E.ANCESTRIES[key].group, E.ANCESTRIES[parent].group,
    `No new clinical BMI classification: ${key}`);
  assert.equal(!!E.ANCESTRIES[key].adaAsian, !!E.ANCESTRIES[parent].adaAsian);
  assert.match(E.populationNote(key), /Evidence:/);
}
assert.equal(E.ANCESTRIES.australian_indigenous.group, 'standard');
for (const [key, profile] of Object.entries(E.POP_EVIDENCE)) {
  assert.ok(E.ANCESTRIES[key]?.parent, `Profile ${key} must have taxonomy entry`);
  for (const ref of profile[2]) {
    assert.ok(E.REFS.some(r => r[0] === ref), `Missing citation ${key}: ${ref}`);
  }
  assert.match(E.populationNote(key), /href=/);
}
assert.match(E.heritageNote('frenchcanadian'), /pop_fh|ncbi\.nlm\.nih\.gov/);
assert.equal(E.heritageNote('none'), '');

const input = ancestry => ({
  sex: 'female', age: '43', height: '65', heightUnit: 'in',
  weight: '158', weightUnit: 'lb', wrist: '6.1', wristUnit: 'in',
  elbow: '', elbowUnit: 'in', waist: '32', waistUnit: 'in',
  ancestryMode: 'single', ancestry,
  conditions: ['diabetes', 'hypertension']
});
const numericFields = ['bmi', 'band', 'suggested', 'bufferZone', 'buffered',
  'waist', 'adaWaist', 'conditionWeight'];
let checked = 0;
for (const { key, parent } of all) {
  const a = E.validate(input(parent)), b = E.validate(input(key));
  assert.equal(a.ok, true, JSON.stringify(a.errors));
  assert.equal(b.ok, true, JSON.stringify(b.errors));
  const base = E.calculate(a.values), specific = E.calculate(b.values);
  for (const field of numericFields) {
    assert.equal(JSON.stringify(specific[field]), JSON.stringify(base[field]),
      `Clinical math changed for ${key} in ${field}`);
  }
  checked++;
}
// Distinct subgroups from the same broad population must work as mixed heritage.
const mixed = E.validate({
  ...input('eu_scandi'), ancestryMode: 'mixed',
  makeup: [{ ancestry: 'eu_scandi', pct: '40' }, { ancestry: 'eu_medit', pct: '60' }],
  cutoffMode: 'identify', identifyWith: 'eu_medit'
});
assert.equal(mixed.ok, true, JSON.stringify(mixed.errors));
assert.equal(mixed.values.identifyWith, 'eu_medit');
const asianMixed = E.validate({
  ...input('sa_india'), ancestryMode: 'mixed',
  makeup: [{ ancestry: 'sa_india', pct: '50' }, { ancestry: 'sa_bangladesh', pct: '50' }],
  cutoffMode: 'blend'
});
assert.equal(asianMixed.ok, true, JSON.stringify(asianMixed.errors));

// The form's public components and accessibility labels are part of Phase 1.
for (const id of ['singleRegion','singleDetail','mixRegion1','mixDetail1',
  'mixRegion2','mixDetail2','mixRegion3','mixDetail3','heritageProfile','primaryWeight']) {
  assert.ok(html.includes(id), `Missing form/results component ${id}`);
}
assert.match(html, /setupPopulationRow\('single', 'ancestry'\)/);
assert.match(html, /Population-informed health information/);

// Wave 2 T7.3: display-only subgroup-notes.json covers all 62/62 subgroups with valid schema.
const subgroupNotes = JSON.parse(
  readFileSync(new URL('../data/subgroup-notes.json', import.meta.url), 'utf8')
);
assert.equal(subgroupNotes.display_only, true);
assert.equal(subgroupNotes.affects_calculations, false);
assert.equal(Object.keys(subgroupNotes.subgroups).length, 62);
let citedCount = 0;
let gapCount = 0;
for (const { key, parent } of all) {
  const entry = subgroupNotes.subgroups[key];
  assert.ok(entry, `Missing subgroup-notes.json entry for ${key}`);
  assert.equal(entry.key, key);
  assert.equal(entry.parent, parent);
  assert.ok(['cited_context', 'evidence_gap'].includes(entry.basis_status), `Invalid basis_status for ${key}`);
  assert.ok(typeof entry.summary === 'string' && entry.summary.trim().length > 20, `Empty summary for ${key}`);
  assert.ok(typeof entry.gap_note === 'string' && entry.gap_note.trim().length > 10, `Empty gap_note for ${key}`);
  assert.ok(Array.isArray(entry.sources) && entry.sources.length >= 1, `Missing sources for ${key}`);
  for (const s of entry.sources) {
    assert.ok(typeof s.title === 'string' && s.title.trim().length > 5, `Empty source title for ${key}`);
    assert.ok(typeof s.url === 'string' && /^https:\/\/[^\s]+$/i.test(s.url), `Invalid source URL for ${key}: ${s.url}`);
  }
  if (entry.basis_status === 'cited_context') citedCount++;
  else gapCount++;
}
assert.equal(subgroupNotes.counts.total, 62);
assert.equal(subgroupNotes.counts.cited_context, 56);
assert.equal(subgroupNotes.counts.evidence_gap, 6);
assert.equal(subgroupNotes.counts.cited_context, citedCount);
assert.equal(subgroupNotes.counts.evidence_gap, gapCount);

console.log(`Phase 1 OK: ${checked} subgroup pairs have identical clinical calculations to their parents; subgroup-notes.json (${citedCount} cited, ${gapCount} gap = 62/62), citations, form, and mixed-ancestry checks pass.`);
