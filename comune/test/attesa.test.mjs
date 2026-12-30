// La schermata di attesa e di errore, scritta dentro le quattro pagine. Come si comporta con la rete lenta o con un file che manca lo prova strumenti/rete.mjs.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import vm from 'node:vm';
const leggi = f => fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n'), PAGINE = ['', 'cappello/', 'bacchetta/', 'patronus/'].map(q => [q || 'iniziale', leggi(q + 'index.html')]);
const testa = s => s.match(/<style>[\s\S]*?<\/style>\n<script>[\s\S]*?<\/script>/)[0], corpo = s => s.match(/<div id="attesa">[\s\S]*?\n<\/div><\/div>/)[0], [, PRIMA] = PAGINE[0], TESTA = testa(PRIMA), CORPO = corpo(PRIMA);

test('l’attesa è uguale nelle quattro pagine e viene prima di ogni file da caricare', () => {
  for (const [q, s] of PAGINE) {
    assert.equal(testa(s), TESTA, q); assert.equal(corpo(s), CORPO, q);
    // Il foglio di stile dopo l'attesa, così non la trattiene, e prima della pagina e degli script.
    const posti = ['window.Attesa', '<link rel="preload"', '<div id="attesa">', '<link rel="stylesheet"', '<main id="teatro"', '<script src='].map(x => s.indexOf(x)); assert.ok(posti.every((p, i) => p > (posti[i - 1] ?? 0)), `${q}: ${posti}`);
    assert.equal(s.split('<link rel="stylesheet"').length, 2, q);
  }
});
test('l’attesa non dipende da altri file, né dal carattere del sito, e non usa nomi già presi nel foglio di stile', () => {
  assert.ok(!/url\(|src=|href=|Federo/.test(TESTA + CORPO)); const stile = leggi('comune/stile.css');
  for (const c of new Set([...CORPO.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(' ')).concat('attende', 'guasto'))) assert.ok(!new RegExp(`\\.${c}(?![\\w-])`).test(stile), c);
  assert.ok(/--carta:/.test(stile), 'Attesa.libera riconosce il foglio di stile da --carta');
});
test('l’attesa ha i testi nelle due lingue, con l’apostrofo tipografico', () => {
  const di = l => [...CORPO.matchAll(new RegExp(`<span lang="${l}">([^<]+)</span>`, 'g'))].map(m => m[1]); assert.equal(di('it').length, 3); assert.equal(di('en').length, 3); assert.ok(![...di('it'), ...di('en')].some(t => /['"]/.test(t)));
});
test('l’attesa sceglie la lingua come lingua.js', () => {
  const js = TESTA.match(/<script>([\s\S]*)<\/script>/)[1], lingua = leggi('comune/lingua.js');
  const gira = (codice, cerca, salvata, navigatore) => { const h = { lang: '', style: { setProperty() { } }, classList: { add() { } } }, c = { document: { documentElement: h }, location: { search: cerca }, localStorage: { getItem: () => salvata }, navigator: { language: navigatore }, performance, URLSearchParams, addEventListener() { } }; c.window = c; vm.runInNewContext(codice, c); return h.lang; };
  for (const cerca of ['', '?lang=en', '?lang=it', '?lang=fr']) for (const salvata of [null, 'it', 'en', 'x']) for (const n of ['it-IT', 'IT', 'en-US', 'de', undefined]) assert.equal(gira(js, cerca, salvata, n), gira(lingua, cerca, salvata, n), [cerca, salvata, n].join(' '));
});
test('i quiz e la pagina iniziale partono solo se c’è tutto, e chiudono l’attesa', () => { for (const f of ['comune/teatro.js', 'comune/raccolta.js']) { const s = leggi(f); assert.ok(s.indexOf('if (!Attesa.libera()) return;') > 0 && s.indexOf('Attesa.libera') < s.indexOf('= Motore'), f); assert.ok(s.includes('Attesa.fine'), f); } });
