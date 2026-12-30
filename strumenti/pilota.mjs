// Pilota Chrome senza dipendenze, tramite il protocollo DevTools.
// Da riga di comando: node strumenti/pilota.mjs piano.json
// piano: { url, out, avvio, viste: [{ w, h, dpr, mobile, ridotto }], passi: [{ js, zitto } | { tasto } | { attendi } | { foto: 'nome' } | { fai: async cdp => … }] }
// Per provare la rete: rete: { kbps, ms } la rallenta, blocca: ['*/file.js'] fa fallire quei file, prima: 'codice' gira nella pagina prima dei suoi script, argomenti: ['--…'] va a Chrome.
// Con rete e blocca il service worker (sw.js) si salta, altrimenti i file arriverebbero da lì. Un passo «fai» gira qui, non nella pagina, e riceve i comandi di DevTools: cdp(comando, parametri, sessione di un'altra scheda).
// Ogni vista parte senza file in memoria; se si rallenta un server locale, deve comprimere in gzip, altrimenti i tempi non valgono.
// Restituisce { righe, errori }: i valori dei passi js e le eccezioni della pagina.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const TASTI = { Enter: 13, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Tab: 9, Backspace: 8 };
const dormi = ms => new Promise(r => setTimeout(r, ms));

function trovaChrome() {
  const posti = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium',
  ];
  const c = posti.find(p => p && fs.existsSync(p));
  if (!c) throw new Error('Chrome non trovato: indica il percorso nella variabile CHROME');
  return c;
}

export async function pilota(piano, scrivi = console.log) {
  const righe = [], errori = [];
  if (piano.out) fs.mkdirSync(piano.out, { recursive: true });
  const porta = 9300 + Math.floor(Math.random() * 500);
  const profilo = fs.mkdtempSync(path.join(os.tmpdir(), 'pilota-'));
  const chrome = spawn(trovaChrome(), ['--headless=new', `--remote-debugging-port=${porta}`, `--user-data-dir=${profilo}`, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', '--ignore-gpu-blocklist', ...(piano.argomenti || []), 'about:blank'], { stdio: 'ignore' });
  let ws;
  try {
    let pagina;
    for (let i = 0; i < 50 && !pagina; i++) {
      await dormi(200);
      try { pagina = (await (await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(t => t.type === 'page'); } catch { }
    }
    if (!pagina) throw new Error('Chrome non risponde');
    ws = new WebSocket(pagina.webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);
    let id = 0;
    const attese = new Map();
    ws.onmessage = m => {
      const d = JSON.parse(m.data);
      if (d.id) { attese.get(d.id)?.(d); attese.delete(d.id); }
      else if (d.method === 'Runtime.exceptionThrown') errori.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
    };
    // Se Chrome si chiude (di solito per poca memoria) le attese finiscono con un errore, invece di restare appese.
    let chiuso = false;
    const cdp = (method, params = {}, sessionId) => new Promise((si, no) => {
      if (chiuso) return no(new Error('Chrome si è chiuso'));
      const n = ++id; attese.set(n, Object.assign(si, { no })); ws.send(JSON.stringify({ id: n, method, params, sessionId }));
    });
    ws.onclose = () => { chiuso = true; for (const a of attese.values()) a.no(new Error('Chrome si è chiuso')); attese.clear(); };
    await cdp('Runtime.enable');
    await cdp('Page.enable');
    await cdp('Network.enable');
    if (piano.rete || piano.blocca) await cdp('Network.setBypassServiceWorker', { bypass: true });
    if (piano.prima) await cdp('Page.addScriptToEvaluateOnNewDocument', { source: piano.prima });
    if (piano.rete) await cdp('Network.emulateNetworkConditions', { offline: false, latency: piano.rete.ms, downloadThroughput: piano.rete.kbps * 125, uploadThroughput: piano.rete.kbps * 125 });
    for (const v of piano.viste) {
      const nome = `${v.w}x${v.h}`;
      await cdp('Emulation.setDeviceMetricsOverride', { width: v.w, height: v.h, deviceScaleFactor: v.dpr || 1, mobile: !!v.mobile });
      await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: v.ridotto ? 'reduce' : 'no-preference' }] });
      await cdp('Page.navigate', { url: 'about:blank' });
      await dormi(150);
      if (piano.rete || piano.blocca) await cdp('Network.clearBrowserCache');
      await cdp('Network.setBlockedURLs', { urls: piano.blocca || [] });
      await cdp('Page.navigate', { url: piano.url });
      await dormi(piano.avvio || 1500);
      for (const p of piano.passi) {
        if (p.js) {
          const r = await cdp('Runtime.evaluate', { expression: p.js, awaitPromise: true, returnByValue: true });
          const valore = r.result?.result?.value;
          if (r.result?.exceptionDetails) errori.push(`[${nome}] ${r.result.exceptionDetails.exception?.description}`);
          else if (valore !== undefined && !p.zitto) { const t = `[${nome}] ${typeof valore === 'string' ? valore : JSON.stringify(valore)}`; righe.push(t); scrivi(t); }
        }
        if (p.tasto) {
          for (const type of ['keyDown', 'keyUp']) await cdp('Input.dispatchKeyEvent', { type, key: p.tasto, code: p.tasto, windowsVirtualKeyCode: TASTI[p.tasto], ...(p.tasto === 'Enter' && type === 'keyDown' ? { text: '\r' } : {}) });
        }
        if (p.fai) await p.fai(cdp);
        if (p.attendi) await dormi(p.attendi);
        if (p.foto) {
          const r = await cdp('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(piano.out, `${p.foto}-${nome}.png`), Buffer.from(r.result.data, 'base64'));
        }
      }
    }
    await cdp('Browser.close').catch(() => { });
  } finally {
    try { ws?.close(); } catch { }
    chrome.kill();
    // Chrome ci mette un po' a lasciare i suoi file: si riprova per qualche secondo, altrimenti a ogni prova resta una cartella.
    await dormi(400);
    try { fs.rmSync(profilo, { recursive: true, force: true, maxRetries: 20, retryDelay: 50 }); } catch { }
  }
  return { righe, errori };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errori } = await pilota(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
  if (errori.length) { console.error('ERRORI\n' + [...new Set(errori)].join('\n')); process.exitCode = 1; }
}
