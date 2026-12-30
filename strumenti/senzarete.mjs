// Prova l'uso senza rete (sw.js): dopo una visita sola, con la rete staccata e la memoria del browser vuota, si aprono le quattro pagine, si gioca un percorso intero per quiz e si crea il quadretto del profilo con i dettagli.
// Poi il passaggio da una versione alla successiva, con copie della raccolta in cui ogni script dice di che versione è: mai file mescolati, mai una partita interrotta.
// Uso: node strumenti/senzarete.mjs [1|2|3] [cartella delle foto]. Le tre parti non dipendono l'una dall'altra: con il numero se ne fa una sola, e si possono lanciare insieme.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { QUIZ, gioca } from './percorsi.mjs';
import { pilota } from './pilota.mjs';
import { servi } from './server.mjs';
import { aggiorna, elenco } from './versione.mjs';

const RADICE = fileURLToPath(new URL('..', import.meta.url)), PARTE = /^[123]$/.test(process.argv[2]) ? process.argv[2] : '', out = process.argv[PARTE ? 3 : 2], fai = n => !PARTE || PARTE === n, TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'senzarete-')), dormi = ms => new Promise(r => setTimeout(r, ms));
if (out) fs.mkdirSync(out, { recursive: true });
let male = 0; const dice = (ok, nome, resto = '') => { if (!ok) male++; console.log(`${ok ? 'ok  ' : 'MALE'} ${nome}${resto && ': ' + resto}`); };
// Una copia della raccolta con il numero di versione scritto in fondo a ogni script, e il suo sw.js.
function copia(n) {
  const qui = path.join(TMP, n); for (const f of ['sw.js', ...Object.keys(elenco())]) { fs.mkdirSync(path.dirname(path.join(qui, f)), { recursive: true }); fs.copyFileSync(path.join(RADICE, f), path.join(qui, f)); if (f.endsWith('.js') && f !== 'sw.js') fs.appendFileSync(path.join(qui, f), `\n;(window.pezzi ||= []).push('${n}');\n`); }
  return { qui, cache: 'wizard-quiz-' + aggiorna(qui).versione };
}
const STATO = `({ errore: location.protocol === 'chrome-error:', guasto: document.documentElement.classList.contains('guasto'), pronta: !!window.Attesa && !document.documentElement.classList.contains('attende'), lingua: document.documentElement.lang, dove: location.pathname + location.search, controllata: !!navigator.serviceWorker?.controller, tempo: performance.now(), versioni: [...new Set(window.pezzi || [])].join('+'), interi: (window.pezzi || []).length === document.querySelectorAll('script[src]').length })`;

// Un browser nuovo, e gli attrezzi per guidarlo.
async function browser(s, prova) {
  const { errori } = await pilota({ url: 'about:blank', avvio: 100, viste: [{ w: 390, h: 664, mobile: true, ridotto: true }], passi: [{ fai: cdp => prova(attrezzi(s, cdp)) }] }, () => { }); dice(!errori.length, 'nessun errore nelle pagine', [...new Set(errori)].join(' | '));
}
function attrezzi(s, cdp, scheda) {
  const js = async codice => { const r = await cdp('Runtime.evaluate', { expression: codice, awaitPromise: true, returnByValue: true, userGesture: true }, scheda); if (r.error || r.result.exceptionDetails) throw new Error(r.error?.message || r.result.exceptionDetails.exception?.description); return r.result.result.value; };
  // Aspetta la pagina pronta e ferma: se nel frattempo si ricarica, si ricomincia a guardare.
  const pronta = async () => { let r; for (let i = 0; i < 400; i++) { r = await js(STATO).catch(() => null); if (r?.errore || r?.guasto) return r; if (r?.pronta) { await dormi(250); const q = await js(STATO).catch(() => null); if (q?.pronta && q.tempo > r.tempo) return r; } await dormi(40); } return r || {}; };
  const finche = async (codice, giri = 300) => { for (let i = 0; i < giri; i++) { if (await js(codice).catch(() => false)) return true; await dormi(50); } return false; };
  return {
    cdp, js, pronta, finche, apri: async dove => { await cdp('Page.navigate', { url: s.base + dove }, scheda); return pronta(); },
    installata: cache => finche(`navigator.serviceWorker.getRegistration('${s.base}').then(async r => !!r?.active && r.active.state === 'activated' && !r.installing && (await caches.keys()).includes('${cache}'))`),
    inAttesa: () => finche(`navigator.serviceWorker.getRegistration('${s.base}').then(r => !!r?.waiting)`), cerca: () => js(`navigator.serviceWorker.getRegistration('${s.base}').then(r => r.update()).then(() => 0, () => 0)`),
    // Un tentativo di versione nuova finito male: nessuna versione in arrivo.
    rinuncia: async () => { await js(`navigator.serviceWorker.getRegistration('${s.base}').then(async r => { let w; const p = new Promise(si => r.addEventListener('updatefound', () => { w = r.installing; w.addEventListener('statechange', () => { if (w.state === 'redundant' || w.state === 'installed') si(w.state); }); }, { once: true })); r.update().catch(() => 0); return Promise.race([p, new Promise(si => setTimeout(() => si('niente'), 8000))]); })`).then(x => dice(x === 'redundant', 'la versione guasta viene scartata', x)); },
    cache: () => js('caches.keys().then(k => k.sort().join(" "))'), svuota: () => cdp('Network.clearBrowserCache'), salta: si => cdp('Network.setBypassServiceWorker', { bypass: si }),
    foto: async nome => { if (out) fs.writeFileSync(path.join(out, nome + '.png'), Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' }, scheda)).result.data, 'base64')); },
    altra: async dove => { const { targetId } = (await cdp('Target.createTarget', { url: s.base + dove })).result, { sessionId } = (await cdp('Target.attachToTarget', { targetId, flatten: true })).result; return { ...attrezzi(s, cdp, sessionId), chiudi: async () => { await cdp('Target.closeTarget', { targetId }); while ((await cdp('Target.getTargets')).result.targetInfos.some(x => x.targetId === targetId)) await dormi(50); } }; },
  };
}
const percorso = (quiz, tastiera) => { const p = QUIZ[quiz]().find(p => !p.versione || p.versione === 'completa'); return { ...p, js: `(${gioca})(${JSON.stringify(p.scelte)}, ${tastiera}, true, ${JSON.stringify(p.versione)})` }; };
const giusto = (p, r) => p.attesi.includes(r.nome) && r.domande === p.domande;

const s = await servi();
try {
  if (fai('1')) await browser(s, async b => {
    console.log('Dopo una visita sola, senza rete');
    const cache = 'wizard-quiz-' + fs.readFileSync(path.join(RADICE, 'sw.js'), 'utf8').match(/VERSIONE = '(\w+)'/)[1], file = elenco();
    await b.apri(''); await b.js("caches.open('altro-sito-1').then(c => c.put('/altro', new Response('mio')))"); const prima = s.registro.length; dice(await b.installata(cache), 'visita con la rete', 'versione ' + cache);
    const dopo = s.registro.filter(r => r.file in file), presi = new Set(dopo.map(r => r.file)), due = dopo.filter((r, i) => r.codice === 200 && dopo.findIndex(x => x.file === r.file && x.codice === 200) !== i), kb = x => Math.round(x.reduce((n, r) => n + r.byte, 0) / 1024) + ' KB';
    dice(presi.size === Object.keys(file).length && !due.length, 'i file già presi non si riscaricano', `${s.registro.filter(r => r.codice === 304).length} verificati, ${s.registro.filter(r => r.codice === 200).length} scaricati, ${kb(s.registro)} in tutto`);
    s.restano = 0; await b.svuota();
    await b.salta(true); dice((await b.apri('')).errore, 'controprova: senza sw.js la pagina non si apre'); await b.salta(false);
    for (const [dove, lingua] of [['', 0], ['index.html', 0], ['?lang=en', 'en'], ...['cappello', 'bacchetta', 'patronus'].flatMap(q => [[q + '/', 0], [q + '/index.html', 0], [q + '/index.html?lang=it', 'it'], [q + '/?lang=en', 'en'], [q + '?lang=it', 'it']])]) {
      const r = await b.apri(dove); dice(r.pronta && r.controllata && !r.guasto && (!lingua || r.lingua === lingua), `si apre «${dove || 'pagina iniziale'}»`, r.pronta ? `${(r.tempo / 1000).toFixed(1)} s, ${r.lingua}` : JSON.stringify(r));
    }
    for (const [i, quiz] of Object.keys(QUIZ).entries()) { const p = percorso(quiz, i % 2 === 1); await b.apri(quiz + '/?lang=it'); const r = await b.js(p.js); dice(giusto(p, r), `percorso intero, ${quiz}`, `${r.nome}, ${r.domande} domande`); await b.finche(`!!Profilo.risultato('${quiz}')?.foto`); }
    await b.apri('?lang=it'); await b.js('void (window.fatte = [], (o => { Cartolina.manifestone = (t, v) => { fatte = v.map(x => x.capitoli?.length || 0); return o(t, v); }; })(Cartolina.manifestone), Profilo.apri(), document.querySelector("#pannello-piede .biglietto").click())');
    await b.finche('document.querySelector("#pannello-corpo img")?.naturalWidth'); await b.js('void document.querySelector("#pannello-linguette button:nth-child(2)").click()'); await b.finche('document.querySelector("#pannello-corpo img")?.naturalHeight > 1800'); await b.foto('profilo-con-i-dettagli');
    const q = await b.js('({ fatte, misura: (i => i && i.naturalWidth + "x" + i.naturalHeight)(document.querySelector("#pannello-corpo img")) })'); dice(q.fatte.length === 3 && q.fatte.every(Boolean) && q.misura, 'quadretto del profilo con i dettagli', `${q.misura}, capitoli ${q.fatte.join(', ')}`);
    await b.apri(''); await b.js('void document.getElementById("credito").click()'); dice(await b.finche('document.querySelector(".veduta img")?.naturalWidth', 60), 'racconto del progetto con la sua immagine');
    dice(await b.cache() === `altro-sito-1 ${cache}`, 'le memorie degli altri siti restano', await b.cache());
  });

  s.torna(); s.registro.length = 0;
  if (fai('2')) await browser(s, async b => {
    console.log('La rete cade durante la prima visita, o subito dopo');
    s.manca = 'patronus/src/scene7.js'; await b.apri(''); await b.finche('caches.keys().then(k => k.length > 0)', 60); await dormi(1500); dice(await b.cache() === '' && !(await b.js("navigator.serviceWorker.getRegistration().then(r => !!r?.active)")), 'manca un file: non resta una raccolta a metà');
    s.torna(); await b.apri('cappello/?lang=it'); dice(await b.installata((await b.cache()) || 'x') || await b.finche("navigator.serviceWorker.getRegistration().then(r => r?.active?.state === 'activated')"), 'alla visita dopo si completa'); await b.finche('!!navigator.serviceWorker.controller');
    s.restano = 0; await b.svuota(); const p = percorso('cappello', false), r = await b.js(p.js); dice(giusto(p, r), 'la rete cade a pagina aperta: il percorso arriva in fondo', r.nome);
    await b.js('void (window.fatte = [], (o => { Cartolina.manifestone = (t, v) => { fatte = v.map(x => x.capitoli?.length || 0); return o(t, v); }; })(Cartolina.manifestone), Profilo.condividi())'); await b.js('void document.querySelector("#pannello-linguette button:nth-child(2)").click()'); dice(await b.finche('fatte[0] > 0', 100), 'e i dettagli del profilo si caricano lo stesso');
  });

  s.torna(); const v = Object.fromEntries((fai('3') ? ['1', '2', '3', '4', '5', '6'] : []).map(n => [n, copia(n)])), una = (r, n) => r.pronta && !r.guasto && r.versioni === n && r.interi;
  if (fai('3')) await browser(s, async b => {
    console.log('Da una versione alla successiva'); s.radice = v[1].qui;
    await b.apri(''); await b.installata(v[1].cache); await b.js("caches.open('altro-sito-1')");
    // Nei primi secondi dopo la prima installazione, con una seconda scheda aperta, Chrome rimanda la ricerca di versioni nuove: qui si aspetta che passi.
    await dormi(8000); dice(una(await b.apri(''), '1'), 'si parte dalla versione 1');
    // Una partita in un'altra scheda mentre arriva la 2.
    const c = await b.altra('cappello/?lang=it'); await c.pronta(); const p = percorso('cappello', false); await c.js(`void (window.partita = (${p.js.slice(1, p.js.lastIndexOf(')('))}).call(null, ${JSON.stringify(p.scelte)}, false, true))`); await c.finche('Teatro.stato.n >= 3');
    s.radice = v[2].qui; await b.apri(''); dice(await b.inAttesa(), 'arriva la 2 e aspetta'); const casa = await b.apri('bacchetta/'); dice(una(casa, '1'), 'con la partita aperta altrove si resta alla 1', casa.versioni);
    const r = await c.js('partita'), st = await c.js(STATO); dice(giusto(p, r) && st.versioni === '1', 'la partita arriva in fondo senza ricaricarsi', r.nome); await c.chiudi(); await dormi(300);
    const due = await b.apri(''); dice(una(due, '2') && due.controllata, 'chiusa la partita, all’apertura dopo c’è la 2', `${due.versioni}, ${(due.tempo / 1000).toFixed(1)} s`); dice(await b.cache() === `altro-sito-1 ${v[2].cache}`, 'la 1 è stata tolta, le memorie altrui no', await b.cache());
    s.restano = 0; await b.svuota(); for (const q of ['', 'cappello/', 'bacchetta/', 'patronus/']) { const r = await b.apri(q); dice(una(r, '2'), `senza rete, «${q || 'pagina iniziale'}» è tutta della 2`, r.versioni); } s.torna();
    // La stessa cosa con una scheda sola: la 3 arriva a metà del percorso.
    await b.apri('bacchetta/?lang=it'); const w = percorso('bacchetta', true); s.radice = v[3].qui; const [f] = await Promise.all([b.js(w.js), b.cerca()]); dice(giusto(w, f) && (await b.js(STATO)).versioni === '2', 'la 3 arriva a metà percorso e non lo tocca', f.nome); await b.inAttesa();
    const tre = await b.apri('patronus/'); dice(una(tre, '3'), 'all’apertura dopo c’è la 3', tre.versioni);
    // La 4 è pubblicata a metà: un file manca, poi uno è ancora quello vecchio.
    s.radice = v[4].qui; s.manca = 'comune/palco.js'; await b.rinuncia(); s.manca = null; const palco = path.join(v[4].qui, 'comune/palco.js'), buono = fs.readFileSync(palco); fs.copyFileSync(path.join(v[3].qui, 'comune/palco.js'), palco); await b.rinuncia();
    s.restano = 0; await b.svuota(); const ancora = await b.apri(''); dice(una(ancora, '3') && await b.cache() === `altro-sito-1 ${v[3].cache}`, 'e resta la 3, intera anche senza rete', ancora.versioni); s.torna();
    fs.writeFileSync(palco, buono); await b.cerca(); await b.inAttesa(); const quattro = await b.apri(''); dice(una(quattro, '4'), 'quando la 4 è completa entra', quattro.versioni);
    // Due versioni di fila senza mai riaprire: si passa direttamente all'ultima.
    s.radice = v[5].qui; await b.cerca(); await b.inAttesa(); await b.js('void location.reload()'); await dormi(200); const cinque = await b.pronta(); dice(una(cinque, '5'), 'basta anche ricaricare la pagina', cinque.versioni);
    // Ogni tanto Chrome riceve la richiesta di entrare e non la esegue finché non si apre un'altra pagina: qui la prima richiesta va persa apposta, e la pagina ci deve riprovare da sola.
    const sw = path.join(v[6].qui, 'sw.js'), testo = fs.readFileSync(sw, 'utf8'), sordo = testo.replace("if (e.data !== 'entra') return;", "if (e.data !== 'entra' || !self.gia) { self.gia = true; return; }"); if (sordo === testo) throw new Error('sw.js è cambiato: la prima richiesta non va persa');
    fs.writeFileSync(sw, sordo); s.radice = v[6].qui; await b.cerca(); await b.inAttesa(); const sei = await b.apri(''); dice(una(sei, '6'), 'se la prima richiesta di entrare va persa, la pagina ci riprova', sei.versioni);
  });
} finally { s.chiudi(); fs.rmSync(TMP, { recursive: true, force: true }); }
if (male) { console.error(`${male} prove non riuscite`); process.exitCode = 1; }
