// Serves the exported web build and drives the installed Chrome through it. No packages needed.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CHECK_DIR = fileURLToPath(new URL('../../../.cache/check/', import.meta.url));
const WEB = path.join(CHECK_DIR, 'web');
const SHOTS = path.join(CHECK_DIR, 'shots');
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const TYPES = {
  '.js': 'application/javascript', '.html': 'text/html', '.png': 'image/png', '.ttf': 'font/ttf',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.css': 'text/css',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function until(what, test, ms = 10_000) {
  const end = Date.now() + ms;
  for (;;) {
    const result = await test();
    if (result) return result;
    if (Date.now() > end) throw new Error(`Timed out: ${what}`);
    await sleep(50);
  }
}

// Runs in the page. Finds buttons, links and tabs by exact label or line of text, and skips covered or off-screen ones.
function installHelpers() {
  window.__shared = [];
  window.__opened = [];
  Object.defineProperty(navigator, 'share', { configurable: true, value: async (data) => void window.__shared.push(data) });
  window.open = (url) => { window.__opened.push(String(url)); return null; };

  const lines = (e) => (e.innerText ?? '').split('\n').map((l) => l.trim());
  const middle = (e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
  const onTop = (e) => { const { x, y } = middle(e); const hit = document.elementFromPoint(x, y); return !!hit && (e.contains(hit) || hit.contains(e)); };
  const shown = (e) => e.checkVisibility({ visibilityProperty: true }) && e.getBoundingClientRect().width > 0;
  window.__controls = () => [...document.querySelectorAll('button,a,[role=button],[role=tab],[role=switch]')].filter(shown);
  window.__find = (label, near) => {
    const matches = window.__controls().filter((e) => {
      if (e.getAttribute('aria-label') !== label && !lines(e).includes(label)) return false;
      if (!near) return true;
      let box = e;
      for (let i = 0; i < 3 && box.parentElement; i++) box = box.parentElement;
      return lines(box).includes(near);
    });
    const ready = matches.filter(onTop);
    if (ready.length) return ready.pop();
    for (const e of matches.reverse()) {
      e.scrollIntoView({ block: 'center', inline: 'center' });
      if (onTop(e)) return e;
    }
    return null;
  };
  window.__point = (label, near) => { const e = window.__find(label, near); return e && middle(e); };
  // Text of the screen in front. The closed side menu and screens underneath are left out.
  window.__text = () => {
    const out = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const e = walker.currentNode.parentElement;
      if (!e || ['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(e.tagName) || !shown(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.right > 0 && r.left < innerWidth) out.push(walker.currentNode.textContent.trim());
    }
    return out.filter(Boolean).join('\n');
  };
}

export async function open(name) {
  fs.mkdirSync(SHOTS, { recursive: true });
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = [p, `${p}.html`, `${p}/index.html`, '/index.html'].map((c) => path.join(WEB, c))
      .find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
    res.writeHead(file ? 200 : 404, { 'content-type': TYPES[path.extname(file ?? '')] ?? 'application/octet-stream' });
    if (file) fs.createReadStream(file).pipe(res); else res.end();
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;

  const profile = path.join(CHECK_DIR, `profile-${name}-${process.pid}`);
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  let failed = 0;
  const problems = [];
  const navigations = [];

  async function close() {
    const exited = new Promise((r) => chrome.once('exit', r));
    if (chrome.exitCode === null) { chrome.kill(); await exited; }
    server.close(); server.closeAllConnections();
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Chrome can hold a file for a moment. */ }
  }

  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    const port = await until('Chrome to start', () => fs.existsSync(portFile) && fs.readFileSync(portFile, 'utf8').split('\n')[0], 20_000);
    const target = await until('a page', async () =>
      (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'));
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));
    let id = 0;
    const pending = new Map();
    ws.addEventListener('message', (e) => {
      const m = JSON.parse(e.data);
      if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); }
      else if (m.method === 'Runtime.exceptionThrown') problems.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
      else if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) problems.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
      else if (m.method === 'Page.frameRequestedNavigation') navigations.push(m.params.url);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      pending.set(++id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
      ws.send(JSON.stringify({ id, method, params }));
    });
    const js = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    await send('Runtime.enable');
    await send('Page.enable');
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `(${installHelpers})()` });
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });

    const settle = () => sleep(350);
    const page = {
      js, until, settle, navigations,
      text: () => js('__text()'),
      has: async (...parts) => { const t = await js('__text()'); return parts.every((p) => t.includes(p)); },
      path: () => js('location.pathname'),
      async go(url) {
        await send('Page.navigate', { url: base + url });
        await until(`${url} to load`, () => js(`location.pathname === ${JSON.stringify(url)} && document.readyState === 'complete' && typeof __text === 'function' && __text().length > 0`).catch(() => false));
        await settle();
        await js('document.fonts.ready.then(() => true)'); // Icons are a font.
      },
      async click(label, near) {
        const at = await until(`"${label}"${near ? ` near "${near}"` : ''} to be clickable`, () => js(`__point(${JSON.stringify(label)}, ${JSON.stringify(near ?? null)})`), 4000);
        for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, ...at, button: 'left', clickCount: 1 });
        await settle();
      },
      async type(placeholder, text) {
        await js(`(() => { const i = document.querySelector('input[placeholder=${JSON.stringify(placeholder)}]'); i.focus(); i.select(); })()`);
        await send('Input.insertText', { text });
        await sleep(150);
      },
      value: (placeholder) => js(`document.querySelector('input[placeholder=${JSON.stringify(placeholder)}]').value`),
      // Match cards in front, as lists of text lines.
      cards: () => js(`__controls().filter((e) => /Spots left|Full|Ended|أماكن متبقية|مكتملة|انتهت/.test(e.innerText) && e.innerText.split('\\n').length > 4).map((e) => e.innerText.split('\\n').map((l) => l.trim()))`),
      store: (key, state) => js(`localStorage.setItem(${JSON.stringify(key)}, ${JSON.stringify(JSON.stringify({ state, version: 0 }))})`),
      async shot(file) {
        fs.writeFileSync(path.join(SHOTS, `${name}-${file}.png`), Buffer.from((await send('Page.captureScreenshot')).data, 'base64'));
      },
      check(what, ok, detail) {
        console.log(`${ok ? 'PASS' : 'FAIL'}  [${name}] ${what}${!ok && detail !== undefined ? ` (got: ${JSON.stringify(detail)})` : ''}`);
        if (!ok) failed++;
      },
    };
    return {
      page,
      async finish(error) {
        if (error) { console.log(`FAIL  [${name}] stopped: ${error.message}`); failed++; await page.shot('stopped').catch(() => {}); }
        page.check('No console errors or warnings', problems.length === 0, problems);
        ws.close();
        await close();
        process.exitCode = failed ? 1 : 0;
      },
    };
  } catch (error) {
    await close();
    throw error;
  }
}

export async function run(name, steps) {
  const { page, finish } = await open(name);
  let error;
  try { await steps(page); } catch (e) { error = e; }
  await finish(error);
}
