// Punteggio: la stessa regola della versione completa di WizardMore. Nessuna grafica qui dentro.
(function (radice) {
  const CASE = ['G', 'R', 'H', 'S'];      // ordine dei pesi
  const PRECEDENZA = ['G', 'H', 'R', 'S']; // a pari punti vince la prima di questa lista

  // scelte: { idDomanda: indiceRisposta }
  function somma(domande, scelte) {
    const t = [0, 0, 0, 0];
    for (const d of domande) { const r = d.risposte[scelte[d.id]]; if (r) r.p.forEach((v, i) => t[i] += v); }
    return t;
  }
  function esito(domande, scelte) {
    const t = somma(domande, scelte), max = Math.max(...t), prime = PRECEDENZA.filter(c => t[CASE.indexOf(c)] === max);
    return { casa: prime[0], pari: prime.length > 1 };
  }
  // Ordine come nella completa: apertura, blocchi centrali mescolati (dentro e fuori), chiusura.
  function mescola(domande, caso = Math.random) {
    const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(caso() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const di = b => mix(domande.filter(d => d.blocco === b)); const centro = mix([...new Set(domande.map(d => d.blocco))].filter(b => b !== 'apertura' && b !== 'chiusura'));
    return ['apertura', ...centro, 'chiusura'].flatMap(di).map(d => d.id);
  }
  const pub = { CASE, PRECEDENZA, somma, esito, mescola }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Punteggio = pub;
})(typeof window === 'object' ? window : globalThis);
