// Unit + real headless-Chrome E2E tests for /reference/ (Structural & Clinical Reference).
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
const DATA_PATH = resolve(ROOT, 'data/structural-clinical-reference.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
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
    const pathname = decodeURIComponent(reqUrl.pathname);
    if (!pathname.startsWith(BASE_PREFIX + '/')) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    let rel = pathname.slice(BASE_PREFIX.length + 1);
    if (!rel || rel.endsWith('/')) rel += 'index.html';
    const full = resolve(ROOT, rel);
    if (!full.startsWith(ROOT) || !existsSync(full) || !statSync(full).isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const mime = MIME[extname(full).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime });
    res.end(readFileSync(full));
  });
  return new Promise((resFn, rejFn) => {
    server.on('error', rejFn);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resFn({ server, origin: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function createCdpClient(chromePath) {
  const profileDir = mkdtempSync(join(tmpdir(), 'ref-cdp-'));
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

  const wsUrl = await new Promise((resFn, rejFn) => {
    let stderr = '';
    const timer = setTimeout(() => rejFn(new Error('Timed out waiting for Chrome DevTools')), 12000);
    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resFn(m[1]);
      }
    });
    proc.once('exit', (code) => {
      clearTimeout(timer);
      rejFn(new Error('Chrome exited early with code ' + code));
    });
  });

  const baseHttp = wsUrl.replace(/^ws:/, 'http:').replace(/\/devtools\/browser\/.*$/, '');
  const listRes = await fetch(baseHttp + '/json/list');
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resFn, rejFn) => {
    ws.addEventListener('open', resFn, { once: true });
    ws.addEventListener('error', rejFn, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(String(event.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve: r, reject: j } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) j(new Error(msg.error.message || JSON.stringify(msg.error)));
      else r(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method)) fn(msg.params);
    }
  });

  const send = (method, params = {}) => new Promise((resFn, rejFn) => {
    const id = nextId++;
    pending.set(id, { resolve: resFn, reject: rejFn });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const on = (method, fn) => {
    if (!listeners.has(method)) listeners.set(method, []);
    listeners.get(method).push(fn);
  };
  const close = () => {
    try { ws.close(); } catch { /* ignore */ }
    try { proc.kill('SIGTERM'); } catch { /* ignore */ }
    try { rmSync(profileDir, { recursive: true, force: true }); } catch { /* ignore */ }
  };
  return { send, on, close };
}

test('structural-clinical-reference.json has honest non-clinical labeling and exact section counts', () => {
  const data = JSON.parse(readFileSync(DATA_PATH, 'utf8'));
  assert.equal(Object.hasOwn(data, 'approval_status'), false);
  assert.equal(Object.hasOwn(data, 'review_status'), false);
  assert.equal(data.clinical_signoff, false);
  assert.equal(data.educational_only, true);
  assert.equal(data.verification_status, 'educational_public_reference_literature_verified');
  assert.equal(data.core_targets.length, 28);
  assert.equal(data.core_targets.filter((t) => t.molecule_type === 'protein_coding').length, 27);
  assert.equal(data.core_targets.filter((t) => t.molecule_type === 'mt_rrna').length, 1);
  assert.equal(data.non_actionable_controls.length, 5);
  assert.equal(data.openfda_labels.length, 20);
  assert.equal(data.structure_viewer_shortlist.length, 6);
  assert.equal(data.compounding_interactions.length, 13);
  assert.equal(data.faers_spontaneous_signals.profiles.length, 4);
});

test('reference/ renders all sections, filters cleanly, prints disclaimers, and has 0 overflow/errors at desktop & mobile', async () => {
  const chromePath = findChrome();
  assert.ok(chromePath, 'Chrome binary required for headless browser test (set CHROME_PATH)');

  const { server, origin } = await startStaticServer();
  const cdp = await createCdpClient(chromePath);
  const consoleErrors = [];
  const pageErrors = [];
  const externalRequests = [];

  try {
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Page.enable');

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') consoleErrors.push(p.args.map((a) => a.value ?? a.description).join(' '));
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      pageErrors.push(p.exceptionDetails?.text || 'exception');
    });
    cdp.on('Network.requestWillBeSent', (p) => {
      const url = p.request?.url || '';
      if (url.startsWith('http://') || url.startsWith('https://')) {
        if (!url.startsWith(origin)) externalRequests.push(url);
      }
    });

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280, height: 900, deviceScaleFactor: 1, mobile: false
    });
    await cdp.send('Page.navigate', { url: `${origin}${BASE_PREFIX}/reference/index.html` });

    // Wait for data load
    await cdp.send('Runtime.evaluate', {
      expression: `new Promise((resolve, reject) => {
        const start = Date.now();
        const tick = () => {
          if (document.querySelectorAll('#coreTargetsGrid .ref-card').length === 28) return resolve(true);
          if (Date.now() - start > 8000) return reject(new Error('Timed out waiting for 28 core target cards'));
          setTimeout(tick, 50);
        };
        tick();
      })`,
      awaitPromise: true
    });

    const evalJson = async (expression) => {
      const res = await cdp.send('Runtime.evaluate', { expression, returnByValue: true });
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
      return res.result.value;
    };

    const desktopCheck = await evalJson(`({
      coreCards: document.querySelectorAll('#coreTargetsGrid .ref-card').length,
      controlCards: document.querySelectorAll('#controlsGrid .ref-card').length,
      fdaRows: document.querySelectorAll('#openFdaBody tr').length,
      structureCards: document.querySelectorAll('#structuresGrid .ref-card').length,
      interactionRows: document.querySelectorAll('#interactionsBody tr').length,
      faersCards: document.querySelectorAll('#faersGrid .faers-card').length,
      checklistItems: document.querySelectorAll('[data-check-key]').length,
      hasApol1Warn: document.getElementById('apol1Warning').textContent.includes('51.91'),
      hasFaersDisclaimer: /NOT incidence rates/i.test(document.getElementById('faersDisclaimerBanner').textContent),
      hasPrintGuardrail: document.getElementById('checklistPrintDisclaimer').textContent.includes('CLIA/CAP'),
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    })`);

    assert.equal(desktopCheck.coreCards, 28);
    assert.equal(desktopCheck.controlCards, 5);
    assert.equal(desktopCheck.fdaRows, 20);
    assert.equal(desktopCheck.structureCards, 6);
    assert.equal(desktopCheck.interactionRows, 13);
    assert.equal(desktopCheck.faersCards, 4);
    assert.ok(desktopCheck.checklistItems >= 15);
    assert.equal(desktopCheck.hasApol1Warn, true);
    assert.equal(desktopCheck.hasFaersDisclaimer, true);
    assert.equal(desktopCheck.hasPrintGuardrail, true);
    assert.ok(desktopCheck.scrollWidth <= desktopCheck.clientWidth, `Desktop overflow: ${desktopCheck.scrollWidth} > ${desktopCheck.clientWidth}`);

    // Filter test: Tier 2 + text search
    await evalJson(`document.querySelector('[data-tier="tier_2"]').click()`);
    const tier2Count = await evalJson(`document.querySelectorAll('#coreTargetsGrid .ref-card').length`);
    assert.equal(tier2Count, 4, 'Expected 4 Tier 2 core targets (CYP4F2, GLP1R, GIPR, LCT)');

    await evalJson(`(() => {
      document.querySelector('[data-tier="all"]').click();
      const input = document.getElementById('searchInput');
      input.value = 'SIMVASTATIN';
      input.dispatchEvent(new Event('input'));
    })()`);
    const searchCounts = await evalJson(`({
      core: document.querySelectorAll('#coreTargetsGrid .ref-card').length,
      fda: document.querySelectorAll('#openFdaBody tr').length
    })`);
    assert.equal(searchCounts.core, 1);
    assert.equal(searchCounts.fda, 1);

    // Clear search and verify print media keeps disclaimers visible
    await evalJson(`(() => {
      const input = document.getElementById('searchInput');
      input.value = '';
      input.dispatchEvent(new Event('input'));
    })()`);
    await cdp.send('Emulation.setEmulatedMedia', { media: 'print' });
    const printCheck = await evalJson(`({
      safetyDisplay: getComputedStyle(document.getElementById('safetyBanner')).display,
      checklistGuardrailDisplay: getComputedStyle(document.getElementById('checklistPrintDisclaimer')).display,
      faersDisplay: getComputedStyle(document.getElementById('faersDisclaimerBanner')).display,
      apol1Display: getComputedStyle(document.getElementById('apol1Warning')).display
    })`);
    assert.notEqual(printCheck.safetyDisplay, 'none');
    assert.notEqual(printCheck.checklistGuardrailDisplay, 'none');
    assert.notEqual(printCheck.faersDisplay, 'none');
    assert.notEqual(printCheck.apol1Display, 'none');

    // Mobile 390x844 viewport check
    await cdp.send('Emulation.setEmulatedMedia', { media: 'screen' });
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390, height: 844, deviceScaleFactor: 2, mobile: true
    });
    const mobileOverflow = await evalJson(`({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    })`);
    assert.ok(mobileOverflow.scrollWidth <= mobileOverflow.clientWidth, `Mobile overflow: ${mobileOverflow.scrollWidth} > ${mobileOverflow.clientWidth}`);

    assert.deepEqual(externalRequests, [], `Unexpected external runtime fetches: ${externalRequests.join(', ')}`);
    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
  } finally {
    cdp.close();
    server.close();
  }
});

test('index.html keeps #printClinicalGuardrail visible in print on blank load and topbar on one row at 1280px', async () => {
  const chromePath = findChrome();
  assert.ok(chromePath, 'Chrome binary required for headless browser test (set CHROME_PATH)');

  const { server, origin } = await startStaticServer();
  const cdp = await createCdpClient(chromePath);
  const consoleErrors = [];
  const pageErrors = [];
  const externalRequests = [];

  try {
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Page.enable');

    cdp.on('Runtime.consoleAPICalled', (p) => {
      if (p.type === 'error') consoleErrors.push(p.args.map((a) => a.value ?? a.description).join(' '));
    });
    cdp.on('Runtime.exceptionThrown', (p) => {
      pageErrors.push(p.exceptionDetails?.text || 'exception');
    });
    cdp.on('Network.requestWillBeSent', (p) => {
      const url = p.request?.url || '';
      if (url.startsWith('http://') || url.startsWith('https://')) {
        if (!url.startsWith(origin)) externalRequests.push(url);
      }
    });

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280, height: 900, deviceScaleFactor: 1, mobile: false
    });
    await cdp.send('Page.navigate', { url: `${origin}${BASE_PREFIX}/index.html` });

    const evalJson = async (expression) => {
      const res = await cdp.send('Runtime.evaluate', { expression, returnByValue: true });
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
      return res.result.value;
    };

    await cdp.send('Runtime.evaluate', {
      expression: `new Promise((resolve) => {
        if (document.readyState === 'complete') return resolve(true);
        window.addEventListener('load', () => resolve(true), { once: true });
      })`,
      awaitPromise: true
    });

    const screenCheck = await evalJson(`(() => {
      const guardrail = document.getElementById('printClinicalGuardrail');
      const brand = document.querySelector('.topbar strong');
      const navLinks = [...document.querySelectorAll('.topbar nav a')];
      const brandRect = brand.getBoundingClientRect();
      const linkTops = navLinks.map((a) => a.getBoundingClientRect().top + a.getBoundingClientRect().height / 2);
      const minCenter = Math.min(...linkTops);
      const maxCenter = Math.max(...linkTops);
      return {
        guardrailScreenDisplay: getComputedStyle(guardrail).display,
        personalSummaryHidden: document.getElementById('personalSummary').hasAttribute('hidden'),
        brandHeight: brandRect.height,
        brandCenterY: brandRect.top + brandRect.height / 2,
        navCenterSpread: maxCenter - minCenter,
        navCount: navLinks.length,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth
      };
    })()`);

    assert.equal(screenCheck.guardrailScreenDisplay, 'none', '#printClinicalGuardrail must stay hidden on screen');
    assert.equal(screenCheck.personalSummaryHidden, true, '#personalSummary should start hidden on blank load');
    assert.ok(screenCheck.brandHeight <= 28, `Desktop brand wrapped: height=${screenCheck.brandHeight}`);
    assert.ok(screenCheck.navCenterSpread <= 6, `Desktop nav wrapped across rows: centerSpread=${screenCheck.navCenterSpread}`);
    assert.ok(screenCheck.scrollWidth <= screenCheck.clientWidth, `Desktop overflow: ${screenCheck.scrollWidth} > ${screenCheck.clientWidth}`);

    // Emulate print media on blank load: #printClinicalGuardrail and ALL ancestors must be visible
    await cdp.send('Emulation.setEmulatedMedia', { media: 'print' });
    const printCheck = await evalJson(`(() => {
      const el = document.getElementById('printClinicalGuardrail');
      if (!el) return { found: false };
      const cs = getComputedStyle(el);
      const hiddenAncestors = [];
      let cur = el.parentElement;
      while (cur && cur !== document.documentElement.parentElement) {
        const acs = getComputedStyle(cur);
        if (cur.hasAttribute('hidden') || acs.display === 'none' || acs.visibility === 'hidden') {
          hiddenAncestors.push({ tag: cur.tagName, id: cur.id || null, hasHidden: cur.hasAttribute('hidden'), display: acs.display, visibility: acs.visibility });
        }
        cur = cur.parentElement;
      }
      return {
        found: true,
        display: cs.display,
        visibility: cs.visibility,
        text: el.textContent || '',
        hiddenAncestors
      };
    })()`);

    assert.equal(printCheck.found, true);
    assert.equal(printCheck.display, 'block');
    assert.equal(printCheck.visibility, 'visible');
    assert.ok(printCheck.text.includes('CLIA/CAP'), 'Print guardrail must mention CLIA/CAP');
    assert.deepEqual(printCheck.hiddenAncestors, [], `Hidden ancestors block print guardrail: ${JSON.stringify(printCheck.hiddenAncestors)}`);

    // Mobile 390x844 check
    await cdp.send('Emulation.setEmulatedMedia', { media: 'screen' });
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390, height: 844, deviceScaleFactor: 2, mobile: true
    });
    const mobileOverflow = await evalJson(`({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    })`);
    assert.ok(mobileOverflow.scrollWidth <= mobileOverflow.clientWidth, `Mobile overflow: ${mobileOverflow.scrollWidth} > ${mobileOverflow.clientWidth}`);

    assert.deepEqual(externalRequests, [], `Unexpected external runtime fetches: ${externalRequests.join(', ')}`);
    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
  } finally {
    cdp.close();
    server.close();
  }
});
