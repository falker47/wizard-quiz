import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), T = req('../src/tabelle.js'), { DOMANDE, LEGNI, NUCLEI, FLESSIBILITA } = req('../src/domande.js'), P = req('../src/punteggio.js');
const leggi = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), dati = leggi('../data/tabelle.json'), TAVOLE = ['wood', 'core', 'length', 'flexibility'];
const scelte = cod => Object.fromEntries(DOMANDE.map((d, i) => [d.id, +cod[i]]));

test('tabelle uguali a quelle lette da WizardMore', () => { for (const k of TAVOLE) assert.deepEqual(T[k], { by: dati[k].by, table: dati[k].table }); });
test('domande nello stesso ordine, con lo stesso numero di risposte', () => { const forma = dati.questions.map(q => [q.id, q.answers.length]); assert.deepEqual(DOMANDE.map(d => [d.id, d.risposte.length]), forma); assert.deepEqual(T.domande, forma); });
test('ogni legno, nucleo e flessibilità ha un nome, e nessuno è di troppo', () => {
  for (const [k, nomi, quanti] of [['wood', LEGNI, 38], ['core', NUCLEI, 3], ['flexibility', FLESSIBILITA, 14]]) { const visti = [...new Set(dati[k].table.flat(3))].sort(); assert.deepEqual(Object.keys(nomi).sort(), visti); assert.equal(visti.length, quanti); }
});
test('stessi percorsi, stessa bacchetta di WizardMore', () => {
  const { percorsi } = leggi('./vettori-wizardmore.json'); assert.equal(percorsi.length, 200);
  for (const [cod, ...parti] of percorsi) assert.deepEqual(Object.values(P.esito(scelte(cod))), parti, cod);
});
test('la rarità conta tutte le 39.690 combinazioni', () => {
  const n = DOMANDE.map(d => d.risposte.length), conti = new Map(), legni = new Map(); let totale = 0;
  for (let i = 0, tutte = n.reduce((a, b) => a * b); i < tutte; i++) { let q = i; const e = P.esito(Object.fromEntries(DOMANDE.map((d, k) => { const r = q % n[k]; q = Math.floor(q / n[k]); return [d.id, r]; }))), nome = JSON.stringify(e); conti.set(nome, (conti.get(nome) || 0) + 1); legni.set(e.legno, (legni.get(e.legno) || 0) + 1); totale++; }
  assert.equal(totale, 39690); let k = 0;
  for (const [nome, uguali] of conti) if (k++ % 37 === 0) { const e = JSON.parse(nome); assert.deepEqual(P.rarita(e), { totale, uguali, stessoLegno: legni.get(e.legno) }); }
});
