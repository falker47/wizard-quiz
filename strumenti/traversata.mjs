// Disegna le due immagini dei crediti (comune/crediti) dalla scena in strumenti/scene/traversata.js, con lo stesso palco del sito.
// Uso: node strumenti/traversata.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pilota } from './pilota.mjs';

const qui = p => new URL(p, import.meta.url), leggi = p => fs.readFileSync(qui(p), 'utf8'), prova = fs.mkdtempSync(path.join(os.tmpdir(), 'traversata-'));
const scena = leggi('../comune/viaggio.js').replace('window.Viaggio = { paesaggio,', 'window.Viaggio = { rocca, paesaggio,') + leggi('./scene/traversata.js');
// nome, larghezza e altezza sullo schermo, punti per pixel, inquadratura
const VISTE = [['larga', 560, 740, 2, [-60, 935, 600]], ['stretta', 390, 272, 3, [-110, 925, 760]]];
for (const [nome, w, h, dpr, q] of VISTE) {
  const js = `${scena};(() => { document.body.innerHTML = '<canvas id="cc" style="position:fixed;inset:0;width:100%;height:100%"></canvas><svg id="ss" style="position:fixed;inset:0;width:100%;height:100%"></svg>'; const P = Palco.Palco({ cielo: document.getElementById('cc'), svg: document.getElementById('ss') }), s = Traversata.scena(${JSON.stringify(q)}); P.colori = Traversata.tinta; P.misura(innerWidth, innerHeight, { x: 0, y: 0, w: innerWidth, h: innerHeight }); P.monta(s); P.gira(0, Infinity); P.luce({ sole: s.sole }, 1); setTimeout(() => P.passo(3, 0), 50); setTimeout(() => P.passo(3, 0), 200); })(); undefined`;
  const url = qui('../patronus/index.html?lang=it').href, vista = { w, h, dpr, ridotto: true }, zitto = () => { };
  const a = await pilota({ url, out: prova, avvio: 900, viste: [vista], passi: [{ js }, { attendi: 600 }, { foto: nome }] }, zitto); if (a.errori.length) throw new Error(a.errori.join('\n'));
  const png = fs.readFileSync(path.join(prova, `${nome}-${w}x${h}.png`)).toString('base64');
  const b = await pilota({ url, avvio: 900, viste: [vista], passi: [{ js: `(async () => { const i = new Image(); i.src = 'data:image/png;base64,${png}'; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', .84); })()` }] }, zitto); if (b.errori.length) throw new Error(b.errori.join('\n'));
  const dati = Buffer.from(b.righe[0].split('base64,')[1], 'base64'); fs.writeFileSync(qui(`../comune/crediti/${nome}.webp`), dati); console.log(nome, w * dpr + '×' + h * dpr, Math.round(dati.length / 1024) + ' KB');
}
fs.rmSync(prova, { recursive: true, force: true });
