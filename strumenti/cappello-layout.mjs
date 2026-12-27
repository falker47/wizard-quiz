// Controlla che ogni schermata del Cappello stia nella prima vista: niente scroll, niente testi tagliati, niente controlli fuori o coperti.
// Uso: node strumenti/cappello-layout.mjs            tutti i formati (circa 6 minuti)
//      node strumenti/cappello-layout.mjs 390x664    solo quelli indicati
import { createRequire } from 'node:module';
import { pilota } from './pilota.mjs';

const { DOMANDE } = createRequire(import.meta.url)('../cappello/src/domande.js');
const FORMATI = ['360x640', '390x664', '430x932', '768x1024', '1024x768', '1280x720', '1440x900', '1920x1080', '844x390'];
const scelti = process.argv.slice(2).length ? process.argv.slice(2) : FORMATI;

// Gira dentro la pagina: restituisce i difetti trovati, oppure niente.
function controlla(nome) {
  const W = innerWidth, H = innerHeight, difetti = [], box = e => e.getBoundingClientRect();
  const visibile = e => box(e).width && getComputedStyle(e).visibility !== 'hidden';
  const tocca = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  if (document.documentElement.scrollHeight > H || document.documentElement.scrollWidth > W) difetti.push('la pagina scorre');
  const scheda = document.getElementById('scheda');
  if (visibile(scheda) && Teatro.fase === 'gioco') {
    const domanda = document.getElementById('domanda'), h = box(domanda), largo = W / H >= 1.2;
    if (!largo && (H - scheda.offsetHeight) / H < .27) difetti.push('scena troppo bassa');
    if (h.top < 0 || h.bottom > H) difetti.push('domanda fuori');
    if (box(scheda).top < -1 || scheda.scrollHeight > scheda.clientHeight + 1) difetti.push('scheda trabocca');
    const comandi = [...document.querySelectorAll('#comandi button')].filter(visibile).map(box);
    for (const b of document.querySelectorAll('.finestra')) {
      const q = box(b), t = box(b.querySelector('.terra > span')), i = box(b.querySelector('.icona')), carta = b.querySelector('.carta'), n = b.textContent.slice(0, 18);
      if (q.bottom > H + .5 || q.right > W + .5 || q.left < -.5 || q.top < 0) difetti.push(n + ': fuori');
      if (q.height < 44) difetti.push(n + ': bersaglio basso');
      if (t.bottom > q.bottom - 2 || t.right > q.right - 3 || t.left < q.left + 3 || carta.scrollHeight > carta.clientHeight + 1) difetti.push(n + ': testo tagliato');
      if (i.height < 26) difetti.push(n + ': icona piccola');
      if (i.left < q.left - 1 || i.right > q.right + 1) difetti.push(n + ': icona fuori');
      if (comandi.some(c => tocca(c, q))) difetti.push(n + ': sotto i comandi');
    }
    if (largo) { const s = document.createRange(); s.selectNodeContents(domanda); if (comandi.some(c => tocca(c, s.getBoundingClientRect()))) difetti.push('domanda sotto i comandi'); }
  }
  for (const id of ['casa', 'frase', 'ricomincia', 'titolo', 'alza', 'credito']) {
    const e = document.getElementById(id);
    if (e.closest('[hidden]') || !visibile(e)) continue;
    const q = box(e);
    if (q.top < 0 || q.bottom > H + .5 || q.left < -.5 || q.right > W + .5) difetti.push(id + ' fuori');
  }
  return difetti.length ? 'DIFETTO ' + nome + ': ' + difetti.join('; ') : undefined;
}

const esame = nome => ({ js: `(${controlla})(${JSON.stringify(nome)})` });
const passi = [esame('apertura')];
for (const d of DOMANDE) {
  passi.push({ js: `Teatro.vai('${d.id}').then(() => 0)`, zitto: true }, { attendi: 90 }, esame(d.id));
  if (d.id === 'pet') for (const i of [0, 1, 2]) passi.push({ js: `Teatro.vai('pet').then(() => document.querySelectorAll('.finestra')[${i}].click())`, zitto: true }, { attendi: 1100 }, esame('pet, specie ' + i));
}
for (const c of 'GRHS') passi.push(
  { js: `Punteggio.esito = () => ({ casa: '${c}', pari: true }); Teatro.finale(Object.fromEntries(Dati.DOMANDE.map(d => [d.id, 0]))).then(() => 0)`, zitto: true }, { attendi: 200 },
  esame('rivelazione ' + c), { js: "document.getElementById('proscenio').hidden = true; 0", zitto: true });
passi.push({ js: "'controllato'" });

const viste = scelti.map(f => { const [w, h] = f.split('x').map(Number); return { w, h, ridotto: true, mobile: w < 800 }; });
const { righe, errori } = await pilota({ url: new URL('../cappello/index.html', import.meta.url).href, avvio: 700, viste, passi });
const difetti = righe.filter(r => r.includes('DIFETTO')).length, finiti = righe.filter(r => r.endsWith('controllato')).length;
if (errori.length) console.error('ERRORI\n' + [...new Set(errori)].join('\n'));
console.log(`${finiti} formati su ${viste.length} controllati, ${difetti} schermate con difetti`);
if (difetti || errori.length || finiti !== viste.length) process.exitCode = 1;
