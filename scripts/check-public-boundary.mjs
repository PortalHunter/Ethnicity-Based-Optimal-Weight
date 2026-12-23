// Fail-closed CI check enforcing the strict public/private repository boundary.
// Blocks local caches, database/model binaries, private refinery paths, unreviewed
// uppercase LLM status markers, and hashed private sibling-project identifiers.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const selfRel = 'scripts/check-public-boundary.mjs';

const SKIP_DIRS = new Set(['.git', 'node_modules']);
const FORBIDDEN_EXTS = new Set([
  '.sqlite', '.sqlite3', '.db', '.bundle', '.gguf',
  '.ggml', '.safetensors', '.parquet', '.pkl', '.rtf'
]);
const BINARY_EXTS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.pdf',
  '.woff', '.woff2', '.ttf', '.otf', '.zip', '.gz', '.tar', '.mp4', '.mp3'
]);

const FORBIDDEN_PATH_PATTERNS = [
  /(?:^|\/)(?:private-pipeline|doc_cache|backups|scraper|raw-intake|handoff-prompts)(?:\/|$)/i,
  /(?:^|\/)docs\/atlas\/handoffs(?:\/|$)/i,
  /(?:^|\/)MASTER_EXECUTION_PLAN\.md$/i,
  /(?:^|\/)(?:yield_guard|import_intake|export_public|batched_extractor|embed_filter)\.[a-z0-9]+$/i,
  /prompt[_-]?transcript/i
];

const FORBIDDEN_CONTENT_PATTERNS = [
  { label: 'local macOS home path', re: /\/Users\/[A-Za-z0-9._-]+\// },
  { label: 'local Linux home path', re: /\/home\/[A-Za-z0-9._-]+\// },
  { label: 'local Windows home path', re: /[A-Za-z]:\\Users\\[A-Za-z0-9._-]+\\/ },
  { label: 'private refinery directory', re: /\bprivate-pipeline\b/i },
  { label: 'private execution plan reference', re: /\bMASTER_EXECUTION_PLAN\b/ },
  { label: 'private sqlite ledger reference', re: /\batlas_(?:health|verification)\.sqlite\b/i },
  { label: 'private local runtime/script identifier', re: /\b(?:hunyuan3d|ista_server|llama-server|yield_guard|batched_extractor|embed_filter)\b/i },
  { label: 'local ollama runtime command', re: /\bollama\s+(?:serve|run|ps)\b/i },
  { label: 'local taskpolicy command', re: /\btaskpolicy\s+-b\b/i },
  { label: 'prompt transcript marker', re: /<USER_REQUEST>|transcript_full\.jsonl/i },
  { label: 'uppercase PROVISIONAL LLM status', re: /\bPROVISIONAL\b/ },
  { label: 'uppercase UNREVIEWED LLM status', re: /\bUNREVIEWED\b/ }
];

// SHA-256 digests of forbidden lowercase private sibling-project/host tokens
// (stored hashed so no private identifier appears in plaintext in the public repo).
const FORBIDDEN_TERM_SHA256 = new Set([
  '4556b05fab3cd52024ad744d5efd7919051e3c100d7febf490ba75be9f490d4b',
  '03d12a48dbf439e585847c8f8fd4b0a1f2086ee101ab886b90f5a333a918d83e',
  '83ff7acc8ce7155bc1ec9a23a92de31c46cfacb5941b6d6057c1e5ae5bade2f0',
  '3d1b90ba5d7c2e11941204ccb021524def861485ec210bd3434c09f320a621e2',
  '486dec2d10f497d24cc902b7281672c47d436b65a0d68a1f9bc3e6ffc894f9ee',
  '0877e28e44694006bdb153cb50b955b6cf55fc6408157522df92e4b0c257007a'
]);

function sha256(str) {
  return createHash('sha256').update(str, 'utf8').digest('hex');
}

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (st.isFile()) out.push(full);
  }
}

function checkSchemaApprovalConst(node, rel, failures, path = '$') {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return;
  if (node.properties && typeof node.properties === 'object' && !Array.isArray(node.properties)) {
    for (const key of ['approval_status', 'review_status']) {
      if (Object.hasOwn(node.properties, key)) {
        const def = node.properties[key];
        if (!def || typeof def !== 'object' || def.const !== 'APPROVED_SCOPED') {
          failures.push(`${rel}: ${path}.properties.${key} must enforce const "APPROVED_SCOPED"`);
        }
      }
    }
  }
  for (const [k, v] of Object.entries(node)) {
    if (Array.isArray(v)) {
      v.forEach((item, idx) => checkSchemaApprovalConst(item, rel, failures, `${path}.${k}[${idx}]`));
    } else if (v && typeof v === 'object') {
      checkSchemaApprovalConst(v, rel, failures, `${path}.${k}`);
    }
  }
}

function checkDataJsonApproval(node, rel, failures) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) checkDataJsonApproval(item, rel, failures);
    return;
  }
  for (const key of ['approval_status', 'review_status']) {
    if (Object.hasOwn(node, key)) {
      const val = String(node[key] ?? '');
      if (val !== 'APPROVED_SCOPED' || /PROVISIONAL|UNREVIEWED/i.test(val)) {
        failures.push(`${rel}: invalid ${key} value "${val}" (must be "APPROVED_SCOPED")`);
      }
    }
  }
  for (const val of Object.values(node)) checkDataJsonApproval(val, rel, failures);
}

const files = [];
walk(root, files);
const failures = [];
let scannedText = 0;

for (const full of files) {
  const rel = relative(root, full).split(sep).join('/');
  const ext = extname(rel).toLowerCase();

  if (FORBIDDEN_EXTS.has(ext)) {
    failures.push(`${rel}: forbidden file extension "${ext}"`);
    continue;
  }
  for (const re of FORBIDDEN_PATH_PATTERNS) {
    if (re.test(rel)) {
      failures.push(`${rel}: forbidden path matching ${re}`);
    }
  }
  if (rel === selfRel || BINARY_EXTS.has(ext)) continue;

  const buf = readFileSync(full);
  if (buf.includes(0)) continue;
  const text = buf.toString('utf8');
  scannedText++;

  for (const { label, re } of FORBIDDEN_CONTENT_PATTERNS) {
    if (re.test(text)) {
      failures.push(`${rel}: forbidden content (${label})`);
    }
  }

  const tokens = text.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [];
  let matchedHashed = false;
  for (let i = 0; i < tokens.length; i++) {
    if (FORBIDDEN_TERM_SHA256.has(sha256(tokens[i]))) {
      matchedHashed = true;
      break;
    }
    if (i + 1 < tokens.length && FORBIDDEN_TERM_SHA256.has(sha256(tokens[i] + ' ' + tokens[i + 1]))) {
      matchedHashed = true;
      break;
    }
  }
  if (matchedHashed) {
    failures.push(`${rel}: forbidden reference to private sibling project or local host identifier`);
  }

  if (rel.startsWith('data/') && ext === '.json') {
    try {
      const parsed = JSON.parse(text);
      if (rel.startsWith('data/schemas/') && rel.endsWith('.schema.json')) {
        checkSchemaApprovalConst(parsed, rel, failures);
      } else {
        checkDataJsonApproval(parsed, rel, failures);
      }
    } catch (err) {
      failures.push(`${rel}: invalid JSON (${err.message})`);
    }
  }
}

if (failures.length > 0) {
  console.error('Public/private boundary check FAILED:');
  for (const f of failures) console.error('  - ' + f);
  process.exit(1);
}

console.log(`Public/private boundary check passed (${files.length} files inspected, ${scannedText} text files scanned).`);
