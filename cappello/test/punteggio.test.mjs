import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), { DOMANDE } = req('../src/domande.js'), P = req('../src/punteggio.js');
const leggi = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), 'utf8'));

test('pesi identici a quelli letti da WizardMore', () => {
  const w = leggi('../data/weights.json').questions; assert.equal(DOMANDE.length, 28); assert.equal(DOMANDE.flatMap(d => d.risposte).length, 124);
  assert.deepEqual(DOMANDE.map(d => [d.id, d.blocco, d.risposte.map(r => r.p)]), w.map(q => [q.id, q.block, q.answers.map(a => a.slice(1))]));
});
test('l’animale: tre specie da cinque risposte, in fila', () => { const d = DOMANDE.find(d => d.id === 'pet'); assert.deepEqual(d.specie.map(s => s.da), [0, 5, 10]); d.specie.forEach(s => assert.equal(new Set(d.risposte.slice(s.da, s.da + 5).map(r => r.k)).size, 5)); });
test('ordine: apertura per prima, chiusura per ultima, blocchi interi', () => {
  for (let k = 0; k < 200; k++) {
    const b = P.mescola(DOMANDE).map(id => DOMANDE.find(d => d.id === id).blocco); assert.equal(b.length, 28);
    assert.deepEqual(b.slice(0, 3), Array(3).fill('apertura')); assert.deepEqual(b.slice(-3), Array(3).fill('chiusura'));
    assert.equal(b.filter((x, i) => x !== b[i - 1]).length, new Set(b).size);
  }
});
test('stessi percorsi, stessa casa di WizardMore', () => {
  const { percorsi } = leggi('./vettori-wizardmore.json'); assert.ok(percorsi.length >= 60);
  for (const [cod, casa] of percorsi) assert.equal(P.esito(DOMANDE, Object.fromEntries(DOMANDE.map((d, i) => [d.id, parseInt(cod[i], 16)]))).casa, casa, cod);
});
