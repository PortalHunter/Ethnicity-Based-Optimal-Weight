// Validates public-repo/data/atlas-lineage.json against
// public-repo/data/schemas/atlas-lineage.schema.json with Draft 2020-12
// structural checks, strict coordinate-precision parity, and globe-data checks.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { validateHumanReviewer, validatePublicHttpsUrl } from './check-country-guidelines.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const DEFAULT_SCHEMA_PATH = resolve(root, 'data/schemas/atlas-lineage.schema.json');
export const DEFAULT_DATA_PATH = resolve(root, 'data/atlas-lineage.json');
const DEFAULT_ATLAS_DATA_PATH = resolve(root, 'atlas/data.js');
const DEFAULT_GLOBE_DATA_PATH = resolve(root, 'atlas/globe-data.js');

export const SEVEN_CONDITIONS = [
  'diabetes',
  'hypertension',
  'dyslipidemia',
  'gout',
  'lactose',
  'celiac',
  'hemochromatosis'
];

export const DOCUMENTED_LINEAGE_TYPES = [
  'native_cohort',
  'adapted_regional',
  'borrowed_who_us_eu'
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
  if (schema.type) {
    const t = schema.type;
    const ok =
      (t === 'object' && value !== null && typeof value === 'object' && !Array.isArray(value)) ||
      (t === 'array' && Array.isArray(value)) ||
      (t === 'string' && typeof value === 'string') ||
      (t === 'integer' && typeof value === 'number' && Number.isInteger(value)) ||
      (t === 'number' && typeof value === 'number' && Number.isFinite(value)) ||
      (t === 'boolean' && typeof value === 'boolean');
    if (!ok) {
      errors.push(`${path}: expected type "${t}", got ${Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value}`);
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
  if (Array.isArray(value) && schema.items) {
    value.forEach((item, idx) => validateAgainstSchema(item, schema.items, rootSchema, `${path}[${idx}]`, errors));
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

function loadAtlasGlobals() {
  const ctx = vm.createContext({});
  vm.runInContext(readFileSync(DEFAULT_ATLAS_DATA_PATH, 'utf8'), ctx);
  vm.runInContext(readFileSync(DEFAULT_GLOBE_DATA_PATH, 'utf8'), ctx);
  return { atlasData: ctx.AtlasData, globeData: ctx.AtlasGlobeData };
}

export function validateAtlasLineageBundle(
  bundle,
  schema,
  { requireFullSeedCoverage = true, checkGlobeCoordParity = true } = {}
) {
  const errors = [];
  validateAgainstSchema(bundle, schema, schema, '$', errors);

  const conditionsCovered = new Set();
  const lineageCovered = new Set();
  const countriesCovered = new Set();

  if (bundle && typeof bundle === 'object' && Array.isArray(bundle.items)) {
    if (bundle.item_count !== bundle.items.length) {
      errors.push(`$.item_count (${bundle.item_count}) does not match $.items.length (${bundle.items.length})`);
    }

    const seenIds = new Set();
    const seenKeys = new Set();
    let areaByIso = null;
    let globeNodes = null;
    if (checkGlobeCoordParity) {
      const { atlasData, globeData } = loadAtlasGlobals();
      areaByIso = new Map(atlasData.areas.map((a) => [a.iso, a]));
      globeNodes = globeData.nodes;
    }

    bundle.items.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const itemPath = `$.items[${idx}]`;
      validatePublicHttpsUrl(item.source_url, `${itemPath}.source_url`, errors);
      validateHumanReviewer(item.reviewed_by, `${itemPath}.reviewed_by`, errors);

      if (item.export_id) {
        if (seenIds.has(item.export_id)) {
          errors.push(`${itemPath}.export_id: duplicate "${item.export_id}"`);
        }
        seenIds.add(item.export_id);
      }

      if (item.entity_name && item.country_iso) {
        const key = `${item.entity_name}|${item.country_iso}`;
        if (seenKeys.has(key)) {
          errors.push(`${itemPath}: duplicate (entity_name, country_iso) entry "${key}"`);
        }
        seenKeys.add(key);
      }

      const hasLat = Object.hasOwn(item, 'latitude') && item.latitude !== undefined;
      const hasLon = Object.hasOwn(item, 'longitude') && item.longitude !== undefined;
      if (item.coordinate_precision === 'list-only') {
        if (hasLat || hasLon) {
          errors.push(`${itemPath}: coordinate_precision "list-only" must not include latitude or longitude`);
        }
      } else if (item.coordinate_precision === 'site' || item.coordinate_precision === 'interpolated') {
        if (!hasLat || !hasLon || !Number.isFinite(item.latitude) || !Number.isFinite(item.longitude)) {
          errors.push(`${itemPath}: coordinate_precision "${item.coordinate_precision}" requires finite latitude and longitude`);
        }
      }

      if (checkGlobeCoordParity && areaByIso && globeNodes) {
        const area = areaByIso.get(item.country_iso);
        if (area && item.coordinate_precision === 'interpolated' && hasLat && hasLon) {
          const gNode = globeNodes['m49:' + area.code];
          if (!gNode || !Array.isArray(gNode.position)) {
            errors.push(`${itemPath}: missing Natural Earth globe coordinate for ${item.country_iso} (m49:${area.code})`);
          } else {
            const [expLon, expLat] = gNode.position;
            if (Math.abs(item.longitude - expLon) > 1e-6 || Math.abs(item.latitude - expLat) > 1e-6) {
              errors.push(
                `${itemPath}: coordinates (${item.latitude}, ${item.longitude}) do not match globe-data m49:${area.code} (${expLat}, ${expLon})`
              );
            }
          }
        } else if (item.country_iso === 'EU') {
          const euNode = globeNodes['D:EU'];
          if (euNode && euNode.position === null && item.coordinate_precision !== 'list-only') {
            errors.push(`${itemPath}: EU must use coordinate_precision "list-only" while D:EU has no pinned office position`);
          }
        }
      }

      if (item.condition && SEVEN_CONDITIONS.includes(item.condition)) {
        conditionsCovered.add(item.condition);
      }
      if (item.lineage_type) lineageCovered.add(item.lineage_type);
      if (item.country_iso) countriesCovered.add(item.country_iso);
    });

    if (requireFullSeedCoverage) {
      for (const cond of SEVEN_CONDITIONS) {
        if (!conditionsCovered.has(cond)) {
          errors.push(`$.items: missing coverage for core condition "${cond}"`);
        }
      }
      for (const lt of DOCUMENTED_LINEAGE_TYPES) {
        if (!lineageCovered.has(lt)) {
          errors.push(`$.items: missing coverage for lineage_type "${lt}"`);
        }
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      itemCount: Array.isArray(bundle?.items) ? bundle.items.length : 0,
      conditionCount: conditionsCovered.size,
      lineageTypes: [...lineageCovered].sort(),
      countriesCovered: [...countriesCovered].sort()
    }
  };
}

function main() {
  const schema = JSON.parse(readFileSync(DEFAULT_SCHEMA_PATH, 'utf8'));
  const bundle = JSON.parse(readFileSync(DEFAULT_DATA_PATH, 'utf8'));
  const result = validateAtlasLineageBundle(bundle, schema, {
    requireFullSeedCoverage: true,
    checkGlobeCoordParity: true
  });
  if (!result.ok) {
    console.error('Atlas lineage validation FAILED:');
    for (const err of result.errors) console.error('  - ' + err);
    process.exit(1);
  }
  console.log(
    `Atlas lineage validated: ${result.stats.itemCount} items, ` +
    `${result.stats.conditionCount}/7 conditions, ` +
    `${result.stats.countriesCovered.length} jurisdictions, ` +
    `lineage types: ${result.stats.lineageTypes.join(', ')}.`
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
