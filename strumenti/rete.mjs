// Prova l'attesa e l'errore delle quattro pagine con la rete lenta e con un file che manca.
// Serve la raccolta da un server locale che comprime in gzip e controlla: con la rete veloce l'attesa non si vede; a 400 kbps e 400 ms si vede entro 2 secondi, senza errore, e se ne va;
// senza uno script, o senza il foglio di stile, il quiz non parte e «Riprova» lo fa ripartire quando il file torna.
// Uso: node strumenti/rete.mjs [cartella delle foto]
import { pilota } from './pilota.mjs';
import { servi } from './server.mjs';

const server = await servi(), BASE = server.base, out = process.argv[2], LENTA = { kbps: 400, ms: 400 }, UNA = [{ w: 390, h: 664 }], DUE = [{ w: 390, h: 664 }, { w: 1440, h: 900 }];
const PAGINE = { raccolta: ['', 'comune/raccolta.js'], cappello: ['cappello/', 'comune/oggetti.js'], bacchetta: ['bacchetta/index.html', 'bacchetta/src/quiz.js'], patronus: ['patronus/', 'comune/teatro.js'] };

// Gira nella pagina prima di tutto il resto: segna quando si vede l'attesa, quando finisce e se compare l'errore.
const SPIA = `(() => { const s = window.spia = {}; (function guarda() {
  const h = document.documentElement; if (!h) return requestAnimationFrame(guarda);
  const q = document.querySelector('#attesa .attesa-quadro'), c = q && getComputedStyle(q); if (!s.vista && c?.visibility === 'visible' && c.opacity > .5) s.vista = performance.now();
  if (h.classList.contains('guasto')) s.guasto = true; if (window.Attesa && !h.classList.contains('attende')) { s.pronta ||= performance.now(); if (!document.getElementById('attesa')) return; } requestAnimationFrame(guarda); })(); })()`;
const FINE = `(async () => { for (let i = 0; i < 1200 && !spia.pronta && !spia.guasto; i++) await new Promise(r => setTimeout(r, 50)); await new Promise(r => setTimeout(r, 450)); return JSON.stringify({ ...spia, resta: !!document.getElementById('attesa'), partita: !!(window.Teatro || document.querySelector('.pronta')), visibile: getComputedStyle(document.getElementById('teatro')).visibility }); })()`;
const ERRORE = `(() => { const v = e => e.getClientRects().length > 0, b = document.querySelector('#attesa button'), q = b.getBoundingClientRect(), p = document.getElementById('guasto'), r = document.querySelector('#attesa .attesa-quadro').getBoundingClientRect(); return JSON.stringify({ lingua: document.documentElement.lang, messaggio: p.innerText.trim(), bottone: b.innerText.trim(), fuoco: document.activeElement === b, alto: q.height, dentro: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, lento: v(document.querySelector('#attesa .lento')), partita: !!(window.Teatro || document.querySelector('.pronta')) }); })()`;

let male = 0; const dice = (ok, nome, resto = '') => { if (!ok) male++; console.log(`${ok ? 'ok  ' : 'MALE'} ${nome} ${resto}`); }, s = n => n ? (n / 1000).toFixed(1) + ' s' : 'mai';
const leggi = r => r.righe.map(x => JSON.parse(x.slice(x.indexOf('] ') + 2)));
for (const [nome, [pagina, file]] of Object.entries(PAGINE)) {
  const url = BASE + pagina, prova = (piano) => pilota({ url, prima: SPIA, blocca: [], avvio: 200, viste: UNA, ...piano }, () => { });
  server.torna();
  let r = await prova({ viste: [...UNA, { ...UNA[0], ridotto: true }], passi: [{ js: FINE }] });
  for (const [i, e] of leggi(r).entries()) dice(!e.vista && !e.guasto && e.partita && !e.resta && e.visibile === 'visible' && !r.errori.length, `${nome}, rete veloce${i ? ', animazioni ridotte' : ''}:`, `attesa ${s(e.vista)}, pronta ${s(e.pronta)}`);
  r = await prova({ rete: LENTA, viste: DUE, out, passi: [{ attendi: 1400 }, ...(out ? [{ foto: `attesa-${nome}` }] : []), { js: FINE }] });
  for (const e of leggi(r)) dice(e.vista < 2000 && e.pronta > e.vista && !e.guasto && e.partita && !e.resta && !r.errori.length, `${nome}, rete lenta:`, `attesa ${s(e.vista)}, pronta ${s(e.pronta)}`);
  for (const [cosa, chi, lingua] of [['script', file, 'it'], ['stile', 'comune/stile.css', 'en']]) {
    // Il file manca, il messaggio compare con il fuoco su «Riprova»; poi torna, si preme Invio e la pagina parte.
    server.manca = chi;
    r = await prova({ url: `${url}?lang=${lingua}`, viste: UNA, out, passi: [{ js: FINE }, { js: ERRORE }, ...(out ? [{ foto: `errore-${cosa}-${nome}` }] : []), { fai: server.torna }, { tasto: 'Enter' }, { attendi: 600 }, { js: FINE }] });
    const [prima, m, dopo] = leggi(r);
    dice(prima.guasto && !prima.partita && m.fuoco && m.dentro && !m.lento && m.alto >= 44 && m.lingua === lingua && m.bottone === { it: 'Riprova', en: 'Try again' }[lingua] && m.messaggio && dopo?.partita && !dopo.guasto, `${nome}, senza ${chi} (${lingua}):`, `«${m.messaggio}» e poi ${dopo?.partita ? 'riparte' : 'NON riparte'}`);
  }
}
// La rete cade a metà: stesso messaggio. Torna, e «Riprova» fa ripartire la pagina.
{
  server.restano = 12; const r = await pilota({ url: BASE + 'cappello/', prima: SPIA, blocca: [], rete: LENTA, avvio: 200, viste: UNA, passi: [{ js: FINE }, { js: ERRORE }, { fai: server.torna }, { tasto: 'Enter' }, { attendi: 1500 }, { js: FINE }] }, () => { }), [prima, m, dopo] = leggi(r);
  dice(prima.guasto && !prima.partita && m.fuoco && dopo?.partita && !dopo.guasto, 'cappello, la rete cade mentre carica:', `«${m.messaggio}» e poi ${dopo?.partita ? 'riparte' : 'NON riparte'}`);
}
server.chiudi();
if (male) { console.error(`${male} prove non riuscite`); process.exitCode = 1; }
