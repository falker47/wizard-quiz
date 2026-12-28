// Le 38 domande del patronus: sette gruppi di coppie e terne di parole, in italiano e in inglese.
// Le parole seguono l'ordine di data/percorsi.json, da cui arrivano le categorie (lo controlla test/patronus.test.mjs).
(function (radice) {
  const P = typeof module === 'object' && module.exports ? require('./percorsi.js') : radice.Percorsi;
  // Ogni gruppo: [titolo italiano, titolo inglese], poi una riga per domanda: 'italiano=inglese'.
  const GRUPPI = [
    [['Scegli senza pensare.', 'Choose without thinking.'], ['Splendore=Shine', 'Scintillio=Glitter', 'Bagliore=Glow'], ['Sognare=Dream', 'Scoprire=Discover', 'Danzare=Dance'], ['Foglia=Leaf', 'Lama=Blade', 'Spina=Thorn'], ['Cercare=Seek', 'Proteggere=Protect', 'Servire=Serve'], ['Sole=Sun', 'Vento=Wind', 'Pioggia=Rain']],
    [['La luce si avvicina. Scegli una parola.', 'The light comes closer. Pick a word.'], ['Dolce=Sweet', 'Salato=Salt'], ['Costruire=Make', 'Migliorare=Improve'], ['Ruvido=Rough', 'Liscio=Smooth'], ['Caldo=Warm', 'Freddo=Cold'], ['Luce=Bright', 'Ombra=Shadow'], ['Sangue=Blood', 'Ossa=Bone']],
    [['Qualcosa si muove. Scegli una parola.', 'Something is moving. Pick a word.'], ['Pietra=Stone', 'Legno=Wood', 'Terra=Earth'], ['Guidare=Lead', 'Salvare=Save', 'Fuggire=Escape'], ['Pensare=Think', 'Sentire=Feel', 'Intuire=Sense'], ['Sopra=Over', 'Sotto=Under', 'Intorno=Around'], ['Giocare=Play', 'Appostarsi=Prowl', 'Pavoneggiarsi=Preen']],
    [['Ti sta ascoltando. Scegli una parola.', 'It’s listening. Pick a word.'], ['Perduto=Lost', 'Ritrovato=Found'], ['Parlare=Speak', 'Tacere=Silent'], ['Insieme=Together', 'Da soli=Alone'], ['Per sempre=Forever', 'A volte=Sometimes'], ['Chi=Who', 'Perché=Why'], ['In libertà=Free', 'Al sicuro=Safe']],
    [['Ha quasi una forma. Scegli una parola.', 'It almost has a shape. Pick a word.'], ['Speranza=Hope', 'Fiducia=Trust', 'Amore=Love'], ['Guardare=Watch', 'Ascoltare=Listen', 'Toccare=Touch'], ['Nero=Black', 'Bianco=White', 'Grigio=Grey'], ['Consolare=Comfort', 'Consigliare=Advise', 'Stupire=Impress'], ['Mente=Mind', 'Cuore=Heart', 'Spirito=Spirit']],
    [['Questo è raro, non spaventarlo. Scegli una parola.', 'This one is rare, so don’t scare it. Pick a word.'], ['Sonno=Asleep', 'Veglia=Awake'], ['Cacciare=Hunt', 'Creare=Create'], ['Alto=High', 'Profondo=Deep'], ['Increspatura=Ripple', 'Onda=Wave'], ['Affilato=Sharp', 'Levigato=Sleek'], ['Brina=Frost', 'Rugiada=Dew']],
    [['Un ultimo passo. Scegli una parola.', 'One last step. Pick a word.'], ['Incantesimo=Charm', 'Fattura=Jinx'], ['Serenità=Serenity', 'Gloria=Glory'], ['Mito=Myth', 'Leggenda=Legend'], ['Incantare=Enchant', 'Stregare=Bewitch'], ['Eterno=Eternal', 'Impossibile=Impossible']],
  ];
  // Colori freddi, assegnati per posizione: non dicono a quale categoria appartiene una parola.
  const FREDDI = ['argento', 'indaco', 'petrolio', 'neve', 'notte', 'cielo', 'prugna', 'menta', 'verita', 'pietra'];
  const DOMANDE = GRUPPI.flatMap(([[it, en], ...righe], g) => righe.map((parole, q) => ({
    id: `${g + 1}-${q + 1}`, gruppo: g, testo: { it, en }, veste: 'parole', muta: true,
    risposte: parole.map((p, i) => { const [it, en] = p.split('='); return { t: { it, en }, k: 'p-' + en.toLowerCase(), categoria: P.gruppi[g][q][i][1], c: FREDDI[(g * 3 + q * 4 + i * 3) % FREDDI.length] }; }),
  })));
  const pub = { DOMANDE }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Dati = pub;
})(typeof window === 'object' ? window : globalThis);
