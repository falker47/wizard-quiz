import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url); globalThis.window = globalThis; globalThis.matchMedia ||= () => ({ matches: true, addEventListener() { } }); for (const f of ['../../comune/motore', '../../comune/icone', '../../comune/sagome', '../../comune/forbici', '../src/volti', '../src/bestiario']) req(f + '.js');

test('ogni patronus ha il suo volto e tracciati interi', () => {
  assert.equal(Bestiario.NOMI.length, 142);
  for (const nome of Bestiario.NOMI) { const pezzi = Bestiario.patronus(nome).forma({ piatta: 1 }); assert.ok(pezzi.length >= 3, nome); for (const { d, t } of pezzi) { assert.match(d, /^M/, nome); assert.doesNotMatch(d + t, /NaN|undefined/, nome); } }
});
test('ogni volto ha un contorno e solo toni conosciuti', () => {
  const TONI = new Set('velo luce mezza manto scuro segno iride lume qui'.split(' '));
  for (const [nome, V] of Object.entries(Volti)) { assert.ok(Sagome[V.da || nome], nome); assert.ok(V.volto.length, nome); for (const [tono, d] of [...V.volto, ...(V.segni || []), ...Object.values(V.extra || {}).flat()]) { assert.ok(TONI.has(tono), `${nome}: ${tono}`); if (tono !== 'qui') assert.match(d, /^M[^a-z]*[a-z][^NU]*$/i, nome); } }
});
