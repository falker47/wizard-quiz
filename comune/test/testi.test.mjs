import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), TINTE = req('../tinte.js'), Quote = req('../quote.js'); globalThis.window = globalThis; globalThis.matchMedia ||= () => ({ matches: true, addEventListener() { } }); for (const f of ['motore', 'icone', 'sagome', 'forbici', 'oggetti']) req(`../${f}.js`); for (const [k, v] of Object.entries(req('../../patronus/src/icone.js'))) Icone.ICONE[k] = v[0] === '=' ? Icone.ICONE[v.slice(1)] : v;
const QUIZ = Object.fromEntries(['cappello', 'bacchetta', 'patronus'].map(q => [q, req(`../../${q}/src/domande.js`)])), { PATRONUS } = req('../../patronus/src/nomi.js');
// Ogni oggetto con un testo italiano deve avere anche l'inglese, e viceversa.
function bilingui(v, dove, trovati = []) { if (v && typeof v === 'object') { if ('it' in v || 'en' in v) { for (const l of ['it', 'en']) assert.ok(typeof v[l] === 'string' && v[l].trim(), `${dove}: manca ${l}`); trovati.push(v); } else for (const [k, x] of Object.entries(v)) bilingui(x, `${dove}.${k}`, trovati); } return trovati; }

test('tutti i testi ci sono in italiano e in inglese', () => { for (const [q, { DOMANDE, CASE }] of Object.entries(QUIZ)) { const n = bilingui(DOMANDE, q).length; assert.ok(n >= DOMANDE.length + DOMANDE.flatMap(d => d.risposte).length); if (CASE) assert.equal(bilingui(CASE, q).length, 8); } assert.equal(bilingui(PATRONUS, 'nomi').length, 142); });
test('i testi italiani usano l’apostrofo tipografico e nessuna voce si ripete nella stessa domanda', () => { for (const [q, { DOMANDE }] of Object.entries(QUIZ)) for (const d of DOMANDE) { for (const { it, en } of bilingui(d, q)) assert.ok(!/['"]/.test(it + en), it + ' / ' + en); for (const l of ['it', 'en']) { const v = d.risposte.map(r => r.t[l]); assert.equal(new Set(v).size, v.length, d.id); } } });
test('ogni risposta ha una tavolozza e una sagoma esistenti; vicine, le tavolozze sono diverse', () => { for (const c of Object.values(TINTE)) assert.ok(c.length === 6 && c.every(x => /^#[0-9a-f]{6}$/.test(x))); for (const [q, { DOMANDE }] of Object.entries(QUIZ)) for (const d of DOMANDE) { for (const r of [...d.risposte, ...(d.specie || [])]) { assert.ok(TINTE[r.c], `${q} ${d.id} ${r.c}`); for (const k of (r.k || '').split(' ').filter(Boolean)) assert.ok(Oggetti.esiste(k) || Icone.ICONE[k], k); } if (q === 'patronus') assert.equal(new Set(d.risposte.map(r => r.c)).size, d.risposte.length); } });
test('percentuali: cifre intere che sommano 100, decimali e preposizioni', () => {
  for (const v of [[1, 1, 1, 0], [100, 250, 375, 25], [2, 3, 7, 11]]) assert.equal(Quote.percento(v).reduce((a, b) => a + b), 100); assert.equal(Quote.percento([0, 0, 0, 0]), null);
  assert.deepEqual([.0004, .008, .016, .041, .3].map(q => Quote.cifra(q, 'it')), ['<0,1%', '0,8%', '1,6%', '4,1%', '30%']); assert.equal(Quote.cifra(.041, 'en'), '4.1%'); assert.deepEqual(['0,8%', '1,6%', '4,1%', '8%', '11%', '18%'].map(Quote.nel), ['nello 0,8%', 'nell’1,6%', 'nel 4,1%', 'nell’8%', 'nell’11%', 'nel 18%']);
});
test('ogni pagina ha titolo, descrizione e immagine per l’anteprima del link, e si trova sui motori di ricerca', async () => {
  const fs = await import('node:fs'), radice = new URL('../../', import.meta.url), sito = 'https://falker47.github.io/wizard-quiz/', viste = new Set();
  for (const q of ['', 'cappello/', 'bacchetta/', 'patronus/']) {
    const s = fs.readFileSync(new URL(q + 'index.html', radice), 'utf8'), di = p => s.match(new RegExp(`<meta (?:property|name)="${p}" content="([^"]+)">`))?.[1], foto = di('og:image');
    assert.ok(s.match(/<title>(.+)<\/title>/)[1].startsWith(di('og:title')), q); assert.equal(di('og:url'), sito + q); assert.equal(s.match(/<link rel="canonical" href="([^"]+)">/)?.[1], sito + q); assert.ok(!/noindex/.test(s), q); assert.equal(di('description'), di('og:description')); assert.ok(di('description').length <= 125 && !viste.has(di('description')), q); viste.add(di('description'));
    assert.ok(foto.startsWith(sito) && !viste.has(foto), q); viste.add(foto); assert.ok(fs.statSync(new URL(foto.slice(sito.length), radice)).size < 300000, foto);
  }
});
test('il racconto del progetto c’è nelle due lingue, e si apre da ogni pagina', async () => {
  const fs = await import('node:fs'); globalThis.Lingua ||= { t: x => x.it }; req('../progetto.js'); const { RACCONTO, TITOLO } = globalThis.Progetto; assert.equal(bilingui([TITOLO, ...RACCONTO], 'progetto').length, 6); for (const f of ['larga', 'stretta']) assert.ok(fs.statSync(new URL(`../crediti/${f}.webp`, import.meta.url)).size < 120000, f);
  for (const { it, en } of RACCONTO) assert.ok(!/['"]/.test(it + en) && it.length <= 420 && en.length <= 420, it);
  for (const q of ['', 'cappello/', 'bacchetta/', 'patronus/']) { const s = fs.readFileSync(new URL(`../../${q}index.html`, import.meta.url), 'utf8'); assert.ok(s.includes('comune/progetto.js'), q); if (q) assert.ok(s.indexOf('comune/atlante.js') > 0, q); }
});
