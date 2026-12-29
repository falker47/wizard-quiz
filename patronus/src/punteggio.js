// Il patronus: in ogni gruppo vince la categoria più scelta; le vincenti in fila portano a un patronus. Nessuna grafica qui dentro.
// Tre versioni, a schermo «Originale», «Esteso» e «Completo»: 'breve' fa una domanda a caso per gruppo; 'completa' le fa tutte, e gli ultimi due gruppi solo a chi serve; 'completissima' fa sempre tutte e 38.
(function (radice) {
  const nodo = typeof module === 'object' && module.exports, P = nodo ? require('./percorsi.js') : radice.Percorsi, { DOMANDE } = nodo ? require('./domande.js') : radice.Dati;
  const FOGLIE = Object.fromEntries(P.percorsi), GRUPPI = P.gruppi.map((_, g) => DOMANDE.filter(d => d.gruppo === g)), BASE = 5;
  const prima = conti => P.precedenza.find(c => conti[c] === Math.max(...conti)); // a pari scelte vince la prima di questa lista

  // date: [[domanda, indiceRisposta], …]
  const quante = (g, versione) => versione === 'breve' ? 1 : GRUPPI[g].length;
  function percorso(date, versione) {
    let codice = '';
    for (const g of GRUPPI.keys()) { const r = date.filter(([d]) => d.gruppo === g); if (r.length < quante(g, versione)) break; const conti = [0, 0, 0]; r.forEach(([d, i]) => conti[d.risposte[i].categoria]++); codice += prima(conti); }
    return codice;
  }
  const mescola = (a, caso) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(caso() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ordine = (g, versione, caso) => mescola(GRUPPI[g], caso).slice(0, quante(g, versione)).map(d => d.id);
  // I primi cinque gruppi valgono per tutti, in fila; dentro ogni gruppo le domande sono mescolate.
  const inizio = (versione, caso = Math.random) => GRUPPI.slice(0, versione === 'completissima' ? GRUPPI.length : BASE).flatMap((_, g) => ordine(g, versione, caso));
  // Il percorso finisce alla prima foglia: nella completissima le risposte successive non spostano l'esito.
  const foglia = codice => { for (let n = 1; n <= codice.length; n++) if (FOGLIE[codice.slice(0, n)]) return FOGLIE[codice.slice(0, n)]; };
  // Pochi percorsi rari chiedono anche il sesto gruppo, e a volte il settimo.
  function prosegui(date, versione, caso = Math.random) { const c = percorso(date, versione); return foglia(c) ? [] : ordine(c.length, versione, caso); }
  // Quante domande restano in fila tornando alla numero n (da 0): si tolgono i gruppi non ancora raggiunti.
  function taglia(n, versione) { let fila = 0; for (const g of GRUPPI.keys()) { fila += quante(g, versione); if (versione !== 'completissima' && g >= BASE - 1 && n < fila) break; } return fila; }

  // Probabilità che in un gruppo vinca ogni categoria, se le risposte mancanti fossero date a caso.
  function vincenti(g, date, versione) {
    if (versione === 'breve') { const data = date.find(([d]) => d.gruppo === g), esce = [0, 0, 0]; for (const d of data ? [data[0]] : GRUPPI[g]) { const voci = data ? [d.risposte[data[1]]] : d.risposte; for (const v of voci) esce[v.categoria] += 1 / voci.length / (data ? 1 : GRUPPI[g].length); } return esce; }
    let stati = new Map([['0,0,0', 1]]);
    for (const d of GRUPPI[g]) {
      const data = date.find(([x]) => x.id === d.id), voci = data ? [d.risposte[data[1]]] : d.risposte, nuovi = new Map();
      for (const [k, p] of stati) for (const v of voci) { const c = k.split(',').map(Number); c[v.categoria]++; const q = c.join(); nuovi.set(q, (nuovi.get(q) || 0) + p / voci.length); }
      stati = nuovi;
    }
    const esce = [0, 0, 0]; for (const [k, p] of stati) esce[prima(k.split(',').map(Number))] += p; return esce;
  }
  // Classifica: { nome: probabilità }, dalla più alta; la somma fa 1. A percorso uguale i patronus si dividono la quota.
  function quote(date, versione) {
    const v = GRUPPI.map((_, g) => vincenti(g, date, versione)), q = {};
    for (const [codice, nomi] of P.percorsi) { const p = [...codice].reduce((a, c, g) => a * v[g][c], 1); if (p) for (const n of nomi) q[n] = (q[n] || 0) + p / nomi.length; }
    return Object.entries(q).sort((a, b) => b[1] - a[1]);
  }
  function esito(date, versione, caso = Math.random) { const nomi = foglia(percorso(date, versione)); return nomi[Math.floor(caso() * nomi.length)]; }

  const pub = { percorso, inizio, prosegui, taglia, quote, esito, foglia, FOGLIE }; if (nodo) module.exports = pub; else radice.Punteggio = pub;
})(typeof window === 'object' ? window : globalThis);
