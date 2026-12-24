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
    const pageErrors = [];
    const requests = [];
    page.on('pageerror', (e) => pageErrors.push(e.message));
    page.on('request', (r) => requests.push(r.url()));
    try {
      await fn({
        origin,
        pageUrl,
        pageErrors,
        requests,
        goto: (u) => page.goto(u, { waitUntil: 'load' }),
        evaluate: (f, arg) => page.evaluate(f, arg),
        click: (sel) => page.click(sel),
        select: (sel, val) => page.select(sel, val),
        type: async (sel, val) => {
          await page.$eval(sel, (el) => { el.value = ''; });
          if (val !== '') await page.type(sel, val);
        },
        text: (sel) => page.$eval(sel, (e) => e.textContent),
        hidden: (sel) => page.$eval(sel, (e) => e.hidden),
        prop: (sel, name) => page.$eval(sel, (e, n) => e[n], name),
        count: (sel) => page.$$eval(sel, (els) => els.length),
        texts: (sel) => page.$$eval(sel, (els) => els.map((n) => n.textContent))
      });
    } finally {
      await browser.close();
      server.close();
    }
    return;
  }

  const profileDir = mkdtempSync(join(tmpdir(), 'lab-cdp-'));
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

  const pageErrors = [];
  const requests = [];
  on('Runtime.exceptionThrown', (params) => {
    pageErrors.push(params.exceptionDetails?.text || 'Runtime exception');
  });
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
      pageErrors,
      requests,
      goto,
      evaluate,
      click: (sel) => evaluate((s) => {
        const el = document.querySelector(s);
        if (!el) throw new Error('Missing clickable: ' + s);
        el.click();
      }, sel),
      select: (sel, val) => evaluate(({ s, v }) => {
        const el = document.querySelector(s);
        if (!el) throw new Error('Missing select: ' + s);
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }, { s: sel, v: val }),
      type: (sel, val) => evaluate(({ s, v }) => {
        const el = document.querySelector(s);
        if (!el) throw new Error('Missing input: ' + s);
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }, { s: sel, v: val }),
      text: (sel) => evaluate((s) => document.querySelector(s).textContent, sel),
      hidden: (sel) => evaluate((s) => document.querySelector(s).hidden, sel),
      prop: (sel, name) => evaluate(({ s, n }) => document.querySelector(s)[n], { s: sel, n: name }),
      count: (sel) => evaluate((s) => document.querySelectorAll(s).length, sel),
      texts: (sel) => evaluate((s) => Array.from(document.querySelectorAll(s)).map((n) => n.textContent), sel)
    });
  } finally {
    try { ws.close(); } catch { /* ignore */ }
    try { proc.kill('SIGTERM'); } catch { /* ignore */ }
    await new Promise((r) => setTimeout(r, 100));
    try { rmSync(profileDir, { recursive: true, force: true }); } catch { /* ignore */ }
    server.close();
  }
}

async function openLab(session) {
  await session.goto(session.pageUrl);
  await session.click('#labDetails > summary');
}

test('lab form: local high A1c produces sourced educational note without calculating weight', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    assert.equal(await s.hidden('#personalSummary'), true);
    await s.type('.lab-value', '6.1');
    await s.select('.lab-flag', 'high');
    await s.click('#labAnalyze');
    assert.equal(await s.hidden('#labOutput'), false);
    const text = await s.text('#labOutput');
    assert.match(text, /HbA1c|Hemoglobin A1c/i);
    assert.match(text, /ancestry alone cannot/i);
    assert.match(text, /vegetables|fiber/i);
    assert.match(text, /Food-pattern examples to discuss/i);
    assert.match(text, /For your clinician/i);
    assert.match(text, /other tests were not provided/i);
    assert.equal(await s.hidden('#personalSummary'), true);
    assert.equal(s.pageErrors.length, 0, s.pageErrors.join(' | '));
    const externalReqs = s.requests.filter((u) => !u.startsWith(s.origin) && !/^(?:data|blob):/.test(u));
    assert.deepEqual(externalReqs, [], 'unexpected external network requests');
  });
});

test('lab form: potassium suspends nutritional suggestions, explicit unflagged context is not assumed', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.type('.lab-value', '6.1');
    await s.click('#labAdd');
    assert.equal(await s.count('#labRows .lab-entry'), 2);
    await s.select('#labRows .lab-entry:nth-child(2) .lab-marker', 'potassium');
    await s.type('#labRows .lab-entry:nth-child(2) .lab-value', '5.8');
    await s.click('#labAnalyze');
    const text = await s.text('#labOutput');
    assert.match(text, /food-change suggestions are withheld/i);
    assert.match(text, /do not start potassium supplements/i);
    await s.click('#labOtherUnflagged');
    await s.click('#labAnalyze');
    assert.match(await s.text('#labOutput'), /unentered values remain unknown/i);
  });
});

test('lab form: invalid values and critical lab flags are handled safely', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.type('.lab-value', '-3');
    await s.click('#labAnalyze');
    assert.equal(await s.hidden('#labErrors'), false);
    assert.equal(await s.hidden('#labOutput'), true);
    await s.type('.lab-value', '6.1');
    await s.select('.lab-flag', 'critical');
    await s.click('#labAnalyze');
    const text = await s.text('#labOutput');
    assert.match(text, /contact the reporting clinician or laboratory immediately/i);
    assert.doesNotMatch(text, /replacing sugar-sweetened|emphasize vegetables/i);
    await s.click('#labClear');
    assert.equal(await s.hidden('#labOutput'), true);
    assert.equal(await s.count('#labRows .lab-entry'), 1);
  });
});

test('lab form: unknown test text is not interpreted or injected into DOM', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.select('.lab-marker', 'other');
    await s.type('.lab-other', '<img src=x onerror=alert(1)>');
    await s.type('.lab-value', '15');
    await s.type('.lab-range', '<svg onload=alert(1)>');
    await s.evaluate(() => document.getElementById('labForm').requestSubmit());
    assert.equal(await s.hidden('#labOutput'), false);
    assert.match(await s.text('#labOutput'), /not yet supported/i);
    assert.equal(await s.count('#labOutput img'), 0);
    assert.equal(await s.count('#labOutput svg'), 0);
  });
});

test('lab form: changing the remainder-of-panel self-report invalidates stale notes', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.type('.lab-value', '6.1');
    await s.click('#labAnalyze');
    assert.equal(await s.hidden('#labOutput'), false);
    assert.match(await s.text('#labOutput'), /other tests were not provided/i);
    await s.click('#labOtherUnflagged');
    assert.equal(await s.hidden('#labOutput'), true);
    await s.click('#labAnalyze');
    assert.equal(await s.hidden('#labOutput'), false);
    assert.match(await s.text('#labOutput'), /unentered values remain unknown/i);
    await s.click('#labOtherUnflagged');
    assert.equal(await s.hidden('#labOutput'), true);
  });
});

test('lab form: unflagged values never imply an abnormal result or diet prescription', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    assert.equal(await s.prop('.lab-flag', 'value'), 'other');
    await s.type('.lab-value', '6.1');
    await s.click('#labAnalyze');
    const text = await s.text('#labOutput');
    assert.match(text, /not independently verify the lab flag or infer normality/i);
    assert.match(text, /For your clinician/i);
    assert.doesNotMatch(text, /Food-pattern examples to discuss/i);
    assert.match(text, /Other \/ unsure flag|Not flagged \/ unsure/i);
  });
});

test('lab form: eGFR and urine ACR are context-only; abnormal kidney flags suppress general diet tips', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.type('.lab-value', '6.1');
    await s.select('.lab-flag', 'high');
    await s.click('#labAdd');
    await s.select('#labRows .lab-entry:nth-child(2) .lab-marker', 'egfr');
    await s.type('#labRows .lab-entry:nth-child(2) .lab-value', '46');
    await s.select('#labRows .lab-entry:nth-child(2) .lab-flag', 'low');
    await s.click('#labAnalyze');
    let text = await s.text('#labOutput');
    assert.match(text, /eGFR is an estimate of kidney filtration/i);
    assert.match(text, /urine albumin/i);
    assert.match(text, /race factor/i);
    assert.match(text, /food-change suggestions are withheld/i);
    assert.doesNotMatch(text, /Food-pattern examples to discuss/i);
    assert.equal(await s.count('#labOutput a[href*="kint.2023.10.016"]'), 1);
    await s.select('#labRows .lab-entry:nth-child(2) .lab-marker', 'uacr');
    await s.type('#labRows .lab-entry:nth-child(2) .lab-value', '50');
    await s.click('#labAnalyze');
    text = await s.text('#labOutput');
    assert.match(text, /Urine albumin-to-creatinine ratio/i);
    assert.match(text, /confirming an abnormal urine ACR/i);
    assert.match(text, /No result changes the calculator/i);
  });
});

test('lab form: low glucose numeric safety caution takes precedence over unrelated food advice', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.select('.lab-marker', 'glucose');
    await s.type('.lab-value', '48');
    await s.select('.lab-flag', 'low');
    await s.click('#labAnalyze');
    const text = await s.text('#labOutput');
    assert.match(text, /clinically significant low blood sugar/i);
    assert.match(text, /food-change suggestions are withheld/i);
    assert.doesNotMatch(text, /Food-pattern examples to discuss/i);
  });
});

test('diet research: optional comparison is available even without lab results and cites primary trials', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await s.goto(s.pageUrl);
    assert.equal(await s.hidden('#personalSummary'), true);
    assert.equal(await s.prop('#dietEvidenceDetails', 'open'), false);
    await s.click('#dietEvidenceDetails > summary');
    assert.equal(await s.prop('#dietEvidenceDetails', 'open'), true);
    assert.equal(await s.count('#dietEvidenceDetails .diet-evidence-card'), 7);
    const text = await s.text('#dietEvidenceDetails');
    for (const name of ['Mediterranean', 'DASH', 'Portfolio', 'Ketogenic', 'lower-carbohydrate', 'Plant-forward', 'Time-restricted']) {
      assert.match(text.toLowerCase(), new RegExp(name.toLowerCase()));
    }
    assert.match(text, /not automatically recommended/i);
    assert.equal(await s.count('#diet-keto a[href*="35641199"]'), 1);
    assert.equal(await s.hidden('#personalSummary'), true);
  });
});

test('lab result: reported high A1c shows balanced diet studies; high LDL points to Portfolio without keto selection', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.type('.lab-value', '6.1');
    await s.select('.lab-flag', 'high');
    await s.click('#labAnalyze');
    const output = await s.text('#labOutput');
    assert.match(output, /Dietary patterns to discuss/i);
    assert.match(output, /Mediterranean-style/i);
    assert.match(output, /Ketogenic versus Mediterranean — comparison, not a recommendation/i);
    assert.match(output, /triglycerides favored keto but LDL/i);
    assert.match(output, /SGLT2 inhibitors/i);
    await s.select('.lab-marker', 'ldl');
    await s.click('#labAnalyze');
    const ldlOutput = await s.text('#labOutput');
    assert.match(ldlOutput, /Portfolio diet/i);
    assert.match(ldlOutput, /Mediterranean-style/i);
    assert.doesNotMatch(ldlOutput, /Ketogenic versus Mediterranean — comparison/i);
  });
});

test('lab result: unflagged result or critical value never generates diet-study suggestions', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.type('.lab-value', '6.1');
    await s.click('#labAnalyze');
    assert.equal(await s.count('#labOutput .lab-diet-research'), 0);
    await s.select('.lab-flag', 'critical');
    await s.click('#labAnalyze');
    assert.equal(await s.count('#labOutput .lab-diet-research'), 0);
    assert.match(await s.text('#labOutput'), /food-change suggestions are withheld/i);
    assert.equal(await s.hidden('#personalSummary'), true);
  });
});

test('lab study cards: overlapping high glycemic, LDL and TG flags produce at most three research topics', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.type('.lab-value', '6.1');
    await s.select('.lab-flag', 'high');
    await s.click('#labAdd');
    await s.select('#labRows .lab-entry:nth-child(2) .lab-marker', 'ldl');
    await s.type('#labRows .lab-entry:nth-child(2) .lab-value', '190');
    await s.select('#labRows .lab-entry:nth-child(2) .lab-flag', 'high');
    await s.click('#labAdd');
    await s.select('#labRows .lab-entry:nth-child(3) .lab-marker', 'tg');
    await s.type('#labRows .lab-entry:nth-child(3) .lab-value', '220');
    await s.select('#labRows .lab-entry:nth-child(3) .lab-flag', 'high');
    await s.evaluate(() => document.getElementById('labForm').requestSubmit());
    const cards = await s.texts('#labOutput .lab-diet-study-card h5');
    assert.deepEqual(cards, ['Mediterranean-style', 'Portfolio diet', 'Quality-focused lower-carbohydrate pattern']);
    assert.equal(await s.count('#labOutput .lab-diet-tradeoff'), 1);
    assert.match(await s.text('#labOutput'), /not ranked recommendations/i);
    assert.equal(await s.hidden('#personalSummary'), true);
  });
});

test('lab study cards: high LDL alone shows Mediterranean and Portfolio, not ketogenic or lower-carb comparisons', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.select('.lab-marker', 'ldl');
    await s.type('.lab-value', '189');
    await s.select('.lab-flag', 'high');
    await s.evaluate(() => document.getElementById('labForm').requestSubmit());
    const cards = await s.texts('.lab-diet-study-card h5');
    assert.deepEqual(cards, ['Mediterranean-style', 'Portfolio diet']);
    assert.equal(await s.count('.lab-diet-tradeoff'), 0);
    assert.equal(await s.count('.lab-diet-study-card a[href*="NEJMoa1800389"]'), 1);
  });
});

test('lab study cards: unconfirmed fasting glucose does not create diet topics and severe TG suppresses all', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  await withSession(async (s) => {
    await openLab(s);
    await s.select('.lab-marker', 'glucose');
    await s.type('.lab-value', '120');
    await s.select('.lab-flag', 'high');
    await s.evaluate(() => document.getElementById('labForm').requestSubmit());
    assert.equal(await s.count('.lab-diet-study-card'), 0);
    await s.select('.lab-fasting', 'yes');
    await s.evaluate(() => document.getElementById('labForm').requestSubmit());
    assert.equal(await s.count('.lab-diet-study-card'), 2);
    await s.select('.lab-marker', 'tg');
    await s.type('.lab-value', '680');
    await s.evaluate(() => document.getElementById('labForm').requestSubmit());
    assert.equal(await s.count('.lab-diet-study-card'), 0);
    assert.equal(await s.count('.lab-diet-tradeoff'), 0);
    assert.match(await s.text('#labOutput'), /food-change suggestions are withheld/i);
  });
});

test('expanded condition markers: educational context, citations, units, and no auto-diagnosis or diet cards', {
  skip: !CHROME && 'Chrome is missing'
}, async () => {
  const newMarkers = [
    { marker: 'uric_acid', value: '8.2', unit: 'mg/dL', flag: 'high', expect: /does not diagnose gout|strict purine restriction/i, link: 'PMC10563586' },
    { marker: 'ferritin', value: '450', unit: 'ng/mL', flag: 'high', expect: /does not diagnose hemochromatosis|transferrin saturation/i, link: 'j.jhep.2022.03.033' },
    { marker: 'ferritin', value: '12', unit: 'ng/mL', flag: 'low', expect: /low iron stores|anemia status/i, link: 'gastro.org/clinical-guidance' },
    { marker: 'tsat', value: '52', unit: '%', flag: 'high', expect: /transferrin saturation|HFE genotype/i, link: 'j.jhep.2022.03.033' },
    { marker: 'ttg_iga', value: '18', unit: 'U/mL', flag: 'high', expect: /total IgA.*gluten|gluten.*total IgA/i, link: 'pubmed.ncbi.nlm.nih.gov/36602836' },
    { marker: 'apob', value: '128', unit: 'mg/dL', flag: 'high', expect: /atherogenic lipid particles|>=150 mg\/dL/i, link: '10.1161/CIR.0000000000001457' },
    { marker: 'lpa', value: '160', unit: 'nmol/L', flag: 'high', expect: /cannot be reliably converted|ancestry alone cannot predict/i, link: 'eurheartj/article/43/39/3925' },
    { marker: 'alt', value: '64', unit: 'U/L', flag: 'high', expect: /normal ALT does not rule out|MASLD/i, link: '10.1097/HEP.0000000000000323' },
    { marker: 'ast', value: '58', unit: 'U/L', flag: 'high', expect: /nonspecific|normal AST does not exclude/i, link: 'j.jhep.2024.04.031' },
    { marker: 'tsh', value: '6.4', unit: 'mIU/L', flag: 'high', expect: /Biotin|never adjusts your calculated ideal weight/i, link: 'thyroid.org/thyroid-function-tests' },
    { marker: 'b12', value: '190', unit: 'pg/mL', flag: 'low', expect: /without anemia|metformin/i, link: 'nice.org.uk/guidance/ng239' },
    { marker: 'folate', value: '2.4', unit: 'ng/mL', flag: 'low', expect: /mask signs of B12 deficiency|vitamin B12/i, link: 'ods.od.nih.gov/factsheets/Folate' },
    { marker: 'iron', value: '35', unit: 'µg/dL', flag: 'low', expect: /fluctuates substantially|already high/i, link: 'ods.od.nih.gov/factsheets/Iron' }
  ];
  await withSession(async (s) => {
    await openLab(s);
    for (const tc of newMarkers) {
      await s.select('.lab-marker', tc.marker);
      await s.select('.lab-unit', tc.unit);
      await s.type('.lab-value', tc.value);
      await s.select('.lab-flag', tc.flag);
      await s.evaluate(() => document.getElementById('labForm').requestSubmit());
      assert.equal(await s.hidden('#labOutput'), false, tc.marker);
      const text = await s.text('#labOutput');
      assert.match(text, /reference ranges? var(?:y|ies) by lab/i, tc.marker + ' lab range caveat');
      assert.match(text, /clinician/i, tc.marker + ' clinician prompt');
      assert.match(text, tc.expect, tc.marker + ' domain caveat');
      assert.doesNotMatch(text, /diagnosed with|you have gout|you have celiac|you have hemochromatosis/i, tc.marker + ' non-diagnostic');
      assert.equal(await s.count(`#labOutput a[href*="${tc.link}"]`), 1, tc.marker + ' citation link');
      assert.equal(await s.count('#labOutput .lab-diet-study-card'), 0, tc.marker + ' no diet cards');
      assert.equal(await s.count('#labOutput .lab-food'), 0, tc.marker + ' no food prescription');
      assert.equal(await s.hidden('#personalSummary'), true, tc.marker + ' weight engine unchanged');
    }
    assert.equal(s.pageErrors.length, 0, s.pageErrors.join(' | '));
    const externalReqs = s.requests.filter((u) => !u.startsWith(s.origin) && !/^(?:data|blob):/.test(u));
    assert.deepEqual(externalReqs, [], 'unexpected external network requests');
  });
});
