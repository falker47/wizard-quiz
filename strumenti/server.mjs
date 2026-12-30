// Il server delle prove con la rete: serve la raccolta come GitHub Pages, sotto /wizard-quiz/, compressa in gzip, con dieci minuti di memoria nel browser e la verifica dei file già presi.
// const s = await servi(); s.base è l'indirizzo. Si cambia mentre gira: s.radice (cartella), s.manca (la fine del nome di un file che non c'è), s.restano (quante richieste prima che cada la rete: 0 = staccata). s.registro elenca le richieste arrivate.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const TIPI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' }, NOME = '/wizard-quiz/';
export async function servi(radice = fileURLToPath(new URL('..', import.meta.url))) {
  const s = { radice, manca: null, restano: Infinity, registro: [] };
  const server = http.createServer((q, r) => {
    const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (s.restano-- <= 0) { q.socket.destroy(); return; }
    const risponde = (codice, testate = {}, corpo) => { s.registro.push({ file: p.slice(NOME.length), codice, byte: corpo?.length || 0 }); r.writeHead(codice, testate); r.end(corpo); };
    if (!p.startsWith(NOME)) return risponde(404);
    let f = path.join(s.radice, p.slice(NOME.length)); if (!f.startsWith(path.join(s.radice)) || (s.manca && p.endsWith(s.manca)) || !fs.existsSync(f)) return risponde(404);
    if (fs.statSync(f).isDirectory()) { if (!p.endsWith('/')) return risponde(301, { location: p + '/' }); f = path.join(f, 'index.html'); }
    const e = path.extname(f), zip = /html|js|css|svg/.test(e), b = fs.readFileSync(f), segno = `"${createHash('sha256').update(b).digest('hex').slice(0, 16)}"`, testate = { etag: segno, 'cache-control': 'max-age=600' };
    if (q.headers['if-none-match'] === segno) return risponde(304, testate);
    risponde(200, { ...testate, 'content-type': TIPI[e] || 'application/octet-stream', ...(zip && { 'content-encoding': 'gzip' }) }, zip ? zlib.gzipSync(b) : b);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  s.base = `http://127.0.0.1:${server.address().port}${NOME}`; s.torna = () => { s.manca = null; s.restano = Infinity; }; s.chiudi = () => { server.close(); server.closeAllConnections(); };
  return s;
}
