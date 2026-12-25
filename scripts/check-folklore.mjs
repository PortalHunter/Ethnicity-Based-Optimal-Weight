// Validates public-repo/folklore/ hygiene, the 6-entity Draft 2020-12 research
// dossier schema, and public-repo/data/folklore-clusters.json against
// public-repo/data/schemas/folklore-clusters.schema.json with CARE and
// non-clinical fail-closed gates.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateHumanReviewer, validatePublicHttpsUrl } from './check-country-guidelines.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const DEFAULT_CLUSTER_SCHEMA_PATH = resolve(root, 'data/schemas/folklore-clusters.schema.json');
export const DEFAULT_CLUSTER_DATA_PATH = resolve(root, 'data/folklore-clusters.json');
export const DEFAULT_RESEARCH_SCHEMA_PATH = resolve(root, 'folklore/schema/folklore-research.schema.json');
export const FOLKLORE_DIR_PATH = resolve(root, 'folklore');

export const REQUIRED_RESEARCH_ENTITIES = [
  'story_family',
  'attestation',
  'relationship',
  'feature',
  'hypothesis',
  'review'
];

const FORBIDDEN_FOLKLORE_EXTS = new Set(['.csv', '.tsv', '.jsonl']);
const FORBIDDEN_FOLKLORE_FILES = /catalog-manifest|source-leads|seed-candidates|watchlist|handoff/i;
const FORBIDDEN_FOLKLORE_CONTENT = [
  { label: 'email address', re: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/ },
  { label: 'private Google Drive link', re: /drive\.google\.com/i },
  { label: 'old misspelled repo slug', re: /Ethnicy-Based-Optimal-Weight/i },
  { label: 'internal Codex handoff header', re: /\bCODEX_HANDOFF\b|#\s*Codex\s+handoff/i },
  { label: 'internal multi-team handoff marker', re: /\bTeam\s+[A-E]\b|\bTeams\s+[A-E]\s*\/\s*[A-E]\b|\bA\/B\/D\s+team\b/i }
];

function resolveJsonPointer(rootSchema, ref) {
  assert.ok(ref.startsWith('#/'), `Unsupported $ref: ${ref}`);
  const parts = ref.slice(2).split('/').map((s) => s.replace(/~1/g, '/').replace(/~0/g, '~'));
  let current = rootSchema;
  for (const part of parts) {
    if (!current || typeof current !== 'object' || !Object.hasOwn(current, part)) {
      throw new Error(`Unresolvable $ref: ${ref}`);
    }
    current = current[part];
  }
  return current;
}

function matchesSingleType(value, typeName) {
  return (
    (typeName === 'object' && value !== null && typeof value === 'object' && !Array.isArray(value)) ||
    (typeName === 'array' && Array.isArray(value)) ||
    (typeName === 'string' && typeof value === 'string') ||
    (typeName === 'integer' && typeof value === 'number' && Number.isInteger(value)) ||
    (typeName === 'number' && typeof value === 'number' && Number.isFinite(value)) ||
    (typeName === 'boolean' && typeof value === 'boolean') ||
    (typeName === 'null' && value === null)
  );
}

function validateAgainstSchema(value, schema, rootSchema, path, errors) {
  if (!schema || typeof schema !== 'object') return;
  if (schema.$ref) {
    validateAgainstSchema(value, resolveJsonPointer(rootSchema, schema.$ref), rootSchema, path, errors);
    return;
  }
  if (Object.hasOwn(schema, 'const') && value !== schema.const) {
    errors.push(`${path}: expected const ${JSON.stringify(schema.const)}, got ${JSON.stringify(value)}`);
  }
  if (Array.isArray(schema.enum) && !schema.enum.includes(value)) {
    errors.push(`${path}: value ${JSON.stringify(value)} not in enum ${JSON.stringify(schema.enum)}`);
  }
  if (schema.type !== undefined) {
    const allowedTypes = Array.isArray(schema.type) ? schema.type : [schema.type];
    const ok = allowedTypes.some((t) => matchesSingleType(value, t));
    if (!ok) {
      const actual = Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value;
      errors.push(`${path}: expected type ${JSON.stringify(schema.type)}, got ${actual}`);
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
      errors.push(`${path}: "${value}" does not match pattern ${schema.pattern}`);
    }
  }
  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) {
      errors.push(`${path}: value ${value} < minimum ${schema.minimum}`);
    }
    if (schema.maximum !== undefined && value > schema.maximum) {
      errors.push(`${path}: value ${value} > maximum ${schema.maximum}`);
    }
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${path}: array length ${value.length} < minItems ${schema.minItems}`);
    }
    if (schema.maxItems !== undefined && value.length > schema.maxItems) {
      errors.push(`${path}: array length ${value.length} > maxItems ${schema.maxItems}`);
    }
    if (schema.items) {
      value.forEach((item, idx) => validateAgainstSchema(item, schema.items, rootSchema, `${path}[${idx}]`, errors));
    }
  }
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    if (Array.isArray(schema.required)) {
      for (const reqKey of schema.required) {
        if (!Object.hasOwn(value, reqKey)) {
          errors.push(`${path}: missing required property "${reqKey}"`);
        }
      }
    }
    const props = schema.properties || {};
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!Object.hasOwn(props, key)) {
          errors.push(`${path}: unexpected property "${key}" (additionalProperties: false)`);
        }
      }
    }
    for (const [key, propSchema] of Object.entries(props)) {
      if (Object.hasOwn(value, key)) {
        validateAgainstSchema(value[key], propSchema, rootSchema, `${path}.${key}`, errors);
      }
    }
  }
}

function walkFiles(dir, out) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walkFiles(full, out);
    else if (st.isFile()) out.push(full);
  }
}

export function validateFolkloreClustersBundle(
  bundle,
  schema,
  { requireCuratedClusterRange = false } = {}
) {
  const errors = [];
  validateAgainstSchema(bundle, schema, schema, '$', errors);

  if (bundle && typeof bundle === 'object' && Array.isArray(bundle.items)) {
    if (bundle.item_count !== bundle.items.length) {
      errors.push(`$.item_count (${bundle.item_count}) does not match $.items.length (${bundle.items.length})`);
    }
    if (requireCuratedClusterRange && (bundle.items.length < 10 || bundle.items.length > 2000)) {
      errors.push(`$.items: curated folklore cluster count must be between 10 and 2000 (got ${bundle.items.length})`);
    }

    const seenExportIds = new Set();
    const seenClusterIds = new Set();

    bundle.items.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const itemPath = `$.items[${idx}]`;
      validatePublicHttpsUrl(item.source_url, `${itemPath}.source_url`, errors);
      validateHumanReviewer(item.reviewed_by, `${itemPath}.reviewed_by`, errors);

      if (item.export_id) {
        if (seenExportIds.has(item.export_id)) {
          errors.push(`${itemPath}.export_id: duplicate "${item.export_id}"`);
        }
        seenExportIds.add(item.export_id);
      }
      if (item.cluster_id) {
        if (seenClusterIds.has(item.cluster_id)) {
          errors.push(`${itemPath}.cluster_id: duplicate "${item.cluster_id}"`);
        }
        seenClusterIds.add(item.cluster_id);
      }

      if (Array.isArray(item.attestations)) {
        const seenAtts = new Set();
        item.attestations.forEach((att, attIdx) => {
          if (!att || typeof att !== 'object') return;
          const attPath = `${itemPath}.attestations[${attIdx}]`;
          validatePublicHttpsUrl(att.source_url, `${attPath}.source_url`, errors);
          const key = `${(att.label || '').trim().toLowerCase()}|${(att.date_or_period || '').trim().toLowerCase()}|${(att.source_url || '').trim()}`;
          if (seenAtts.has(key)) {
            errors.push(`${attPath}: duplicate attestation entry within cluster "${item.cluster_id || idx}"`);
          }
          seenAtts.add(key);
        });
      }

      const care = item.care_stewardship;
      if (care && typeof care === 'object') {
        if (care.copyright_status !== 'metadata_and_brief_paraphrase_only') {
          errors.push(`${itemPath}.care_stewardship.copyright_status must be "metadata_and_brief_paraphrase_only"`);
        }
        if (care.indigenous_restricted !== false) {
          errors.push(`${itemPath}.care_stewardship.indigenous_restricted must be explicitly false`);
        }
      }

      if (requireCuratedClusterRange) {
        if (Array.isArray(item.attestations)) {
          item.attestations.forEach((att, attIdx) => {
            if (!att || typeof att !== 'object') return;
            const d = typeof att.date_or_period === 'string' ? att.date_or_period : '';
            if (!/\b(?:\d{3,4}s?|century|BCE|CE|antiquity|medieval|neolithic)\b/i.test(d)) {
              errors.push(`${itemPath}.attestations[${attIdx}].date_or_period: must include an explicit year, century, or historical period ("${d}")`);
            }
          });
        }

        const layers = [
          ['reported_experience', item.reported_experience],
          ['narrative_explanation', item.narrative_explanation],
          ['practice_or_remedy', item.practice_or_remedy],
          ['biomedical_hypothesis', item.biomedical_hypothesis]
        ];
        const seenLayers = new Map();
        for (const [name, raw] of layers) {
          const norm = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
          if (norm) {
            if (seenLayers.has(norm)) {
              errors.push(`${itemPath}.${name}: must be distinct from ${seenLayers.get(norm)} (preserve 5-layer separation)`);
            } else {
              seenLayers.set(norm, name);
            }
          }
        }

        const claimCheckRe = /\b(?:clinically\s+proven\s+cure|recommended\s+treatment|proves\s+that\s+folklore|take\s+\d+\s*(?:mg|ml|g|cups?)\s+daily)\b/i;
        for (const [name, raw] of [
          ['reported_experience', item.reported_experience],
          ['practice_or_remedy', item.practice_or_remedy],
          ['biomedical_hypothesis', item.biomedical_hypothesis]
        ]) {
          if (typeof raw === 'string' && claimCheckRe.test(raw)) {
            errors.push(`${itemPath}.${name}: forbidden clinical-proof or remedy-prescription phrasing`);
          }
        }

        if (!Array.isArray(item.negative_controls) || item.negative_controls.length < 1) {
          errors.push(`${itemPath}.negative_controls: curated clusters must include at least 1 negative control note`);
        }
        if (typeof item.uncertainty_note !== 'string' || item.uncertainty_note.trim().length < 15) {
          errors.push(`${itemPath}.uncertainty_note: curated clusters must include an uncertainty_note (>= 15 chars)`);
        }
      }
    });

    if (requireCuratedClusterRange) {
      const distinctRegions = new Set();
      let hasNegativeControlCluster = false;
      for (const item of bundle.items) {
        if (!item || typeof item !== 'object') continue;
        if (Array.isArray(item.regions)) {
          for (const r of item.regions) {
            if (typeof r === 'string' && r.trim()) distinctRegions.add(r.trim());
          }
        }
        if (/negative[-_\s]control/i.test(`${item.cluster_id || ''} ${item.title || ''}`)) {
          hasNegativeControlCluster = true;
        }
      }
      if (distinctRegions.size < 6) {
        errors.push(`$.items: curated clusters must span >= 6 distinct regions (got ${distinctRegions.size})`);
      }
      if (!hasNegativeControlCluster) {
        errors.push('$.items: curated clusters must include at least 1 dedicated negative-control cluster');
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      itemCount: Array.isArray(bundle?.items) ? bundle.items.length : 0
    }
  };
}

export function validateFolkloreResearchDossier(dossier, researchSchema) {
  const errors = [];
  validateAgainstSchema(dossier, researchSchema, researchSchema, '$', errors);

  if (dossier && typeof dossier === 'object') {
    if (Array.isArray(dossier.attestations)) {
      dossier.attestations.forEach((att, idx) => {
        if (!att || typeof att !== 'object') return;
        validatePublicHttpsUrl(att.source_url, `$.attestations[${idx}].source_url`, errors);
      });
    }
    if (Array.isArray(dossier.relationships)) {
      dossier.relationships.forEach((rel, idx) => {
        if (rel && rel.evidence_url !== undefined) {
          validatePublicHttpsUrl(rel.evidence_url, `$.relationships[${idx}].evidence_url`, errors);
        }
      });
    }
    if (Array.isArray(dossier.hypotheses)) {
      dossier.hypotheses.forEach((hyp, idx) => {
        if (hyp && Array.isArray(hyp.literature_citations)) {
          hyp.literature_citations.forEach((cit, cIdx) => {
            if (cit && typeof cit === 'object') {
              validatePublicHttpsUrl(cit.source_url, `$.hypotheses[${idx}].literature_citations[${cIdx}].source_url`, errors);
            }
          });
        }
      });
    }
    if (Array.isArray(dossier.reviews)) {
      dossier.reviews.forEach((rev, idx) => {
        if (rev && typeof rev === 'object') {
          validateHumanReviewer(rev.reviewer, `$.reviews[${idx}].reviewer`, errors);
        }
      });
    }
  }

  return { ok: errors.length === 0, errors };
}

export function checkFolkloreDirectoryHygiene(folkloreDir = FOLKLORE_DIR_PATH) {
  const errors = [];
  if (!existsSync(folkloreDir)) {
    return { ok: false, errors: [`Missing directory: ${folkloreDir}`], filesInspected: 0 };
  }
  const files = [];
  walkFiles(folkloreDir, files);
  for (const full of files) {
    const rel = relative(folkloreDir, full).split(sep).join('/');
    const ext = extname(rel).toLowerCase();
    if (FORBIDDEN_FOLKLORE_EXTS.has(ext)) {
      errors.push(`folklore/${rel}: forbidden raw intake/dump extension "${ext}"`);
    }
    if (FORBIDDEN_FOLKLORE_FILES.test(rel)) {
      errors.push(`folklore/${rel}: forbidden raw catalog or handoff filename`);
    }
    const text = readFileSync(full, 'utf8');
    for (const { label, re } of FORBIDDEN_FOLKLORE_CONTENT) {
      if (re.test(text)) {
        errors.push(`folklore/${rel}: forbidden content (${label})`);
      }
    }
  }

  const schemaPath = join(folkloreDir, 'schema/folklore-research.schema.json');
  if (!existsSync(schemaPath)) {
    errors.push('folklore/schema/folklore-research.schema.json is missing');
  } else {
    try {
      const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
      const defs = schema && schema.$defs;
      if (!defs || typeof defs !== 'object') {
        errors.push('folklore/schema/folklore-research.schema.json missing $defs object');
      } else {
        for (const entity of REQUIRED_RESEARCH_ENTITIES) {
          if (!Object.hasOwn(defs, entity)) {
            errors.push(`folklore/schema/folklore-research.schema.json missing required entity $defs.${entity}`);
          }
        }
      }
    } catch (err) {
      errors.push(`folklore/schema/folklore-research.schema.json invalid JSON (${err.message})`);
    }
  }

  const govPath = join(folkloreDir, 'GOVERNANCE.md');
  if (!existsSync(govPath)) {
    errors.push('folklore/GOVERNANCE.md is missing');
  } else {
    const gov = readFileSync(govPath, 'utf8');
    for (const marker of ['CARE Principles', 'Not Medical Advice', 'metadata_and_brief_paraphrase_only', 'APPROVED_SCOPED']) {
      if (!gov.includes(marker)) {
        errors.push(`folklore/GOVERNANCE.md missing required section marker: "${marker}"`);
      }
    }
  }

  const readmePath = join(folkloreDir, 'README.md');
  if (!existsSync(readmePath)) {
    errors.push('folklore/README.md is missing');
  } else {
    const readme = readFileSync(readmePath, 'utf8');
    for (const marker of ['Not Medical Advice', 'GOVERNANCE.md', 'folklore-research.schema.json']) {
      if (!readme.includes(marker)) {
        errors.push(`folklore/README.md missing required section marker: "${marker}"`);
      }
    }
  }

  return { ok: errors.length === 0, errors, filesInspected: files.length };
}

function main() {
  const hygiene = checkFolkloreDirectoryHygiene(FOLKLORE_DIR_PATH);
  const schema = JSON.parse(readFileSync(DEFAULT_CLUSTER_SCHEMA_PATH, 'utf8'));
  const bundle = JSON.parse(readFileSync(DEFAULT_CLUSTER_DATA_PATH, 'utf8'));
  const validation = validateFolkloreClustersBundle(bundle, schema, {
    requireCuratedClusterRange: true
  });
  const errors = [...hygiene.errors, ...validation.errors];
  if (errors.length > 0) {
    console.error('Folklore governance & schema check FAILED:');
    for (const err of errors) console.error('  - ' + err);
    process.exit(1);
  }
  console.log(
    `Folklore governance & schema check passed (${hygiene.filesInspected} files in folklore/, ` +
    `6/6 research entities defined, ${validation.stats.itemCount} curated cluster(s) validated).`
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
