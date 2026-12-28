// Copia i dati rilevati (*/data/*.json) in script che la pagina può caricare anche con un doppio clic, senza fetch.
// Uso: node strumenti/dati.mjs    I test controllano che le copie siano uguali agli originali.
import fs from 'node:fs';

const riga = v => JSON.stringify(v);
function scrivi(da, a, nome, corpo) {
  const dati = JSON.parse(fs.readFileSync(new URL('../' + da, import.meta.url), 'utf8'));
  fs.writeFileSync(new URL('../' + a, import.meta.url), `// Generato da ${da} con strumenti/dati.mjs: non modificarlo a mano.
(function (radice) {
  const ${nome} = {
${corpo(dati)}
  };
  if (typeof module === 'object' && module.exports) module.exports = ${nome}; else radice.${nome} = ${nome};
})(typeof window === 'object' ? window : globalThis);
`);
}
const tabella = ({ by, table }) => `{ by: ${riga(by)}, table: [\n${table.map(r => '      ' + riga(r)).join(',\n')}] }`;

scrivi('bacchetta/data/tabelle.json', 'bacchetta/src/tabelle.js', 'Tabelle', d => [
  `    domande: ${riga(d.questions.map(q => [q.id, q.answers.length]))}`,
  ...['wood', 'core', 'length', 'flexibility'].map(k => `    ${k}: ${tabella(d[k])}`),
].join(',\n'));
scrivi('patronus/data/percorsi.json', 'patronus/src/percorsi.js', 'Percorsi', d => [
  `    precedenza: ${riga(d.tieBreak)}`,
  `    gruppi: [\n${d.groups.map(g => '      ' + riga(g)).join(',\n')}]`,
  `    percorsi: [\n${d.paths.map(p => '      ' + riga(p)).join(',\n')}]`,
].join(',\n'));
