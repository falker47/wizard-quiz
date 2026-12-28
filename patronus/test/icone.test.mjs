import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), ICONE = req('../src/icone.js'), { DOMANDE } = req('../src/domande.js');
const leggi = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'), chiave = r => 'p-' + r.t.en.toLowerCase();
// Le icone comuni e quelle del patronus come le carica la pagina, con gli alias '=nome' già risolti.
const window = {}; vm.runInNewContext(leggi('../../comune/icone.js'), { window }); const COMUNI = { ...window.Icone.ICONE }; vm.runInNewContext(leggi('../src/icone.js'), { window });

test('ogni parola ha la sua immagine, e nessuna è di troppo', () => assert.deepEqual(Object.keys(ICONE).sort(), [...new Set(DOMANDE.flatMap(d => d.risposte.map(chiave)))].sort()));
test('dentro ogni domanda le immagini sono diverse, e nessuna serve a due parole', () => {
  for (const d of DOMANDE) assert.equal(new Set(d.risposte.map(r => ICONE[chiave(r)])).size, d.risposte.length, d.id);
  assert.equal(new Set(Object.values(ICONE)).size, Object.keys(ICONE).length);
});
test('gli alias esistono tra le icone comuni e i tracciati sono scritti bene', () => {
  for (const [k, v] of Object.entries(ICONE)) {
    if (v[0] === '=') assert.ok(COMUNI[v.slice(1)], k);
    const d = window.Icone.ICONE[k]; assert.ok(d, k); assert.doesNotMatch(d, /NaN|undefined|Infinity/, k); assert.ok(d.split('|').length <= 3, k);
    if (v[0] !== '=') for (const p of d.split(/[|&]/).filter(Boolean)) assert.match(p, /^M[-\d. MLQCSAHVZ]+$/, k);
  }
});
