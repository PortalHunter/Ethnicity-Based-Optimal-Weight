// Real-browser E2E tests for /folklore/ (Cultural Folklore & Historical Health Signals).
// Uses puppeteer-core when installed (GitHub Actions CI), or falls back to a minimal
// built-in Chrome DevTools Protocol WebSocket client when running locally without node_modules.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const BASE_PREFIX = '/Ethnicity-Based-Optimal-Weight';
const SEED_PATH = resolve(ROOT, 'data/folklore-clusters.json');
const SEED_BUNDLE = JSON.parse(readFileSync(SEED_PATH, 'utf8'));
const EXPECTED_TOTAL = SEED_BUNDLE.items.length;
const EXPECTED_ATTESTATIONS = SEED_BUNDLE.items.reduce((sum, item) => sum + item.attestations.length, 0);
const EXPECTED_CONTROLS = SEED_BUNDLE.items.filter((item) => /negative[-_\s]control/i.test(`${item.cluster_id} ${item.title}`)).length;
const EXPECTED_BRIDGE_LINKED = SEED_BUNDLE.items.filter((item) => Array.isArray(item.related_conditions) && item.related_conditions.length > 0).length;
const PAGE_SIZE = 10;
const INITIAL_VISIBLE = Math.min(PAGE_SIZE, EXPECTED_TOTAL);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.md': 'text/markdown; charset=utf-8'
};

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean);
  return candidates.find(existsSync) || null;
}

function buildUnapprovedFixture() {
  const seed = JSON.parse(readFileSync(SEED_PATH, 'utf8'));
  const bad = JSON.parse(JSON.stringify(seed));

  const badStatus = JSON.parse(JSON.stringify(seed.items[0]));
  badStatus.export_id = 'SEED-BAD-001';
  badStatus.cluster_id = 'should-not-render-status';
  badStatus.title = 'SHOULD_NOT_RENDER_STATUS';
  badStatus.approval_status = 'PROVI' + 'SIONAL';

  const badIndigenous = JSON.parse(JSON.stringify(seed.items[0]));
  badIndigenous.export_id = 'SEED-BAD-002';
  badIndigenous.cluster_id = 'should-not-render-indigenous';
  badIndigenous.title = 'SHOULD_NOT_RENDER_INDIGENOUS';
  badIndigenous.care_stewardship.indigenous_restricted = true;

  const badUrl = JSON.parse(JSON.stringify(seed.items[0]));
  badUrl.export_id = 'SEED-BAD-003';
  badUrl.cluster_id = 'should-not-render-http';
  badUrl.title = 'SHOULD_NOT_RENDER_HTTP';
  badUrl.source_url = 'http://insecure.example.org/tale';

  const oneAtt = JSON.parse(JSON.stringify(seed.items[0]));
  oneAtt.export_id = 'SEED-BAD-004';
  oneAtt.cluster_id = 'should-not-render-one-att';
  oneAtt.title = 'SHOULD_NOT_RENDER_ONE_ATT';
  oneAtt.attestations = [oneAtt.attestations[0]];

  bad.items.push(badStatus, badIndigenous, badUrl, oneAtt);
  return bad;
}

function buildScale400Fixture() {
  const seed = JSON.parse(readFileSync(SEED_PATH, 'utf8'));
  const regionsPool = [
    'Bhutan', 'Maldives', 'Eritrea', 'Rwanda', 'Burundi', 'Comoros', 'Mauritius',
    'Réunion', 'Simeulue', 'Ryukyu', 'Turkmenistan', 'Mauritania', 'Gambia',
    'Palau', 'Micronesia', 'Kiribati', 'Tuvalu', 'Nauru', 'Djibouti', 'Eswatini',
    'Lesotho', 'Belize', 'Guyana', 'Suriname', 'Brunei', 'Timor-Leste',
    'Peru', 'Japan', 'India', 'Nigeria', 'Egypt', 'Norway', 'Mexico', 'Brazil',
    'Ethiopia', 'Greece', 'Italy', 'Poland', 'Indonesia', 'Vietnam', 'Australia'
  ];
  const items = seed.items.slice(0, 400).map((it) => JSON.parse(JSON.stringify(it)));
  const templateSignal = items.find((it) => !/negative[-_\s]control/i.test(`${it.cluster_id} ${it.title}`)) || items[0];
  const templateControl = items.find((it) => /negative[-_\s]control/i.test(`${it.cluster_id} ${it.title}`)) || items[0];

  for (let i = items.length; i < 400; i++) {
    const isCtrl = i % 8 === 0;
    const base = JSON.parse(JSON.stringify(isCtrl ? templateControl : templateSignal));
    const reg = regionsPool[i % regionsPool.length];
    base.export_id = `SCALE-${String(i + 1).padStart(4, '0')}`;
    base.cluster_id = isCtrl
      ? `scale-negative-control-${i + 1}`
      : `scale-synthetic-cluster-${i + 1}`;
    base.title = isCtrl
      ? `Negative Control Synthetic Fable ${i + 1} (${reg})`
      : `Synthetic Folk Signal ${i + 1} (${reg})`;
    base.regions = [reg];
    if (isCtrl) {
      base.biomedical_hypothesis = 'No biomedical mechanism; trickster fable negative control calibration.';
    } else {
      const motifs = [
        'volcanic CO2 vent cave gas',
        'bitter cassava cyanogenic soaking detox',
        'ciguatera reef fish dinoflagellate toxin',
        'malaria mosquito miasma wetland fever',
        'sleep paralysis incubus nightmare'
      ];
      base.narrative_explanation = `Synthetic motif ${i + 1}: ${motifs[i % motifs.length]}.`;
      base.biomedical_hypothesis = `Exploratory hypothesis ${i + 1}: ${motifs[i % motifs.length]}.`;
    }
    items.push(base);
  }

  return {
    ...seed,
    item_count: items.length,
    items
  };
}

function startStaticServer() {
  const unapproved = buildUnapprovedFixture();
  const scale400 = buildScale400Fixture();
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === `${BASE_PREFIX}/__test__/unapproved-folklore.json`) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(unapproved));
      return;
    }
    if (pathname === `${BASE_PREFIX}/__test__/scale-400-folklore.json`) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(scale400));
      return;
    }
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
  const profileDir = mkdtempSync(join(tmpdir(), 'folklore-cdp-'));
  const proc = spawn(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--user-data-dir=' + profileDir,
    '--remote-debugging-port=0',
    'about:blank'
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
      awaitPromise: true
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

  async function waitFor(fn, arg, timeoutMs = 6000) {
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
      mobile: width <= 600
    });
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
    close
  };
}

async function createPuppeteerDriver(puppeteerMod, chromePath) {
  const puppeteer = puppeteerMod.default || puppeteerMod;
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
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
    waitFor: (fn, arg, timeoutMs = 6000) => page.waitForFunction(fn, { timeout: timeoutMs }, arg),
    setViewport: (width, height) => page.setViewport({ width, height, isMobile: width <= 600 }),
    close: () => browser.close()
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

test('folklore showcase: cross-links, pagination, domain/language provenance, compact view, comparator, mobile & fail-closed guard', {
  skip: !CHROME && 'Chrome missing (set CHROME_PATH)'
}, async (t) => {
  const { server, origin } = await startStaticServer();
  const driver = await openDriver(CHROME);

  try {
    await driver.setViewport(1280, 900);

    await t.test('site-wide cross-links exist and navigate cleanly to /folklore/ with prominent banner', async () => {
      await driver.goto(`${origin}${BASE_PREFIX}/bridge/index.html`);
      const bridgeHref = await driver.evaluate(() => document.querySelector('.topbar nav a[href="../folklore/"]')?.getAttribute('href'));
      assert.equal(bridgeHref, '../folklore/');

      await driver.goto(`${origin}${BASE_PREFIX}/atlas/index.html`);
      const atlasCheck = await driver.evaluate(() => ({
        hasLink: !!document.querySelector('header nav a[href="../folklore/"]'),
        hasPlannedSpan: !!document.querySelector('.nav-planned'),
        hasFooterLink: !!document.querySelector('.footer-links a[href="../folklore/"]')
      }));
      assert.equal(atlasCheck.hasLink, true);
      assert.equal(atlasCheck.hasPlannedSpan, false);
      assert.equal(atlasCheck.hasFooterLink, true);

      await driver.goto(`${origin}${BASE_PREFIX}/research-preview.html`);
      const researchHref = await driver.evaluate(() => document.querySelector('nav a[href="folklore/"]')?.getAttribute('href'));
      assert.equal(researchHref, 'folklore/');

      await driver.goto(`${origin}${BASE_PREFIX}/index.html`);
      const homeHref = await driver.evaluate(() => document.querySelector('.topbar nav a[href="folklore/"]')?.getAttribute('href'));
      assert.equal(homeHref, 'folklore/');
      await driver.evaluate(() => document.querySelector('.topbar nav a[href="folklore/"]').click());
      await driver.waitFor((expected) => location.pathname.endsWith('/folklore/') && document.querySelectorAll('.cluster-card').length === expected, INITIAL_VISIBLE);

      const banner = await driver.evaluate(() => {
        const el = document.getElementById('nonClinicalBanner');
        const jsNotice = document.getElementById('jsNotice');
        return {
          exists: !!el,
          text: el ? el.textContent : '',
          jsNoticeHidden: jsNotice ? jsNotice.hidden : false
        };
      });
      assert.equal(banner.exists, true);
      assert.ok(banner.text.includes('Exploratory Cultural & Historical Signal — Not Medical Advice'));
      assert.equal(banner.jsNoticeHidden, true);
    });

    await t.test('paginates unfiltered browse (PAGE_SIZE=10), expands via #toggleShowAllBtn to all live clusters with 5 layers, domain/language badges & globe links', async () => {
      const initial = await driver.evaluate(() => ({
        cardCount: document.querySelectorAll('.cluster-card').length,
        statClusters: document.getElementById('statClusters')?.textContent,
        statAttestations: document.getElementById('statAttestations')?.textContent,
        statControls: document.getElementById('statControls')?.textContent,
        paginationHidden: document.getElementById('paginationBar')?.hidden,
        prevDisabled: document.getElementById('prevPageBtn')?.disabled,
        nextDisabled: document.getElementById('nextPageBtn')?.disabled,
        toggleText: document.getElementById('toggleShowAllBtn')?.textContent || '',
        summaryRole: document.getElementById('resultSummary')?.getAttribute('role'),
        summaryLive: document.getElementById('resultSummary')?.getAttribute('aria-live')
      }));

      assert.equal(initial.cardCount, INITIAL_VISIBLE);
      assert.equal(initial.statClusters, String(EXPECTED_TOTAL));
      assert.equal(initial.statAttestations, String(EXPECTED_ATTESTATIONS));
      assert.equal(initial.statControls, String(EXPECTED_CONTROLS));
      assert.equal(initial.summaryRole, 'status');
      assert.equal(initial.summaryLive, 'polite');
      if (EXPECTED_TOTAL > PAGE_SIZE) {
        assert.equal(initial.paginationHidden, false);
        assert.equal(initial.prevDisabled, true);
        assert.equal(initial.nextDisabled, false);
        assert.ok(initial.toggleText.includes(`Show all ${EXPECTED_TOTAL}`));

        await driver.evaluate(() => document.getElementById('nextPageBtn').click());
        await driver.waitFor(() => (document.getElementById('paginationBar')?.textContent || '').includes('Page 2 of'));
        assert.equal(await driver.evaluate(() => document.getElementById('prevPageBtn')?.disabled), false);

        await driver.evaluate(() => document.getElementById('toggleShowAllBtn').click());
        await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, EXPECTED_TOTAL);
      }

      const summary = await driver.evaluate(() => {
        const cards = [...document.querySelectorAll('.cluster-card')];
        const allLayersPresent = cards.every((card) => (
          !!card.querySelector('.layer-box-experience') &&
          !!card.querySelector('.layer-box-narrative') &&
          !!card.querySelector('.layer-box-practice') &&
          !!card.querySelector('.layer-box-hypothesis') &&
          !!card.querySelector('.layer-box-alternatives') &&
          !!card.querySelector('.controls-uncertainty') &&
          !!card.querySelector('.cluster-footer') &&
          card.textContent.includes('CARE stewardship:') &&
          card.textContent.includes('Uncertainty:')
        ));
        const allHaveDomainBadge = cards.every((card) => !!card.querySelector('.badge-domain'));
        const allHaveLangBadges = cards.every((card) => (
          !!card.querySelector('.language-provenance-row') &&
          card.querySelectorAll('.badge-lang').length >= 1
        ));
        const allHaveGlobeLink = cards.every((card) => {
          const link = [...card.querySelectorAll('a')].find((a) => /View on Globe/i.test(a.textContent || ''));
          if (!link) return false;
          const href = link.getAttribute('href') || '';
          return href.startsWith('../atlas/?') && href.includes('layer=folklore') && href.includes('folklore=');
        });
        return {
          cardCount: cards.length,
          attestationCount: document.querySelectorAll('.attestation-item').length,
          allLayersPresent,
          allHaveDomainBadge,
          allHaveLangBadges,
          dirAutoCount: document.querySelectorAll('[lang][dir="auto"]').length,
          attestationLangCount: document.querySelectorAll('.attestation-lang').length,
          allHaveGlobeLink,
          hasCalculatorGlobal: typeof window.E !== 'undefined',
          hasCoreScript: !!document.querySelector('script[src*="core.js"]'),
          toggleTextAfterExpand: document.getElementById('toggleShowAllBtn')?.textContent || ''
        };
      });

      assert.equal(summary.cardCount, EXPECTED_TOTAL);
      assert.equal(summary.attestationCount, EXPECTED_ATTESTATIONS);
      assert.equal(summary.allLayersPresent, true);
      assert.equal(summary.allHaveDomainBadge, true);
      assert.equal(summary.allHaveLangBadges, true);
      assert.ok(summary.dirAutoCount > 0, 'Expected <span lang="..." dir="auto"> elements for non-Latin/RTL terms');
      assert.ok(summary.attestationLangCount > 0, 'Expected per-attestation .attestation-lang badges');
      assert.equal(summary.allHaveGlobeLink, true);
      assert.equal(summary.hasCalculatorGlobal, false);
      assert.equal(summary.hasCoreScript, false);

      if (EXPECTED_TOTAL > PAGE_SIZE) {
        assert.ok(summary.toggleTextAfterExpand.includes('Paginate'));
        await driver.evaluate(() => document.getElementById('toggleShowAllBtn').click());
        await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, INITIAL_VISIBLE);
      }
    });

    await t.test('interactive filters: thematic domain (#domainSelect), negative controls, Guideline Bridge, region, language search, pagination bypass & reset', async () => {
      const domainMeta = await driver.evaluate(() => {
        const sel = document.getElementById('domainSelect');
        return {
          exists: !!sel,
          optionValues: sel ? [...sel.options].map((o) => o.value) : []
        };
      });
      assert.equal(domainMeta.exists, true);
      assert.deepEqual(domainMeta.optionValues, [
        'ALL',
        'geological_atmospheric',
        'environmental_botanical',
        'neuropsychiatric_sociological',
        'nutritional_metabolic',
        'infectious_ecological',
        'developmental_rare',
        'negative_controls'
      ]);

      await driver.evaluate(() => {
        const sel = document.getElementById('domainSelect');
        sel.value = 'nutritional_metabolic';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => (
        document.getElementById('paginationBar')?.hidden === true &&
        document.querySelectorAll('.cluster-card').length >= 1 &&
        [...document.querySelectorAll('.cluster-card')].every((c) => c.getAttribute('data-domain') === 'nutritional_metabolic')
      ));
      const domainUrl = await driver.evaluate(() => location.search);
      assert.ok(domainUrl.includes('domain=nutritional_metabolic'));

      await driver.evaluate(() => document.getElementById('resetFiltersBtn').click());
      await driver.waitFor((n) => (
        document.getElementById('domainSelect')?.value === 'ALL' &&
        document.querySelectorAll('.cluster-card').length === n
      ), INITIAL_VISIBLE);

      await driver.evaluate(() => document.querySelector('.role-chip[data-role="control"]').click());
      await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, EXPECTED_CONTROLS);
      const ctrl = await driver.evaluate(() => ({
        ids: [...document.querySelectorAll('.cluster-card')].map((c) => c.getAttribute('data-cluster-id')),
        hasBadge: !!document.querySelector('.cluster-card .badge-control'),
        paginationHidden: document.getElementById('paginationBar')?.hidden
      }));
      assert.ok(ctrl.ids.includes('literary-magical-cure-and-animal-fable-controls'));
      assert.equal(ctrl.hasBadge, true);
      assert.equal(ctrl.paginationHidden, true);

      await driver.evaluate(() => document.querySelector('.role-chip[data-role="bridge_linked"]').click());
      await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, EXPECTED_BRIDGE_LINKED);
      const bridgeLinks = await driver.evaluate(() => (
        [...new Set(
          [...document.querySelectorAll('.cluster-crosslinks a[href^="../bridge/?condition="]')]
            .map((a) => a.getAttribute('href'))
        )].sort()
      ));
      for (const expectedLink of [
        '../bridge/?condition=diabetes',
        '../bridge/?condition=gout',
        '../bridge/?condition=hemochromatosis',
        '../bridge/?condition=lactose'
      ]) {
        assert.ok(bridgeLinks.includes(expectedLink), `Missing bridge cross-link ${expectedLink}`);
      }

      await driver.evaluate(() => document.getElementById('resetFiltersBtn').click());
      await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, INITIAL_VISIBLE);

      await driver.evaluate(() => {
        const sel = document.getElementById('regionSelect');
        sel.value = 'Philippines';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length >= 3);

      await driver.evaluate(() => {
        document.getElementById('resetFiltersBtn').click();
        const input = document.getElementById('searchInput');
        input.value = 'G6PD';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length >= 2);
      const g6pdIds = await driver.evaluate(() => (
        [...document.querySelectorAll('.cluster-card')].map((el) => el.getAttribute('data-cluster-id'))
      ));
      assert.ok(g6pdIds.includes('pythagorean-mediterranean-fava-bean-g6pd'));

      // Verify language/script provenance is indexed in search haystack
      await driver.evaluate(() => {
        const input = document.getElementById('searchInput');
        input.value = 'Sanskrit';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await driver.waitFor(() => (
        [...document.querySelectorAll('.cluster-card')].some((el) => el.getAttribute('data-cluster-id') === 'south-asian-madhumeha-honey-urine-lore')
      ));

      await driver.evaluate(() => document.getElementById('resetFiltersBtn').click());
      await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, INITIAL_VISIBLE);
    });

    await t.test('compact density toggle (#densityToggleBtn) toggles .clusters-compact while preserving 5-layer DOM selectors', async () => {
      const before = await driver.evaluate(() => ({
        pressed: document.getElementById('densityToggleBtn')?.getAttribute('aria-pressed'),
        hasCompact: document.getElementById('clustersContainer')?.classList.contains('clusters-compact')
      }));
      assert.equal(before.pressed, 'false');
      assert.equal(before.hasCompact, false);

      await driver.evaluate(() => document.getElementById('densityToggleBtn').click());
      const after = await driver.evaluate(() => {
        const cards = [...document.querySelectorAll('.cluster-card')];
        return {
          pressed: document.getElementById('densityToggleBtn')?.getAttribute('aria-pressed'),
          label: document.getElementById('densityToggleBtn')?.textContent,
          hasCompact: document.getElementById('clustersContainer')?.classList.contains('clusters-compact'),
          allLayersIntact: cards.length > 0 && cards.every((card) => (
            !!card.querySelector('.layer-box-experience') &&
            !!card.querySelector('.layer-box-narrative') &&
            !!card.querySelector('.layer-box-practice') &&
            !!card.querySelector('.layer-box-hypothesis') &&
            !!card.querySelector('.layer-box-alternatives') &&
            !!card.querySelector('.cluster-footer')
          ))
        };
      });
      assert.equal(after.pressed, 'true');
      assert.equal(after.label, 'Detailed view');
      assert.equal(after.hasCompact, true);
      assert.equal(after.allLayersIntact, true);

      await driver.evaluate(() => document.getElementById('densityToggleBtn').click());
      const restored = await driver.evaluate(() => ({
        pressed: document.getElementById('densityToggleBtn')?.getAttribute('aria-pressed'),
        hasCompact: document.getElementById('clustersContainer')?.classList.contains('clusters-compact')
      }));
      assert.equal(restored.pressed, 'false');
      assert.equal(restored.hasCompact, false);
    });

    await t.test('side-by-side motif variant comparator: domain optgroups, presets, #compareSwapBtn & filtered toggle', async () => {
      const optgroupInfo = await driver.evaluate(() => ({
        groupsA: document.querySelectorAll('#compareSelectA optgroup').length,
        groupsB: document.querySelectorAll('#compareSelectB optgroup').length,
        optionsA: document.querySelectorAll('#compareSelectA option').length
      }));
      assert.ok(optgroupInfo.groupsA >= 6, `Expected domain <optgroup> grouping in #compareSelectA, got ${optgroupInfo.groupsA}`);
      assert.equal(optgroupInfo.groupsA, optgroupInfo.groupsB);
      assert.equal(optgroupInfo.optionsA, EXPECTED_TOTAL);

      await driver.evaluate(() => document.getElementById('presetSundsVsSleep').click());
      const comp = await driver.evaluate(() => {
        const cols = [...document.querySelectorAll('#comparatorGrid .compare-col')];
        return {
          count: cols.length,
          titles: cols.map((c) => c.querySelector('h3')?.textContent || ''),
          leftA: cols[0]?.getBoundingClientRect().left ?? 0,
          leftB: cols[1]?.getBoundingClientRect().left ?? 0
        };
      });
      assert.equal(comp.count, 2);
      assert.ok(comp.titles[0].includes('Bangungot'));
      assert.ok(comp.titles[1].includes('Alpdrücken'));
      assert.ok(comp.leftB > comp.leftA + 100);

      await driver.evaluate(() => document.getElementById('compareSwapBtn').click());
      const swapped = await driver.evaluate(() => (
        [...document.querySelectorAll('#comparatorGrid .compare-col h3')].map((h) => h.textContent || '')
      ));
      assert.ok(swapped[0].includes('Alpdrücken'));
      assert.ok(swapped[1].includes('Bangungot'));

      // Verify optional #compareUseFilteredToggle scopes comparator lists to active filter
      await driver.evaluate(() => {
        const dom = document.getElementById('domainSelect');
        dom.value = 'environmental_botanical';
        dom.dispatchEvent(new Event('change', { bubbles: true }));
        const toggle = document.getElementById('compareUseFilteredToggle');
        toggle.checked = true;
        toggle.dispatchEvent(new Event('change', { bubbles: true }));
      });
      const filteredCompOptions = await driver.evaluate(() => document.querySelectorAll('#compareSelectA option').length);
      assert.ok(filteredCompOptions >= 1 && filteredCompOptions < EXPECTED_TOTAL);

      await driver.evaluate(() => {
        const toggle = document.getElementById('compareUseFilteredToggle');
        toggle.checked = false;
        toggle.dispatchEvent(new Event('change', { bubbles: true }));
        document.getElementById('resetFiltersBtn').click();
      });
      await driver.waitFor((n) => document.querySelectorAll('#compareSelectA option').length === n, EXPECTED_TOTAL);
    });

    await t.test('desktop 2-column layer grid and mobile 390x844 zero horizontal overflow (detailed and compact)', async () => {
      await driver.setViewport(1280, 900);
      const desktop = await driver.evaluate(() => {
        const card = document.querySelector('.cluster-card');
        const hyp = card.querySelector('.layer-box-hypothesis').getBoundingClientRect();
        const alt = card.querySelector('.layer-box-alternatives').getBoundingClientRect();
        const skip = document.querySelector('.skip-link');
        return {
          hypLeft: hyp.left,
          altLeft: alt.left,
          hasSkipLink: !!skip && skip.getAttribute('href') === '#mainContent'
        };
      });
      assert.ok(desktop.altLeft > desktop.hypLeft + 100);
      assert.equal(desktop.hasSkipLink, true);

      await driver.setViewport(390, 844);
      const mobileDetailed = await driver.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }));
      assert.ok(
        mobileDetailed.scrollWidth <= mobileDetailed.innerWidth + 1,
        `Mobile detailed horizontal overflow detected: scrollWidth=${mobileDetailed.scrollWidth} > innerWidth=${mobileDetailed.innerWidth}`
      );

      await driver.evaluate(() => document.getElementById('densityToggleBtn').click());
      const mobileCompact = await driver.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }));
      assert.ok(
        mobileCompact.scrollWidth <= mobileCompact.innerWidth + 1,
        `Mobile compact horizontal overflow detected: scrollWidth=${mobileCompact.scrollWidth} > innerWidth=${mobileCompact.innerWidth}`
      );
      await driver.evaluate(() => document.getElementById('densityToggleBtn').click());
      await driver.setViewport(1280, 900);
    });

    await t.test('hash navigation resolves target cluster page cleanly (page 2+ and page 1), highlights card, and scrolls into view', async () => {
      // Cluster on page 2+ under PAGE_SIZE=10
      await driver.evaluate(() => {
        window.location.hash = '#persian-anatolian-sard-o-garm-humoral-diet-lore';
      });
      await driver.waitFor(() => {
        const el = document.querySelector('.cluster-card.cluster-card-focused[data-cluster-id="persian-anatolian-sard-o-garm-humoral-diet-lore"]');
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });

      // Cluster on page 1
      await driver.evaluate(() => {
        window.location.hash = '#bangungot-lai-tai-pokkuri-nocturnal-death';
      });
      await driver.waitFor(() => {
        const el = document.querySelector('.cluster-card.cluster-card-focused[data-cluster-id="bangungot-lai-tai-pokkuri-nocturnal-death"]');
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });
      const focused = await driver.evaluate(() => {
        const el = document.querySelector('.cluster-card.cluster-card-focused');
        return {
          id: el?.getAttribute('data-cluster-id'),
          inView: (() => {
            if (!el) return false;
            const r = el.getBoundingClientRect();
            return r.bottom > 0 && r.top < window.innerHeight;
          })()
        };
      });
      assert.equal(focused.id, 'bangungot-lai-tai-pokkuri-nocturnal-death');
      assert.equal(focused.inView, true);
    });

    await t.test('fail-closed client filter drops unapproved, restricted, insecure, and single-attestation records', async () => {
      await driver.goto(`${origin}${BASE_PREFIX}/folklore/?data=../__test__/unapproved-folklore.json`);
      await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, INITIAL_VISIBLE);
      if (EXPECTED_TOTAL > PAGE_SIZE) {
        await driver.evaluate(() => document.getElementById('toggleShowAllBtn').click());
        await driver.waitFor((n) => document.querySelectorAll('.cluster-card').length === n, EXPECTED_TOTAL);
      }
      const check = await driver.evaluate(() => ({
        count: document.querySelectorAll('.cluster-card').length,
        statClusters: document.getElementById('statClusters')?.textContent,
        bodyText: document.body.textContent,
        summary: document.getElementById('resultSummary')?.textContent || ''
      }));
      assert.equal(check.count, EXPECTED_TOTAL);
      assert.equal(check.statClusters, String(EXPECTED_TOTAL));
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_STATUS'));
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_INDIGENOUS'));
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_HTTP'));
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_ONE_ATT'));
      assert.ok(check.summary.includes('4 records excluded'));
      const mapCount = await driver.evaluate(() => globalThis.FolkloreMap?.getState()?.clusterCount);
      assert.equal(mapCount, EXPECTED_TOTAL);
    });

    await t.test('antique parchment map: dual projection, similarity family chips, HUD links, comparator bridge & mobile 390x844', async () => {
      await driver.setViewport(1280, 900);
      await driver.goto(`${origin}${BASE_PREFIX}/folklore/`);
      await driver.waitFor((expected) => globalThis.FolkloreMap?.getState()?.clusterCount === expected, EXPECTED_TOTAL);

      const initMap = await driver.evaluate(() => {
        const s = globalThis.FolkloreMap.getState();
        const c = document.getElementById('folkloreMapCanvas');
        return { ...s, hasCanvas: !!c, cw: c?.width || 0, ch: c?.height || 0 };
      });
      assert.equal(initMap.mode, 'map');
      assert.equal(initMap.clusterCount, EXPECTED_TOTAL);
      assert.ok(initMap.arcCount >= 40, `Expected >= 40 cross-cultural arcs, got ${initMap.arcCount}`);
      assert.ok(initMap.curatedArcCount >= 40, `Expected >= 40 curated anchor arcs, got ${initMap.curatedArcCount}`);
      assert.ok(initMap.drawnArcCount <= 65, `Expected overview arc budget <= 65, got ${initMap.drawnArcCount}`);
      assert.equal(initMap.connectedClusterCount, EXPECTED_TOTAL, `Expected 100% connected clusters, got ${initMap.connectedClusterCount}/${EXPECTED_TOTAL}`);
      assert.ok(initMap.cw > 0 && initMap.ch > 0);

      // Verify #mapClusterSelect uses <optgroup>s and #regionSelect uses <optgroup>s
      const groupChecks = await driver.evaluate(() => ({
        mapGroups: document.querySelectorAll('#mapClusterSelect optgroup').length,
        regionGroups: document.querySelectorAll('#regionSelect optgroup').length,
        hasPageJump: !!document.getElementById('pageJumpSelect'),
        pageBtnCount: document.querySelectorAll('#paginationBar .page-num-btn').length
      }));
      assert.ok(groupChecks.mapGroups >= 5, `Expected >= 5 optgroups in #mapClusterSelect, got ${groupChecks.mapGroups}`);
      assert.equal(groupChecks.regionGroups, 2, 'Expected 2 optgroups in #regionSelect');
      if (Math.ceil(EXPECTED_TOTAL / PAGE_SIZE) > 5) {
        assert.equal(groupChecks.hasPageJump, true, 'Expected #pageJumpSelect when totalPages > 5');
        assert.ok(groupChecks.pageBtnCount >= 3, 'Expected windowed page-number buttons when totalPages > 5');
        await driver.evaluate(() => {
          const sel = document.getElementById('pageJumpSelect');
          sel.value = '4';
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await driver.waitFor(() => (document.getElementById('paginationBar')?.textContent || '').includes('Page 4 of'));
      }

      // Toggle to Antique Globe mode and back to Antique Map
      await driver.evaluate(() => document.getElementById('mapModeGlobe').click());
      await driver.waitFor(() => globalThis.FolkloreMap.getState().mode === 'globe');
      const globeMode = await driver.evaluate(() => ({
        mode: globalThis.FolkloreMap.getState().mode,
        pauseHidden: document.getElementById('mapPauseBtn')?.hidden
      }));
      assert.equal(globeMode.mode, 'globe');
      assert.equal(globeMode.pauseHidden, false);
      await driver.evaluate(() => document.getElementById('mapModeFlat').click());
      await driver.waitFor(() => globalThis.FolkloreMap.getState().mode === 'map');

      // Filter by similarity family chip
      await driver.evaluate(() => document.querySelector('#mapFamilyChips [data-family="geoscience_gas"]').click());
      const famState = await driver.evaluate(() => globalThis.FolkloreMap.getState());
      assert.equal(famState.activeFamily, 'geoscience_gas');
      assert.ok(famState.visibleArcCount > 0 && famState.visibleArcCount < famState.arcCount);

      // Filter by #mapMechanismSearch
      await driver.evaluate(() => {
        document.querySelector('#mapFamilyChips [data-family="ALL"]').click();
        const inp = document.getElementById('mapMechanismSearch');
        inp.value = 'cassava';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await driver.waitFor(() => globalThis.FolkloreMap.getState().mechanismQuery === 'cassava');
      const mechState = await driver.evaluate(() => globalThis.FolkloreMap.getState());
      assert.ok(mechState.visibleArcCount > 0 && mechState.visibleArcCount < mechState.arcCount);
      await driver.evaluate(() => {
        const inp = document.getElementById('mapMechanismSearch');
        inp.value = '';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });

      // Country dropdown (#mapCountrySelect & synced #countrySelect) isolates map + list strictly to selected country
      const countryOpts = await driver.evaluate(() => {
        const mapSel = document.getElementById('mapCountrySelect');
        const filterSel = document.getElementById('countrySelect');
        const vals = mapSel ? [...mapSel.options].map((o) => o.value) : [];
        return {
          hasMapSel: !!mapSel,
          hasFilterSel: !!filterSel,
          mapCount: mapSel ? mapSel.options.length : 0,
          filterCount: filterSel ? filterSel.options.length : 0,
          hasJapan: vals.includes('m49:392'),
          wave9Sample: [
            'm49:020', 'm49:408', 'm49:784', 'm49:344', 'm49:446',
            'm49:580', 'm49:016', 'm49:624', 'm49:212', 'm49:275',
            'm49:376', 'm49:756', 'm49:112'
          ].filter((c) => !vals.includes(c))
        };
      });
      assert.equal(countryOpts.hasMapSel, true);
      assert.equal(countryOpts.hasFilterSel, true);
      assert.ok(countryOpts.mapCount >= 209, `Expected >= 209 options (ALL + >= 208 countries), got ${countryOpts.mapCount}`);
      assert.equal(countryOpts.mapCount, countryOpts.filterCount);
      assert.equal(countryOpts.hasJapan, true);
      assert.deepEqual(countryOpts.wave9Sample, [], `Missing M49 country options: ${countryOpts.wave9Sample.join(', ')}`);

      await driver.evaluate(() => {
        const sel = document.getElementById('mapCountrySelect');
        sel.value = 'm49:392';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => globalThis.FolkloreMap.getState().activeCountry === 'm49:392');
      const jpState = await driver.evaluate(() => ({
        map: globalThis.FolkloreMap.getState(),
        filterVal: document.getElementById('countrySelect')?.value,
        cardCount: document.querySelectorAll('.cluster-card').length,
        locatorBlank: document.getElementById('mapClusterSelect')?.options[0]?.textContent || '',
        hudText: document.getElementById('folkloreMapHud')?.textContent || '',
        hudItems: document.querySelectorAll('#folkloreMapHud .map-hud-country-item').length,
        urlSearch: location.search
      }));
      assert.equal(jpState.filterVal, 'm49:392');
      assert.ok(jpState.map.visiblePinCount > 0 && jpState.map.visiblePinCount < EXPECTED_TOTAL);
      assert.equal(jpState.cardCount, jpState.map.visiblePinCount);
      assert.match(jpState.locatorBlank, /Japan/i);
      assert.match(jpState.hudText, /Country Filter Active/i);
      assert.equal(jpState.hudItems, jpState.map.visiblePinCount);
      assert.ok(jpState.urlSearch.includes('country=m49%3A392') || jpState.urlSearch.includes('country=m49:392'));

      // Reset via HUD "Show all countries" button
      await driver.evaluate(() => document.querySelector('#folkloreMapHud .map-action-btn')?.click());
      await driver.waitFor((expected) => (
        globalThis.FolkloreMap.getState().activeCountry === 'ALL' &&
        globalThis.FolkloreMap.getState().visiblePinCount === expected
      ), EXPECTED_TOTAL);
      const resetCheck = await driver.evaluate(() => ({
        mapVal: document.getElementById('mapCountrySelect')?.value,
        filterVal: document.getElementById('countrySelect')?.value
      }));
      assert.equal(resetCheck.mapVal, 'ALL');
      assert.equal(resetCheck.filterVal, 'ALL');

      // Select Hierapolis/Delphi via keyboard locator -> HUD shows Curated anchor tag & cross-cultural links -> Compare side-by-side
      await driver.evaluate(() => {
        const sel = document.getElementById('mapClusterSelect');
        sel.value = 'hierapolis-delphi-pneuma-volcanic-vents';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.querySelectorAll('#folkloreMapHud .map-link-row').length >= 1);
      const hudCheck = await driver.evaluate(() => ({
        text: document.getElementById('folkloreMapHud')?.textContent || '',
        links: document.querySelectorAll('#folkloreMapHud .map-link-row').length,
        hasCuratedTag: !!document.querySelector('#folkloreMapHud .map-arc-source.is-curated')
      }));
      assert.match(hudCheck.text, /Hierapolis/i);
      assert.ok(hudCheck.links >= 1);
      assert.equal(hudCheck.hasCuratedTag, true, 'Expected Curated anchor tag in HUD');

      // Strict negative-control isolation: every link from a negative control must point strictly to another negative control
      await driver.evaluate(() => {
        const sel = document.getElementById('mapClusterSelect');
        sel.value = 'west-african-anansi-reynard-fox-negative-control';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.querySelectorAll('#folkloreMapHud .map-link-row').length >= 1);
      const ncCheck = await driver.evaluate(() => {
        const titles = [...document.querySelectorAll('#folkloreMapHud .map-link-title')].map((el) => el.textContent || '');
        const notes = [...document.querySelectorAll('#folkloreMapHud .map-link-note')].map((el) => el.textContent || '');
        const allIsolated = notes.every((n) => /negative[-_\s]control/i.test(n));
        return { count: titles.length, allIsolated };
      });
      assert.ok(ncCheck.count >= 1);
      assert.equal(ncCheck.allIsolated, true, 'Negative-control HUD must show zero cross-type biomedical arcs');

      // Spot-check Wave 9 negative controls remain strictly isolated
      for (const ncId of ['american-samoa-sina-eel-negative-control', 'faroe-islands-kvaedi-huldufolk-negative-control']) {
        await driver.evaluate((id) => {
          const sel = document.getElementById('mapClusterSelect');
          sel.value = id;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }, ncId);
        await driver.waitFor(() => document.querySelectorAll('#folkloreMapHud .map-link-row').length >= 1);
        const iso = await driver.evaluate(() => {
          const notes = [...document.querySelectorAll('#folkloreMapHud .map-link-note')].map((el) => el.textContent || '');
          return { count: notes.length, allIsolated: notes.every((n) => /negative[-_\s]control/i.test(n)) };
        });
        assert.ok(iso.count >= 1, `Expected >= 1 link for ${ncId}`);
        assert.equal(iso.allIsolated, true, `Cross-type arc detected on ${ncId}`);
      }

      // Re-select Hierapolis for comparator check
      await driver.evaluate(() => {
        const sel = document.getElementById('mapClusterSelect');
        sel.value = 'hierapolis-delphi-pneuma-volcanic-vents';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => (document.getElementById('folkloreMapHud')?.textContent || '').includes('Hierapolis'));

      await driver.evaluate(() => document.querySelector('#folkloreMapHud .map-compare-btn').click());
      const cmpCheck = await driver.evaluate(() => ({
        a: document.getElementById('compareSelectA')?.value,
        b: document.getElementById('compareSelectB')?.value
      }));
      assert.equal(cmpCheck.a, 'hierapolis-delphi-pneuma-volcanic-vents');
      assert.ok(cmpCheck.b && cmpCheck.b !== cmpCheck.a);

      // Mobile 390x844 zero horizontal overflow with map & HUD open
      await driver.setViewport(390, 844);
      await driver.waitFor(() => true);
      const mobileOverflow = await driver.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth
      }));
      assert.ok(
        mobileOverflow.scrollW <= mobileOverflow.innerW + 1,
        `Mobile map overflow: scrollWidth=${mobileOverflow.scrollW} > innerWidth=${mobileOverflow.innerW}`
      );
      await driver.setViewport(1280, 900);
    });

    await t.test('synthetic 400-cluster stress test: >=95% connected, overview budget <=65, jump-to-page, smooth frame timing & 0 console errors', async () => {
      await driver.setViewport(1280, 900);
      await driver.goto(`${origin}${BASE_PREFIX}/folklore/?data=../__test__/scale-400-folklore.json`);
      await driver.waitFor(() => globalThis.FolkloreMap?.getState()?.clusterCount === 400, undefined, 10000);

      const s400 = await driver.evaluate(() => {
        const st = globalThis.FolkloreMap.getState();
        const jumpSel = document.getElementById('pageJumpSelect');
        return {
          ...st,
          hasPageJump: !!jumpSel,
          totalJumpPages: jumpSel ? jumpSel.options.length : 0,
          pageBtnCount: document.querySelectorAll('#paginationBar .page-num-btn').length
        };
      });
      assert.equal(s400.clusterCount, 400);
      assert.ok(s400.connectedClusterCount >= 380, `Expected >= 380/400 connected clusters (95%), got ${s400.connectedClusterCount}`);
      assert.ok(s400.drawnArcCount <= 65, `Expected overview arc budget <= 65, got ${s400.drawnArcCount}`);
      assert.equal(s400.hasPageJump, true);
      assert.equal(s400.totalJumpPages, 40);
      assert.ok(s400.pageBtnCount >= 3);

      // Jump to page 20
      await driver.evaluate(() => {
        const sel = document.getElementById('pageJumpSelect');
        sel.value = '20';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => (document.getElementById('paginationBar')?.textContent || '').includes('Page 20 of 40'));

      // Verify frame draw time under 400 clusters (canvas pan/zoom redraws)
      const avgDrawMs = await driver.evaluate(() => {
        const t0 = performance.now();
        for (let i = 0; i < 12; i++) {
          document.getElementById('mapZoomIn').click();
          document.getElementById('mapZoomOut').click();
        }
        return (performance.now() - t0) / 24;
      });
      assert.ok(avgDrawMs < 50, `Expected fast redraw under 400 clusters, got ${avgDrawMs.toFixed(2)}ms/frame`);
      assert.deepEqual(driver.consoleErrors, []);
      assert.deepEqual(driver.pageErrors, []);
    });

    await t.test('zero external runtime fetches and zero console/page/HTTP errors', async () => {
      const externalReqs = driver.requests.filter((u) => !u.startsWith(origin) && !u.startsWith('data:') && !u.startsWith('about:'));
      assert.deepEqual(externalReqs, []);
      assert.deepEqual(driver.failedResponses, []);
      assert.deepEqual(driver.consoleErrors, []);
      assert.deepEqual(driver.pageErrors, []);
    });
  } finally {
    await driver.close();
    server.close();
  }
});
