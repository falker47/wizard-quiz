// Le spiegazioni finali: ogni esito possibile ha la sua, nelle due lingue, senza testi vuoti, doppi o troppo lunghi.
import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), src = (q, f) => req(`../../${q}/src/${f}.js`), LINGUE = ['it', 'en'];

function testo(v, max, dove) { for (const l of LINGUE) { assert.ok(typeof v?.[l] === 'string' && v[l].trim(), `${dove}: manca ${l}`); assert.ok(v[l].length <= max, `${dove} ${l}: ${v[l].length} caratteri`); assert.ok(!/['"]|\s\s|\.\.|undefined/.test(v[l]), `${dove} ${l}: ${v[l]}`); } }
function capitoli(lista, dove) {
  assert.ok(lista.length >= 3, dove); for (const c of lista) { testo(c.titolo, 60, dove + ' titolo'); testo(c.testo, 420, `${dove}, ${c.titolo.it}`); assert.notEqual(c.testo.it, c.testo.en, dove); for (const e of c.elenco || []) testo(e, 110, dove + ' elenco'); }
  for (const l of LINGUE) assert.equal(new Set(lista.map(c => c.titolo[l])).size, lista.length, dove + ': titoli ripetuti');
}
const diversi = (voci, dove) => { for (const l of LINGUE) { const viste = new Map(); for (const [k, v] of voci) { assert.ok(!viste.has(v[l]), `${dove}: ${k} e ${viste.get(v[l])} hanno lo stesso testo`); viste.set(v[l], k); } } };

test('guida del cappello: quattro case, e da ognuna si leggono le altre tre', () => {
  const { CASE } = src('cappello', 'domande'), Guida = src('cappello', 'guida'), id = Object.keys(CASE);
  for (const c of id) { const g = Guida.di(c); capitoli(g.capitoli, c); const e = g.capitoli.flatMap(x => x.elenco || []); assert.ok(e.length >= 6 && e.length <= 8, c); assert.deepEqual(g.altri.map(a => a.id).sort(), id.filter(x => x !== c).sort()); for (const a of g.altri) { testo(a.nome, 20, a.id); assert.equal(a.tinta, a.id); assert.equal(a.capitoli.length, g.capitoli.length); } }
  diversi(id.flatMap(c => Guida.di(c).capitoli.map(x => [c + ' ' + x.titolo.it, x.testo])), 'cappello');
});

test('guida della bacchetta: ogni legno, nucleo, lunghezza e flessibilità', () => {
  const { LEGNI, NUCLEI, FLESSIBILITA } = src('bacchetta', 'domande'), T = src('bacchetta', 'tabelle'), Guida = src('bacchetta', 'guida'), lunghezze = [...new Set(T.length.table.flat(3))];
  const base = { legno: 'Holly', nucleo: 'Phoenix feather', lunghezza: '11', flessibilita: 'Supple' }, prova = e => { const c = Guida.di(e).capitoli; capitoli(c, Object.values(e).join(', ')); return c; };
  diversi(Object.keys(LEGNI).map(legno => [legno, prova({ ...base, legno })[1].testo]), 'legni'); diversi(Object.keys(NUCLEI).map(nucleo => [nucleo, prova({ ...base, nucleo })[2].testo]), 'nuclei'); diversi(Object.keys(FLESSIBILITA).map(flessibilita => [flessibilita, prova({ ...base, flessibilita })[4].testo]), 'flessibilità');
  for (const lunghezza of lunghezze) prova({ ...base, lunghezza }); for (const legno of Object.keys(LEGNI)) for (const nucleo of Object.keys(NUCLEI)) for (const flessibilita of Object.keys(FLESSIBILITA)) prova({ legno, nucleo, flessibilita, lunghezza: '14 ½' });
});

test('guida del patronus: tutti i 142, ognuno con il suo testo', () => {
  const { PATRONUS } = src('patronus', 'nomi'), Guida = src('patronus', 'guida'), nomi = Object.keys(PATRONUS); assert.equal(nomi.length, 142);
  const c = nomi.map(n => [n, Guida.di(n).capitoli]); for (const [n, x] of c) capitoli(x, n); diversi(c.map(([n, x]) => [n, x[0].testo]), 'animali'); diversi(c.map(([n, x]) => [n, x[1].testo]), 'che cosa dice di te');
  // La frase dell'esito e del quadretto è l'inizio della spiegazione: chi apre i dettagli ritrova le stesse parole.
  for (const [n, x] of c) { const f = Guida.frase(n); testo(f, 165, n + ' frase'); for (const l of LINGUE) assert.ok(x[1].testo[l].startsWith(f[l]), `${n} ${l}: ${f[l]}`); } diversi(nomi.map(n => [n, Guida.frase(n)]), 'frasi');
});

// Le guide da sfogliare prima del test riusano gli stessi testi: qui si controlla che ci sia ogni voce, una volta sola.
test('da sfogliare: quattro case, e le bacchette divise per parte', () => {
  const { CASE } = src('cappello', 'domande'), { LEGNI, NUCLEI, FLESSIBILITA } = src('bacchetta', 'domande'), T = src('bacchetta', 'tabelle'), { parti, di } = src('bacchetta', 'guida'), numero = s => s.split(' ').reduce((n, p) => n + ({ '¼': .25, '½': .5, '¾': .75 }[p] ?? +p), 0);
  for (const c of Object.keys(CASE)) assert.deepEqual(src('cappello', 'guida').scheda(c).capitoli, src('cappello', 'guida').di(c).capitoli);
  const uguali = (voci, chiavi, dove) => { assert.deepEqual(voci.map(v => v.id).sort(), Object.keys(chiavi).sort(), dove); for (const v of voci) { testo(v.nome, 60, v.id); testo(v.nota, 60, v.id); for (const c of v.capitoli) { testo(c.testo, 420, v.id); if (c.titolo) testo(c.titolo, 60, v.id); } } diversi(voci.map(v => [v.id, v.capitoli[0].testo]), dove); };
  uguali(parti.legni, LEGNI, 'legni'); uguali(parti.nuclei, NUCLEI, 'nuclei'); uguali(parti.flessibilita.flat(), FLESSIBILITA, 'flessibilità');
  // Ogni lunghezza cade in una sola fascia, e il nome della fascia dice proprio la più corta e la più lunga.
  const lunghezze = [...new Set(T.length.table.flat(3))].sort((a, b) => numero(a) - numero(b)), fasce = parti.lunghezze.map(() => []);
  for (const l of lunghezze) { const c = di({ legno: 'Holly', nucleo: 'Phoenix feather', lunghezza: l, flessibilita: 'Supple' }).capitoli[3].testo.it, i = parti.lunghezze.map((v, k) => c.includes(v.capitoli[0].testo.it) ? k : -1).filter(k => k >= 0); assert.equal(i.length, 1, l); fasce[i[0]].push(l); }
  parti.lunghezze.forEach((v, i) => assert.deepEqual(v.nome.it.match(/\d+(?:\s[¼½¾])?/g).map(s => s.replace(/\s/, ' ')), [fasce[i][0], fasce[i].at(-1)], v.nome.it));
});

test('da sfogliare: i 142 patronus divisi in famiglie, ognuno in una sola', () => {
  const { PATRONUS, GRUPPI } = src('patronus', 'nomi'), Guida = src('patronus', 'guida'), nomi = GRUPPI.flatMap(g => g.nomi);
  assert.equal(nomi.length, 142); assert.deepEqual([...nomi].sort(), Object.keys(PATRONUS).sort()); testo(Guida.COMUNE, 420, 'che cos’è');
  for (const g of GRUPPI) { testo(g.nome, 24, g.id); assert.ok(g.nomi.includes(g.figura), g.id); assert.ok(g.nomi.length >= 3 && g.nomi.length <= 20, g.id); }
  for (const n of nomi) { const s = Guida.scheda(n), d = Guida.di(n).capitoli; assert.ok(s.length >= 2); assert.deepEqual(s[0], d[0]); assert.deepEqual(s[1].testo, d[1].testo); assert.ok(s.every(c => c.testo.it !== Guida.COMUNE.it), n); }
});
