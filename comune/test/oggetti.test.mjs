import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url); globalThis.window = globalThis; globalThis.matchMedia ||= () => ({ matches: true, addEventListener() { } }); for (const f of ['motore', 'icone', 'sagome', 'forbici', 'oggetti']) req(`../${f}.js`);

test('ogni figura ha pezzi validi e si può mettere in scena e sulla carta', () => {
  for (const [nome, pezzi] of Object.entries(Oggetti.FIGURE)) {
    assert.ok(pezzi.length > 2, nome); for (const [, d] of pezzi) assert.match(d, /^M[-\d.,\sMLHVCSQTAZmlhvcsqtaz]+$/, nome);
    assert.match(Oggetti.icona(nome), /^<svg .*<\/svg>$/s, nome); assert.doesNotMatch(Oggetti.icona(nome), /NaN|undefined|Infinity/, nome); assert.ok(Oggetti.posa(nome, 500, 800, 200, 2).every(p => p.voce === 2 && p.t.startsWith('translate(500 800)')), nome);
  }
});

test('le figure sono ombre: solo le iridi hanno un colore vero', () => {
  const colorate = Object.entries(Oggetti.FIGURE).filter(([, pezzi]) => pezzi.some(([k]) => !'OMLS'.includes(k))).map(([nome]) => nome);
  assert.deepEqual(colorate.sort(), ['invidia', ...Array.from({ length: 9 }, (_, i) => 'occhio' + i)]);
});
