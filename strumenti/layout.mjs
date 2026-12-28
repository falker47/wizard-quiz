// Controlla che ogni schermata stia nella prima vista, in italiano e in inglese, con le percentuali accese:
// niente scroll, niente testi tagliati, niente controlli fuori o coperti.
// Uso: node strumenti/layout.mjs                        tutto (circa 10 minuti)
//      node strumenti/layout.mjs patronus 390x664       solo le pagine e i formati indicati
import { createRequire } from 'node:module';
import { pilota } from './pilota.mjs';

const req = createRequire(import.meta.url), PAGINE = ['raccolta', 'cappello', 'bacchetta', 'patronus'];
const FORMATI = ['360x640', '390x664', '430x932', '768x1024', '1024x768', '1280x720', '1440x900', '1920x1080', '844x390'];
const chiesti = process.argv.slice(2), ignoti = chiesti.filter(a => !PAGINE.includes(a) && !/^\d+x\d+$/.test(a));
if (ignoti.length) { console.error('Non capisco: ' + ignoti.join(' ')); process.exit(2); }
const oppure = (a, b) => a.length ? a : b, pagine = oppure(chiesti.filter(a => PAGINE.includes(a)), PAGINE), formati = oppure(chiesti.filter(a => !PAGINE.includes(a)), FORMATI);

// Gira dentro la pagina: guarda la schermata nelle due lingue e restituisce i difetti trovati, oppure niente.
function controlla(nome) {
  const W = innerWidth, H = innerHeight, difetti = [], box = e => e.getBoundingClientRect(), $ = id => document.getElementById(id);
  const visibile = e => e && !e.closest('[hidden]') && box(e).width && getComputedStyle(e).visibility !== 'hidden';
  const tocca = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  // Il rettangolo delle sole parole, senza i margini degli elementi che le contengono.
  const testo = e => { const g = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), q = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity }; while (g.nextNode()) { const r = document.createRange(); r.selectNodeContents(g.currentNode); const b = r.getBoundingClientRect(); if (!b.width) continue; q.left = Math.min(q.left, b.left); q.top = Math.min(q.top, b.top); q.right = Math.max(q.right, b.right); q.bottom = Math.max(q.bottom, b.bottom); } return q; };
  function guarda() {
    const no = d => difetti.push(Lingua.ora + ' ' + d), comandi = [...document.querySelectorAll('#comandi button, #comandi a')].filter(visibile).map(box), scheda = $('scheda'), largo = W / H >= 1.2;
    if (document.documentElement.scrollHeight > H || document.documentElement.scrollWidth > W) no('la pagina scorre');
    for (const c of comandi) if (c.top < 0 || c.left < 0 || c.right > W || c.width < 44 || c.height < 44) no('comando fuori o piccolo');
    if (visibile(scheda) && Teatro.fase === 'gioco') {
      const h = box($('domanda'));
      if (!largo && (H - scheda.offsetHeight) / H < .27) no('scena troppo bassa');
      if (h.top < 0 || h.bottom > H) no('domanda fuori');
      if (box(scheda).top < -1 || scheda.scrollHeight > scheda.clientHeight + 1) no('scheda trabocca');
      if (largo && comandi.some(c => tocca(c, testo($('domanda'))))) no('domanda sotto i comandi');
    }
    for (const b of [...document.querySelectorAll('.finestra')].filter(visibile)) {
      if (!b.classList.contains('locandina') && Teatro.fase !== 'gioco') break;
      const q = box(b), t = testo(b.querySelector('.terra > span')), icona = b.querySelector('.icona, .figura'), carta = b.querySelector('.carta'), n = b.textContent.slice(0, 18);
      if (q.bottom > H + .5 || q.right > W + .5 || q.left < -.5 || q.top < 0) no(n + ': fuori');
      if (q.height < 44) no(n + ': bersaglio basso');
      if (t.bottom > q.bottom - 2 || t.right > q.right - 3 || t.left < q.left + 3 || carta.scrollHeight > carta.clientHeight + 1) no(n + ': testo tagliato');
      if (icona) { const i = box(icona); if (i.height < 26) no(n + ': icona piccola'); if (i.left < q.left - 1 || i.right > q.right + 1) no(n + ': icona fuori'); }
      if (comandi.some(c => tocca(c, q))) no(n + ': sotto i comandi');
    }
    for (const id of ['casa', 'frase', 'nota', 'ricomincia', 'titolo', 'alza', 'dacapo', 'mostra', 'credito']) {
      const e = $(id); if (!visibile(e)) continue; const q = testo(e);
      if (q.top < 0 || q.bottom > H + .5 || q.left < -.5 || q.right > W + .5) no(id + ' fuori');
      if (comandi.some(c => tocca(c, q))) no(id + ' sotto i comandi');
    }
    if (visibile($('casa')) && $('esito').offsetHeight > H * .66) no('rivelazione troppo bassa');
    if (visibile($('quote'))) for (const li of [...$('quote').children].filter(visibile)) { const q = box(li), b = box(li.querySelector('b')); if (q.left < 0 || q.right > W || comandi.some(c => tocca(c, q))) no('percentuali coperte'); if (b.bottom > q.bottom + 1 || b.right > q.right + 1) no('percentuale tagliata'); }
  }
  guarda(); $('lingua').click(); guarda();
  return difetti.length ? 'DIFETTO ' + nome + ': ' + [...new Set(difetti)].join('; ') : undefined;
}
const esame = nome => ({ js: `(${controlla})(${JSON.stringify(nome)})` }), apri = js => [{ js: `${js}.then(() => 0)`, zitto: true }, { attendi: 90 }];
const finale = (nome, trucco) => [{ js: `${trucco}; Teatro.finale(Object.fromEntries(Dati.DOMANDE.filter(d => !(d.gruppo > 4)).map(d => [d.id, 0]))).then(() => 0)`, zitto: true }, { attendi: 200 }, esame('rivelazione ' + nome), { js: "document.getElementById('proscenio').hidden = true; 0", zitto: true }];

// Le rivelazioni da provare: tutte le case, e per gli altri due i nomi e le frasi più lunghi e più corti.
const FINALI = {
  cappello: () => [...'GRHS'].map(c => [c, `Punteggio.esito = () => ({ casa: '${c}', pari: true })`]),
  bacchetta: () => [['Silver Lime', 'Dragon heartstring', '14 ½', 'Surprisingly Swishy'], ['English Oak', 'Dragon heartstring', '10', 'Slightly Springy'], ['Fir', 'Unicorn hair', '9 ½', 'Hard']].map(([legno, nucleo, lunghezza, flessibilita]) => [legno, `Punteggio.esito = () => (${JSON.stringify({ legno, nucleo, lunghezza, flessibilita })})`]),
  patronus: () => ['Tortoiseshell Cat', 'Dapple Grey Stallion', 'Granian Winged Horse', 'West Highland Terrier', 'Fire-dwelling Salamander', 'Bat'].map(n => [n, `Punteggio.esito = () => ${JSON.stringify(n)}`]),
};
function passi(pagina) {
  if (pagina === 'raccolta') return [esame('raccolta'), { js: "'controllato'" }];
  const p = [esame('apertura'), { js: 'Teatro.percentuali(true); 0', zitto: true }];
  for (const d of req(`../${pagina}/src/domande.js`).DOMANDE) {
    p.push(...apri(`Teatro.vai('${d.id}')`), esame(d.id));
    d.specie?.forEach((_, i) => p.push({ js: `Teatro.vai('${d.id}').then(() => document.querySelectorAll('.finestra')[${i}].click())`, zitto: true }, { attendi: 1100 }, esame(`${d.id}, specie ${i}`)));
  }
  for (const f of FINALI[pagina]()) p.push(...finale(...f));
  return [...p, { js: "'controllato'" }];
}

// Quattro finestre di Chrome alla volta.
const lavori = pagine.flatMap(pagina => formati.map(f => ({ pagina, f }))); let difetti = 0, finiti = 0, rotti = 0; const quanti = lavori.length;
await Promise.all(Array.from({ length: 4 }, async (_, k) => {
  await new Promise(r => setTimeout(r, k * 700));
  for (let l; (l = lavori.shift());) {
    const [w, h] = l.f.split('x').map(Number), url = new URL(`../${l.pagina === 'raccolta' ? '' : l.pagina + '/'}index.html?lang=it`, import.meta.url).href;
    const { righe, errori } = await pilota({ url, avvio: 900, viste: [{ w, h, ridotto: true, mobile: w < 800 }], passi: passi(l.pagina) }, () => { });
    const male = righe.filter(r => r.includes('DIFETTO')); male.forEach(r => console.log(l.pagina + ' ' + r)); difetti += male.length; finiti += righe.some(r => r.endsWith('controllato'));
    if (errori.length) { rotti++; console.error(`ERRORI ${l.pagina} ${l.f}\n` + [...new Set(errori)].join('\n')); }
  }
}));
console.log(`${finiti} combinazioni di pagina e formato su ${quanti} controllate nelle due lingue, ${difetti} schermate con difetti`);
process.exit(difetti || rotti || finiti !== quanti ? 1 : 0);
