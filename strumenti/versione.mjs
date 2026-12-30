// Scrive in sw.js l'elenco dei file da tenere per l'uso senza rete e la versione, ricavata dal loro contenuto. Da lanciare prima di ogni push: npm test fallisce se sw.js è rimasto indietro.
// Uso: node strumenti/versione.mjs
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RADICE = fileURLToPath(new URL('..', import.meta.url)), PAGINE = ['index.html', 'cappello/index.html', 'bacchetta/index.html', 'patronus/index.html'];
// Quello che le pagine caricano senza nominarlo nel loro HTML: le due immagini del racconto del progetto e il riquadro delle spiegazioni.
const ALTRI = ['comune/crediti/larga.webp', 'comune/crediti/stretta.webp', 'comune/vuota.html'], TESTO = /\.(html|js|css|svg)$/;

// I fine riga cambiano da un computer all'altro: l'impronta di un testo si prende sempre con quelli di GitHub.
export const impronta = (file, dati) => createHash('sha256').update(TESTO.test(file) ? dati.toString('latin1').replace(/\r\n/g, '\n') : dati, 'latin1').digest('hex').slice(0, 16);

export function elenco(radice = RADICE) {
  const file = new Set();
  for (const p of PAGINE) {
    file.add(p); const html = fs.readFileSync(path.join(radice, p), 'utf8');
    for (const [, u] of html.matchAll(/<(?:script src|link rel="(?:icon|apple-touch-icon|preload|stylesheet)" href)="([^"]+)"/g)) file.add(path.posix.join(path.posix.dirname(p), u));
  }
  for (const f of [...file].filter(f => f.endsWith('.css'))) for (const [, u] of fs.readFileSync(path.join(radice, f), 'utf8').matchAll(/url\("?([^")]+)"?\)/g)) if (!u.startsWith('data:')) file.add(path.posix.join(path.posix.dirname(f), u));
  ALTRI.forEach(f => file.add(f));
  return Object.fromEntries([...file].map(f => [f, impronta(f, fs.readFileSync(path.join(radice, f)))]));
}

// Il testo di sw.js com'è adesso e come dovrebbe essere.
export function confronta(radice = RADICE) {
  const ora = fs.readFileSync(path.join(radice, 'sw.js'), 'utf8').replace(/\r\n/g, '\n'), file = elenco(radice), versione = createHash('sha256').update(Object.entries(file).sort().join('\n')).digest('hex').slice(0, 12);
  const parte = `// ---- Parte generata: node strumenti/versione.mjs ----\nconst VERSIONE = '${versione}';\nconst FILE = {\n${Object.entries(file).map(([f, i]) => `  '${f}': '${i}',`).join('\n')}\n};\n// ---- Fine della parte generata ----`;
  return { ora, giusto: ora.replace(/\/\/ ---- Parte generata[\s\S]*?\/\/ ---- Fine della parte generata ----/, () => parte), versione, file };
}
export function aggiorna(radice = RADICE) { const c = confronta(radice); if (c.ora !== c.giusto) fs.writeFileSync(path.join(radice, 'sw.js'), c.giusto); return c; }

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { const { ora, giusto, versione, file } = aggiorna(); console.log(`${ora === giusto ? 'Già aggiornato' : 'Aggiornato'}: versione ${versione}, ${Object.keys(file).length} file`); }
