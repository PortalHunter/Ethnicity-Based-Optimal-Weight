import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Synthetic, adversarial fixtures derived from Team C's 32-case research handoff
// plus expanded condition-marker checks (gout, iron overload, celiac, lipids, liver, thyroid, micronutrients).
// Only test form-supported fields. The site does NOT collect medication,
// pregnancy, symptoms, genotype or eating-disorder status; tests must not imply it does.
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
  return [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ].filter(Boolean).find(existsSync) || null;
}

const CHROME = findChrome();
const measurement = (marker, value, flag = 'other', unit, fasting = 'unknown', otherName) =>
  ({ marker, value, flag, unit, fasting, otherName });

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
    res.writeHead(200, { 'Content-Type': MIME[extname(full).toLowerCase()] || 'application/octet-stream' });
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

async function withSession(fn) {
  let puppeteerMod = null;
  try {
    puppeteerMod = await import('puppeteer-core');
  } catch {
    puppeteerMod = null;
  }

  const { server, origin } = await startStaticServer();
  const pageUrl = `${origin}/index.html`;

  if (puppeteerMod?.default?.launch) {
    const browser = await puppeteerMod.default.launch({
      executablePath: CHROME,
      headless: true,
      args: ['--no-sandbox']
    });
    const page = await browser.newPage();
    const requests = [];
    page.on('request', (r) => requests.push(r.url()));
    try {
      await fn({
        origin,
        pageUrl,
        requests,
        goto: (u) => page.goto(u, { waitUntil: 'load' }),
        click: (sel) => page.click(sel),
        evaluate: (f, arg) => page.evaluate(f, arg)
      });
    } finally {
      await browser.close();
      server.close();
    }
    return;
  }

  const profileDir = mkdtempSync(join(tmpdir(), 'lab-adv-cdp-'));
  const proc = spawn(CHROME, [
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
      for (const listener of listeners.get(msg.method)) listener(msg.params);
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    return new Promise((resolvePromise, reject) => {
      pending.set(id, { resolve: resolvePromise, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  function on(method, listener) {
    if (!listeners.has(method)) listeners.set(method, []);
    listeners.get(method).push(listener);
  }

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  const requests = [];
  on('Network.requestWillBeSent', (params) => {
    if (params.request?.url) requests.push(params.request.url);
  });

  async function evaluate(fnOrExpr, arg) {
    const expression = typeof fnOrExpr === 'function'
      ? `(${fnOrExpr.toString()})(${arg === undefined ? '' : JSON.stringify(arg)})`
      : fnOrExpr;
    const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) {
      throw new Error('Eval error: ' + (res.exceptionDetails.text || res.exceptionDetails.exception?.description));
    }
    return res.result?.value;
  }

  async function goto(u) {
    const loaded = new Promise((resolvePromise) => {
      const handler = () => {
        const list = listeners.get('Page.loadEventFired') || [];
        const idx = list.indexOf(handler);
        if (idx >= 0) list.splice(idx, 1);
        resolvePromise();
      };
      on('Page.loadEventFired', handler);
    });
    await send('Page.navigate', { url: u });
    await loaded;
  }

  try {
    await fn({
      origin,
      pageUrl,
      requests,
      goto,
      click: (sel) => evaluate((s) => document.querySelector(s).click(), sel),
      evaluate
    });
  } finally {
    try { ws.close(); } catch { /* ignore */ }
    try { proc.kill('SIGTERM'); } catch { /* ignore */ }
    await new Promise((r) => setTimeout(r, 100));
    try { rmSync(profileDir, { recursive: true, force: true }); } catch { /* ignore */ }
    server.close();
  }
}

const cases = [
  { id: 'C03', name: 'high LDL without other safety flags', rows: [measurement('ldl', '165', 'high')], cards: 2, suppressed: false },
  { id: 'C04', name: 'critical triglyceride flag', rows: [measurement('tg', '1200', 'critical')], cards: 0, suppressed: true },
  { id: 'C06', name: 'potassium high plus high A1c', rows: [measurement('a1c', '6.8', 'high'), measurement('potassium', '5.8', 'high')], cards: 0, suppressed: true },
  { id: 'C07', name: 'high fasting glucose with unflagged A1c', rows: [measurement('glucose', '126', 'high', 'mg/dL', 'yes'), measurement('a1c', '5.6')], cards: 2, suppressed: false },
  { id: 'C09', name: 'reported kidney eGFR low plus LDL high', rows: [measurement('ldl', '165', 'high'), measurement('egfr', '28', 'low')], cards: 0, suppressed: true },
  { id: 'C11', name: 'high A1c only; no inferred hemoglobin genotype', rows: [measurement('a1c', '7.2', 'high')], cards: 2, suppressed: false, required: /ancestry alone cannot establish/i },
  { id: 'C16', name: 'reported potassium low plus high LDL', rows: [measurement('ldl', '165', 'high'), measurement('potassium', '3.1', 'low')], cards: 0, suppressed: true },
  { id: 'C17', name: 'lab-flagged low glucose 65 plus LDL high', rows: [measurement('ldl', '165', 'high'), measurement('glucose', '65', 'low')], cards: 0, suppressed: true, required: /laboratory flagged this glucose result low/i },
  { id: 'C19', name: 'severe triglycerides without a critical flag', rows: [measurement('ldl', '165', 'high'), measurement('tg', '800', 'other')], cards: 0, suppressed: true },
  { id: 'C21', name: 'flagged kidney ACR with different units', rows: [measurement('a1c', '6.1', 'high'), measurement('uacr', '15', 'high', 'mg/mmol')], cards: 0, suppressed: true, required: /mg\/mmol/ },
  { id: 'C24', name: 'reported ACR high with eGFR low', rows: [measurement('uacr', '80', 'high', 'mg/g'), measurement('egfr', '40', 'low')], cards: 0, suppressed: true },
  { id: 'C25', name: 'high TG within non-severe range', rows: [measurement('tg', '180', 'high')], cards: 2, suppressed: false },
  { id: 'C26', name: 'critical A1c plus unflagged glucose', rows: [measurement('a1c', '12', 'critical'), measurement('glucose', '350')], cards: 0, suppressed: true },
  { id: 'C28', name: 'potassium high despite possible specimen issue', rows: [measurement('potassium', '5.2', 'high')], cards: 0, suppressed: true },
  { id: 'C30', name: 'multiple high lipid and glucose flags capped at three', rows: [measurement('a1c', '6.7', 'high'), measurement('ldl', '170', 'high'), measurement('tg', '200', 'high')], cards: 3, suppressed: false },
  { id: 'LOW_MMOL', name: 'very low glucose in mmol per liter with no flag', rows: [measurement('a1c', '7', 'high'), measurement('glucose', '2.8', 'other', 'mmol/L')], cards: 0, suppressed: true },
  { id: 'LOW_MG', name: 'very low glucose mg/dL with no flag', rows: [measurement('ldl', '160', 'high'), measurement('glucose', '45', 'other', 'mg/dL')], cards: 0, suppressed: true },
  { id: 'FAST_UNKNOWN', name: 'unconfirmed fasting high glucose does not select diets', rows: [measurement('glucose', '210', 'high', 'mg/dL', 'unknown')], cards: 0, suppressed: false, required: /not confirmed fasting/i },
  { id: 'FAST_NO', name: 'nonfasting high glucose does not select diets', rows: [measurement('glucose', '210', 'high', 'mg/dL', 'no')], cards: 0, suppressed: false },
  { id: 'OTHER', name: 'unsupported liver marker must not invent diet guidance', rows: [measurement('other', '92', 'high', 'U/L', 'unknown', 'ALT')], cards: 0, suppressed: false, required: /not yet supported/i },
  { id: 'NO_FLAG', name: 'unflagged A1c without independent classification', rows: [measurement('a1c', '6.1')], cards: 0, suppressed: false },
  // Expanded condition markers (context-only, non-diagnostic, non-prescriptive)
  { id: 'GOUT_HIGH', name: 'isolated high uric acid does not diagnose gout', rows: [measurement('uric_acid', '9.1', 'high', 'mg/dL')], cards: 0, suppressed: false, required: /does not diagnose gout/i },
  { id: 'IRON_OVERLOAD', name: 'high ferritin + TSAT never infer HFE genotype', rows: [measurement('ferritin', '600', 'high', 'ng/mL'), measurement('tsat', '62', 'high', '%')], cards: 0, suppressed: false, required: /not an HFE genotype/i },
  { id: 'CELIAC_TTG', name: 'tTG-IgA mentions total IgA and gluten intake', rows: [measurement('ttg_iga', '24', 'high', 'U/mL')], cards: 0, suppressed: false, required: /total IgA/i },
  { id: 'LPA_UNITS', name: 'Lp(a) mg/dL warns against unit conversion and ancestry estimation', rows: [measurement('lpa', '75', 'high', 'mg/dL')], cards: 0, suppressed: false, required: /cannot be reliably converted/i },
  { id: 'APOB_HIGH', name: 'ApoB cites June 2026 ACC/AHA correction context', rows: [measurement('apob', '135', 'high', 'mg/dL')], cards: 0, suppressed: false, required: /June 2026 ACC\/AHA correction/i },
  { id: 'LIVER_NORMAL', name: 'unflagged ALT warns normal does not rule out disease', rows: [measurement('alt', '22', 'other', 'U/L')], cards: 0, suppressed: false, required: /does not rule out significant liver fibrosis/i },
  { id: 'TSH_WEIGHT', name: 'high TSH never adjusts calculated ideal weight', rows: [measurement('tsh', '8.2', 'high', 'mIU/L')], cards: 0, suppressed: false, required: /never adjusts your calculated ideal weight/i },
  { id: 'MICRO_LOW', name: 'low B12 + folate + iron remain non-diagnostic', rows: [measurement('b12', '150', 'low', 'pmol/L'), measurement('folate', '5.0', 'low', 'nmol/L'), measurement('iron', '5.5', 'low', 'µmol/L')], cards: 0, suppressed: false, required: /mask signs of B12 deficiency/i },
  { id: 'GOUT_CRIT', name: 'critical flag on new marker still triggers urgent safety suppression', rows: [measurement('uric_acid', '14', 'critical', 'mg/dL'), measurement('a1c', '7.1', 'high')], cards: 0, suppressed: true }
];

test('adversarial lab panels keep source-linked diet advice behind safety gates', {
  skip: !CHROME && 'Chrome not installed'
}, async () => {
  await withSession(async (s) => {
    for (const scenario of cases) {
      await s.goto(s.pageUrl);
      await s.click('#labDetails > summary');
      const result = await s.evaluate((rows) => {
        const root = document.getElementById('labRows');
        while (root.querySelectorAll('.lab-entry').length < rows.length)
          document.getElementById('labAdd').click();
        const fields = Array.from(root.querySelectorAll('.lab-entry'));
        for (let i = 0; i < rows.length; i++) {
          const v = rows[i], row = fields[i];
          const marker = row.querySelector('.lab-marker');
          marker.value = v.marker;
          marker.dispatchEvent(new Event('change', { bubbles: true }));
          row.querySelector('.lab-value').value = v.value;
          row.querySelector('.lab-flag').value = v.flag;
          if (v.unit) {
            const unit = row.querySelector('.lab-unit');
            if (!Array.from(unit.options).some((o) => o.value === v.unit))
              throw new Error('Test fixture invalid unit: ' + v.marker + '/' + v.unit);
            unit.value = v.unit;
          }
          row.querySelector('.lab-fasting').value = v.fasting;
          if (v.marker === 'other') row.querySelector('.lab-other').value = v.otherName;
        }
        document.getElementById('labForm').requestSubmit();
        const output = document.getElementById('labOutput');
        return {
          cards: output.querySelectorAll('.lab-diet-study-card').length,
          tradeoffs: output.querySelectorAll('.lab-diet-tradeoff').length,
          sourceLinks: output.querySelectorAll('a[href^="http"]').length,
          suppressText: /food-change suggestions are withheld/i.test(output.textContent),
          foodExamples: /Food-pattern examples to discuss/i.test(output.textContent),
          outputHidden: output.hidden,
          errorText: document.getElementById('labErrors').textContent,
          text: output.textContent,
          weightHidden: document.getElementById('personalSummary').hidden
        };
      }, scenario.rows);
      const label = scenario.id + ' ' + scenario.name;
      assert.equal(result.outputHidden, false, label + ' ' + result.errorText);
      assert.equal(result.cards, scenario.cards, label + ' cards');
      assert.equal(result.suppressText, scenario.suppressed, label + ' suppression');
      if (scenario.suppressed) {
        assert.equal(result.tradeoffs, 0, label + ' no keto comparison');
        assert.equal(result.foodExamples, false, label + ' no general diet examples');
      }
      if (scenario.cards > 0) assert.ok(result.sourceLinks >= scenario.cards, label + ' primary links');
      if (scenario.required) assert.match(result.text, scenario.required, label);
      assert.equal(result.weightHidden, true, label + ' weight engine independent');
      assert.doesNotMatch(result.text, /diagnosed with|you have gout|you have chronic kidney disease|you have celiac|you have hemochromatosis/i, label + ' non-diagnostic');
    }
    const externalReqs = s.requests.filter((u) => !u.startsWith(s.origin) && !/^(?:data|blob):/.test(u));
    assert.deepEqual(externalReqs, [], 'unexpected external network requests');
  });
});

test('numeric validation fails closed and never interprets a malformed value', {
  skip: !CHROME && 'Chrome not installed'
}, async () => {
  await withSession(async (s) => {
    for (const value of ['0', '-4', 'abc', '1e4', '1,5', '', '100001']) {
      await s.goto(s.pageUrl);
      await s.click('#labDetails > summary');
      const status = await s.evaluate((val) => {
        document.querySelector('.lab-value').value = val;
        document.querySelector('.lab-flag').value = 'high';
        document.getElementById('labForm').requestSubmit();
        return {
          outputHidden: document.getElementById('labOutput').hidden,
          invalid: document.querySelector('.lab-value').getAttribute('aria-invalid'),
          errorText: document.getElementById('labErrors').textContent,
          weightHidden: document.getElementById('personalSummary').hidden
        };
      }, value);
      assert.equal(status.outputHidden, true, 'invalid ' + value);
      assert.equal(status.invalid, 'true', 'invalid ' + value);
      assert.match(status.errorText, /positive numeric value/i);
      assert.equal(status.weightHidden, true);
    }
  });
});
