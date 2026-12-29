import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url); globalThis.window = globalThis; globalThis.matchMedia ||= () => ({ matches: true, addEventListener() { } }); for (const f of ['motore', 'icone', 'sagome', 'forbici', 'oggetti']) req(`../${f}.js`);

test('ogni figura ha pezzi validi e si può mettere in scena e sulla carta', () => {
  for (const [nome, pezzi] of Object.entries(Oggetti.FIGURE)) {
    assert.ok(pezzi.length > 2, nome); for (const [, d] of pezzi) assert.match(d, /^M[-\d.,\sMLHVCSQTAZmlhvcsqtaz]+$/, nome);
    assert.match(Oggetti.icona(nome), /^<svg .*<\/svg>$/s, nome); assert.doesNotMatch(Oggetti.icona(nome), /NaN|undefined|Infinity/, nome); assert.ok(Oggetti.posa(nome, 500, 800, 200, 2).every(p => p.voce === 2 && p.t.startsWith('translate(500 800)')), nome);
  }
});

test('le figure sono ombre: solo le iridi e le mele d’oro hanno un colore vero', () => {
  const colorate = Object.entries(Oggetti.FIGURE).filter(([, pezzi]) => pezzi.some(([k]) => !'OMLS'.includes(k))).map(([nome]) => nome);
  assert.deepEqual(colorate.sort(), ['invidia', 'melo', ...Array.from({ length: 9 }, (_, i) => 'occhio' + i)]);
});

test('ogni scena di cappello e bacchetta ha una luce sua, con tracciati validi', () => {
  globalThis.TINTE = req('../tinte.js');
  for (const quiz of ['cappello', 'bacchetta']) {
    globalThis.Dati = req(`../../${quiz}/src/domande.js`); req(`../../${quiz}/src/scene.js`); const { SCENE } = Scene; assert.deepEqual(Object.keys(SCENE).sort(), Dati.DOMANDE.map(d => d.id).sort());
    for (const [id, s] of Object.entries(SCENE)) for (const q of [s, ...(s.specie || [])]) { assert.ok(TINTE[q.tinta], `${id}: manca la tinta`); for (const p of q.p().flatMap(z => z.p)) assert.doesNotMatch(p.d + (p.t || ''), /NaN|undefined|Infinity/, id); }
  }
});

test('ogni domanda del patronus ha la sua scena, e ogni parola la cambia', () => {
  globalThis.Percorsi = req('../../patronus/src/percorsi.js'); const { DOMANDE } = req('../../patronus/src/domande.js'); for (const f of ['scene', 1, 2, 3, 4, 5, 6, 7]) req(`../../patronus/src/${f > 0 ? 'scene' + f : f}.js`);
  assert.deepEqual(Object.keys(Scene.SCENE).sort(), DOMANDE.map(d => d.id).sort());
  for (const d of DOMANDE) {
    const s = Scene.scena(d), n = d.risposte.length, pezzi = s.p().flatMap(z => z.p); assert.equal(Scene.scena(d), s, d.id); assert.equal(s.luci.length, n, d.id); assert.ok(pezzi.length > 5, d.id);
    for (const p of pezzi) { assert.doesNotMatch(p.d + (p.t || '') + (p.ritaglio?.d || '') + (p.moto ? [0, .7, 9].map(p.moto) : ''), /NaN|undefined|Infinity|null/, d.id); assert.ok(p.voce === undefined || p.voce >= 0 && p.voce < n, d.id); assert.ok(!p.quando || p.quando.every(v => v >= -1 && v < n), d.id); }
    for (let i = 0; i < n; i++) assert.ok(pezzi.some(p => p.voce === i || p.quando?.includes(i)), `${d.id}: la risposta ${i} non cambia niente`);
  }
});
