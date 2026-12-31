// Data integrity, boundary-cleanliness, and real-browser E2E smoke tests for /atlas/.
// Uses puppeteer-core when installed (GitHub Actions CI), or falls back to a minimal
// built-in Chrome DevTools Protocol WebSocket client when running locally without node_modules.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, relative, resolve, sep } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import {
  DEFAULT_DATA_PATH as LINEAGE_DATA_PATH,
  DEFAULT_SCHEMA_PATH as LINEAGE_SCHEMA_PATH,
  validateAtlasLineageBundle,
} from '../scripts/check-atlas-lineage.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const BASE_PREFIX = '/Ethnicity-Based-Optimal-Weight';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.md': 'text/markdown; charset=utf-8',
};

const context = vm.createContext({});
vm.runInContext(readFileSync(new URL('../atlas/data.js', import.meta.url), 'utf8'), context);
const projection = JSON.parse(JSON.stringify(context.AtlasData));
vm.runInContext(readFileSync(new URL('../atlas/globe-data.js', import.meta.url), 'utf8'), context);
const globe = context.AtlasGlobeData;
const journalsPayload = JSON.parse(readFileSync(new URL('../atlas/journals.json', import.meta.url), 'utf8'));

function publicHttps(value) {
  const url = new URL(value);
  assert.equal(url.protocol, 'https:', `Expected HTTPS URL: ${value}`);
  assert.equal(url.username + url.password, '', `Unexpected URL credentials: ${value}`);
  for (const field of url.searchParams.keys()) {
    assert.doesNotMatch(field, /^(token|access_token|password|api_key|sessionid|signature)$/i);
  }
}

test('Atlas exports only reviewed directory fields and public citation links', () => {
  const { areas, institutions, types, conditions } = projection;
  const known = new Set(areas.map(({ code }) => code));
  assert.equal(institutions.length, 685);
  assert.equal(new Set(institutions.map(({ id }) => id)).size, institutions.length);
  assert.equal(Object.keys(types).length, 9);
  for (const item of institutions) {
    assert.deepEqual(Object.keys(item).sort(), [
      'checked', 'conditions', 'id', 'local', 'name', 'places', 'source', 'status', 'type',
    ]);
    assert.ok(Object.hasOwn(types, item.type));
    assert.ok(['authority', 'identity', 'publication', 'network'].includes(item.status));
    assert.ok(!item.name.includes('translated_by_reviewer'), item.id);
    publicHttps(item.source);
    for (const place of item.places) {
      assert.ok(known.has(place.code));
      publicHttps(place.source);
    }
    for (const [condition, items] of Object.entries(item.conditions)) {
      assert.ok(Object.hasOwn(conditions, condition));
      for (const link of items) {
        assert.deepEqual(Object.keys(link).sort(), ['evidence', 'source']);
        assert.ok(['S1', 'S2', 'H', 'article', 'programme'].includes(link.evidence));
        publicHttps(link.source);
      }
    }
  }
  assert.doesNotMatch(
    JSON.stringify(projection),
    /candidate_claim|ancestry_key|APPROVED_EDUCATIONAL|org:provisional:|translated_by_reviewer/
  );
});

test('Atlas area coverage preserves M49 keys and distinguishes gaps', () => {
  const { areas, coverage, conditions } = projection;
  assert.equal(areas.length, 248);
  const keys = areas.map(({ code }) => code);
  assert.equal(new Set(keys).size, 248);
  assert.equal(Object.keys(conditions).length, 7);
  assert.ok(keys.every((code) => /^\d{3}$/.test(code)));
  assert.ok(!keys.includes('158'));
  assert.deepEqual(Object.keys(coverage).sort(), [...keys].sort());
  for (const code of keys) {
    assert.deepEqual(Object.keys(coverage[code]).sort(), Object.keys(conditions).sort());
  }
  assert.equal(areas.find(({ code }) => code === '010').status, 'SOURCE_SUPPORTED_SHARED_OR_DEVOLVED_AUTHORITY');
  assert.equal(areas.find(({ code }) => code === '732').status, 'UNRESOLVED_CONFLICT_EXTERNAL_REVIEW');
  assert.equal(areas.find(({ code }) => code === '260').status, 'SOURCE_SUPPORTED_DELEGATED_AUTHORITY');
});

test('Atlas coverage counts and statuses maintain 100% parity across all 1,736 cells', () => {
  const { areas, coverage, institutions, conditions } = projection;
  const conditionKeys = Object.keys(conditions);
  assert.equal(areas.length * conditionKeys.length, 1736);

  const actualByCell = new Map();
  for (const { code } of areas) {
    for (const cond of conditionKeys) actualByCell.set(`${code}:${cond}`, new Set());
  }
  for (const inst of institutions) {
    const placeCodes = new Set(inst.places.map(({ code }) => code));
    for (const [cond, links] of Object.entries(inst.conditions)) {
      if (!Array.isArray(links) || links.length === 0) continue;
      for (const code of placeCodes) {
        const key = `${code}:${cond}`;
        if (actualByCell.has(key)) actualByCell.get(key).add(inst.id);
      }
    }
  }

  let checked = 0;
  for (const { code } of areas) {
    for (const cond of conditionKeys) {
      const cell = coverage[code][cond];
      const expectedCount = actualByCell.get(`${code}:${cond}`).size;
      assert.equal(cell.count, expectedCount, `Coverage count mismatch at ${code}/${cond}: got ${cell.count}, expected ${expectedCount}`);
      assert.equal(
        cell.status === 'qualified',
        expectedCount > 0,
        `Coverage status mismatch at ${code}/${cond}: status=${cell.status}, count=${expectedCount}`
      );
      if (expectedCount === 0) {
        assert.ok(['bounded', 'historical', 'limited'].includes(cell.status), `Unexpected zero-count status at ${code}/${cond}: ${cell.status}`);
      }
      checked += 1;
    }
  }
  assert.equal(checked, 1736);

  // Spot-check #145 joint Argentine co-issuers and #148 bounded M49 areas
  for (const id of ['B:B-AR-SAHA', 'B:B-AR-SAC', 'B:B-AR-FAC']) {
    const entry = institutions.find((item) => item.id === id);
    assert.ok(entry, `Missing Argentine co-issuer ${id}`);
    assert.match(entry.places[0].role, /joint co-issuer/i, id);
  }
  assert.equal(coverage['032'].hypertension.count, 4);
  assert.equal(coverage['032'].hypertension.status, 'qualified');
  for (const code of ['086', '162', '166', '238', '336', '408', '520', '570', '574', '581', '612', '652', '654', '732', '744', '772']) {
    for (const cond of conditionKeys) {
      assert.deepEqual(coverage[code][cond], { count: 0, status: 'bounded' }, `#148 area ${code}/${cond} must stay bounded`);
    }
  }
});

test('Globe connections have unique identifiers, public citations and valid endpoints', () => {
  const { nodes, edges, dots, coasts } = globe;
  const m49 = new Set(projection.areas.map(({ code }) => code));
  const institutions = new Set(projection.institutions.map(({ id }) => id));
  const allowed = new Set(['authority', 'coverage', 'membership', 'cooperation', 'office', 'organization', 'research']);
  const used = new Set();
  const ids = new Set();
  assert.equal(Object.keys(nodes).length, 616);
  assert.equal(edges.length, 850);
  assert.equal(coasts.length, 127);
  assert.equal(dots.length, 1338);
  let mappable = 0;
  const unmappedEdges = [];
  for (const { id, left, right, kind, source } of edges) {
    assert.ok(!ids.has(id), id);
    ids.add(id);
    assert.ok(left !== right && Object.hasOwn(nodes, left) && Object.hasOwn(nodes, right), id);
    assert.ok(allowed.has(kind), kind);
    publicHttps(source);
    used.add(left);
    used.add(right);
    if (nodes[left].position && nodes[right].position) mappable++;
    else unmappedEdges.push({ id, left, right, kind });
  }
  assert.ok(mappable / edges.length >= 0.85, `Expected >=85% mappable edges, got ${mappable}/${edges.length}`);
  assert.equal(mappable, 848);
  assert.equal(edges.length - mappable, 2);
  assert.ok(
    unmappedEdges.every((e) => e.left === 'D:EU' || e.right === 'D:EU'),
    `Expected all unmapped edges to involve D:EU, got ${JSON.stringify(unmappedEdges)}`
  );
  assert.ok(Object.keys(nodes).every((key) => used.has(key) || nodes[key].precision));
  const position = ([lon, lat]) => {
    assert.ok(Number.isFinite(lon) && Math.abs(lon) <= 180);
    assert.ok(Number.isFinite(lat) && Math.abs(lat) <= 90);
  };
  let verifiedAuthorityNodes = 0;
  for (const [key, node] of Object.entries(nodes)) {
    assert.ok(!node.title.includes('translated_by_reviewer'), key);
    if (node.position) position(node.position);
    if (node.area) assert.ok(m49.has(node.area), key);
    if (key.startsWith('m49:')) assert.equal(key, 'm49:' + node.area);
    else {
      assert.ok(institutions.has(key) || (key.startsWith('office:') && node.precision), key);
      if (node.position) publicHttps(node.locationSource);
      if (['site', 'street'].includes(node.precision)) {
        assert.ok(node.address);
        publicHttps(node.coordinateSource);
      } else if (node.coordinateSource !== undefined) {
        publicHttps(node.coordinateSource);
      }
      if (key.startsWith('A:') && node.position && node.coordinateSource) {
        publicHttps(node.coordinateSource);
        verifiedAuthorityNodes++;
      }
    }
  }
  assert.ok(verifiedAuthorityNodes >= 281, `Expected >=281 A:* authority nodes with coordinates + HTTPS coordinateSource, got ${verifiedAuthorityNodes}`);
  const allAuthorityNodes = Object.keys(nodes).filter((k) => k.startsWith('A:'));
  assert.equal(allAuthorityNodes.length, 283);
  assert.ok(allAuthorityNodes.every((k) => Array.isArray(nodes[k].position)), 'Expected all 283/283 A:* nodes to be positioned');
  const areasWithPositionedAuthority = new Set(
    edges
      .filter((e) => e.kind === 'authority' && e.left.startsWith('A:') && e.right.startsWith('m49:') && Array.isArray(nodes[e.left].position))
      .map((e) => e.right.slice(4))
  );
  assert.equal(areasWithPositionedAuthority.size, 248, `Expected all 248 UN M49 areas to have >= 1 positioned A:* node, got ${areasWithPositionedAuthority.size}`);
  for (const code of m49) {
    assert.ok(areasWithPositionedAuthority.has(code), `M49 area ${code} is missing a positioned A:* authority node`);
  }
  assert.equal(nodes['D:EU'].position, null);
  dots.forEach(position);
  coasts.forEach((ring) => ring.forEach(position));
});

test('Globe shows source attribution separately from medical evidence appraisal', () => {
  const research = globe.edges.filter((edge) => edge.kind === 'research');
  assert.ok(research.length >= 60, `Expected >= 60 research collaboration edges, got ${research.length}`);
  assert.equal(research.length, 87);
  for (const edge of research) {
    assert.match(edge.id, /^research:pub:/);
    assert.ok(edge.left.startsWith('B:') && edge.right.startsWith('B:'));
    assert.ok(globe.nodes[edge.left].position && globe.nodes[edge.right].position, `Unpositioned research edge endpoint: ${edge.id}`);
    assert.notEqual(globe.nodes[edge.left].area, globe.nodes[edge.right].area);
    assert.equal(edge.label, 'Attributed authorship in a shared research publication');
    publicHttps(edge.source);
  }
  assert.doesNotMatch(JSON.stringify(globe.edges), /APPROVED_EDUCATIONAL|ancestry_key|candidate_claim/);
  const indonesia = globe.edges.filter((edge) => edge.left === 'm49:360' && edge.kind === 'coverage');
  assert.equal(indonesia.length, 1);
  assert.equal(indonesia[0].right, 'D:WHO_WPRO');
});

test('Globe keeps health authority remit, office coverage and organizational roles distinct', () => {
  const { nodes, edges } = globe;
  function link(left, right, kind) {
    assert.ok(edges.some((edge) => edge.left === left && edge.right === right && edge.kind === kind),
      [left, right, kind].join(' '));
  }
  assert.equal(nodes['D:WHO'].precision, 'site');
  assert.match(nodes['D:WHO'].address, /Avenue Appia 20/);
  assert.equal(nodes['D:PAHO'].precision, 'street');
  assert.deepEqual(nodes['D:PAHO'].position, nodes['D:WHO_AMRO'].position);
  assert.notDeepEqual(nodes['D:AU'].position, nodes['D:AFRICA_CDC'].position);
  assert.equal(nodes['D:EU'].position, null);
  link('D:EMA', 'D:EU', 'organization');
  link('office:africa-cdc-west', 'D:AFRICA_CDC', 'organization');
  link('D:AFRICA_CDC', 'D:AU', 'organization');
  link('D:WHO_MCO_BARBADOS', 'D:PAHO', 'organization');
  link('D:PAHO', 'D:WHO_AMRO', 'organization');
  link('D:WHO_MCO_SAMOA', 'D:WHO_WPRO', 'organization');
  link('m49:184', 'D:WHO_MCO_SAMOA', 'office');
  link('A:gov-360-001', 'm49:360', 'authority');
  assert.ok(!edges.some((edge) => edge.left.startsWith('A:') && edge.right.startsWith('D:WHO')));
});

test('Distilled journals.json is valid and /atlas/ contains zero internal agent or handoff clutter', () => {
  const m49 = new Set(projection.areas.map(({ code }) => code));
  const instById = new Map(projection.institutions.map((item) => [item.id, item]));
  const allowedBasis = new Set([
    'original_english',
    'english_translation',
    'publisher_translation',
    'bilingual_index_title',
    'publisher_bilingual_title',
  ]);
  assert.equal(journalsPayload.schema_version, '1.0.0');
  assert.ok(journalsPayload.journal_count >= 180, `Expected >= 180 journals, got ${journalsPayload.journal_count}`);
  assert.equal(journalsPayload.journals.length, journalsPayload.journal_count);
  assert.equal(journalsPayload.discovery_index_count, 13);
  assert.equal(journalsPayload.discovery_indexes.length, 13);
  const indexIds = new Set(journalsPayload.discovery_indexes.map((ix) => ix.id));
  for (const ix of journalsPayload.discovery_indexes) {
    assert.ok(ix.id.startsWith('C:index:'), ix.id);
    publicHttps(ix.source_url);
  }
  const seen = new Set();
  const macroRegions = new Set();
  let origJournalCount = 0;
  let totalIndexLinks = 0;
  for (const journal of journalsPayload.journals) {
    assert.ok(!seen.has(journal.id), journal.id);
    seen.add(journal.id);
    if (journal.id.startsWith('C:journal:')) {
      const inst = instById.get(journal.id);
      assert.ok(inst, `Missing institution for original journal ${journal.id}`);
      assert.equal(inst.type, 'journal');
      origJournalCount += 1;
    } else {
      assert.ok(
        journal.id.startsWith('OA:journal:') || journal.id.startsWith('DOAJ:journal:'),
        `Unexpected journal id prefix: ${journal.id}`
      );
      if (journal.macro_region) macroRegions.add(journal.macro_region);
    }
    assert.ok(m49.has(journal.publisher_area_m49), journal.publisher_area_m49);
    assert.ok(journal.publisher_area_name, journal.id);
    assert.ok(Array.isArray(journal.conditions), journal.id);
    assert.ok(Array.isArray(journal.indexes), journal.id);
    assert.ok(allowedBasis.has(journal.translation_basis), journal.translation_basis);
    publicHttps(journal.source_url);
    if (journal.peer_review_policy_url !== null) publicHttps(journal.peer_review_policy_url);
    if (journal.retraction_policy_url !== null) publicHttps(journal.retraction_policy_url);
    for (const ix of journal.indexes) {
      assert.ok(indexIds.has(ix.id), `${journal.id} -> ${ix.id}`);
      assert.ok(ix.role && ix.name, `${journal.id} -> ${ix.id}`);
      publicHttps(ix.source_url);
      totalIndexLinks += 1;
    }
    assert.ok(!journal.name.includes('translated_by_reviewer'), journal.id);
  }
  assert.equal(origJournalCount, 27, 'All 27 original C:journal:* entries must be preserved');
  assert.ok(macroRegions.size >= 6, `Expected >= 6 macro-regions, got ${macroRegions.size}: ${[...macroRegions].join(', ')}`);
  assert.equal(journalsPayload.index_link_count, totalIndexLinks);
  assert.ok(totalIndexLinks >= 14, `Expected >= 14 index links, got ${totalIndexLinks}`);

  assert.equal(existsSync(resolve(ROOT, 'docs/atlas/' + 'handoffs')), false);
  assert.equal(existsSync(resolve(ROOT, 'atlas-preview')), false);

  const officeCsv = readFileSync(new URL('../atlas/office-locations.csv', import.meta.url), 'utf8').trim();
  const officeLines = officeCsv.split(/\r?\n/);
  assert.equal(officeLines.length, 326);

  const forbidden = [
    'Ethni' + 'cy',
    'docs/atlas/' + 'handoffs',
    'translated_by_reviewer',
    'pull/150',
    'issues/149',
    'Team E',
    'hand' + 'off',
    'PROVI' + 'SIONAL',
    'UNRE' + 'VIEWED',
  ];
  const atlasDir = resolve(ROOT, 'atlas');
  const walk = (dir) => readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
  for (const full of walk(atlasDir)) {
    const rel = relative(ROOT, full).split(sep).join('/');
    const text = readFileSync(full, 'utf8');
    for (const token of forbidden) {
      assert.ok(!text.includes(token), `${rel} contains forbidden token: ${token}`);
    }
  }
});

test('Atlas guideline lineage bundle passes schema, coordinate parity, and fail-closed negative tests', () => {
  const schema = JSON.parse(readFileSync(LINEAGE_SCHEMA_PATH, 'utf8'));
  const bundle = JSON.parse(readFileSync(LINEAGE_DATA_PATH, 'utf8'));
  const res = validateAtlasLineageBundle(bundle, schema, {
    requireFullSeedCoverage: true,
    checkGlobeCoordParity: true,
  });
  assert.equal(res.ok, true, res.errors.join('; '));
  assert.equal(res.stats.itemCount, bundle.items.length);
  assert.ok(res.stats.itemCount >= 328, `Expected >= 328 lineage items after Wave 10, got ${res.stats.itemCount}`);
  assert.equal(res.stats.conditionCount, 7);
  assert.deepEqual(res.stats.lineageTypes, ['adapted_regional', 'borrowed_who_us_eu', 'native_cohort', 'unknown']);
  const countByCond = (cond) => bundle.items.filter((i) => i.condition === cond).length;
  assert.ok(countByCond('gout') >= 14, `Expected >= 14 gout lineage items, got ${countByCond('gout')}`);
  assert.ok(countByCond('lactose') >= 13, `Expected >= 13 lactose lineage items, got ${countByCond('lactose')}`);
  assert.ok(countByCond('celiac') >= 17, `Expected >= 17 celiac lineage items, got ${countByCond('celiac')}`);
  assert.ok(countByCond('hemochromatosis') >= 16, `Expected >= 16 hemochromatosis lineage items, got ${countByCond('hemochromatosis')}`);
  assert.ok(countByCond('dyslipidemia') >= 33, `Expected >= 33 dyslipidemia lineage items, got ${countByCond('dyslipidemia')}`);
  const coveredNonUnknown = new Set(bundle.items.filter((i) => i.lineage_type !== 'unknown').map((i) => i.country_iso));
  const unknownM49Areas = projection.areas.filter((a) => !coveredNonUnknown.has(a.iso));
  assert.ok(unknownM49Areas.length <= 15, `Expected <= 15 unknown M49 areas after Wave 4, got ${unknownM49Areas.length}`);
  const euSeed = bundle.items.find((i) => i.export_id === 'SEED-ATLAS-012');
  assert.equal(euSeed?.coordinate_precision, 'list-only', 'SEED-ATLAS-012 (EU) must stay list-only');
  assert.equal(globe.nodes['D:EU']?.position, null, 'D:EU must stay position: null');

  const clone = () => JSON.parse(JSON.stringify(bundle));

  // Non-APPROVED_SCOPED rejected
  const badStatus = clone();
  badStatus.items[0].approval_status = 'PROVI' + 'SIONAL';
  assert.equal(validateAtlasLineageBundle(badStatus, schema, { requireFullSeedCoverage: false }).ok, false);

  // Fabricated coordinates on list-only rejected
  const badListOnly = clone();
  const euItem = badListOnly.items.find((i) => i.country_iso === 'EU');
  euItem.latitude = 50.0;
  euItem.longitude = 10.0;
  assert.equal(validateAtlasLineageBundle(badListOnly, schema, { requireFullSeedCoverage: false }).ok, false);

  // Missing coordinates on interpolated rejected
  const badInterp = clone();
  delete badInterp.items[0].latitude;
  assert.equal(validateAtlasLineageBundle(badInterp, schema, { requireFullSeedCoverage: false }).ok, false);

  // Bot reviewer rejected
  const badReviewer = clone();
  badReviewer.items[0].reviewed_by = 'auto-bot';
  assert.equal(validateAtlasLineageBundle(badReviewer, schema, { requireFullSeedCoverage: false }).ok, false);

  // Non-HTTPS URL rejected
  const badUrl = clone();
  badUrl.items[0].source_url = 'http://example.org/guideline';
  assert.equal(validateAtlasLineageBundle(badUrl, schema, { requireFullSeedCoverage: false }).ok, false);

  // Invalid lineage_type rejected
  const badLineage = clone();
  badLineage.items[0].lineage_type = 'unverified_guess';
  assert.equal(validateAtlasLineageBundle(badLineage, schema, { requireFullSeedCoverage: false }).ok, false);

  // Coordinate mismatch vs. globe-data.js Natural Earth point rejected
  const badCoord = clone();
  badCoord.items[0].latitude = 12.34;
  assert.equal(validateAtlasLineageBundle(badCoord, schema, { requireFullSeedCoverage: false, checkGlobeCoordParity: true }).ok, false);
});

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  return candidates.find(existsSync) || null;
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (!pathname.startsWith(BASE_PREFIX + '/') && pathname !== BASE_PREFIX) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    if (pathname === BASE_PREFIX) {
      res.writeHead(302, { Location: `${BASE_PREFIX}/` });
      res.end();
      return;
    }

    let rel = pathname.slice(BASE_PREFIX.length + 1);
    if (!rel || rel.endsWith('/')) rel += 'index.html';
    const full = resolve(ROOT, rel);
    if (!full.startsWith(resolve(ROOT))) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    if (!existsSync(full) || !statSync(full).isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const mime = MIME[extname(full).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime });
    res.end(readFileSync(full));
  });

  return new Promise((resolvePromise, reject) => {
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolvePromise({ server, origin: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function createCdpDriver(chromePath) {
  const profileDir = mkdtempSync(join(tmpdir(), 'atlas-cdp-'));
  const proc = spawn(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--user-data-dir=' + profileDir,
    '--remote-debugging-port=0',
    'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });

  const wsUrl = await new Promise((resolvePromise, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error('Timed out waiting for Chrome DevTools endpoint')), 12000);
    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolvePromise(m[1]);
      }
    });
    proc.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error('Chrome exited before CDP ready with code ' + code));
    });
  });

  const baseHttp = wsUrl.replace(/^ws:/, 'http:').replace(/\/devtools\/browser\/.*$/, '');
  const listRes = await fetch(baseHttp + '/json/list');
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  if (!pageTarget?.webSocketDebuggerUrl) {
    throw new Error('Could not find Chrome page debugging target');
  }

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolvePromise, reject) => {
    ws.addEventListener('open', resolvePromise, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();

  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(String(event.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve: resFn, reject: rejFn } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rejFn(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resFn(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method)) fn(msg.params);
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    return new Promise((resolvePromise, reject) => {
      pending.set(id, { resolve: resolvePromise, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  function on(method, fn) {
    if (!listeners.has(method)) listeners.set(method, []);
    listeners.get(method).push(fn);
  }

  await send('Page.enable');
  await send('Page.bringToFront');
  await send('Runtime.enable');
  await send('Network.enable');

  const pageErrors = [];
  const consoleErrors = [];
  const requests = [];
  const failedResponses = [];

  on('Runtime.exceptionThrown', (params) => {
    pageErrors.push(params.exceptionDetails?.text || 'Runtime exception');
  });
  on('Runtime.consoleAPICalled', (params) => {
    if (params.type === 'error') {
      consoleErrors.push((params.args || []).map((a) => a.value ?? a.description ?? '').join(' '));
    }
  });
  on('Network.requestWillBeSent', (params) => {
    if (params.request?.url) requests.push(params.request.url);
  });
  on('Network.responseReceived', (params) => {
    if (params.response && params.response.status >= 400) {
      failedResponses.push(`${params.response.status} ${params.response.url}`);
    }
  });

  async function evaluate(fnOrExpr, arg) {
    const expression = typeof fnOrExpr === 'function'
      ? `(${fnOrExpr.toString()})(${arg === undefined ? '' : JSON.stringify(arg)})`
      : fnOrExpr;
    const res = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error('Eval error: ' + (res.exceptionDetails.text || res.exceptionDetails.exception?.description));
    }
    return res.result?.value;
  }

  async function goto(url) {
    const loaded = new Promise((resolvePromise) => {
      const handler = () => {
        const list = listeners.get('Page.loadEventFired') || [];
        const idx = list.indexOf(handler);
        if (idx !== -1) list.splice(idx, 1);
        resolvePromise();
      };
      on('Page.loadEventFired', handler);
    });
    await send('Page.navigate', { url });
    await loaded;
  }

  async function waitFor(fn, arg, timeoutMs = 8000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const ok = await evaluate(fn, arg);
      if (ok) return;
      await new Promise((r) => setTimeout(r, 40));
    }
    throw new Error('Timed out waiting for condition: ' + fn.toString());
  }

  async function setViewport(width, height) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width <= 600,
    });
  }

  async function setReducedMotion(enabled) {
    await send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: enabled ? 'reduce' : 'no-preference' }],
    });
  }

  async function pressKey(key, code, keyCode) {
    const params = { type: 'keyDown', key, code, windowsVirtualKeyCode: keyCode };
    if (key.length === 1) {
      params.text = key;
      params.unmodifiedText = key;
    }
    await send('Input.dispatchKeyEvent', params);
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: keyCode });
  }

  async function close() {
    try { ws.close(); } catch { /* ignore */ }
    proc.kill('SIGTERM');
    await new Promise((r) => setTimeout(r, 200));
    try { rmSync(profileDir, { recursive: true, force: true }); } catch { /* ignore */ }
  }

  return {
    pageErrors,
    consoleErrors,
    requests,
    failedResponses,
    evaluate,
    goto,
    waitFor,
    setViewport,
    setReducedMotion,
    pressKey,
    close,
  };
}

async function createPuppeteerDriver(puppeteerMod, chromePath) {
  const puppeteer = puppeteerMod.default || puppeteerMod;
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  });
  const page = await browser.newPage();

  const pageErrors = [];
  const consoleErrors = [];
  const requests = [];
  const failedResponses = [];

  page.on('pageerror', (e) => pageErrors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('request', (r) => requests.push(r.url()));
  page.on('response', (res) => { if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`); });

  return {
    pageErrors,
    consoleErrors,
    requests,
    failedResponses,
    evaluate: (fn, arg) => (arg === undefined ? page.evaluate(fn) : page.evaluate(fn, arg)),
    goto: (url) => page.goto(url, { waitUntil: 'load' }),
    waitFor: (fn, arg, timeoutMs = 8000) => page.waitForFunction(fn, { timeout: timeoutMs }, arg),
    setViewport: (width, height) => page.setViewport({ width, height, isMobile: width <= 600 }),
    setReducedMotion: (enabled) => page.emulateMediaFeatures([
      { name: 'prefers-reduced-motion', value: enabled ? 'reduce' : 'no-preference' },
    ]),
    pressKey: (key) => page.keyboard.press(key),
    close: () => browser.close(),
  };
}

async function openDriver(chromePath) {
  try {
    const mod = await import('puppeteer-core');
    return await createPuppeteerDriver(mod, chromePath);
  } catch {
    return await createCdpDriver(chromePath);
  }
}

const CHROME = findChrome();

test('Atlas browser smoke test: globe, directory, navigation, mobile & zero external requests', {
  skip: !CHROME && 'Chrome missing (set CHROME_PATH)',
}, async () => {
  const lineageBundle = JSON.parse(readFileSync(LINEAGE_DATA_PATH, 'utf8'));
  const lineageItems = lineageBundle.items;
  const totalLineageCount = lineageItems.length;
  const borrowedLineageCount = lineageItems.filter((i) => i.lineage_type === 'borrowed_who_us_eu').length;
  const adaptedLineageCount = lineageItems.filter((i) => i.lineage_type === 'adapted_regional').length;
  const hemoNativeItems = lineageItems.filter((i) => i.lineage_type === 'native_cohort' && i.condition === 'hemochromatosis');
  const hemoNativeCount = hemoNativeItems.length;
  const hemoNativeMapped = hemoNativeItems.filter((i) => i.coordinate_precision !== 'list-only' && Number.isFinite(i.latitude) && Number.isFinite(i.longitude)).length;
  const hemoNativeListOnly = hemoNativeCount - hemoNativeMapped;
  const dyslipItems = lineageItems.filter((i) => i.condition === 'dyslipidemia');
  const dyslipTotalCount = dyslipItems.length;
  const dyslipBorrowedItems = dyslipItems.filter((i) => i.lineage_type === 'borrowed_who_us_eu');
  const dyslipBorrowedCount = dyslipBorrowedItems.length;
  const dyslipCoveredExactIsos = new Set(dyslipItems.filter((i) => i.lineage_type !== 'unknown').map((i) => i.country_iso));
  const unknownGlobeDyslipCount = projection.areas.filter((a) => !dyslipCoveredExactIsos.has(a.iso)).length;
  const areaIsoSet = new Set(projection.areas.map((a) => a.iso).filter(Boolean));
  const resolveAreaIso = (iso) => {
    const raw = String(iso || '');
    return areaIsoSet.has(raw) ? raw : (areaIsoSet.has(raw.split('-')[0]) ? raw.split('-')[0] : null);
  };
  const dyslipBorrowedAreaCount = new Set(dyslipBorrowedItems.map((i) => resolveAreaIso(i.country_iso)).filter(Boolean)).size;
  const dyslipCoveredDirIsos = new Set(dyslipItems.map((i) => resolveAreaIso(i.country_iso)).filter(Boolean));
  const unknownDirDyslipCount = projection.areas.filter((a) => !dyslipCoveredDirIsos.has(a.iso)).length;

  const { server, origin } = await startStaticServer();
  const driver = await openDriver(CHROME);

  try {
    await driver.setViewport(1280, 850);
    await driver.goto(`${origin}${BASE_PREFIX}/atlas/`);
    await driver.waitFor(() => (
      document.getElementById('area-total')?.textContent === '248'
      && document.getElementById('entity-total')?.textContent === '685'
      && document.querySelectorAll('#connection-list button').length > 0
    ));

    const desktopInit = await driver.evaluate(() => {
      const rect = document.getElementById('globe-canvas').getBoundingClientRect();
      return {
        canvasWidth: rect.width,
        canvasHeight: rect.height,
        globeCount: document.getElementById('globe-count').textContent,
        legendCount: document.querySelectorAll('#globe-legend .legend-item').length,
        snapshotTag: document.getElementById('snapshot-tag').textContent,
        navLinks: [...document.querySelectorAll('.site-nav a')].map((a) => ({
          href: a.getAttribute('href'),
          current: a.getAttribute('aria-current'),
        })),
      };
    });
    assert.ok(desktopInit.canvasWidth > 200 && desktopInit.canvasHeight > 200);
    assert.match(desktopInit.globeCount, /848 mappable.*2 list only/);
    assert.equal(desktopInit.legendCount, 7);
    assert.match(desktopInit.snapshotTag, /Pinned snapshot 71c2a92/);
    assert.ok(desktopInit.navLinks.some((l) => l.href === '../index.html'));
    assert.ok(desktopInit.navLinks.some((l) => l.href === '../bridge/'));
    assert.ok(desktopInit.navLinks.some((l) => l.href === 'index.html' && l.current === 'page'));
    assert.ok(desktopInit.navLinks.some((l) => l.href === '../research-preview.html'));

    // Revolving globe: auto-rotation, Play/Pause toggle, rAF cadence & auto-pause on focus/interaction
    const playBtnInit = await driver.evaluate(() => {
      const btn = document.getElementById('globe-play-toggle');
      return {
        exists: Boolean(btn),
        ariaPressed: btn?.getAttribute('aria-pressed'),
        text: btn?.textContent?.trim(),
        state: globalThis.AtlasGlobeState?.(),
      };
    });
    assert.equal(playBtnInit.exists, true, 'Missing #globe-play-toggle button');
    assert.equal(playBtnInit.ariaPressed, 'true', 'Globe should start playing without reduced motion');
    assert.equal(playBtnInit.state.playing, true);
    assert.equal(playBtnInit.state.reducedMotion, false);

    // Measure continuous rAF cadence and longitude advancement over ~800ms
    const rotStart = await driver.evaluate(() => ({ ...globalThis.AtlasGlobeState(), t: performance.now() }));
    await new Promise((r) => setTimeout(r, 800));
    const rotEnd = await driver.evaluate(() => ({ ...globalThis.AtlasGlobeState(), t: performance.now() }));
    const dtSec = Math.max(0.001, (rotEnd.t - rotStart.t) / 1000);
    const frameDelta = rotEnd.rafTicks - rotStart.rafTicks;
    const measuredFps = frameDelta / dtSec;
    const lonDelta = Math.abs(rotEnd.lon - rotStart.lon);
    assert.ok(frameDelta >= 5, `Expected continuous rAF ticks while playing, got ${frameDelta} frames in ${dtSec.toFixed(2)}s`);
    assert.ok(lonDelta > 0.25, `Expected auto-rotation longitude to advance, got delta=${lonDelta.toFixed(4)}`);
    console.log(`[atlas-preview] Auto-rotation check: ${frameDelta} frames / ${dtSec.toFixed(2)}s (~${measuredFps.toFixed(1)} fps), lon Δ=${lonDelta.toFixed(2)}°`);

    // Pause button stops rotation and updates aria-pressed
    await driver.evaluate(() => document.getElementById('globe-play-toggle').click());
    await driver.waitFor(() => document.getElementById('globe-play-toggle').getAttribute('aria-pressed') === 'false');
    const pausedStart = await driver.evaluate(() => globalThis.AtlasGlobeState());
    await new Promise((r) => setTimeout(r, 300));
    const pausedEnd = await driver.evaluate(() => globalThis.AtlasGlobeState());
    assert.equal(pausedEnd.playing, false);
    assert.ok(Math.abs(pausedEnd.lon - pausedStart.lon) < 0.01, `Paused globe should not rotate, got delta=${pausedEnd.lon - pausedStart.lon}`);

    // Resume via Play button, then verify canvas focus auto-pauses immediately
    await driver.evaluate(() => document.getElementById('globe-play-toggle').click());
    await driver.waitFor(() => document.getElementById('globe-play-toggle').getAttribute('aria-pressed') === 'true');
    await driver.evaluate(() => {
      const c = document.getElementById('globe-canvas');
      c.focus();
      if (document.activeElement === c && document.getElementById('globe-play-toggle').getAttribute('aria-pressed') === 'true') {
        c.dispatchEvent(new FocusEvent('focus'));
      }
    });
    await driver.waitFor(() => document.getElementById('globe-play-toggle').getAttribute('aria-pressed') === 'false');
    assert.equal(await driver.evaluate(() => globalThis.AtlasGlobeState().playing), false);

    // Resume via Play button, then verify pointer drag auto-pauses immediately
    await driver.evaluate(() => document.getElementById('globe-play-toggle').click());
    await driver.waitFor(() => document.getElementById('globe-play-toggle').getAttribute('aria-pressed') === 'true');
    await driver.evaluate(() => {
      const c = document.getElementById('globe-canvas');
      const r = c.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      c.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 1, button: 0, clientX: x, clientY: y, bubbles: true }));
      c.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, button: 0, clientX: x + 28, clientY: y + 6, bubbles: true }));
      c.dispatchEvent(new PointerEvent('pointerup', { pointerId: 1, button: 0, clientX: x + 28, clientY: y + 6, bubbles: true }));
    });
    await driver.waitFor(() => document.getElementById('globe-play-toggle').getAttribute('aria-pressed') === 'false');
    assert.equal(await driver.evaluate(() => globalThis.AtlasGlobeState().playing), false);

    // Verify guideline-lineage arcs load from local ../data/atlas-lineage.json with zoom-bucket decluttering
    await driver.waitFor((n) => new RegExp(`\\b${n} reviewed provenance records`).test(document.getElementById('lineage-status').textContent), totalLineageCount);
    const lineageArcState = await driver.evaluate(() => ({
      total: globalThis.AtlasGlobeState().lineageArcCount,
      drawn: globalThis.AtlasGlobeState().drawnLineageArcCount,
    }));
    assert.ok(lineageArcState.total >= 180, `Expected >=180 curved guideline-lineage arcs after Wave 4, got ${lineageArcState.total}`);
    assert.ok(
      lineageArcState.drawn > 0 && lineageArcState.drawn < lineageArcState.total,
      `Expected overview lineage arc decluttering: drawn=${lineageArcState.drawn}, total=${lineageArcState.total}`
    );

    // Ingress Prime boot sequence: HUD, skip button, Escape skip, replay button & ?boot=0 bypass
    const bootChecks = await driver.evaluate(() => ({
      hasBootHud: Boolean(document.getElementById('boot-hud')),
      hasBootSkip: Boolean(document.getElementById('boot-skip-btn')),
      hasReplayBtn: Boolean(document.getElementById('globe-replay-boot')),
      folkloreToggleOutside: Boolean(document.getElementById('folklore-toggle'))
        && !document.getElementById('globe-layers')?.contains(document.getElementById('folklore-toggle')),
      folkloreCount: globalThis.AtlasGlobeState?.().folkloreCount,
    }));
    assert.equal(bootChecks.hasBootHud, true);
    assert.equal(bootChecks.hasBootSkip, true);
    assert.equal(bootChecks.hasReplayBtn, true);
    assert.equal(bootChecks.folkloreToggleOutside, true);
    assert.ok(bootChecks.folkloreCount >= 250, `Expected >= 250 folklore clusters on globe, got ${bootChecks.folkloreCount}`);
    assert.equal(bootChecks.folkloreCount, 424);

    // Replay boot sequence and skip via button
    await driver.evaluate(() => document.getElementById('globe-replay-boot').click());
    await driver.waitFor(() => globalThis.AtlasGlobeState?.().bootComplete === false);
    await driver.evaluate(() => document.getElementById('boot-skip-btn').click());
    await driver.waitFor(() => globalThis.AtlasGlobeState?.().bootComplete === true);

    // Replay boot sequence and skip via Escape key
    await driver.evaluate(() => document.getElementById('globe-replay-boot').click());
    await driver.waitFor(() => globalThis.AtlasGlobeState?.().bootComplete === false);
    await driver.pressKey('Escape', 'Escape', 27);
    await driver.waitFor(() => globalThis.AtlasGlobeState?.().bootComplete === true);

    // Reset focus off canvas for remaining checks
    await driver.evaluate(() => document.getElementById('globe-canvas').blur());

    await driver.evaluate(() => {
      document.querySelector('#connection-list button').click();
    });
    await driver.waitFor(() => Boolean(document.querySelector('#connection-detail a')));
    const connCheck = await driver.evaluate(() => {
      const a = document.querySelector('#connection-detail a');
      return {
        href: a.href,
        target: a.target,
        rel: a.rel,
        precisionBadges: [...document.querySelectorAll('#connection-detail .precision-badge')].map((b) => b.textContent),
      };
    });
    assert.match(connCheck.href, /^https:\/\//);
    assert.equal(connCheck.target, '_blank');
    assert.match(connCheck.rel, /noopener/);
    assert.equal(connCheck.precisionBadges.length, 2);
    assert.ok(connCheck.precisionBadges.every((p) => ['site', 'interpolated', 'list-only'].includes(p)));

    // Globe guideline provenance overlay checks (all 4 lineage filters + condition filter + precision badges)
    await driver.waitFor((n) => new RegExp(`\\b${n} reviewed provenance records`).test(document.getElementById('lineage-status').textContent), totalLineageCount);
    await driver.evaluate(() => {
      document.getElementById('lineage-borrowed').click();
    });
    await driver.waitFor((n) => new RegExp(`\\b${n} reviewed provenance records`).test(document.getElementById('lineage-status').textContent), borrowedLineageCount);
    await driver.evaluate(() => {
      document.querySelector('#lineage-list button').click();
    });
    await driver.waitFor(() => /Borrowed \(WHO\/US\/EU\)/.test(document.getElementById('lineage-detail').textContent));
    const alDetail = await driver.evaluate(() => document.getElementById('lineage-detail').textContent);
    assert.match(alDetail, /interpolated/);
    assert.match(alDetail, /ESC\/EAS 2019/);
    assert.match(await driver.evaluate(() => document.querySelector('#lineage-detail a').href), /^https:\/\//);

    await driver.evaluate(() => {
      document.getElementById('lineage-native').click();
      const condSel = document.getElementById('globe-lineage-condition');
      condSel.value = 'hemochromatosis';
      condSel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor(
      ({ count, mapped, listOnly }) => new RegExp(`\\b${count} reviewed provenance records.*${mapped} mapped, ${listOnly} list-only`).test(document.getElementById('lineage-status').textContent),
      { count: hemoNativeCount, mapped: hemoNativeMapped, listOnly: hemoNativeListOnly }
    );
    await driver.evaluate(() => {
      document.querySelector('#lineage-list button').click();
    });
    await driver.waitFor(() => /list-only/.test(document.getElementById('lineage-detail').textContent));
    assert.match(await driver.evaluate(() => document.getElementById('lineage-detail').textContent), /EASL/);

    await driver.evaluate(() => {
      document.getElementById('lineage-adapted').click();
      const condSel = document.getElementById('globe-lineage-condition');
      condSel.value = '';
      condSel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor((n) => new RegExp(`\\b${n} reviewed provenance records`).test(document.getElementById('lineage-status').textContent), adaptedLineageCount);

    await driver.evaluate(() => {
      const condSel = document.getElementById('globe-lineage-condition');
      condSel.value = 'dyslipidemia';
      condSel.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('lineage-all').click();
    });
    await driver.waitFor((n) => new RegExp(`\\b${n} reviewed provenance records`).test(document.getElementById('lineage-status').textContent), dyslipTotalCount);

    await driver.evaluate(() => {
      document.getElementById('lineage-unknown').click();
    });
    await driver.waitFor((n) => new RegExp(`\\b${n} unknown M49 areas`).test(document.getElementById('lineage-status').textContent), unknownGlobeDyslipCount);
    await driver.evaluate(() => {
      document.querySelector('#lineage-list button').click();
    });
    await driver.waitFor(() => /Unknown provenance/.test(document.getElementById('lineage-detail').textContent));

    // Reset lineage condition filter
    await driver.evaluate(() => {
      const condSel = document.getElementById('globe-lineage-condition');
      condSel.value = '';
      condSel.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('lineage-all').click();
    });

    await driver.evaluate(() => {
      const focusSel = document.getElementById('globe-focus');
      focusSel.value = 'D:WHO';
      focusSel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor(() => !document.getElementById('endpoint-detail').hidden);
    const whoDetail = await driver.evaluate(() => document.getElementById('endpoint-detail').textContent);
    assert.match(whoDetail, /Geneva, Switzerland/);
    assert.match(whoDetail, /Avenue Appia 20/);
    assert.match(whoDetail, /Geocoded site marker/);

    await driver.evaluate(() => document.getElementById('globe-canvas').focus());
    await driver.pressKey('ArrowRight', 'ArrowRight', 39);
    await driver.pressKey('+', 'Equal', 187);
    await driver.pressKey('Home', 'Home', 36);

    // T6.3: Multi-layer toggle chips, zoom-adaptive decluttering, direct node click & deep-link URLs
    await driver.evaluate(() => {
      document.getElementById('globe-focus').value = '';
      document.getElementById('globe-focus').dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor(() => document.getElementById('endpoint-detail').hidden === true);

    // Multi-layer chips render with role="group" and aria-pressed
    const chipsInit = await driver.evaluate(() => {
      const group = document.getElementById('globe-layers');
      const chips = [...document.querySelectorAll('#globe-layers .layer-chip')];
      return {
        role: group?.getAttribute('role'),
        count: chips.length,
        allPressed: chips.every((c) => c.getAttribute('aria-pressed') === 'true'),
        keys: chips.map((c) => c.dataset.layer),
        allBtnDisabled: document.getElementById('globe-layers-all')?.disabled,
      };
    });
    assert.equal(chipsInit.role, 'group');
    assert.equal(chipsInit.count, 8, 'Expected 7 connection layers + lineage chip');
    assert.equal(chipsInit.allPressed, true);
    assert.ok(chipsInit.keys.includes('authority'));
    assert.ok(chipsInit.keys.includes('cooperation'));
    assert.ok(chipsInit.keys.includes('lineage'));
    assert.equal(chipsInit.allBtnDisabled, true);

    // Zoom-adaptive edge decluttering: zooming in reveals strictly more drawn edges
    const overviewCount = await driver.evaluate(() => globalThis.AtlasGlobeState().drawnEdgeCount);
    assert.ok(overviewCount > 0 && overviewCount < 848, `Expected capped overview edge count, got ${overviewCount}`);
    await driver.evaluate(() => {
      for (let i = 0; i < 6; i++) document.getElementById('globe-zoom-in').click();
    });
    await driver.waitFor((base) => globalThis.AtlasGlobeState().drawnEdgeCount > base, overviewCount);
    const zoomedState = await driver.evaluate(() => globalThis.AtlasGlobeState());
    assert.ok(
      zoomedState.drawnEdgeCount > overviewCount,
      `Expected zoom-in to reveal more edges: overview=${overviewCount}, zoomed=${zoomedState.drawnEdgeCount}`
    );
    console.log(`[atlas-preview] Zoom decluttering: overview=${overviewCount} → zoomed(${zoomedState.zoom.toFixed(2)}×)=${zoomedState.drawnEdgeCount}`);
    await driver.evaluate(() => document.getElementById('globe-reset').click());

    // Toggle multiple layers off simultaneously and verify URL sync + active state
    await driver.evaluate(() => {
      document.querySelector('#globe-layers .layer-chip[data-layer="coverage"]').click();
      document.querySelector('#globe-layers .layer-chip[data-layer="membership"]').click();
      document.querySelector('#globe-layers .layer-chip[data-layer="research"]').click();
    });
    await driver.waitFor(() => !globalThis.AtlasGlobeState().activeLayers.includes('coverage'));
    const multiToggle = await driver.evaluate(() => ({
      activeLayers: globalThis.AtlasGlobeState().activeLayers,
      search: location.search,
      allBtnDisabled: document.getElementById('globe-layers-all')?.disabled,
      matchedEdgeCount: globalThis.AtlasGlobeState().matchedEdgeCount,
    }));
    assert.equal(multiToggle.allBtnDisabled, false);
    assert.ok(!multiToggle.activeLayers.includes('coverage'));
    assert.ok(!multiToggle.activeLayers.includes('membership'));
    assert.ok(!multiToggle.activeLayers.includes('research'));
    assert.ok(multiToggle.activeLayers.includes('authority'));
    assert.ok(multiToggle.activeLayers.includes('cooperation'));
    assert.ok(multiToggle.activeLayers.includes('lineage'));
    assert.match(multiToggle.search, /layers=/);
    assert.ok(multiToggle.matchedEdgeCount < 850, 'Filtering out 3 layers must reduce matched edges');

    // Reset all layers
    await driver.evaluate(() => document.getElementById('globe-layers-all').click());
    await driver.waitFor(() => globalThis.AtlasGlobeState().activeLayers.length === 8);

    // Direct Canvas click on a visible node (D:WHO projected onto current canvas)
    await driver.evaluate(() => {
      const f = document.getElementById('globe-focus');
      f.value = '';
      f.dispatchEvent(new Event('change', { bubbles: true }));
    });
    // Orient globe to Geneva (D:WHO) so it is right at canvas center
    await driver.evaluate(() => {
      const f = document.getElementById('globe-focus');
      f.value = 'D:WHO';
      f.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor(() => !globalThis.AtlasGlobeState().transitioning && globalThis.AtlasGlobeState().focus === 'D:WHO');
    await driver.evaluate(() => {
      const st = globalThis.AtlasGlobeState();
      // Pause animation so node stays centered
      if (st.playing) document.getElementById('globe-play-toggle').click();
      // Clear focus via UI button without moving camera
      document.querySelector('#endpoint-detail .endpoint-clear-btn')?.click();
    });
    await driver.waitFor(() => document.getElementById('endpoint-detail').hidden === true);
    await driver.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const clickResult = await driver.evaluate(() => {
      const c = document.getElementById('globe-canvas');
      const r = c.getBoundingClientRect();
      const [lon, lat] = globalThis.AtlasGlobeData.nodes['D:WHO'].position;
      const st = globalThis.AtlasGlobeState();
      const RAD = Math.PI / 180;
      const a = lon * RAD, b = lat * RAD;
      const x0 = Math.cos(b) * Math.sin(a), y0 = Math.sin(b), z0 = Math.cos(b) * Math.cos(a);
      const yaw = st.lon * RAD, pitch = st.lat * RAD;
      const sy = Math.sin(yaw), cyaw = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
      const radius = Math.min(r.width * 0.42, r.height * 0.405) * st.zoom;
      const rotatedDepth = sy * x0 + cyaw * z0;
      const px = r.left + r.width / 2 + radius * (cyaw * x0 - sy * z0);
      const py = r.top + r.height * 0.47 - radius * (cp * y0 - sp * rotatedDepth);
      c.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 7, button: 0, clientX: px, clientY: py, bubbles: true }));
      c.dispatchEvent(new PointerEvent('pointerup', { pointerId: 7, button: 0, clientX: px, clientY: py, bubbles: true }));
      return { focus: globalThis.AtlasGlobeState().focus, nodeHitCount: globalThis.AtlasGlobeState().nodeHitCount };
    });
    assert.ok(clickResult.nodeHitCount > 0, 'Expected visible nodes registered for hit-testing');
    assert.equal(clickResult.focus, 'D:WHO', 'Direct Canvas click on D:WHO should focus D:WHO');
    assert.equal(await driver.evaluate(() => document.getElementById('endpoint-detail').hidden), false);
    assert.match(await driver.evaluate(() => location.search), /focus=D%3AWHO|focus=D:WHO/);

    // Shareable deep-link URL restores focus, layers, lineage, and condition on initial load
    await driver.goto(`${origin}${BASE_PREFIX}/atlas/?boot=0&focus=D:WHO&layers=authority,cooperation,lineage&lineage=borrowed_who_us_eu&condition=dyslipidemia`);
    await driver.waitFor((n) => (
      document.getElementById('area-total')?.textContent === '248'
      && new RegExp(`\\b${n} reviewed provenance records`).test(document.getElementById('lineage-status').textContent)
    ), dyslipBorrowedCount);
    const deepLink = await driver.evaluate(() => {
      const hud = document.getElementById('agency-hud');
      const hudLinks = [...(hud?.querySelectorAll('a[href^="https://"]') || [])];
      const hopBtn = hud?.querySelector('.agency-hud-hop-btn');
      return {
        bootComplete: globalThis.AtlasGlobeState?.().bootComplete,
        focus: document.getElementById('globe-focus').value,
        endpointHidden: document.getElementById('endpoint-detail').hidden,
        endpointText: document.getElementById('endpoint-detail').textContent,
        hudVisible: Boolean(hud && !hud.hidden),
        hudHasOfficialLink: hudLinks.length > 0 && hudLinks.every((a) => /noopener/.test(a.rel) && /noreferrer/.test(a.rel)),
        hudHasHopBtn: Boolean(hopBtn),
        hudEgoState: Boolean(globalThis.AtlasGlobeState?.().focus === 'D:WHO'),
        activeLayers: globalThis.AtlasGlobeState().activeLayers,
        lineagePressed: document.getElementById('lineage-borrowed').getAttribute('aria-pressed'),
        lineageCondition: document.getElementById('globe-lineage-condition').value,
        dirCondition: document.getElementById('condition').value,
        dirLineage: document.getElementById('lineage').value,
        coveragePressed: document.querySelector('#globe-layers .layer-chip[data-layer="coverage"]').getAttribute('aria-pressed'),
        authorityPressed: document.querySelector('#globe-layers .layer-chip[data-layer="authority"]').getAttribute('aria-pressed'),
        lineageChipPressed: document.querySelector('#globe-layers .layer-chip[data-layer="lineage"]').getAttribute('aria-pressed'),
      };
    });
    assert.equal(deepLink.bootComplete, true, '?boot=0 should complete boot immediately');
    assert.equal(deepLink.focus, 'D:WHO');
    assert.equal(deepLink.endpointHidden, false);
    assert.match(deepLink.endpointText, /Geneva, Switzerland/);
    assert.equal(deepLink.hudVisible, true, '#agency-hud should be visible on ?focus=D:WHO');
    assert.equal(deepLink.hudHasOfficialLink, true, '#agency-hud should have official https:// links with rel="noopener noreferrer"');
    assert.equal(deepLink.hudHasHopBtn, true, '#agency-hud should render Fly to Linked Agency hop button');
    assert.equal(deepLink.hudEgoState, true);
    assert.deepEqual([...deepLink.activeLayers].sort(), ['authority', 'cooperation', 'lineage']);
    assert.equal(deepLink.coveragePressed, 'false');
    assert.equal(deepLink.authorityPressed, 'true');
    assert.equal(deepLink.lineageChipPressed, 'true');
    assert.equal(deepLink.lineagePressed, 'true');
    assert.equal(deepLink.lineageCondition, 'dyslipidemia');
    assert.equal(deepLink.dirCondition, 'high_chol');
    assert.equal(deepLink.dirLineage, 'borrowed_who_us_eu');

    // Deep-link folklore layer & specific cluster opens #agency-hud
    await driver.goto(`${origin}${BASE_PREFIX}/atlas/?boot=0&layer=folklore&folklore=bangungot-lai-tai-pokkuri-nocturnal-death`);
    await driver.waitFor(() => (
      globalThis.AtlasGlobeState?.().folkloreCount === 424
      && document.getElementById('folklore-toggle')?.getAttribute('aria-pressed') === 'true'
      && document.getElementById('agency-hud') && !document.getElementById('agency-hud').hidden
    ));
    const folkDeep = await driver.evaluate(() => ({
      hudText: document.getElementById('agency-hud')?.textContent || '',
      layerChipCount: document.querySelectorAll('#globe-layers .layer-chip').length,
      toggleOutside: !document.getElementById('globe-layers')?.contains(document.getElementById('folklore-toggle')),
    }));
    assert.match(folkDeep.hudText, /Bangungot/);
    assert.equal(folkDeep.layerChipCount, 8);
    assert.equal(folkDeep.toggleOutside, true);

    // Return to clean /atlas/ for directory tests
    await driver.goto(`${origin}${BASE_PREFIX}/atlas/?boot=0`);
    await driver.waitFor(() => (
      document.getElementById('area-total')?.textContent === '248'
      && document.getElementById('entity-total')?.textContent === '685'
    ));

    // Directory search, journal filter, coverage view & modal dialog
    await driver.evaluate(() => {
      const q = document.getElementById('query');
      q.value = 'Japan';
      q.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await driver.waitFor(() => document.querySelectorAll('#table-body tr').length > 0);
    const japanStatus = await driver.evaluate(() => document.getElementById('result-status').textContent);
    assert.match(japanStatus, /Showing 1–/);

    await driver.evaluate(() => {
      document.getElementById('clear').click();
      const typeSel = document.getElementById('type');
      typeSel.value = 'journal';
      typeSel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor(() => /27 records/.test(document.getElementById('result-status').textContent));

    await driver.evaluate(() => {
      document.getElementById('clear').click();
      document.getElementById('coverage-view').click();
    });
    await driver.waitFor(() => (
      document.getElementById('coverage-view').getAttribute('aria-pressed') === 'true'
      && /248 areas/.test(document.getElementById('result-status').textContent)
    ));

    // Directory Area coverage guideline lineage filters (including high_chol <-> dyslipidemia)
    await driver.evaluate(() => {
      const condSel = document.getElementById('condition');
      condSel.value = 'high_chol';
      condSel.dispatchEvent(new Event('change', { bubbles: true }));
      const linSel = document.getElementById('lineage');
      linSel.value = 'borrowed_who_us_eu';
      linSel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor((n) => new RegExp(`\\b${n} areas`).test(document.getElementById('result-status').textContent), dyslipBorrowedAreaCount);
    await driver.evaluate(() => {
      const btn = [...document.querySelectorAll('#table-body button.name')].find((b) => /Albania/i.test(b.textContent));
      if (!btn) throw new Error('Albania row not found');
      btn.click();
    });
    await driver.waitFor(() => document.getElementById('details').open === true);
    const alModalText = await driver.evaluate(() => document.getElementById('detail-body').textContent);
    assert.match(alModalText, /Guideline provenance/);
    assert.match(alModalText, /Borrowed \(WHO\/US\/EU\)/);
    assert.match(alModalText, /ESC\/EAS 2019/);
    await driver.evaluate(() => {
      document.querySelector('#details form button[type="submit"]').click();
    });
    await driver.waitFor(() => document.getElementById('details').open === false);

    await driver.evaluate(() => {
      const linSel = document.getElementById('lineage');
      linSel.value = 'unknown';
      linSel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor((n) => new RegExp(`\\b${n} areas`).test(document.getElementById('result-status').textContent), unknownDirDyslipCount);

    await driver.evaluate(() => {
      document.getElementById('clear').click();
      document.getElementById('coverage-view').click();
    });
    await driver.waitFor(() => /248 areas/.test(document.getElementById('result-status').textContent));

    // Regional journals view: pagination (20/page), Show all toggle, search & discovery index filters
    await driver.evaluate(() => {
      document.getElementById('journals-view').click();
    });
    await driver.waitFor((n) => (
      document.getElementById('journals-view').getAttribute('aria-pressed') === 'true'
      && new RegExp(`Showing 1–20 of ${n} journals`).test(document.getElementById('result-status').textContent)
      && document.querySelectorAll('#discovery-indexes-list a').length === 13
    ), journalsPayload.journal_count);
    assert.equal(await driver.evaluate(() => document.querySelectorAll('#table-body tr').length), 20);
    assert.equal(await driver.evaluate(() => document.getElementById('show-all-toggle').hidden), false);

    // Toggle Show all and back to Paginate
    await driver.evaluate(() => document.getElementById('show-all-toggle').click());
    await driver.waitFor((n) => (
      document.querySelectorAll('#table-body tr').length === n
      && document.getElementById('show-all-toggle').getAttribute('aria-pressed') === 'true'
    ), journalsPayload.journal_count);
    await driver.evaluate(() => document.getElementById('show-all-toggle').click());
    await driver.waitFor(() => (
      document.querySelectorAll('#table-body tr').length === 20
      && document.getElementById('show-all-toggle').getAttribute('aria-pressed') === 'false'
    ));

    // Keyword search in Regional journals view
    await driver.evaluate(() => {
      const q = document.getElementById('query');
      q.value = 'Diabetes';
      q.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await driver.waitFor(() => /[1-9]\d* journals/.test(document.getElementById('result-status').textContent));
    await driver.evaluate(() => {
      document.getElementById('clear').click();
    });
    await driver.waitFor((n) => new RegExp(`${n} journals`).test(document.getElementById('result-status').textContent), journalsPayload.journal_count);

    const indexFilterChecks = [
      ['C:index:SCIELO', /[1-9]\d* journals/],
      ['C:index:AJOL', /[1-9]\d* journals/],
      ['C:index:THAIJO', /[1-9]\d* journals/],
      ['C:index:DOAJ', /[1-9]\d* journals/],
      ['C:index:JSTAGE', /[1-9]\d* journals/],
    ];
    for (const [val, pattern] of indexFilterChecks) {
      await driver.evaluate((idxVal) => {
        const sel = document.getElementById('journal-index');
        sel.value = idxVal;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }, val);
      await driver.waitFor((reSrc) => new RegExp(reSrc).test(document.getElementById('result-status').textContent), pattern.source);
    }
    await driver.evaluate(() => {
      document.getElementById('clear').click();
      const reg = document.getElementById('journal-region');
      reg.value = 'Africa';
      reg.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.waitFor(() => /[1-9]\d* journals/.test(document.getElementById('result-status').textContent));
    await driver.evaluate(() => {
      document.querySelector('#table-body button.name').click();
    });
    await driver.waitFor(() => document.getElementById('details').open === true);
    const jModal = await driver.evaluate(() => document.getElementById('detail-body').textContent);
    assert.match(jModal, /Editorial policy presence is distinct/);
    await driver.evaluate(() => {
      document.querySelector('#details form button[type="submit"]').click();
    });
    await driver.waitFor(() => document.getElementById('details').open === false);

    // Cross-page navigation verification
    await driver.evaluate(() => {
      document.querySelector('.site-nav a[href="../index.html"]').click();
    });
    await driver.waitFor(() => location.pathname.endsWith('/index.html') && Boolean(document.querySelector('.topbar nav a[href="atlas/"]')));

    await driver.goto(`${origin}${BASE_PREFIX}/bridge/`);
    await driver.waitFor(() => Boolean(document.querySelector('.topbar nav a[href="../atlas/"]')));

    // Mobile layout verification
    await driver.setViewport(390, 844);
    await driver.goto(`${origin}${BASE_PREFIX}/atlas/`);
    await driver.waitFor(() => document.getElementById('area-total')?.textContent === '248');
    const mobileSnap = await driver.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      canvasWidth: document.getElementById('globe-canvas').getBoundingClientRect().width,
      rows: document.querySelectorAll('#table-body tr').length,
    }));
    assert.ok(
      mobileSnap.scrollWidth <= mobileSnap.innerWidth + 1,
      `Mobile horizontal overflow: scrollWidth=${mobileSnap.scrollWidth} > innerWidth=${mobileSnap.innerWidth}`
    );
    assert.ok(mobileSnap.canvasWidth > 200);
    assert.ok(mobileSnap.rows > 0);

    // Reduced-motion static fallback verification
    await driver.setReducedMotion(true);
    await driver.setViewport(1280, 850);
    await driver.goto(`${origin}${BASE_PREFIX}/atlas/`);
    await driver.waitFor(() => document.getElementById('area-total')?.textContent === '248');
    // Wait for initial async overlay fetches (lineage/folklore) and layout to settle
    // so one-shot load renders are not mistaken for a continuous rAF loop.
    await driver.waitFor(() => {
      const s = globalThis.AtlasGlobeState?.();
      return Boolean(s && s.lineageArcCount > 0 && s.folkloreCount > 0);
    });
    await new Promise((r) => setTimeout(r, 100));
    const rmStart = await driver.evaluate(() => ({
      ariaPressed: document.getElementById('globe-play-toggle')?.getAttribute('aria-pressed'),
      state: globalThis.AtlasGlobeState?.(),
    }));
    assert.equal(rmStart.ariaPressed, 'false', 'Reduced motion must start paused');
    assert.equal(rmStart.state.reducedMotion, true);
    assert.equal(rmStart.state.playing, false);
    assert.equal(rmStart.state.bootComplete, true, 'Reduced motion must bypass boot sequence immediately');
    await new Promise((r) => setTimeout(r, 300));
    const rmEnd = await driver.evaluate(() => globalThis.AtlasGlobeState());
    assert.equal(rmEnd.lon, rmStart.state.lon, 'Reduced motion must not auto-rotate');
    assert.equal(rmEnd.bootComplete, true);
    assert.ok(rmEnd.rafTicks - rmStart.state.rafTicks <= 2, 'Reduced motion must not run continuous rAF loop');

    // Strictly zero errors and zero external runtime network fetches
    assert.deepEqual(driver.pageErrors, [], `Page errors: ${driver.pageErrors.join('; ')}`);
    assert.deepEqual(driver.consoleErrors, [], `Console errors: ${driver.consoleErrors.join('; ')}`);
    assert.deepEqual(driver.failedResponses, [], `Failed HTTP responses: ${driver.failedResponses.join('; ')}`);
    const externalRequests = driver.requests.filter(
      (url) => !url.startsWith(origin) && !/^(?:data|blob):/.test(url)
    );
    assert.deepEqual(externalRequests, [], `Unexpected external requests: ${externalRequests.join(', ')}`);
  } finally {
    await driver.close();
    server.close();
  }
});
