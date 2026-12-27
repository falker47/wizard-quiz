// Gioca percorsi interi nella pagina del Cappello, alternando clic e tastiera, e confronta la casa rivelata con quella di WizardMore.
// Uso: node strumenti/cappello-percorsi.mjs [quanti]    predefinito 10, massimo tutti quelli in vettori-wizardmore.json
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { pilota } from './pilota.mjs';

const { DOMANDE, CASE } = createRequire(import.meta.url)('../cappello/src/domande.js');
const { percorsi } = JSON.parse(fs.readFileSync(new URL('../cappello/test/vettori-wizardmore.json', import.meta.url), 'utf8'));
const quanti = Math.min(+process.argv[2] || 10, percorsi.length);
const scelti = Array.from({ length: quanti }, (_, i) => percorsi[Math.floor(i * percorsi.length / quanti)]);

// Gira dentro la pagina: un giro completo, dall'apertura alla rivelazione.
async function gioca(scelte, tastiera, primo) {
  const dormi = ms => new Promise(r => setTimeout(r, ms));
  const attendi = async f => { for (let i = 0; i < 900; i++) { if (f()) return; await dormi(20); } throw new Error('fermo a: ' + document.getElementById('domanda').textContent); };
  const bottoni = () => [...document.querySelectorAll('.finestra:not(:disabled)')], viste = new Set();
  localStorage.clear();
  if (!primo) document.getElementById('ricomincia').click();
  await attendi(() => !document.getElementById('proscenio').hidden && Teatro.fase === 'intro');
  document.getElementById('alza').click();
  for (let n = 0; n < 28; n++) {
    await attendi(() => Teatro.fase === 'gioco' && !Teatro.occupato && Teatro.stato.n === n);
    const id = Teatro.stato.ordine[n];
    let i = scelte[id];
    viste.add(id);
    // L'animale si sceglie in due tocchi: prima la specie, poi la varietà.
    if (id === 'pet') { bottoni()[Math.floor(i / 5)].click(); await dormi(30); await attendi(() => !Teatro.occupato && bottoni().length === 5); i %= 5; }
    if (bottoni()[i].textContent !== Dati.DOMANDE.find(d => d.id === id).risposte[scelte[id]].t) throw new Error('testo diverso in ' + id);
    if (tastiera) dispatchEvent(new KeyboardEvent('keydown', { key: String(i + 1), bubbles: true })); else bottoni()[i].click();
    await dormi(10);
  }
  await attendi(() => Teatro.fase === 'finale');
  while (Teatro.fase !== 'esito' || Teatro.occupato) { document.getElementById('proscenio').click(); await dormi(60); }
  return document.getElementById('casa').getAttribute('aria-label') + ' ' + viste.size;
}

const passi = scelti.map(([codice], k) => ({ js: `(${gioca})(${JSON.stringify(Object.fromEntries(DOMANDE.map((d, i) => [d.id, parseInt(codice[i], 16)])))}, ${k % 2 === 1}, ${k === 0})` }));
const { righe, errori } = await pilota({ url: new URL('../cappello/index.html', import.meta.url).href, avvio: 900, viste: [{ w: 390, h: 664, mobile: true, ridotto: true }], passi }, () => { });
let giusti = 0;
scelti.forEach(([codice, casa], k) => {
  const atteso = `[390x664] ${CASE[casa].nome} 28`, ok = righe[k] === atteso;
  if (ok) giusti++; else console.log(`DIVERSO ${codice}: atteso ${atteso}, trovato ${righe[k]}`);
});
if (errori.length) console.error('ERRORI\n' + [...new Set(errori)].join('\n'));
console.log(`${giusti} percorsi su ${quanti} con la stessa casa di WizardMore`);
if (giusti !== quanti || errori.length) process.exitCode = 1;
