// Integrated browser E2E test for calculator flows, context-bridge homeland guidelines,
// fail-closed APPROVED_SCOPED filtering, Atlas authorities, and Printable Clinician Visit Summary.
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
    '/Applications/Chromium.app/Contents/Chromium',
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

  const profileDir = mkdtempSync(join(tmpdir(), 'ui-integrated-cdp-'));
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

const CHROME = findChrome();

test('integrated site: ancestry selection, research, mixed ancestry, context-bridge guidelines, and printable summary', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  const { server, origin } = await startStaticServer();
  const session = await createBrowserSession(CHROME);
  try {
    await session.goto(`${origin}/index.html`);

    // Initial state checks
    assert.equal(await session.evaluate(() => document.querySelector('#jsNotice').hidden), true);
    assert.equal(await session.evaluate(() => document.querySelector('#personalSummary').hidden), true);
    assert.equal(await session.evaluate(() => document.querySelector('#singleDetail').disabled), true);

    // Original Filipino subgroup flow
    await session.select('#sex', 'female');
    await session.type('#age', '38');
    await session.type('#heightFeet', '5');
    await session.type('#heightInches', '5');
    await session.type('#weight', '155');
    await session.type('#wrist', '6.3');
    await session.select('#singleRegion', 'southeastasia');
    assert.equal(await session.evaluate(() => document.querySelector('#ancestry').value), 'se_asian');
    await session.select('#singleDetail', 'sea_philippines');
    assert.equal(await session.evaluate(() => document.querySelector('#ancestry').value), 'sea_philippines');
    await session.click('#calcBtn');

    assert.equal(await session.evaluate(() => document.querySelector('#personalSummary').hidden), false);
    assert.match(await session.evaluate(() => document.querySelector('#quickRange').textContent), /lb|kg/);
    assert.match(await session.evaluate(() => document.querySelector('#results').textContent), /Filipino/);
    assert.match(await session.evaluate(() => document.querySelector('#results').textContent), /Population epidemiology/);
    assert.ok(await session.evaluate(() => [...document.querySelectorAll('#refList a')].some((a) => a.href.includes('cdc.gov'))));

    const originalRange = await session.evaluate(() => document.querySelector('#sugRange').textContent);
    await session.select('#singleDetail', '');
    assert.equal(
      await session.evaluate(() => document.querySelector('#sugRange').textContent),
      originalRange,
      'Subgroup selection must not change the weight range'
    );

    // T7.1: Korean + Diabetes should render APPROVED_SCOPED guideline (SEED-BRIDGE-001) + Atlas authority
    await session.select('#singleRegion', 'eastasia');
    await session.select('#singleDetail', 'ea_korea');
    await session.click('.cond[value="diabetes"]');
    await session.click('#calcBtn');

    await session.evaluate(async () => {
      const deadline = Date.now() + 5000;
      while (Date.now() < deadline) {
        const panel = document.querySelector('#homelandGuidelinesPanel');
        if (panel && !panel.hidden && panel.querySelector('.bridge-card')) return true;
        await new Promise((r) => setTimeout(r, 50));
      }
      throw new Error('Timed out waiting for homelandGuidelinesPanel to render');
    });

    const bridgeState = await session.evaluate(() => {
      const panel = document.querySelector('#homelandGuidelinesPanel');
      const cards = [...panel.querySelectorAll('.bridge-card')];
      const links = [...panel.querySelectorAll('.context-bridge-links a')].map((a) => a.getAttribute('href'));
      const atlasCta = panel.querySelector('.atlas-launch-cta');
      const topCta = document.querySelector('#launchGlobeTopCta');
      return {
        heading: panel.querySelector('#homelandGuidelinesTitle')?.textContent || '',
        cardCount: cards.length,
        exportIds: cards.map((c) => c.getAttribute('data-export-id')),
        statuses: cards.map((c) => c.getAttribute('data-approval-status')),
        text: panel.textContent || '',
        links,
        authorityCount: panel.querySelectorAll('.atlas-authority-list li').length,
        atlasCtaText: atlasCta?.textContent?.trim() || '',
        atlasCtaHref: atlasCta?.getAttribute('href') || '',
        topCtaHref: topCta?.getAttribute('href') || ''
      };
    });

    assert.match(bridgeState.heading, /Homeland Clinical Guidelines/);
    assert.ok(bridgeState.cardCount >= 1, 'Expected at least one matched APPROVED_SCOPED guideline card');
    assert.ok(bridgeState.exportIds.includes('SEED-BRIDGE-001'), 'Expected Korean diabetes SEED-BRIDGE-001');
    assert.ok(bridgeState.statuses.every((s) => s === 'APPROVED_SCOPED'), 'All rendered cards must be APPROVED_SCOPED');
    assert.match(bridgeState.text, /Korean Diabetes Association/);
    assert.match(bridgeState.text, /Why they differ:/);
    assert.match(bridgeState.text, /Questions for your clinician:/);
    assert.ok(bridgeState.authorityCount >= 1, 'Expected at least one matched Atlas authority for South Korea');
    assert.ok(bridgeState.links.includes('./bridge/'), 'Expected relative link to ./bridge/');
    assert.ok(bridgeState.links.includes('./atlas/'), 'Expected relative link to ./atlas/');
    assert.match(bridgeState.atlasCtaText, /Launch Interconnected Agency Globe/);
    assert.match(bridgeState.atlasCtaHref, /^\.\/atlas\/\?boot=1&focus=.*&condition=/);
    assert.match(bridgeState.topCtaHref, /atlas\/\?boot=1&focus=.*&condition=/);

    // T7.3: Verify subgroup notes rendering + diabetes checkbox scope hint + experimental BMI 22 cap label
    const t73DiabetesState = await session.evaluate(() => {
      const hint = document.querySelector('#diabetesScopeHint')?.textContent || '';
      const subCard = document.querySelector('#subgroupNotesBlock .subgroup-note-card[data-subgroup-key="ea_korea"]');
      const capRow = document.querySelector('#experimentalDiabetesCapRow')?.textContent || '';
      const basisCutoff = document.querySelector('#basisCutoff')?.textContent || '';
      return {
        hint,
        hasSubCard: !!subCard,
        subStatus: subCard?.getAttribute('data-basis-status') || '',
        capRow,
        basisCutoff
      };
    });
    assert.match(t73DiabetesState.hint, /diagnosed Type 2 diabetes, prediabetes, and family history/i);
    assert.equal(t73DiabetesState.hasSubCard, true, 'Expected Korean subgroup note card in #subgroupNotesBlock');
    assert.equal(t73DiabetesState.subStatus, 'cited_context');
    assert.match(t73DiabetesState.capRow, /Experimental BMI 21\.9 Cap/);
    assert.match(t73DiabetesState.basisCutoff, /Experimental BMI 21\.9 cap/);

    // Verify relative links resolve HTTP 200 on the same origin
    for (const rel of ['./bridge/', './atlas/']) {
      const resp = await fetch(new URL(rel, `${origin}/index.html`).href);
      assert.equal(resp.status, 200, `Expected ${rel} to return HTTP 200`);
    }

    // T7.1: Fail-closed filter must drop any unapproved/provisional records
    const failClosedResult = await session.evaluate(() => {
      const sample = [
        { export_id: 'SEED-BRIDGE-001', approval_status: 'APPROVED_SCOPED', condition: 'diabetes', country_iso: 'KR' },
        { export_id: 'FAKE-002', approval_status: 'UNAPPROVED_DRAFT', condition: 'diabetes', country_iso: 'KR' },
        { export_id: 'FAKE-003', approval_status: 'PENDING_REVIEW', condition: 'diabetes', country_iso: 'KR' },
        { export_id: 'FAKE-004', approval_status: 'REJECTED', condition: 'diabetes', country_iso: 'KR' },
        { export_id: 'FAKE-005', condition: 'diabetes', country_iso: 'KR' }
      ];
      return window.AncestryContextBridge.filterApprovedGuidelines(sample).map((x) => x.export_id);
    });
    assert.deepEqual(failClosedResult, ['SEED-BRIDGE-001']);

    // T7.1: Print Clinician Visit Summary button + @media print rules
    const printCheck = await session.evaluate(() => {
      const btn = document.querySelector('#printSummaryBtn');
      if (!btn) return { present: false };
      let called = 0;
      const origPrint = window.print;
      window.print = () => { called += 1; };
      try {
        btn.click();
      } finally {
        window.print = origPrint;
      }
      const styleText = document.querySelector('#context-bridge-style')?.textContent || '';
      return {
        present: true,
        label: btn.textContent.trim(),
        called,
        hasMediaPrint: /@media\s+print/.test(styleText),
        hidesChrome: styleText.includes('.topbar') && styleText.includes('#calculator') && styleText.includes('.footer'),
        printsSummary: styleText.includes('#personalSummary') && styleText.includes('#homelandGuidelinesPanel')
      };
    });
    assert.equal(printCheck.present, true);
    assert.match(printCheck.label, /Print Clinician Visit Summary/);
    assert.equal(printCheck.called, 1);
    assert.equal(printCheck.hasMediaPrint, true);
    assert.equal(printCheck.hidesChrome, true);
    assert.equal(printCheck.printsSummary, true);

    // Original mixed ancestry + heritage checks
    await session.click('input[name="ancestryMode"][value="mixed"]');
    await session.select('#mixRegion1', 'europe');
    await session.select('#mixDetail1', 'eu_scandi');
    await session.type('#mixPct1', '40');
    await session.select('#mixRegion2', 'europe');
    await session.select('#mixDetail2', 'eu_medit');
    await session.type('#mixPct2', '60');
    await session.click('#calcBtn');
    assert.equal(await session.evaluate(() => document.querySelector('#personalSummary').hidden), false);
    assert.match(await session.evaluate(() => document.querySelector('#results').textContent), /Scandinavian/);
    assert.match(await session.evaluate(() => document.querySelector('#results').textContent), /Mediterranean/);
    assert.ok(await session.evaluate(() => document.querySelector('#mixTotal').textContent.includes('100%')));
    await session.select('#heritageProfile', 'frenchcanadian');
    assert.match(await session.evaluate(() => document.querySelector('#results').textContent), /French Canadians|familial hypercholesterolemia/);

    // T7.3: Verify guideline default vs experimental percentage-blend distinction in mixed ancestry
    assert.match(await session.evaluate(() => document.querySelector('#basisMix')?.textContent || ''), /Guideline default/);
    await session.click('input[name="cutoffMode"][value="blend"]');
    await session.click('#calcBtn');
    const blendState = await session.evaluate(() => ({
      blendRow: document.querySelector('#experimentalBlendRow')?.textContent || '',
      basisMix: document.querySelector('#basisMix')?.textContent || ''
    }));
    assert.match(blendState.blendRow, /Experimental Blend/);
    assert.match(blendState.basisMix, /Experimental blend/);

    // Wave 8: sea_cambodia upgraded from evidence_gap -> cited_context (WHO STEPS PubMed citations)
    await session.click('input[name="ancestryMode"][value="single"]');
    await session.select('#singleRegion', 'southeastasia');
    await session.select('#singleDetail', 'sea_cambodia');
    await session.click('#calcBtn');
    await session.evaluate(async () => {
      const deadline = Date.now() + 5000;
      while (Date.now() < deadline) {
        const card = document.querySelector('#subgroupNotesBlock .subgroup-note-card[data-subgroup-key="sea_cambodia"]');
        if (card) return true;
        await new Promise((r) => setTimeout(r, 50));
      }
      throw new Error('Timed out waiting for sea_cambodia cited_context card');
    });
    const cambodiaCardState = await session.evaluate(() => {
      const card = document.querySelector('#subgroupNotesBlock .subgroup-note-card[data-subgroup-key="sea_cambodia"]');
      const hrefs = card ? [...card.querySelectorAll('.subgroup-note-sources a')].map((a) => a.href) : [];
      return { status: card?.getAttribute('data-basis-status') || '', text: card?.textContent || '', hrefs };
    });
    assert.equal(cambodiaCardState.status, 'cited_context');
    assert.match(cambodiaCardState.text, /Cited context/);
    assert.match(cambodiaCardState.text, /STEPS/);
    assert.ok(cambodiaCardState.hrefs.some((h) => h.startsWith('https://pubmed.ncbi.nlm.nih.gov/')));

    // Wave 8: sea_vietnam + diabetes surfaces newly promoted VN APPROVED_SCOPED guideline card
    await session.select('#singleDetail', 'sea_vietnam');
    await session.click('#calcBtn');
    await session.evaluate(async () => {
      const deadline = Date.now() + 5000;
      while (Date.now() < deadline) {
        const vnCard = document.querySelector('#homelandGuidelinesPanel .bridge-card[data-approval-status="APPROVED_SCOPED"]');
        if (vnCard && /Vietnam/i.test(vnCard.textContent || '')) return true;
        await new Promise((r) => setTimeout(r, 50));
      }
      throw new Error('Timed out waiting for Wave 8 Vietnam diabetes guideline card');
    });

    // Wave 8: verify retained genuine evidence_gap subgroup (sea_other) renders transparently
    await session.select('#singleDetail', 'sea_other');
    await session.click('#calcBtn');
    await session.evaluate(async () => {
      const deadline = Date.now() + 5000;
      while (Date.now() < deadline) {
        const card = document.querySelector('#subgroupNotesBlock .subgroup-note-card[data-subgroup-key="sea_other"]');
        if (card) return true;
        await new Promise((r) => setTimeout(r, 50));
      }
      throw new Error('Timed out waiting for sea_other evidence-gap card');
    });
    const gapCardState = await session.evaluate(() => {
      const card = document.querySelector('#subgroupNotesBlock .subgroup-note-card[data-subgroup-key="sea_other"]');
      return { status: card?.getAttribute('data-basis-status') || '', text: card?.textContent || '' };
    });
    assert.equal(gapCardState.status, 'evidence_gap');
    assert.match(gapCardState.text, /Evidence gap/);

    // Verify 0 external requests and 0 console/page errors
    const externalRequests = session.requests.filter((u) => /^https?:\/\//i.test(u) && !u.startsWith(origin));
    assert.deepEqual(externalRequests, [], 'Expected 0 external network requests');
    assert.deepEqual(session.consoleErrors, [], 'Expected 0 console errors');
    assert.deepEqual(session.pageErrors, [], 'Expected 0 page errors');
  } finally {
    await session.close();
    server.close();
  }
});
