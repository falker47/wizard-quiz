// La bacchetta: nessun punteggio, quattro tabelle fisse. Nessuna grafica qui dentro.
(function (radice) {
  const T = typeof module === 'object' && module.exports ? require('./tabelle.js') : radice.Tabelle;
  const PARTI = { legno: 'wood', nucleo: 'core', lunghezza: 'length', flessibilita: 'flexibility' };

  // scelte: { idDomanda: indiceRisposta }
  function esito(scelte) {
    return Object.fromEntries(Object.entries(PARTI).map(([nome, k]) => [nome, T[k].by.reduce((t, id) => t[scelte[id]], T[k].table)]));
  }
  // Quante delle combinazioni possibili portano a quella bacchetta esatta e quante a quel legno.
  function rarita({ legno, nucleo, lunghezza, flessibilita }) {
    const n = Object.fromEntries(T.domande), serie = k => Array.from({ length: n[k] }, (_, i) => i); let totale = 0, uguali = 0, stessoLegno = 0;
    // Il legno dipende da occhi, vanto e strada; il resto da altezza, nascita, paura e oggetto: bastano due giri separati.
    const resto = p => { let q = 0; for (const f of serie('birth')) if (T.flexibility.table[p][f] === flessibilita) for (const o of serie('artefact')) for (const a of serie('height')) if (T.length.table[o][a] === lunghezza) for (const x of serie('fear')) if (T.core.table[o][x] === nucleo) q++; return q; };
    const altri = n.height * n.birth * n.fear * n.artefact;
    for (const p of serie('pride')) { const buone = resto(p); for (const o of serie('eyes')) for (const s of serie('road')) { totale += altri; if (T.wood.table[o][p][s] === legno) { stessoLegno += altri; uguali += buone; } } }
    return { totale, uguali, stessoLegno };
  }
  const pub = { esito, rarita }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Punteggio = pub;
})(typeof window === 'object' ? window : globalThis);
