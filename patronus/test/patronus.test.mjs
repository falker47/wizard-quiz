import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), D = req('../src/percorsi.js'), { DOMANDE } = req('../src/domande.js'), { PATRONUS } = req('../src/nomi.js'), P = req('../src/punteggio.js');
const leggi = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), dati = leggi('../data/percorsi.json'), perId = Object.fromEntries(DOMANDE.map(d => [d.id, d]));
const caso = seme => () => { seme = seme + 0x6D2B79F5 | 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Un giro intero, come lo fa la pagina.
function gioca(scegli, dado = Math.random, versione) { const ordine = P.inizio(versione, dado), date = []; for (let n = 0; n < ordine.length; n++) { const d = perId[ordine[n]]; date.push([d, scegli(d)]); if (date.length === ordine.length) ordine.push(...P.prosegui(date, versione, dado)); } return date; }

test('gruppi, categorie e percorsi uguali a quelli letti da WizardMore', () => {
  assert.deepEqual(D, { precedenza: dati.tieBreak, gruppi: dati.groups, percorsi: dati.paths });
  assert.deepEqual(dati.groups.map((_, g) => DOMANDE.filter(d => d.gruppo === g).map(d => d.risposte.map(r => r.categoria))), dati.groups.map(g => g.map(q => q.map(p => p[1])))); assert.equal(DOMANDE.length, 38);
});
test('ogni patronus ha un nome, e nessuno è di troppo', () => { const visti = [...new Set(dati.paths.flatMap(p => p[1]))].sort(); assert.equal(visti.length, 142); assert.deepEqual(Object.keys(PATRONUS).sort(), visti); assert.equal(new Set(Object.values(PATRONUS).map(p => p.nome.it)).size, 142); });
test('stesse prove, stesso patronus di WizardMore', () => {
  const { prove } = leggi('./vettori-wizardmore.json'); assert.ok(prove.length >= 38);
  for (const p of prove) {
    const esito = p.at(-1), date = p.slice(0, 5).flatMap((s, g) => DOMANDE.filter(d => d.gruppo === g).map((d, i) => [d, d.risposte.findIndex(r => r.categoria === +s[i])]));
    assert.ok(date.every(([, i]) => i >= 0)); const altre = P.prosegui(date);
    if (esito === 'incompleto') assert.equal(altre.length, 6, p.join(' ')); else { assert.equal(altre.length, 0); assert.ok(P.FOGLIE[P.percorso(date)].includes(esito), p.join(' ')); }
  }
});
test('gruppi in fila, poi 33 o 38 domande solo per i percorsi rari; tutti i 142 escono', () => {
  const dado = caso(5), lunghi = new Set(), usciti = new Set();
  for (const [codice, nomi] of dati.paths) { const date = gioca(d => d.risposte.findIndex(r => r.categoria === +codice[d.gruppo]), dado); assert.equal(P.percorso(date), codice); assert.deepEqual(date.map(([d]) => d.gruppo), date.map(([d]) => d.gruppo).sort()); assert.equal(new Set(date.map(([d]) => d.id)).size, date.length); assert.equal(date.length, { 5: 27, 6: 33, 7: 38 }[codice.length]); lunghi.add(date.length); for (let k = 0; k < 40; k++) usciti.add(P.esito(date, undefined, dado)); assert.ok(nomi.includes(P.esito(date, undefined, dado))); }
  assert.deepEqual([...lunghi].sort(), [27, 33, 38]); assert.equal(usciti.size, 142);
});
test('tornando indietro restano in fila solo i gruppi raggiunti', () => { assert.deepEqual([0, 5, 26, 27, 32, 33, 37].map(n => P.taglia(n)), [27, 27, 27, 33, 33, 38, 38]); });
test('percentuali: sommano 1, partono dalle rarità note e finiscono sul patronus assegnato', () => {
  const inizio = Object.fromEntries(P.quote([])); assert.equal(Object.keys(inizio).length, 142); assert.equal((inizio.Dolphin * 100).toFixed(2), '4.10'); assert.equal((inizio.Heron * 100).toFixed(2), '0.17'); assert.equal((inizio['Black Mamba'] * 100).toFixed(2), '0.17');
  const dado = caso(11);
  for (let k = 0; k < 60; k++) { const date = gioca(d => Math.floor(dado() * d.risposte.length), dado); for (const n of [0, 9, 20, 26, date.length]) assert.ok(Math.abs(P.quote(date.slice(0, n)).reduce((a, [, q]) => a + q, 0) - 1) < 1e-9); const fine = P.quote(date), nomi = P.FOGLIE[P.percorso(date)]; assert.deepEqual(fine.map(([n]) => n).sort(), [...nomi].sort()); }
});
test('percentuali: a metà strada coincidono con 20.000 finali tirati a caso', () => {
  const dado = caso(23), meta = gioca(d => Math.floor(dado() * d.risposte.length), dado).slice(0, 14), fisse = new Map(meta.map(([d, i]) => [d.id, i])), conti = {}, N = 20000;
  for (let k = 0; k < N; k++) { const n = P.esito(gioca(d => fisse.get(d.id) ?? Math.floor(dado() * d.risposte.length), dado), undefined, dado); conti[n] = (conti[n] || 0) + 1; }
  for (const [n, q] of P.quote(meta)) assert.ok(Math.abs((conti[n] || 0) / N - q) < .015, `${n}: ${q} contro ${(conti[n] || 0) / N}`);
});
test('breve: una domanda per gruppo, da 5 a 7, e tutti i 142 possono uscire', () => {
  const dado = caso(31), usciti = new Set(), lunghezze = new Set();
  for (const [codice, nomi] of dati.paths) { const date = gioca(d => d.risposte.findIndex(r => r.categoria === +codice[d.gruppo]), dado, 'breve'); assert.equal(date.length, codice.length); assert.deepEqual(date.map(([d]) => d.gruppo), [...codice].map((_, g) => g)); lunghezze.add(date.length); assert.ok(nomi.includes(P.esito(date, 'breve', dado))); for (let k = 0; k < 40; k++) usciti.add(P.esito(date, 'breve', dado)); }
  assert.deepEqual([...lunghezze].sort(), [5, 6, 7]); assert.equal(usciti.size, 142); assert.deepEqual([0, 4, 5, 6].map(n => P.taglia(n, 'breve')), [5, 5, 6, 7]); assert.ok(new Set(Array.from({ length: 30 }, () => P.inizio('breve', dado)[0])).size > 1);
  for (const n of [0, 3, 5]) { const date = gioca(d => Math.floor(dado() * d.risposte.length), dado, 'breve').slice(0, n); assert.ok(Math.abs(P.quote(date, 'breve').reduce((a, [, q]) => a + q, 0) - 1) < 1e-9); }
});
test('completissima: sempre 38 domande, e lo stesso patronus della completa', () => {
  const dado = caso(41); assert.equal(P.inizio('completissima', dado).length, 38); assert.equal(P.taglia(3, 'completissima'), 38);
  for (let k = 0; k < 200; k++) { const date = gioca(d => Math.floor(dado() * d.risposte.length), dado, 'completissima'); assert.equal(date.length, 38); const n = P.percorso(date).length, corto = P.FOGLIE[P.percorso(date).slice(0, 5)] ? 27 : P.FOGLIE[P.percorso(date).slice(0, 6)] ? 33 : 38; assert.equal(n, 7); assert.deepEqual(P.foglia(P.percorso(date)), P.foglia(P.percorso(date.slice(0, corto)))); assert.ok(P.foglia(P.percorso(date)).includes(P.esito(date, 'completissima', dado))); }
});
// Ogni parola porta la sua tavolozza [fondo, luce, centro, medio, contrasto, scuro]: esiste, è diversa dalle vicine e ha il colore che nomina.
test('ogni parola ha una tavolozza esistente, con il colore che nomina', () => {
  const TINTE = req('../../comune/tinte.js'), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), di = Object.fromEntries(DOMANDE.flatMap(d => d.risposte.map(r => [r.t.en, r.c])));
  for (const d of DOMANDE) { for (const r of d.risposte) assert.ok(TINTE[r.c], `${r.t.it}: manca la tavolozza ${r.c}`); assert.equal(new Set(d.risposte.map(r => r.c)).size, d.risposte.length, `${d.id}: due carte con la stessa tavolozza`); }
  const [nero, bianco, grigio] = ['Black', 'White', 'Grey'].map(p => TINTE[di[p]].map(rgb)), tinta = q => Math.max(...q) - Math.min(...q);
  for (const c of [nero, bianco, grigio]) for (const q of c) assert.ok(tinta(q) <= 10, 'nero, bianco e grigio non hanno colore'); for (const q of grigio) assert.equal(tinta(q), 0);
  for (const i of [0, 1, 3, 5]) assert.ok(Math.max(...nero[i]) <= 64); for (const i of [1, 2, 3]) assert.ok(Math.min(...bianco[i]) >= 240); assert.ok(Math.min(...grigio[1]) > 150 && Math.max(...grigio[1]) < 215);
  // Luce e medio sono i due colori che riempiono la carta: caldi dove la parola è calda, freddi dove è fredda.
  const verso = p => [1, 3].map(i => { const [r, , b] = rgb(TINTE[di[p]][i]); return r - b; });
  for (const p of ['Warm', 'Sun', 'Blood', 'Love', 'Heart', 'Wood', 'Earth', 'Glow', 'Bright']) assert.ok(verso(p).every(x => x > 40), p); for (const p of ['Cold', 'Frost', 'Rain', 'Wave', 'Wind', 'Deep']) assert.ok(verso(p).every(x => x <= 0) && verso(p).some(x => x < 0), p);
  for (const p of ['Leaf', 'Hope', 'Dew']) for (const i of [0, 1, 3]) { const [r, g, b] = rgb(TINTE[di[p]][i]); assert.ok(g > r && g > b, p); }
});
