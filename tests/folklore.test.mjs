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

function startStaticServer() {
  const unapproved = buildUnapprovedFixture();
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === `${BASE_PREFIX}/__test__/unapproved-folklore.json`) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(unapproved));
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

test('folklore showcase: cross-links, 22 curated clusters, 5-layer separation, comparator, mobile & fail-closed guard', {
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
      await driver.waitFor(() => location.pathname.endsWith('/folklore/') && document.querySelectorAll('.cluster-card').length === 22);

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

    await t.test('renders all 22 clusters, 70 dated attestations, 5 separated layers, reciprocal globe links, and zero calculator globals', async () => {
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
        const allHaveGlobeLink = cards.every((card) => {
          const link = [...card.querySelectorAll('a')].find((a) => /View on Globe/i.test(a.textContent || ''));
          if (!link) return false;
          const href = link.getAttribute('href') || '';
          return href.startsWith('../atlas/?') && href.includes('layer=folklore') && href.includes('folklore=');
        });
        return {
          cardCount: cards.length,
          attestationCount: document.querySelectorAll('.attestation-item').length,
          statClusters: document.getElementById('statClusters')?.textContent,
          statAttestations: document.getElementById('statAttestations')?.textContent,
          statControls: document.getElementById('statControls')?.textContent,
          allLayersPresent,
          allHaveGlobeLink,
          hasCalculatorGlobal: typeof window.E !== 'undefined',
          hasCoreScript: !!document.querySelector('script[src*="core.js"]')
        };
      });

      assert.equal(summary.cardCount, 22);
      assert.equal(summary.attestationCount, 70);
      assert.equal(summary.statClusters, '22');
      assert.equal(summary.statAttestations, '70');
      assert.equal(summary.statControls, '1');
      assert.equal(summary.allLayersPresent, true);
      assert.equal(summary.allHaveGlobeLink, true);
      assert.equal(summary.hasCalculatorGlobal, false);
      assert.equal(summary.hasCoreScript, false);
    });

    await t.test('interactive filters: negative controls, Guideline Bridge cross-links, region, search, and reset', async () => {
      await driver.evaluate(() => document.querySelector('.role-chip[data-role="control"]').click());
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length === 1);
      const ctrl = await driver.evaluate(() => ({
        id: document.querySelector('.cluster-card')?.getAttribute('data-cluster-id'),
        hasBadge: !!document.querySelector('.cluster-card .badge-control')
      }));
      assert.equal(ctrl.id, 'literary-magical-cure-and-animal-fable-controls');
      assert.equal(ctrl.hasBadge, true);

      await driver.evaluate(() => document.querySelector('.role-chip[data-role="bridge_linked"]').click());
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length === 5);
      const bridgeLinks = await driver.evaluate(() => (
        [...new Set(
          [...document.querySelectorAll('.cluster-crosslinks a[href^="../bridge/?condition="]')]
            .map((a) => a.getAttribute('href'))
        )].sort()
      ));
      assert.deepEqual(bridgeLinks, [
        '../bridge/?condition=diabetes',
        '../bridge/?condition=gout',
        '../bridge/?condition=hemochromatosis',
        '../bridge/?condition=lactose'
      ]);

      await driver.evaluate(() => document.getElementById('resetFiltersBtn').click());
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length === 22);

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
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length === 2);
      const g6pdIds = await driver.evaluate(() => (
        [...document.querySelectorAll('.cluster-card')].map((el) => el.getAttribute('data-cluster-id'))
      ));
      assert.ok(g6pdIds.includes('pythagorean-mediterranean-fava-bean-g6pd'));

      await driver.evaluate(() => document.getElementById('resetFiltersBtn').click());
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length === 22);
    });

    await t.test('side-by-side motif variant comparator presets update both columns cleanly', async () => {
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
    });

    await t.test('desktop 2-column layer grid and mobile 390px zero horizontal overflow', async () => {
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
      const mobile = await driver.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }));
      assert.ok(
        mobile.scrollWidth <= mobile.innerWidth + 1,
        `Mobile horizontal overflow detected: scrollWidth=${mobile.scrollWidth} > innerWidth=${mobile.innerWidth}`
      );
      await driver.setViewport(1280, 900);
    });

    await t.test('hash navigation highlights target cluster card and scrolls into view', async () => {
      await driver.evaluate(() => {
        window.location.hash = '#bangungot-lai-tai-pokkuri-nocturnal-death';
      });
      await driver.waitFor(() => {
        const el = document.querySelector('.cluster-card.cluster-card-focused');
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
      await driver.waitFor(() => document.querySelectorAll('.cluster-card').length === 22);
      const check = await driver.evaluate(() => ({
        count: document.querySelectorAll('.cluster-card').length,
        bodyText: document.body.textContent,
        summary: document.getElementById('resultSummary')?.textContent || ''
      }));
      assert.equal(check.count, 22);
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_STATUS'));
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_INDIGENOUS'));
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_HTTP'));
      assert.ok(!check.bodyText.includes('SHOULD_NOT_RENDER_ONE_ATT'));
      assert.ok(check.summary.includes('4 records excluded'));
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
