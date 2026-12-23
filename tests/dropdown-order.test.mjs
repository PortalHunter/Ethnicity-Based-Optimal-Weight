// Real-browser regression tests confirming all user-facing calculator and lab dropdowns
// are sorted A-Z with placeholders pinned first and catch-all "Other..." / "Another..." pinned last.
// Uses puppeteer-core when installed (CI), or falls back to a built-in Node WebSocket CDP client locally.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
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

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    let rel = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, '');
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

async function createBrowserSession(chromePath) {
  let puppeteerMod = null;
  try {
    puppeteerMod = await import('puppeteer-core');
  } catch {
    puppeteerMod = null;
  }

  if (puppeteerMod?.default?.launch) {
    const browser = await puppeteerMod.default.launch({
      executablePath: chromePath,
      headless: true,
      args: ['--no-sandbox']
    });
    const page = await browser.newPage();
    const pageErrors = [];
    const consoleErrors = [];
    const requests = [];
    page.on('pageerror', (e) => pageErrors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('request', (r) => requests.push(r.url()));
    return {
      pageErrors,
      consoleErrors,
      requests,
      goto: (url) => page.goto(url, { waitUntil: 'load' }),
      evaluate: (fn, arg) => page.evaluate(fn, arg),
      select: (sel, val) => page.select(sel, val),
      click: (sel) => page.click(sel),
      type: async (sel, val) => {
        await page.$eval(sel, (el) => { el.value = ''; });
        if (val !== '') await page.type(sel, val);
        await page.$eval(sel, (el) => {
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        });
      },
      close: async () => { await browser.close(); }
    };
  }

  const profileDir = mkdtempSync(join(tmpdir(), 'dropdown-cdp-'));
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
        if (idx >= 0) list.splice(idx, 1);
        resolvePromise();
      };
      on('Page.loadEventFired', handler);
    });
    await send('Page.navigate', { url });
    await loaded;
  }

  return {
    pageErrors,
    consoleErrors,
    requests,
    goto,
    evaluate,
    select: (sel, val) => evaluate(({ s, v }) => {
      const el = document.querySelector(s);
      if (!el) throw new Error('Missing select: ' + s);
      el.value = v;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, { s: sel, v: val }),
    click: (sel) => evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) throw new Error('Missing clickable: ' + s);
      el.click();
    }, sel),
    type: (sel, val) => evaluate(({ s, v }) => {
      const el = document.querySelector(s);
      if (!el) throw new Error('Missing input: ' + s);
      el.value = v;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, { s: sel, v: val }),
    close: async () => {
      try { ws.close(); } catch { /* ignore */ }
      try { proc.kill('SIGTERM'); } catch { /* ignore */ }
      await new Promise((r) => setTimeout(r, 100));
      try { rmSync(profileDir, { recursive: true, force: true }); } catch { /* ignore */ }
    }
  };
}

function assertDropdownOrder(options, {
  label,
  pinnedFirstValues = [],
  pinnedLastPattern = /^(?:other|another)\b/i
}) {
  assert.ok(options.length >= pinnedFirstValues.length, `${label}: too few options`);
  const firstSlice = options.slice(0, pinnedFirstValues.length);
  assert.deepEqual(firstSlice.map((o) => o.value), pinnedFirstValues, `${label}: pinned first mismatch`);

  const rest = options.slice(pinnedFirstValues.length);
  const catchAllIndex = rest.findIndex((o) => pinnedLastPattern.test(o.text.trim()));
  const regular = catchAllIndex === -1 ? rest : rest.slice(0, catchAllIndex);
  const catchAll = catchAllIndex === -1 ? [] : rest.slice(catchAllIndex);

  for (const item of catchAll) {
    assert.match(item.text.trim(), pinnedLastPattern, `${label}: non-catch-all option appeared after catch-all: ${item.text}`);
  }
  const cmp = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' });
  const expectedRegular = regular.map((o) => o.text).slice().sort(cmp);
  assert.deepEqual(regular.map((o) => o.text), expectedRegular, `${label}: regular options are not sorted A-Z`);
  const expectedCatchAll = catchAll.map((o) => o.text).slice().sort(cmp);
  assert.deepEqual(catchAll.map((o) => o.text), expectedCatchAll, `${label}: catch-all options are not sorted A-Z`);
}

const CHROME = findChrome();

test('calculator and lab dropdowns are alphabetized in the UI layer without mutating core data', {
  skip: !CHROME && 'Chrome is missing'
}, async (t) => {
  const { server, origin } = await startStaticServer();
  const session = await createBrowserSession(CHROME);
  try {
    await session.goto(`${origin}/index.html`);

    const readOptions = (sel) => session.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) throw new Error('Missing dropdown: ' + s);
      return Array.from(el.options).map((o) => ({ value: o.value, text: o.textContent.trim(), selected: o.selected }));
    }, sel);

    await t.test('region dropdowns are sorted A-Z with placeholder first and Other last; core untouched', async () => {
      for (const sel of ['#singleRegion', '#mixRegion1', '#mixRegion2', '#mixRegion3']) {
        const opts = await readOptions(sel);
        assert.equal(opts.length, 12, `${sel} should have 12 options`);
        assertDropdownOrder(opts, { label: sel, pinnedFirstValues: [''] });
        assert.equal(opts[0].text, '-- choose --');
        assert.equal(opts[opts.length - 1].value, 'other');
      }
      const firstCoreRegion = await session.evaluate(() => window.EBOW.POP_REGIONS[0][0]);
      assert.equal(firstCoreRegion, 'europe', 'EBOW.POP_REGIONS must not be mutated');
    });

    await t.test('subgroup detail dropdowns are sorted A-Z for all 11 regions', async () => {
      const regionKeys = await session.evaluate(() => window.EBOW.POP_REGIONS.map((r) => r[0]));
      for (const key of regionKeys) {
        await session.select('#singleRegion', key);
        const singleOpts = await readOptions('#singleDetail');
        assertDropdownOrder(singleOpts, { label: `#singleDetail (${key})`, pinnedFirstValues: [''] });
        assert.equal(singleOpts[0].text, 'Use broad classification');
        if (key === 'other') {
          assert.equal(singleOpts.length, 1);
          assert.equal(await session.evaluate(() => document.getElementById('singleDetail').disabled), true);
        }
        if (key === 'indigenous') {
          assert.deepEqual(
            singleOpts.slice(-2).map((o) => o.text),
            ['Other Alaska Native peoples', 'Other South American Indigenous']
          );
        }
        if (key === 'pacific') {
          const texts = singleOpts.map((o) => o.text);
          assert.ok(texts.indexOf('Māori') < texts.indexOf('Marshallese / other Micronesian'), 'Māori should sort before Marshallese');
        }
      }
      await session.click('input[name="ancestryMode"][value="mixed"]');
      for (const i of [1, 2, 3]) {
        await session.select(`#mixRegion${i}`, 'indigenous');
        const opts = await readOptions(`#mixDetail${i}`);
        assertDropdownOrder(opts, { label: `#mixDetail${i} (indigenous)`, pinnedFirstValues: [''] });
      }
    });

    await t.test('identifyWith sorts options A-Z while preserving largest-share and tie-break selection', async () => {
      await session.select('#mixRegion1', '');
      await session.select('#mixRegion2', '');
      await session.select('#mixRegion3', '');
      const emptyOpts = await readOptions('#identifyWith');
      assert.equal(emptyOpts.length, 1);
      assert.equal(emptyOpts[0].text, '-- enter backgrounds above --');
      assert.equal(await session.evaluate(() => document.getElementById('identifyWith').disabled), true);

      await session.select('#mixRegion1', 'southeastasia');
      await session.select('#mixDetail1', 'sea_vietnam');
      await session.type('#mixPct1', '40');
      await session.select('#mixRegion2', 'europe');
      await session.select('#mixDetail2', 'eu_scandi');
      await session.type('#mixPct2', '35');
      await session.select('#mixRegion3', 'other');
      await session.type('#mixPct3', '25');
      const mixedOpts = await readOptions('#identifyWith');
      assertDropdownOrder(mixedOpts, { label: '#identifyWith (3 entries)' });
      assert.equal(mixedOpts[mixedOpts.length - 1].value, 'other');
      assert.equal(await session.evaluate(() => document.getElementById('identifyWith').value), 'sea_vietnam');

      // Tie-break: first entered wins even when alphabetically second.
      await session.select('#mixRegion3', '');
      await session.type('#mixPct3', '');
      await session.select('#mixRegion1', 'southeastasia');
      await session.select('#mixDetail1', '');
      await session.type('#mixPct1', '50');
      await session.select('#mixRegion2', 'europe');
      await session.select('#mixDetail2', '');
      await session.type('#mixPct2', '50');
      const tieOpts = await readOptions('#identifyWith');
      assert.deepEqual(tieOpts.map((o) => o.value), ['european', 'se_asian']);
      assert.equal(await session.evaluate(() => document.getElementById('identifyWith').value), 'se_asian');
    });

    await t.test('heritageProfile keeps None first, Other last, and middle entries A-Z', async () => {
      const opts = await readOptions('#heritageProfile');
      assertDropdownOrder(opts, { label: '#heritageProfile', pinnedFirstValues: ['none'] });
      assert.equal(opts[0].text, 'None selected');
      assert.equal(opts[opts.length - 1].value, 'otherfounder');
    });

    await t.test('chartAncestry sorts broad options A-Z and pins ancestry mix first when blended', async () => {
      await session.click('input[name="ancestryMode"][value="single"]');
      await session.select('#sex', 'male');
      await session.type('#age', '40');
      await session.type('#heightFeet', '5');
      await session.type('#heightInches', '10');
      await session.type('#weight', '180');
      await session.type('#wrist', '7');
      await session.select('#singleRegion', 'southasia');
      await session.click('#calcBtn');

      const singleChartOpts = await readOptions('#chartAncestry');
      assertDropdownOrder(singleChartOpts, { label: '#chartAncestry (single)' });
      assert.equal(singleChartOpts[singleChartOpts.length - 1].value, 'other');
      assert.equal(await session.evaluate(() => document.getElementById('chartAncestry').value), 'south_asian');

      await session.click('input[name="ancestryMode"][value="mixed"]');
      await session.select('#mixRegion1', 'europe');
      await session.type('#mixPct1', '50');
      await session.select('#mixRegion2', 'eastasia');
      await session.type('#mixPct2', '50');
      await session.click('input[name="cutoffMode"][value="blend"]');
      await session.click('#calcBtn');

      const mixedChartOpts = await readOptions('#chartAncestry');
      assertDropdownOrder(mixedChartOpts, { label: '#chartAncestry (mixed blend)', pinnedFirstValues: ['__mine'] });
      assert.equal(mixedChartOpts[mixedChartOpts.length - 1].value, 'other');
      assert.equal(await session.evaluate(() => document.getElementById('chartAncestry').value), '__mine');
    });

    await t.test('lab marker dropdowns are sorted A-Z with Another test last and Hemoglobin A1c default', async () => {
      await session.click('#labDetails > summary');
      await session.click('#labAdd');
      const rows = await session.evaluate(() => {
        return Array.from(document.querySelectorAll('#labRows .lab-entry')).map((row) => ({
          markerValue: row.querySelector('.lab-marker').value,
          unitValue: row.querySelector('.lab-unit').value,
          options: Array.from(row.querySelector('.lab-marker').options).map((o) => ({
            value: o.value,
            text: o.textContent.trim()
          }))
        }));
      });
      assert.equal(rows.length, 2);
      rows.forEach((row, idx) => {
        assertDropdownOrder(row.options, { label: `.lab-marker row ${idx + 1}` });
        assert.equal(row.options[row.options.length - 1].value, 'other');
        assert.equal(row.markerValue, 'a1c', `row ${idx + 1} should default to Hemoglobin A1c`);
        assert.equal(row.unitValue, '%', `row ${idx + 1} should default unit to %`);
      });
    });

    assert.deepEqual(session.pageErrors, [], 'unexpected page errors');
    assert.deepEqual(session.consoleErrors, [], 'unexpected console errors');
    const externalReqs = session.requests.filter((u) => !u.startsWith(origin) && !/^(?:data|blob):/.test(u));
    assert.deepEqual(externalReqs, [], 'unexpected external network requests');
  } finally {
    await session.close();
    server.close();
  }
});
