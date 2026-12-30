// Gioca percorsi interi nelle pagine dei quiz, alternando clic e tastiera, e confronta l'esito con quello di WizardMore.
// Uso: node strumenti/percorsi.mjs [quiz] [quanti]    predefinito: 10 percorsi per ognuno dei tre quiz
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { pilota } from './pilota.mjs';

const req = createRequire(import.meta.url), leggi = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), dom = q => req(`../${q}/src/domande.js`);

// Ogni quiz: i percorsi come { scelte, atteso(rivelazione) }, con le scelte { idDomanda: indice }.
export const QUIZ = {
  cappello() {
    const { DOMANDE, CASE } = dom('cappello');
    return leggi('../cappello/test/vettori-wizardmore.json').percorsi.map(([cod, casa]) => ({ cod, scelte: Object.fromEntries(DOMANDE.map((d, i) => [d.id, parseInt(cod[i], 16)])), attesi: [CASE[casa].nome.it], domande: 28 }));
  },
  bacchetta() {
    const { DOMANDE, LEGNI, NUCLEI, FLESSIBILITA } = dom('bacchetta');
    return leggi('../bacchetta/test/vettori-wizardmore.json').percorsi.map(([cod, l, n, p, f]) => ({ cod, scelte: Object.fromEntries(DOMANDE.map((d, i) => [d.id, +cod[i]])), attesi: [LEGNI[l]], frase: `Con ${NUCLEI[n][0]}, ${p} pollici, ${FLESSIBILITA[f]}.`, domande: 7 }));
  },
  patronus() {
    const { DOMANDE } = dom('patronus'), { PATRONUS } = req('../patronus/src/nomi.js'), P = req('../patronus/src/punteggio.js');
    // Tre percorsi su cinque nella versione completa; gli altri nella breve e nella completissima, con lo stesso patronus atteso.
    return leggi('../patronus/test/vettori-wizardmore.json').prove.map((p, k) => {
      const versione = ['completa', 'breve', 'completa', 'completissima', 'completa'][k % 5];
      const scelte = Object.fromEntries(DOMANDE.map((d, k) => { const s = p[d.gruppo], i = k - DOMANDE.findIndex(x => x.gruppo === d.gruppo); return [d.id, d.gruppo < 5 ? d.risposte.findIndex(r => r.categoria === +s[i]) : 0]; }));
      let date = DOMANDE.filter(d => d.gruppo < 5).map(d => [d, scelte[d.id]]); for (let altre; (altre = P.prosegui(date)).length;) date = [...date, ...altre.map(id => [DOMANDE.find(d => d.id === id), scelte[id]])];
      const codice = P.percorso(date), vince = g => +(codice[g] ?? 0);
      if (versione === 'breve') for (const d of DOMANDE) scelte[d.id] = d.risposte.findIndex(r => r.categoria === vince(d.gruppo));
      return { cod: `${versione} ${p.join(' ')}`, versione, scelte, attesi: P.FOGLIE[codice].map(n => PATRONUS[n].nome.it), domande: { breve: codice.length, completa: date.length, completissima: 38 }[versione] };
    });
  },
};

// Gira dentro la pagina: un giro completo, dall'apertura alla rivelazione.
export async function gioca(scelte, tastiera, primo, versione) {
  const dormi = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id);
  const attendi = async f => { for (let i = 0; i < 900; i++) { if (f()) return; await dormi(20); } throw new Error('fermo a: ' + $('domanda').textContent); };
  const bottoni = () => [...document.querySelectorAll('.finestra:not(:disabled)')], viste = new Set();
  if (!primo) $('ricomincia').click();
  await attendi(() => $('proscenio') && !$('proscenio').hidden && window.Teatro?.fase === 'intro');
  if (versione) $('versioni').children[Quiz.versioni.findIndex(v => v.id === versione)].click();
  $('alza').click();
  for (let n = 0; ; n++) {
    await attendi(() => Teatro.fase === 'finale' || (Teatro.fase === 'gioco' && !Teatro.occupato && Teatro.stato.n === n));
    if (Teatro.fase === 'finale') break;
    const id = Teatro.stato.ordine[n], d = Dati.DOMANDE.find(d => d.id === id); let i = scelte[id]; viste.add(id);
    // L'animale si sceglie in due tocchi: prima la specie, poi la varietà.
    if (d.specie) { bottoni()[Math.floor(i / 5)].click(); await dormi(30); await attendi(() => !Teatro.occupato && bottoni().length === 5); i %= 5; }
    if (!bottoni()[i].textContent.includes(d.risposte[scelte[id]].t.it)) throw new Error('testo diverso in ' + id);
    if (tastiera) dispatchEvent(new KeyboardEvent('keydown', { key: String(i + 1), bubbles: true })); else bottoni()[i].click();
    await dormi(10);
  }
  while (Teatro.fase !== 'esito' || Teatro.occupato) { $('teatro').click(); await dormi(60); }
  return { nome: $('casa').getAttribute('aria-label'), frase: $('frase').textContent, domande: viste.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = process.argv.slice(2), chiesto = +arg.find(a => /^\d+$/.test(a)) || 10, solo = arg.filter(a => !/^\d+$/.test(a)); let male = 0;
  for (const quiz of solo.length ? solo : Object.keys(QUIZ)) {
    const tutti = QUIZ[quiz](), quanti = Math.min(chiesto, tutti.length), scelti = Array.from({ length: quanti }, (_, i) => tutti[Math.floor(i * tutti.length / quanti)]);
    const passi = scelti.map(({ scelte, versione }, k) => ({ js: `(${gioca})(${JSON.stringify(scelte)}, ${k % 2 === 1}, ${k === 0}, ${JSON.stringify(versione)})` }));
    const { righe, errori } = await pilota({ url: new URL(`../${quiz}/index.html?lang=it`, import.meta.url).href, avvio: 900, viste: [{ w: 390, h: 664, mobile: true, ridotto: true }], passi }, () => { });
    let giusti = 0;
    scelti.forEach((p, k) => {
      const r = righe[k] ? JSON.parse(righe[k].slice(righe[k].indexOf('{'))) : {}, ok = p.attesi.includes(r.nome) && r.domande === p.domande && (!p.frase || p.frase === r.frase?.replaceAll('\u00a0', ' '));
      if (ok) giusti++; else console.log(`DIVERSO ${quiz} ${p.cod}: atteso ${p.attesi.join(' o ')} con ${p.domande} domande, trovato ${JSON.stringify(r)}`);
    });
    if (errori.length) console.error('ERRORI\n' + [...new Set(errori)].join('\n'));
    console.log(`${quiz}: ${giusti} percorsi su ${quanti} con lo stesso esito di WizardMore`);
    if (giusti !== quanti || errori.length) male++;
  }
  process.exit(male ? 1 : 0);
}
