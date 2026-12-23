// Validates public-repo/data/country-guidelines.json against
// public-repo/data/schemas/country-guidelines.schema.json with Draft 2020-12
// structural checks plus strict semantic, URL, reviewer, and coverage gates.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
export const DEFAULT_SCHEMA_PATH = resolve(root, 'data/schemas/country-guidelines.schema.json');
export const DEFAULT_DATA_PATH = resolve(root, 'data/country-guidelines.json');

export const SEVEN_CONDITIONS = [
  'diabetes',
  'hypertension',
  'dyslipidemia',
  'gout',
  'lactose',
  'celiac',
  'hemochromatosis'
];

const FORBIDDEN_REVIEWER_TOKENS = new Set([
  'model', 'llm', 'qwen', 'qwen3.8:27b', 'qwen2.5vl:7b', 'qwen3-embedding:0.6b',
  'auto', 'automated', 'system', 'script', 'unattended', 'bot', 'agent', 'ai',
  'claude', 'gpt', 'gemini', 'ollama', 'worker', 'pipeline', 'cron',
  'anonymous', 'unknown'
]);

function isPrivateOrNonPublicIp(hostname) {
  const clean = hostname.replace(/^\[|\]$/g, '');
  const fam = isIP(clean);
  if (fam === 0) return false;
  if (fam === 6) {
    const lower = clean.toLowerCase();
    return (
      lower === '::' ||
      lower === '::1' ||
      lower.startsWith('fc') ||
      lower.startsWith('fd') ||
      lower.startsWith('fe80:') ||
      lower.startsWith('ff') ||
      lower.startsWith('::ffff:127.') ||
      lower.startsWith('::ffff:10.') ||
      lower.startsWith('::ffff:192.168.') ||
      /^::ffff:172\.(1[6-9]|2\d|3[01])\./.test(lower)
    );
  }
  const parts = clean.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return true;
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a >= 224) return true;
  return false;
}

export function validatePublicHttpsUrl(rawUrl, fieldPath, errors) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    errors.push(`${fieldPath}: must be a non-empty https:// URL`);
    return;
  }
  if (/[\s\u0000-\u001f\u007f]/.test(rawUrl)) {
    errors.push(`${fieldPath}: must not contain whitespace or control characters`);
    return;
  }
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    errors.push(`${fieldPath}: invalid URL "${rawUrl}"`);
    return;
  }
  if (parsed.protocol !== 'https:') {
    errors.push(`${fieldPath}: must use https:// scheme (got ${parsed.protocol})`);
  }
  if (parsed.username || parsed.password) {
    errors.push(`${fieldPath}: must not contain URL credentials`);
  }
  const host = (parsed.hostname || '').toLowerCase();
  if (!host) {
    errors.push(`${fieldPath}: missing hostname`);
    return;
  }
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    errors.push(`${fieldPath}: must not point to local host "${host}"`);
  }
  if (isPrivateOrNonPublicIp(host)) {
    errors.push(`${fieldPath}: must not point to non-public IP literal "${host}"`);
  }
  const lowerPath = parsed.pathname.toLowerCase();
  if ((host === 'eutils.ncbi.nlm.nih.gov' && lowerPath.includes('efetch.fcgi')) || lowerPath.includes('/pmc/oai')) {
    errors.push(`${fieldPath}: must use canonical public URL, not internal fetcher endpoint`);
  }
}

export function validateHumanReviewer(reviewer, fieldPath, errors) {
  if (typeof reviewer !== 'string' || reviewer.trim().length < 2) {
    errors.push(`${fieldPath}: must be a non-empty human reviewer string`);
    return;
  }
  const cleaned = reviewer.trim();
  if (/[\\/]/.test(cleaned)) {
    errors.push(`${fieldPath}: must not contain path separators`);
  }
  const lowered = cleaned.toLowerCase();
  if (FORBIDDEN_REVIEWER_TOKENS.has(lowered)) {
    errors.push(`${fieldPath}: forbidden non-human reviewer "${cleaned}"`);
    return;
  }
  const tokens = lowered.split(/[\s._:/-]+/).filter(Boolean);
  if (tokens.length === 0) {
    errors.push(`${fieldPath}: must contain alphanumeric characters`);
    return;
  }
  for (const tok of tokens) {
    if (FORBIDDEN_REVIEWER_TOKENS.has(tok)) {
      errors.push(`${fieldPath}: contains forbidden non-human token "${tok}"`);
    }
  }
}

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
    const target = resolveJsonPointer(rootSchema, schema.$ref);
    validateAgainstSchema(value, target, rootSchema, path, errors);
    return;
  }
  if (Object.hasOwn(schema, 'const')) {
    if (value !== schema.const) {
      errors.push(`${path}: expected const ${JSON.stringify(schema.const)}, got ${JSON.stringify(value)}`);
    }
  }
  if (Array.isArray(schema.enum)) {
    if (!schema.enum.includes(value)) {
      errors.push(`${path}: value ${JSON.stringify(value)} not in enum ${JSON.stringify(schema.enum)}`);
    }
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
    if (schema.pattern !== undefined) {
      const re = new RegExp(schema.pattern);
      if (!re.test(value)) {
        errors.push(`${path}: "${value}" does not match pattern ${schema.pattern}`);
      }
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
    if (schema.uniqueItems) {
      const seen = new Set();
      for (let i = 0; i < value.length; i++) {
        const key = JSON.stringify(value[i]);
        if (seen.has(key)) {
          errors.push(`${path}[${i}]: duplicate item violates uniqueItems`);
        }
        seen.add(key);
      }
    }
    if (schema.items) {
      for (let i = 0; i < value.length; i++) {
        validateAgainstSchema(value[i], schema.items, rootSchema, `${path}[${i}]`, errors);
      }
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

export function validateCountryGuidelinesBundle(
  bundle,
  schema,
  { requireFullSeedCoverage = true } = {}
) {
  const errors = [];
  validateAgainstSchema(bundle, schema, schema, '$', errors);

  if (bundle && typeof bundle === 'object' && Array.isArray(bundle.items)) {
    if (bundle.item_count !== bundle.items.length) {
      errors.push(`$.item_count (${bundle.item_count}) does not match $.items.length (${bundle.items.length})`);
    }

    if (bundle.us_baselines && typeof bundle.us_baselines === 'object') {
      for (const cond of SEVEN_CONDITIONS) {
        const base = bundle.us_baselines[cond];
        if (base && typeof base === 'object') {
          validatePublicHttpsUrl(base.source_url, `$.us_baselines.${cond}.source_url`, errors);
        }
      }
    }

    const seenIds = new Set();
    const seenKeys = new Set();
    const conditionsCovered = new Set();
    const countriesCovered = new Set();

    bundle.items.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const itemPath = `$.items[${idx}]`;
      validatePublicHttpsUrl(item.source_url, `${itemPath}.source_url`, errors);
      validateHumanReviewer(item.reviewed_by, `${itemPath}.reviewed_by`, errors);

      if (Array.isArray(item.external_pgx_links)) {
        item.external_pgx_links.forEach((lk, lkIdx) => {
          if (lk && typeof lk === 'object') {
            validatePublicHttpsUrl(lk.url, `${itemPath}.external_pgx_links[${lkIdx}].url`, errors);
          }
        });
      }

      if (item.export_id) {
        if (seenIds.has(item.export_id)) {
          errors.push(`${itemPath}.export_id: duplicate "${item.export_id}"`);
        }
        seenIds.add(item.export_id);
      }

      if (item.condition && item.country_iso && item.issuer) {
        const key = `${item.condition}|${item.country_iso}|${item.issuer}`;
        if (seenKeys.has(key)) {
          errors.push(`${itemPath}: duplicate (condition, country_iso, issuer) entry "${key}"`);
        }
        seenKeys.add(key);
      }

      if (item.condition) conditionsCovered.add(item.condition);
      if (item.country_iso) countriesCovered.add(item.country_iso);
    });

    if (requireFullSeedCoverage) {
      for (const cond of SEVEN_CONDITIONS) {
        if (!conditionsCovered.has(cond)) {
          errors.push(`$.items: missing coverage for core condition "${cond}"`);
        }
        if (!bundle.us_baselines || !Object.hasOwn(bundle.us_baselines, cond)) {
          errors.push(`$.us_baselines: missing US baseline for core condition "${cond}"`);
        }
      }
      if (countriesCovered.size < 5) {
        errors.push(`$.items: expected >= 5 distinct country_iso jurisdictions, found ${countriesCovered.size}`);
      }
    }

    return {
      ok: errors.length === 0,
      errors,
      stats: {
        itemCount: bundle.items.length,
        conditionCount: conditionsCovered.size,
        conditionsCovered: [...conditionsCovered].sort(),
        countryCount: countriesCovered.size,
        countriesCovered: [...countriesCovered].sort()
      }
    };
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: { itemCount: 0, conditionCount: 0, conditionsCovered: [], countryCount: 0, countriesCovered: [] }
  };
}

function main() {
  const schema = JSON.parse(readFileSync(DEFAULT_SCHEMA_PATH, 'utf8'));
  const bundle = JSON.parse(readFileSync(DEFAULT_DATA_PATH, 'utf8'));
  const result = validateCountryGuidelinesBundle(bundle, schema, { requireFullSeedCoverage: true });
  if (!result.ok) {
    console.error('Country guidelines validation FAILED:');
    for (const err of result.errors) console.error('  - ' + err);
    process.exit(1);
  }
  console.log(
    `Country guidelines validated: ${result.stats.itemCount} items, ` +
    `${result.stats.conditionCount}/7 conditions, ` +
    `${result.stats.countryCount} jurisdictions (${result.stats.countriesCovered.join(', ')}).`
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
