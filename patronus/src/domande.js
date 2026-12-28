// Le 38 domande del patronus: sette gruppi di coppie e terne di parole, in italiano e in inglese.
// Le parole seguono l'ordine di data/percorsi.json, da cui arrivano le categorie (lo controlla test/patronus.test.mjs).
(function (radice) {
  const P = typeof module === 'object' && module.exports ? require('./percorsi.js') : radice.Percorsi;
  // Ogni gruppo: [titolo italiano, titolo inglese], poi una riga per domanda: 'italiano=inglese=tavolozza'.
  // La tavolozza (comune/tinte.js) segue il significato della parola: nero è nero, caldo è brace. Nella stessa domanda sono tutte diverse.
  const GRUPPI = [
    [['Scegli senza pensare.', 'Choose without thinking.'], ['Splendore=Shine=sole', 'Scintillio=Glitter=argento', 'Bagliore=Glow=brace'], ['Sognare=Dream=indaco', 'Scoprire=Discover=laguna', 'Danzare=Dance=rosa'], ['Foglia=Leaf=foresta', 'Lama=Blade=argento', 'Spina=Thorn=rubino'], ['Cercare=Seek=ambra', 'Proteggere=Protect=zaffiro', 'Servire=Serve=ametista'], ['Sole=Sun=sole', 'Vento=Wind=cielo', 'Pioggia=Rain=temporale']],
    [['La luce si avvicina. Scegli una parola.', 'The light comes closer. Pick a word.'], ['Dolce=Sweet=rosa', 'Salato=Salt=neve'], ['Costruire=Make=brace', 'Migliorare=Improve=foresta'], ['Ruvido=Rough=zolla', 'Liscio=Smooth=etere'], ['Caldo=Warm=brace', 'Freddo=Cold=gelo'], ['Luce=Bright=sole', 'Ombra=Shadow=nero'], ['Sangue=Blood=sangue', 'Ossa=Bone=osso']],
    [['Qualcosa si muove. Scegli una parola.', 'Something is moving. Pick a word.'], ['Pietra=Stone=pietra', 'Legno=Wood=legno', 'Terra=Earth=zolla'], ['Guidare=Lead=sole', 'Salvare=Save=laguna', 'Fuggire=Escape=notte'], ['Pensare=Think=zaffiro', 'Sentire=Feel=rubino', 'Intuire=Sense=ametista'], ['Sopra=Over=cielo', 'Sotto=Under=zolla', 'Intorno=Around=foresta'], ['Giocare=Play=ambra', 'Appostarsi=Prowl=notte', 'Pavoneggiarsi=Preen=laguna']],
    [['Ti sta ascoltando. Scegli una parola.', 'It’s listening. Pick a word.'], ['Perduto=Lost=temporale', 'Ritrovato=Found=sole'], ['Parlare=Speak=ambra', 'Tacere=Silent=indaco'], ['Insieme=Together=brace', 'Da soli=Alone=notte'], ['Per sempre=Forever=zaffiro', 'A volte=Sometimes=sabbia'], ['Chi=Who=ametista', 'Perché=Why=laguna'], ['In libertà=Free=cielo', 'Al sicuro=Safe=terra']],
    [['Ha quasi una forma. Scegli una parola.', 'It almost has a shape. Pick a word.'], ['Speranza=Hope=foresta', 'Fiducia=Trust=zaffiro', 'Amore=Love=rubino'], ['Guardare=Watch=etere', 'Ascoltare=Listen=ametista', 'Toccare=Touch=terra'], ['Nero=Black=inchiostro', 'Bianco=White=latte', 'Grigio=Grey=cenere'], ['Consolare=Comfort=terra', 'Consigliare=Advise=sole', 'Stupire=Impress=ametista'], ['Mente=Mind=zaffiro', 'Cuore=Heart=rubino', 'Spirito=Spirit=etere']],
    [['Questo è raro, non spaventarlo. Scegli una parola.', 'This one is rare, so don’t scare it. Pick a word.'], ['Sonno=Asleep=notte', 'Veglia=Awake=alba'], ['Cacciare=Hunt=bosco', 'Creare=Create=tramonto'], ['Alto=High=cielo', 'Profondo=Deep=abisso'], ['Increspatura=Ripple=etere', 'Onda=Wave=zaffiro'], ['Affilato=Sharp=argento', 'Levigato=Sleek=laguna'], ['Brina=Frost=neve', 'Rugiada=Dew=foresta']],
    [['Un ultimo passo. Scegli una parola.', 'One last step. Pick a word.'], ['Incantesimo=Charm=indaco', 'Fattura=Jinx=pozione'], ['Serenità=Serenity=etere', 'Gloria=Glory=sole'], ['Mito=Myth=sabbia', 'Leggenda=Legend=bosco'], ['Incantare=Enchant=prugna', 'Stregare=Bewitch=pozione'], ['Eterno=Eternal=ambra', 'Impossibile=Impossible=indaco']],
  ];
  const DOMANDE = GRUPPI.flatMap(([[it, en], ...righe], g) => righe.map((parole, q) => ({
    id: `${g + 1}-${q + 1}`, gruppo: g, testo: { it, en }, veste: 'parole', muta: true,
    risposte: parole.map((p, i) => { const [it, en, c] = p.split('='); return { t: { it, en }, k: 'p-' + en.toLowerCase(), categoria: P.gruppi[g][q][i][1], c }; }),
  })));
  const pub = { DOMANDE }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Dati = pub;
})(typeof window === 'object' ? window : globalThis);
