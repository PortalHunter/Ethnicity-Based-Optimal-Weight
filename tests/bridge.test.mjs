// Real-browser E2E tests for /bridge/ (US vs. Country Clinical Guideline Bridge).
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
const SEED_PATH = resolve(ROOT, 'data/country-guidelines.json');
const SEVEN_CONDITIONS = [
  'diabetes',
  'hypertension',
  'dyslipidemia',
  'gout',
  'lactose',
  'celiac',
  'hemochromatosis'
];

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

function buildSyntheticFixtures() {
  const seed = JSON.parse(readFileSync(SEED_PATH, 'utf8'));
  const unapproved = JSON.parse(JSON.stringify(seed));
  const badStatusItem = JSON.parse(JSON.stringify(seed.items[0]));
  badStatusItem.export_id = 'DEC-999001';
  badStatusItem.issuer = 'SHOULD_NOT_RENDER_STATUS';
  badStatusItem.approval_status = 'PROVI' + 'SIONAL';
  const badUrlItem = JSON.parse(JSON.stringify(seed.items[0]));
  badUrlItem.export_id = 'DEC-999002';
  badUrlItem.issuer = 'SHOULD_NOT_RENDER_HTTP';
  badUrlItem.source_url = 'http://insecure.example.org/guideline';
  unapproved.items.push(badStatusItem, badUrlItem);

  const minItem = JSON.parse(JSON.stringify(seed.items[0]));
  minItem.export_id = 'DEC-000042';
  const exporterMinimal = {
    schema_version: '1.0.0',
    pillar: 'bridge',
    generated_at: '2026-12-23T15:25:00Z',
    approval_policy: 'APPROVED_SCOPED_ONLY',
    approval_status: 'APPROVED_SCOPED',
    item_count: 1,
    items: [minItem]
  };
  return { unapproved, exporterMinimal };
}

function startStaticServer() {
  const fixtures = buildSyntheticFixtures();
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === `${BASE_PREFIX}/__test__/unapproved.json`) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(fixtures.unapproved));
      return;
    }
    if (pathname === `${BASE_PREFIX}/__test__/exporter-minimal.json`) {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(fixtures.exporterMinimal));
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
  const profileDir = mkdtempSync(join(tmpdir(), 'bridge-cdp-'));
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
    if (!listeners.has(method)) listeners.set(msgKey(method), []);
    listeners.get(method).push(fn);
  }
  function msgKey(m) { return m; }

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

  async function emulateMedia(media) {
    await send('Emulation.setEmulatedMedia', { media });
  }

  async function pressKey(key, code, keyCode) {
    const params = { type: 'keyDown', key, code, windowsVirtualKeyCode: keyCode };
    if (key === 'Enter') {
      params.text = '\r';
      params.unmodifiedText = '\r';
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
    emulateMedia,
    pressKey,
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
    emulateMedia: (media) => page.emulateMediaType(media),
    pressKey: (key) => page.keyboard.press(key),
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

test('bridge UI: navigation, 7-condition comparisons, gaps, clinician worksheet, print, mobile & fail-closed guard', {
  skip: !CHROME && 'Chrome missing (set CHROME_PATH)'
}, async (t) => {
  const { server, origin } = await startStaticServer();
  const driver = await openDriver(CHROME);

  try {
    await driver.setViewport(1280, 850);

    await t.test('index.html links to bridge/ and bridge initializes with safety banner', async () => {
      await driver.goto(`${origin}${BASE_PREFIX}/index.html`);
      const navHref = await driver.evaluate(() => {
        const link = document.querySelector('.topbar nav a[href="bridge/"]');
        return link ? link.getAttribute('href') : null;
      });
      assert.equal(navHref, 'bridge/');

      await driver.evaluate(() => {
        document.querySelector('.topbar nav a[href="bridge/"]').click();
      });
      await driver.waitFor(() => location.pathname.endsWith('/bridge/') && document.querySelectorAll('.comparison-card').length > 0);

      const initState = await driver.evaluate(() => ({
        jsNoticeHidden: document.getElementById('jsNotice').hidden,
        bannerVisible: getComputedStyle(document.getElementById('safetyBanner')).display !== 'none',
        bannerText: document.getElementById('safetyBanner').textContent,
        cardCount: document.querySelectorAll('.comparison-card').length
      }));
      assert.equal(initState.jsNoticeHidden, true);
      assert.equal(initState.bannerVisible, true);
      assert.match(initState.bannerText, /Educational comparison only/i);
      assert.match(initState.bannerText, /diaspora/i);
      assert.match(initState.bannerText, /genetic testing/i);
      assert.ok(initState.cardCount >= 1);
    });

    await t.test('desktop 7-condition walkthrough renders side-by-side layout and verified HTTPS sources', async () => {
      for (const cond of SEVEN_CONDITIONS) {
        await driver.evaluate((c) => {
          const sel = document.getElementById('conditionSelect');
          sel.value = c;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }, cond);
        await driver.waitFor((c) => document.getElementById('conditionSelect').value === c && document.querySelectorAll('.comparison-card').length > 0, cond);

        const snap = await driver.evaluate(() => {
          const us = document.getElementById('usBaselineCard');
          const right = document.getElementById('countryCardsContainer');
          const usRect = us.getBoundingClientRect();
          const rightRect = right.getBoundingClientRect();
          const cards = [...document.querySelectorAll('.comparison-card')].map((card) => {
            const link = card.querySelector('.primary-citation a');
            return {
              text: card.textContent,
              href: link ? link.href : '',
              target: link ? link.target : '',
              rel: link ? link.rel : '',
              hasLineageBadge: !!card.querySelector('.pill-badge')
            };
          });
          return {
            usLeft: usRect.left,
            rightLeft: rightRect.left,
            usText: us.textContent,
            scopeText: document.getElementById('activeScopeClarification').textContent,
            cards
          };
        });
        assert.ok(snap.usLeft < snap.rightLeft, `Expected side-by-side layout on desktop for ${cond}`);
        assert.ok(snap.usText.length > 40, `Expected US baseline text for ${cond}`);
        assert.ok(snap.scopeText.length > 20, `Expected scope clarification for ${cond}`);
        for (const card of snap.cards) {
          assert.match(card.href, /^https:\/\//);
          assert.equal(card.target, '_blank');
          assert.match(card.rel, /noopener/);
          assert.match(card.text, /Why these guidelines differ:/);
          assert.match(card.text, /Jurisdiction & applicability scope:/);
          assert.equal(card.hasLineageBadge, true);
        }
      }
    });

    await t.test('CPIC/PharmGKB links include genotype caution and FAO link renders for celiac IN', async () => {
      await driver.evaluate(() => {
        const cond = document.getElementById('conditionSelect');
        cond.value = 'gout';
        cond.dispatchEvent(new Event('change', { bubbles: true }));
        const ctry = document.getElementById('countrySelect');
        ctry.value = 'CN';
        ctry.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.querySelectorAll('.comparison-card[data-country-iso="CN"]').length === 1);
      const goutSnap = await driver.evaluate(() => ({
        hrefs: [...document.querySelectorAll('.pgx-link-list a')].map((a) => a.href),
        caution: document.querySelector('.pgx-caution')?.textContent || ''
      }));
      assert.ok(goutSnap.hrefs.some((h) => h.includes('cpicpgx.org')));
      assert.ok(goutSnap.hrefs.some((h) => h.includes('clinpgx.org')));
      assert.match(goutSnap.caution, /never infer genotype/i);

      await driver.evaluate(() => {
        const cond = document.getElementById('conditionSelect');
        cond.value = 'celiac';
        cond.dispatchEvent(new Event('change', { bubbles: true }));
        const ctry = document.getElementById('countrySelect');
        ctry.value = 'IN';
        ctry.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.querySelectorAll('.comparison-card[data-country-iso="IN"]').length === 1);
      const celiacHrefs = await driver.evaluate(() => [...document.querySelectorAll('.pgx-link-list a')].map((a) => a.href));
      assert.ok(celiacHrefs.some((h) => h.includes('fao.org')));
    });

    await t.test('open evidence-gap card, lineage filter, and independent mixed-background comparison', async () => {
      const seedGuidelines = JSON.parse(readFileSync(SEED_PATH, 'utf8'));
      const expectedDyslipBorrowedIsos = seedGuidelines.items
        .filter((item) => item.condition === 'dyslipidemia' && item.lineage_type === 'borrowed_who_us_eu')
        .map((item) => item.country_iso)
        .sort();
      const expectedDyslipNativeIsos = seedGuidelines.items
        .filter((item) => item.condition === 'dyslipidemia' && item.lineage_type === 'native_cohort')
        .map((item) => item.country_iso)
        .sort();
      const goutIsos = new Set(
        seedGuidelines.items
          .filter((item) => item.condition === 'gout')
          .map((item) => item.country_iso)
      );
      const gapPairCountry = seedGuidelines.items.find((item) => !goutIsos.has(item.country_iso))?.country_iso || 'JP';
      const gapStartCondition = seedGuidelines.items.find((item) => item.country_iso === gapPairCountry && item.condition !== 'gout')?.condition || 'hypertension';

      await driver.evaluate(({ startCond, startCountry }) => {
        document.getElementById('resetFiltersBtn').click();
        const cond = document.getElementById('conditionSelect');
        cond.value = startCond;
        cond.dispatchEvent(new Event('change', { bubbles: true }));
        const ctry = document.getElementById('countrySelect');
        ctry.value = startCountry;
        ctry.dispatchEvent(new Event('change', { bubbles: true }));
      }, { startCond: gapStartCondition, startCountry: gapPairCountry });
      await driver.waitFor((c) => document.querySelectorAll(`.comparison-card[data-country-iso="${c}"]`).length >= 1, gapPairCountry);

      // Switch to gout while keeping country without gout coverage -> explicit gap card
      await driver.evaluate(() => {
        const cond = document.getElementById('conditionSelect');
        cond.value = 'gout';
        cond.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => !!document.querySelector('.gap-card'));
      assert.equal(await driver.evaluate(() => document.getElementById('countrySelect').value), gapPairCountry);
      assert.match(await driver.evaluate(() => document.querySelector('.gap-card').textContent), /coverage gap/i);

      // Click 1-click button to switch to CN
      await driver.evaluate(() => {
        const btn = [...document.querySelectorAll('.gap-actions button')].find((b) => b.textContent.includes('China'));
        btn.click();
      });
      await driver.waitFor(() => document.querySelectorAll('.comparison-card[data-country-iso="CN"]').length === 1);

      // Mixed-background independent display on diabetes (KR + BR)
      await driver.evaluate(() => {
        const cond = document.getElementById('conditionSelect');
        cond.value = 'diabetes';
        cond.dispatchEvent(new Event('change', { bubbles: true }));
        const ctry = document.getElementById('countrySelect');
        ctry.value = 'KR';
        ctry.dispatchEvent(new Event('change', { bubbles: true }));
        const cmp = document.getElementById('compareCountrySelect');
        cmp.value = 'BR';
        cmp.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.querySelectorAll('.comparison-card').length === 2);
      const mixed = await driver.evaluate(() => ({
        banner: document.getElementById('mixedIndependentBanner')?.textContent || '',
        isos: [...document.querySelectorAll('.comparison-card')].map((c) => c.dataset.countryIso).sort()
      }));
      assert.deepEqual(mixed.isos, ['BR', 'KR']);
      assert.match(mixed.banner, /never averaged or percentage-blended/i);

      // Lineage filter on dyslipidemia (derived dynamically from data/country-guidelines.json)
      await driver.evaluate(() => {
        document.getElementById('resetFiltersBtn').click();
        const cond = document.getElementById('conditionSelect');
        cond.value = 'dyslipidemia';
        cond.dispatchEvent(new Event('change', { bubbles: true }));
        const lin = document.getElementById('lineageFilter');
        lin.value = 'borrowed_who_us_eu';
        lin.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor((n) => document.querySelectorAll('.comparison-card').length === n, expectedDyslipBorrowedIsos.length);
      assert.deepEqual(
        await driver.evaluate(() => [...document.querySelectorAll('.comparison-card')].map((c) => c.dataset.countryIso).sort()),
        expectedDyslipBorrowedIsos
      );
      await driver.evaluate(() => {
        const lin = document.getElementById('lineageFilter');
        lin.value = 'native_cohort';
        lin.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor((n) => document.querySelectorAll('.comparison-card').length === n, expectedDyslipNativeIsos.length);
      assert.deepEqual(
        await driver.evaluate(() => [...document.querySelectorAll('.comparison-card')].map((c) => c.dataset.countryIso).sort()),
        expectedDyslipNativeIsos
      );
    });

    await t.test('clinician discussion worksheet supports selection, copy text, and print media layout', async () => {
      const beforeCount = await driver.evaluate(() => document.querySelectorAll('.question-check').length);
      assert.ok(beforeCount >= 2);

      const uncheckedText = await driver.evaluate(() => {
        const first = document.getElementById('clinicianQ-0');
        const labelText = first.closest('label').querySelector('.question-text').textContent;
        first.click();
        return labelText;
      });
      const afterToggle = await driver.evaluate(() => ({
        countText: document.getElementById('questionCount').textContent,
        firstHasUncheckedClass: document.getElementById('clinicianQ-0').closest('label').classList.contains('is-unchecked')
      }));
      assert.equal(afterToggle.firstHasUncheckedClass, true);
      assert.match(afterToggle.countText, new RegExp(`^${beforeCount - 1} of ${beforeCount}`));

      await driver.evaluate(() => {
        document.getElementById('clinicianNotes').value = 'Ask about apoB next visit';
        document.getElementById('copyQuestionsBtn').click();
      });
      await driver.waitFor(() => document.getElementById('actionStatus').textContent.length > 0);
      const copied = await driver.evaluate(() => ({
        status: document.getElementById('actionStatus').textContent,
        text: document.getElementById('copyQuestionsBtn').dataset.lastCopied || ''
      }));
      assert.ok(copied.text.includes('Ask about apoB next visit'));
      assert.ok(copied.text.includes('Educational comparison only'));
      assert.ok(!copied.text.includes(uncheckedText), 'Unchecked question must be excluded from copied worksheet');
      assert.ok(copied.text.includes('https://'), 'Copied worksheet should cite primary HTTPS URLs');

      await driver.emulateMedia('print');
      const printStyles = await driver.evaluate(() => ({
        topbar: getComputedStyle(document.querySelector('.topbar')).display,
        filterPanel: getComputedStyle(document.getElementById('filterPanel')).display,
        safetyBanner: getComputedStyle(document.getElementById('safetyBanner')).display,
        card: getComputedStyle(document.querySelector('.comparison-card')).display,
        uncheckedRow: getComputedStyle(document.getElementById('clinicianQ-0').closest('label')).display,
        checkedRow: getComputedStyle(document.getElementById('clinicianQ-1').closest('label')).display
      }));
      assert.equal(printStyles.topbar, 'none');
      assert.equal(printStyles.filterPanel, 'none');
      assert.equal(printStyles.uncheckedRow, 'none');
      assert.notEqual(printStyles.safetyBanner, 'none');
      assert.notEqual(printStyles.card, 'none');
      assert.notEqual(printStyles.checkedRow, 'none');
      await driver.emulateMedia('screen');
    });

    await t.test('mobile 390px viewport has zero horizontal overflow and keyboard chip nav works', async () => {
      await driver.setViewport(390, 844);
      const mobileMetrics = await driver.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        chipMinHeight: Math.min(...[...document.querySelectorAll('.condition-chip')].map((b) => b.getBoundingClientRect().height)),
        selectMinHeight: Math.min(...[...document.querySelectorAll('select, #searchInput')].map((s) => s.getBoundingClientRect().height)),
        unlabeledControls: [...document.querySelectorAll('input[type="search"], select, textarea')].filter((el) => !document.querySelector(`label[for="${el.id}"]`)).length
      }));
      assert.ok(mobileMetrics.scrollWidth <= mobileMetrics.innerWidth, `Horizontal overflow: ${mobileMetrics.scrollWidth} > ${mobileMetrics.innerWidth}`);
      assert.ok(mobileMetrics.chipMinHeight >= 44, `Chip touch target too small: ${mobileMetrics.chipMinHeight}`);
      assert.ok(mobileMetrics.selectMinHeight >= 44, `Select touch target too small: ${mobileMetrics.selectMinHeight}`);
      assert.equal(mobileMetrics.unlabeledControls, 0);

      await driver.evaluate(async () => {
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        document.getElementById('resetFiltersBtn').click();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const diabetesChip = document.querySelector('.condition-chip[data-condition="diabetes"]');
        diabetesChip.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        diabetesChip.focus();
      });
      await driver.waitFor(() => document.activeElement?.dataset?.condition === 'diabetes');
      await driver.pressKey('ArrowRight', 'ArrowRight', 39);
      await driver.waitFor(() => document.activeElement?.dataset?.condition === 'hypertension');
      await driver.pressKey('Enter', 'Enter', 13);
      await driver.waitFor(() => document.getElementById('conditionSelect').value === 'hypertension');
      assert.equal(
        await driver.evaluate(() => document.querySelector('.condition-chip[data-condition="hypertension"]').getAttribute('aria-pressed')),
        'true'
      );
    });

    await t.test('fail-closed runtime guard drops unapproved/insecure items and supports minimal exporter bundle', async () => {
      await driver.goto(`${origin}${BASE_PREFIX}/bridge/?data=../__test__/unapproved.json`);
      await driver.waitFor(() => document.querySelectorAll('.comparison-card').length > 0);
      const guardSnap = await driver.evaluate(() => ({
        body: document.body.textContent,
        summary: document.getElementById('resultSummary').textContent
      }));
      assert.ok(!guardSnap.body.includes('SHOULD_NOT_RENDER_STATUS'));
      assert.ok(!guardSnap.body.includes('SHOULD_NOT_RENDER_HTTP'));
      assert.match(guardSnap.summary, /2 record\(s\) excluded by client safety validation/);

      await driver.goto(`${origin}${BASE_PREFIX}/bridge/?data=../__test__/exporter-minimal.json`);
      await driver.waitFor(() => document.querySelectorAll('.comparison-card[data-export-id="DEC-000042"]').length === 1);
      assert.match(await driver.evaluate(() => document.getElementById('usBaselineCard').textContent), /American Diabetes Association/);
    });

    await t.test('accessibility landmarks, skip link, heading hierarchy, and live regions', async () => {
      await driver.setViewport(1280, 850);
      await driver.goto(`${origin}${BASE_PREFIX}/bridge/`);
      await driver.waitFor(() => document.querySelectorAll('.comparison-card').length > 0);

      const a11y = await driver.evaluate(() => {
        const skip = document.querySelector('.skip-link');
        const main = document.getElementById('mainContent');
        let skipRect = null;
        if (skip) {
          skip.focus();
          const r = skip.getBoundingClientRect();
          skipRect = { width: r.width, height: r.height, top: r.top, left: r.left };
          skip.blur();
        }
        const h1Count = document.querySelectorAll('h1').length;
        const headingLevels = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
          .filter((el) => {
            if (el.closest('[hidden]')) return false;
            const st = getComputedStyle(el);
            return st.display !== 'none' && st.visibility !== 'hidden';
          })
          .map((el) => Number(el.tagName.slice(1)));
        let skippedLevel = false;
        for (let i = 1; i < headingLevels.length; i++) {
          if (headingLevels[i] > headingLevels[i - 1] + 1) {
            skippedLevel = true;
            break;
          }
        }
        return {
          hasSkipLink: !!skip,
          skipHref: skip ? skip.getAttribute('href') : null,
          hasMainTarget: !!main && main.tagName === 'MAIN',
          skipRect,
          h1Count,
          headingLevels,
          skippedLevel,
          hasHeader: !!document.querySelector('header'),
          hasLabeledNav: !!document.querySelector('nav[aria-label]'),
          hasFooter: !!document.querySelector('footer'),
          ariaCurrent: document.querySelector('.topbar nav a[aria-current="page"]')?.getAttribute('href') || null,
          resultSummaryLive: document.getElementById('resultSummary')?.getAttribute('aria-live') || null,
          questionCountLive: document.getElementById('questionCount')?.getAttribute('aria-live') || null
        };
      });

      assert.equal(a11y.hasSkipLink, true);
      assert.equal(a11y.skipHref, '#mainContent');
      assert.equal(a11y.hasMainTarget, true);
      assert.ok(a11y.skipRect && a11y.skipRect.width > 0 && a11y.skipRect.height > 0, `Skip link must be visible on focus: ${JSON.stringify(a11y.skipRect)}`);
      assert.equal(a11y.h1Count, 1);
      assert.equal(a11y.skippedLevel, false, `Skipped heading level in: ${JSON.stringify(a11y.headingLevels)}`);
      assert.equal(a11y.hasHeader, true);
      assert.equal(a11y.hasLabeledNav, true);
      assert.equal(a11y.hasFooter, true);
      assert.equal(a11y.ariaCurrent, 'index.html');
      assert.equal(a11y.resultSummaryLive, 'polite');
      assert.equal(a11y.questionCountLive, 'polite');
    });

    await t.test('Wave 10 scale: chip counts (275), Wave 8/10 jurisdictions, pagination, region filter, keyword search, and compact view', async () => {
      const seedGuidelines = JSON.parse(readFileSync(SEED_PATH, 'utf8'));
      await driver.setViewport(1280, 850);
      await driver.goto(`${origin}${BASE_PREFIX}/bridge/`);
      await driver.waitFor(() => document.querySelectorAll('.comparison-card').length === 8);

      const initScale = await driver.evaluate(() => ({
        chipTotal: [...document.querySelectorAll('.condition-chip .chip-count')].reduce((acc, el) => acc + Number(el.textContent.trim()), 0),
        pageCards: document.querySelectorAll('.comparison-card').length,
        hasPagination: !!document.getElementById('paginationBar'),
        hasNextBtn: !!document.getElementById('nextPageBtn'),
        hasShowAllBtn: !!document.getElementById('toggleShowAllBtn')
      }));
      assert.ok(initScale.chipTotal >= 275, `Expected >= 275 total items across chip counts, got ${initScale.chipTotal}`);
      assert.equal(initScale.chipTotal, seedGuidelines.items.length);
      assert.equal(initScale.pageCards, 8);
      assert.equal(initScale.hasPagination, true);
      assert.equal(initScale.hasNextBtn, true);
      assert.equal(initScale.hasShowAllBtn, true);

      // Verify newly added Wave 8 & Wave 10 jurisdictions render with human-readable labels and HTTPS citations
      const wave10Checks = [
        { cond: 'diabetes', iso: 'SG', labelRe: /Singapore/ },
        { cond: 'hypertension', iso: 'PL', labelRe: /Poland/ },
        { cond: 'celiac', iso: 'CL', labelRe: /Chile/ },
        { cond: 'hemochromatosis', iso: 'IE', labelRe: /Ireland/ },
        { cond: 'hypertension', iso: 'BS', labelRe: /Bahamas/ }
      ];
      for (const { cond, iso, labelRe } of wave10Checks) {
        await driver.evaluate(({ c, code }) => {
          document.getElementById('resetFiltersBtn').click();
          const sel = document.getElementById('conditionSelect');
          sel.value = c;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          const ctry = document.getElementById('countrySelect');
          ctry.value = code;
          ctry.dispatchEvent(new Event('change', { bubbles: true }));
        }, { c: cond, code: iso });
        await driver.waitFor((code) => document.querySelectorAll(`.comparison-card[data-country-iso="${code}"]`).length >= 1, iso);
        const snap = await driver.evaluate((code) => {
          const opt = document.querySelector(`#countrySelect option[value="${code}"]`);
          const card = document.querySelector(`.comparison-card[data-country-iso="${code}"]`);
          return {
            optText: opt ? opt.textContent : '',
            href: card?.querySelector('.primary-citation a')?.href || '',
            cardText: card?.textContent || '',
            exportId: card?.dataset?.exportId || ''
          };
        }, iso);
        assert.match(snap.optText, labelRe, `Expected human-readable country label for ${iso}, got "${snap.optText}"`);
        assert.match(snap.href, /^https:\/\//);
        assert.match(snap.cardText, /APPROVED_SCOPED/);
        assert.match(snap.exportId, /^(?:SEED-BRIDGE-|DEC-)/);
      }

      await driver.evaluate(() => document.getElementById('resetFiltersBtn').click());
      await driver.waitFor(() => document.querySelectorAll('.comparison-card').length === 8);

      await driver.evaluate(() => document.getElementById('nextPageBtn').click());
      await driver.waitFor(() => (document.querySelector('#paginationBar .pagination-info')?.textContent || '').includes('Page 2 of'));
      await driver.evaluate(() => document.getElementById('toggleShowAllBtn').click());
      await driver.waitFor(() => document.querySelectorAll('.comparison-card').length > 8);
      const allDiabetesCards = await driver.evaluate(() => document.querySelectorAll('.comparison-card').length);
      assert.ok(allDiabetesCards >= 10, `Expected >= 10 diabetes cards when Show All clicked, got ${allDiabetesCards}`);

      await driver.evaluate(() => {
        const reg = document.getElementById('regionSelect');
        reg.value = 'mena';
        reg.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.getElementById('regionSelect').value === 'mena' && !document.getElementById('paginationBar'));
      const menaCount = await driver.evaluate(() => document.querySelectorAll('.comparison-card').length);
      assert.ok(menaCount >= 1, 'Expected >= 1 MENA diabetes guideline');

      await driver.evaluate(() => {
        document.getElementById('resetFiltersBtn').click();
        const sel = document.getElementById('conditionSelect');
        sel.value = 'gout';
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      });
      await driver.waitFor(() => document.getElementById('conditionSelect').value === 'gout');
      await driver.evaluate(() => {
        const inp = document.getElementById('searchInput');
        inp.value = 'EULAR';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await driver.waitFor(() => {
        const cards = document.querySelectorAll('.comparison-card');
        return cards.length >= 1 && cards.length < 10 && location.search.includes('q=EULAR');
      });
      const searchSnap = await driver.evaluate(() => ({
        cards: [...document.querySelectorAll('.comparison-card')].map((c) => c.textContent),
        urlSearch: location.search
      }));
      assert.ok(searchSnap.cards.length >= 1 && searchSnap.cards.length < 10);
      assert.ok(searchSnap.cards.every((txt) => /EULAR/i.test(txt)), 'All filtered cards must match search query EULAR');
      assert.match(searchSnap.urlSearch, /q=EULAR/);

      await driver.evaluate(() => document.getElementById('densityToggleBtn').click());
      const compactState = await driver.evaluate(() => ({
        pressed: document.getElementById('densityToggleBtn').getAttribute('aria-pressed'),
        hasCompactClass: document.getElementById('countryCardsContainer').classList.contains('cards-compact')
      }));
      assert.equal(compactState.pressed, 'true');
      assert.equal(compactState.hasCompactClass, true);
    });

    await t.test('zero external network requests, zero 4xx/5xx responses, zero console/page errors', async () => {
      const externalRequests = driver.requests.filter((u) => /^https?:\/\//.test(u) && !u.startsWith(origin));
      assert.deepEqual(externalRequests, []);
      assert.deepEqual(driver.failedResponses, []);
      assert.deepEqual(driver.pageErrors, []);
      assert.deepEqual(driver.consoleErrors, []);
    });
  } finally {
    await driver.close();
    await new Promise((r) => server.close(r));
  }
});
