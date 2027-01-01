// L'uso senza rete: dopo una visita completa la pagina iniziale e i tre quiz si aprono anche senza connessione. È l'unico posto del progetto dove si usa fetch.
// Ogni versione ha la sua cache, completa o niente: si riempie prima di entrare in uso, e da lì in poi le pagine prendono i file solo da quella. Così non si mescolano mai file di versioni diverse.
// ---- Parte generata: node strumenti/versione.mjs ----
const VERSIONE = 'b878c547107a';
const FILE = {
  'index.html': 'bd9f6daf9f35819e',
  'comune/favicon.svg': 'db4fdf5a08bdd9d1',
  'comune/icona-telefono.png': '30c5b1286e209f52',
  'comune/fonts/federo-400-latin.woff2': 'f2744a5db57f3d7d',
  'comune/stile.css': 'd06ff8c4fee5f849',
  'comune/motore.js': '81097c892d077be5',
  'comune/lingua.js': '4037adec3cfc3c0c',
  'comune/tinte.js': '852dcf0d6630bd31',
  'comune/icone.js': '783b7b67d929ba48',
  'comune/sagome.js': 'fb206d2bd4fcc4b0',
  'patronus/src/volti.js': '4bcc4b7e4ba064d0',
  'comune/forbici.js': '220810f918b4f1cf',
  'comune/spirito.js': 'f85095db061d695f',
  'comune/stemmi.js': '3894c3290c78a180',
  'comune/ombre.js': '87fc43627082f373',
  'bacchetta/src/disegno.js': '19dbafd37feea147',
  'patronus/src/bestiario.js': '290bba00c5c610b1',
  'comune/viaggio.js': '8d49f681d7f1fed0',
  'comune/palco.js': 'ea5ad77373a8603a',
  'comune/sipario.js': 'f8846ff2141cf368',
  'comune/cartolina.js': '0a995eef9bbfd17e',
  'comune/progetto.js': '34d014b8311e03e0',
  'comune/profilo.js': '6ab81fce8587dbff',
  'comune/offline.js': 'ad1f0d13c590ce28',
  'comune/raccolta.js': 'bbf0a73b2b95c765',
  'cappello/index.html': 'cdac1541231ee7d7',
  'comune/oggetti.js': '5cec4ec66272011d',
  'cappello/src/domande.js': 'a1afac66e728e149',
  'cappello/src/punteggio.js': 'b0b3ef6b1a3a27e2',
  'cappello/src/guida.js': 'c4eee84a717e3795',
  'cappello/src/scene.js': '221083ccf1cc0e84',
  'cappello/src/luogo.js': '6c470923d51571f0',
  'comune/suono.js': '81c12dc6241284f6',
  'comune/quote.js': 'b3647de0981cd8e4',
  'comune/telaio.js': '680d8c36ffd1c3aa',
  'comune/atlante.js': '7ec573c12999b07f',
  'cappello/src/quiz.js': 'a34e456a551bc955',
  'comune/teatro.js': 'a46a5c650368707c',
  'bacchetta/index.html': 'd8d74bfd8d16874b',
  'bacchetta/src/tabelle.js': '2a59b86939baa56e',
  'bacchetta/src/domande.js': 'a27c975e58145740',
  'bacchetta/src/punteggio.js': '5d0b125db74e9335',
  'bacchetta/src/guida.js': 'b9d65e39b7fc181a',
  'bacchetta/src/scene.js': '92be841245512338',
  'bacchetta/src/finale.js': 'c82fa81c09539c53',
  'bacchetta/src/luogo.js': '0db9b2b502c0d866',
  'bacchetta/src/quiz.js': '6b471d97c7e30218',
  'patronus/index.html': '1dc9c626f97db3a8',
  'patronus/src/icone.js': '763197bca60356c3',
  'patronus/src/percorsi.js': 'ebc2decf04e85758',
  'patronus/src/nomi.js': '1f64b2bce3eb1147',
  'patronus/src/domande.js': '22a17301f5f52b5a',
  'patronus/src/punteggio.js': '9d5fdb00c28a54e5',
  'patronus/src/guida.js': 'dc27692e14d958ab',
  'patronus/src/scene.js': '8eec23bfda66b0a1',
  'patronus/src/scene1.js': '585e9fb1dcf9e9ef',
  'patronus/src/scene2.js': '01f03020c9c67801',
  'patronus/src/scene3.js': 'daada1a4c61f2d0b',
  'patronus/src/scene4.js': 'efb4c4bef05c6e19',
  'patronus/src/scene5.js': '55971ac889c69e99',
  'patronus/src/scene6.js': 'c482de84772c3357',
  'patronus/src/scene7.js': '13401589097ba2b5',
  'patronus/src/finale.js': '2fb5fef031ece0f8',
  'patronus/src/luogo.js': '30a0d97eb73e3ea3',
  'patronus/src/quiz.js': 'b835b357c27c090b',
  'comune/crediti/larga.webp': '3898f82e1e41e812',
  'comune/crediti/stretta.webp': '88820a43bcf35f86',
  'comune/vuota.html': '5df0d78da78071d3',
};
// ---- Fine della parte generata ----
// Il dominio è condiviso con altri siti: si toccano solo le cache che cominciano così.
const PREFISSO = 'wizard-quiz-', CACHE = PREFISSO + VERSIONE, RADICE = new URL('./', self.location).href;

// La stessa impronta di strumenti/versione.mjs. Se non torna, il server sta ancora dando un file vecchio: si rinuncia e si riprova alla visita dopo.
async function impronta(file, dati) {
  let b = new Uint8Array(dati); if (/\.(html|js|css|svg)$/.test(file)) b = b.filter((x, i) => !(x === 13 && b[i + 1] === 10));
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 16);
}
async function riempi() {
  const cera = await caches.has(CACHE), cache = await caches.open(CACHE), coda = Object.keys(FILE);
  // Pochi alla volta, per lasciare banda alla pagina. «no-cache» chiede al server se il file è cambiato: quelli già presi non si riscaricano.
  const scarica = async () => {
    for (let f; (f = coda.shift());) {
      const r = await fetch(RADICE + f, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${f}: ${r.status}`);
      const dati = await r.arrayBuffer(); if (await impronta(f, dati) !== FILE[f]) throw new Error(`${f}: versione diversa`);
      await cache.put(RADICE + f, new Response(dati, { headers: { 'content-type': r.headers.get('content-type') || '' } }));
    }
  };
  const esiti = await Promise.allSettled(Array.from({ length: 4 }, () => scarica().catch(e => { coda.length = 0; throw e; }))), male = esiti.find(e => e.reason);
  if (male) { if (!cera) await caches.delete(CACHE); throw male.reason; }
  if (!await caches.has(CACHE)) throw new Error('memoria tolta mentre si riempiva');
}
self.addEventListener('install', e => e.waitUntil(riempi()));
// Alla prima visita serve subito anche la pagina già aperta: quello che non ha ancora caricato (spiegazioni, immagini del racconto) c'è anche se la rete cade adesso.
async function pulisci() {
  const nomi = await caches.keys();
  // Se intanto sta arrivando una versione ancora più nuova, una di quelle memorie è la sua: ci penserà lei quando entra in uso. L'ordine conta: prima i nomi, poi la domanda.
  if (!self.registration.installing && !self.registration.waiting) await Promise.all(nomi.filter(n => n.startsWith(PREFISSO) && n !== CACHE).map(n => caches.delete(n)));
  await self.clients.claim();
}
self.addEventListener('activate', e => e.waitUntil(pulisci()));

// Una versione nuova aspetta. Entra in uso quando una pagina lo chiede mentre si apre (comune/offline.js), e solo se è l'unica aperta: una partita in un'altra scheda non si tocca.
self.addEventListener('message', e => {
  if (e.data !== 'entra') return;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(aperte => aperte.filter(c => c.url.startsWith(RADICE)).length > 1 ? e.ports[0].postMessage('dopo') : self.skipWaiting()));
});

self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(RADICE)) return;
  // «cappello/», «cappello/index.html» e «cappello/?lang=en» sono la stessa pagina; «cappello» senza barra ci porta.
  const { search } = new URL(q.url); let f = q.url.slice(RADICE.length).replace(/[?#].*$/, ''); if (!f || f.endsWith('/')) f += 'index.html';
  if (q.mode === 'navigate' && Object.hasOwn(FILE, `${f}/index.html`)) { e.respondWith(Response.redirect(`${RADICE}${f}/${search}`)); return; }
  if (Object.hasOwn(FILE, f)) e.respondWith(caches.match(RADICE + f, { cacheName: CACHE }).then(r => r || fetch(q)));
});
