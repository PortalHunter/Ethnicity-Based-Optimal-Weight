// Fail-closed validator for Wave 12 structural/clinical educational reference bundle,
// docs, and UI assets. Enforces strict schema checks, exact counts, permissive open-data
// license allowlist, zero HPA/KEGG/SA/NC taint, zero internal script/checkpoint leaks,
// honest non-clinical labeling (no spoofed clinician approval), and HTTPS-only URLs.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const SCHEMA_PATH = resolve(root, 'data/schemas/structural-clinical-reference.schema.json');
const DATA_PATH = resolve(root, 'data/structural-clinical-reference.json');
const DOC_PATH = resolve(root, 'docs/research/STRUCTURAL_CLINICAL_REFERENCE.md');
const REF_HTML_PATH = resolve(root, 'reference/index.html');
const REF_CSS_PATH = resolve(root, 'reference/reference.css');
const REF_JS_PATH = resolve(root, 'reference/reference.js');

const ALLOWED_LICENSES = new Set(['CC0-1.0', 'CC-BY-4.0', 'US-PD-METADATA']);

const FORBIDDEN_TOKENS = [
  { label: 'internal script name', re: /\b(?:uniprot_tools|interpro_client|fetch_structure|analyze_plddt|analyze_pae|search_pdb|fetch_pdb_metadata|reactome_analysis|string_cli|hpa_cli|openfda_query|pubmed_api|clinical_trials_api)\.py\b/i },
  { label: 'internal skill name', re: /\balphafold-database-fetch-and-analyze\b/i },
  { label: 'internal checkpoint filename', re: /\bres-[a-z0-9-]+_ckpt\.md\b/i },
  { label: 'KEGG pathway ID', re: /\bhsa0(?:4950|4979|0982|4976)\b/i },
  { label: 'HPA IHC/RNA dataset value', re: /\b(?:Cluster 66|score 610|Cluster 5 Spleen|Group-enriched RNA|IHC arrays?)\b/i },
  { label: 'clinical diagnostic overclaim', re: /\b(?:you have|your genotype shows)\b/i },
  { label: 'direct prescribing directive', re: /\b(?:prescribe|adjust dose)\b/i },
  { label: 'workspace path prefix', re: /public-repo\/docs\/research\/evidence\//i },
  { label: 'local home path', re: /\/Users\/[A-Za-z0-9._-]+\// }
];

function resolvePointer(rootSchema, ref) {
  const parts = ref.slice(2).split('/');
  let cur = rootSchema;
  for (const p of parts) {
    if (!cur || !Object.hasOwn(cur, p)) throw new Error(`Unresolvable $ref: ${ref}`);
    cur = cur[p];
  }
  return cur;
}

function validateNode(value, schema, rootSchema, path, errors) {
  if (!schema || typeof schema !== 'object') return;
  if (schema.$ref) {
    validateNode(value, resolvePointer(rootSchema, schema.$ref), rootSchema, path, errors);
    return;
  }
  if (Object.hasOwn(schema, 'const') && value !== schema.const) {
    errors.push(`${path}: expected const ${JSON.stringify(schema.const)}, got ${JSON.stringify(value)}`);
  }
  if (Array.isArray(schema.enum) && !schema.enum.includes(value)) {
    errors.push(`${path}: value ${JSON.stringify(value)} not in enum`);
  }
  if (schema.type) {
    const types = Array.isArray(schema.type) ? schema.type : [schema.type];
    const ok = types.some((t) =>
      (t === 'null' && value === null) ||
      (t === 'object' && value !== null && typeof value === 'object' && !Array.isArray(value)) ||
      (t === 'array' && Array.isArray(value)) ||
      (t === 'string' && typeof value === 'string') ||
      (t === 'integer' && typeof value === 'number' && Number.isInteger(value)) ||
      (t === 'number' && typeof value === 'number' && Number.isFinite(value)) ||
      (t === 'boolean' && typeof value === 'boolean')
    );
    if (!ok) {
      errors.push(`${path}: expected type ${JSON.stringify(schema.type)}, got ${value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value}`);
      return;
    }
  }
  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      errors.push(`${path}: length ${value.length} < minLength ${schema.minLength}`);
    }
    if (schema.maxLength !== undefined && value.length > schema.maxLength) {
      errors.push(`${path}: length ${value.length} > maxLength ${schema.maxLength}`);
    }
    if (schema.pattern !== undefined && !new RegExp(schema.pattern).test(value)) {
      errors.push(`${path}: "${value}" does not match ${schema.pattern}`);
    }
  }
  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) errors.push(`${path}: ${value} < ${schema.minimum}`);
    if (schema.maximum !== undefined && value > schema.maximum) errors.push(`${path}: ${value} > ${schema.maximum}`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) errors.push(`${path}: len ${value.length} < ${schema.minItems}`);
    if (schema.maxItems !== undefined && value.length > schema.maxItems) errors.push(`${path}: len ${value.length} > ${schema.maxItems}`);
    if (schema.items) {
      value.forEach((item, idx) => validateNode(item, schema.items, rootSchema, `${path}[${idx}]`, errors));
    }
  }
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    if (Array.isArray(schema.required)) {
      for (const req of schema.required) {
        if (!Object.hasOwn(value, req)) errors.push(`${path}: missing required key "${req}"`);
      }
    }
    if (schema.properties) {
      for (const [k, propSchema] of Object.entries(schema.properties)) {
        if (Object.hasOwn(value, k)) validateNode(value[k], propSchema, rootSchema, `${path}.${k}`, errors);
      }
    }
    if (schema.additionalProperties === false && schema.properties) {
      for (const k of Object.keys(value)) {
        if (!Object.hasOwn(schema.properties, k)) errors.push(`${path}: unexpected additional property "${k}"`);
      }
    }
  }
}

function collectUrls(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) collectUrls(item, out);
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if ((k === 'url' || k.endsWith('_url')) && typeof v === 'string') out.push(v);
    else collectUrls(v, out);
  }
}

const schema = JSON.parse(readFileSync(SCHEMA_PATH, 'utf8'));
const data = JSON.parse(readFileSync(DATA_PATH, 'utf8'));
const errors = [];

validateNode(data, schema, schema, '$', errors);

// Honest non-clinical labeling invariant
assert.equal(Object.hasOwn(data, 'approval_status'), false, 'Do not spoof approval_status without clinician signoff');
assert.equal(Object.hasOwn(data, 'review_status'), false, 'Do not spoof review_status without clinician signoff');
assert.equal(data.clinical_signoff, false, 'clinical_signoff must remain false');
assert.equal(data.educational_only, true, 'educational_only must remain true');
assert.equal(data.verification_status, 'educational_public_reference_literature_verified');

// Exact count reconciliation
const proteinCodingCount = data.core_targets.filter((t) => t.molecule_type === 'protein_coding').length;
const mtRrnaCount = data.core_targets.filter((t) => t.molecule_type === 'mt_rrna').length;
assert.equal(data.core_targets.length, 28, 'Expected 28 core targets');
assert.equal(proteinCodingCount, 27, 'Expected 27 protein-coding targets');
assert.equal(mtRrnaCount, 1, 'Expected 1 non-coding mt_rrna target (MT-RNR1)');
assert.equal(new Set(data.core_targets.map((t) => t.gene)).size, 28, 'Duplicate gene symbol in core_targets');
assert.equal(data.non_actionable_controls.length, 5, 'Expected 5 non-actionable controls');
assert.equal(data.openfda_labels.length, 20, 'Expected 20 openFDA labels');
assert.equal(new Set(data.openfda_labels.map((l) => l.set_id)).size, 20, 'Duplicate openFDA set_id');
assert.equal(data.structure_viewer_shortlist.length, 6, 'Expected 6 structure shortlist entries');
assert.equal(data.compounding_interactions.length, 13, 'Expected 13 compounding interactions');
assert.equal(data.faers_spontaneous_signals.profiles.length, 4, 'Expected 4 FAERS profiles');

// Permissive license allowlist
for (const attr of data.source_attributions) {
  assert.ok(ALLOWED_LICENSES.has(attr.license), `Disallowed attribution license: ${attr.name} (${attr.license})`);
}
for (const st of data.structure_viewer_shortlist) {
  assert.ok(ALLOWED_LICENSES.has(st.license), `Disallowed structure license: ${st.gene} (${st.license})`);
}

// Mandatory safety strings
assert.match(data.disclaimers.clia_cap_confirmation, /CLIA\/CAP/);
assert.match(data.disclaimers.faers_non_incidence, /NOT incidence rates/i);
assert.match(data.disclaimers.apol1_disorder_warning, /51\.91/);
assert.match(data.faers_spontaneous_signals.disclaimer, /NOT incidence rates/i);

// HTTPS-only URLs
const urls = [];
collectUrls(data, urls);
assert.ok(urls.length >= 30, `Expected >= 30 HTTPS URLs, got ${urls.length}`);
for (const u of urls) {
  assert.equal(new URL(u).protocol, 'https:', `Non-HTTPS URL in structural reference: ${u}`);
}

// Content scan across JSON, docs, and reference UI
const scanFiles = [
  ['data/structural-clinical-reference.json', DATA_PATH],
  ['docs/research/STRUCTURAL_CLINICAL_REFERENCE.md', DOC_PATH],
  ['reference/index.html', REF_HTML_PATH],
  ['reference/reference.css', REF_CSS_PATH],
  ['reference/reference.js', REF_JS_PATH]
];
for (const [label, full] of scanFiles) {
  if (!existsSync(full)) {
    errors.push(`${label}: missing file`);
    continue;
  }
  const text = readFileSync(full, 'utf8');
  for (const { label: rule, re } of FORBIDDEN_TOKENS) {
    if (re.test(text)) errors.push(`${label}: forbidden ${rule} matched ${re}`);
  }
}

if (errors.length > 0) {
  console.error('Structural/clinical reference check FAILED:');
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}

console.log(
  `Structural/clinical reference check passed (28 targets: 27+1, 5 controls, 20 FDA labels, 6 structures, 13 interactions, 4 FAERS profiles, ${urls.length} HTTPS URLs).`
);
