// La bacchetta: 7 domande in ordine fisso, quattro tabelle. La regia è in comune/teatro.js.
(function () {
  const { DOMANDE, LEGNI, NUCLEI, FLESSIBILITA } = Dati;
  const scelte = date => Object.fromEntries(date.map(([d, i]) => [d.id, i])), minuscolo = s => s.toLowerCase(), unita = (n, u) => `${n} ${u}`.replaceAll(' ', '\u00a0');

  // La guida da sfogliare: nuclei con la loro creatura, legni con il ramo, e la stessa bacchetta che cambia misura o si piega.
  // Nella scheda la stessa bacchetta ha più aria ai lati, dove stanno le frecce.
  const STRETTO = [-30, -78, 352, 116], LARGO = [-95, -140, 480, 240], due = (q, Q, e, t) => { const con = r => () => ({ q: r, pezzi: Disegno.forme(e, t) }); return { figura: con(q), grande: con(Q) }; };
  const RIQUADRO = { 'Unicorn hair': [340, 230, 350, 310], 'Dragon heartstring': [370, 200, 320, 330], 'Phoenix feather': [330, 220, 340, 380] };
  const nucleo = v => ({ ...v, tinta: NUCLEI[v.id][1], figura: () => ({ q: RIQUADRO[v.id], pezzi: Finale.CREATURE[v.id](...Finale.POSTO[v.id], TINTE[NUCLEI[v.id][1]]) }) });
  const legno = v => ({ ...v, tinta: 'legno', ...due(STRETTO, LARGO, { legno: v.id, lunga: 290 }, 'rotate(-7)'), grande() {
    const c = TINTE.tacere, ramo = Finale.ramo(v.id, k => [70 + 560 * k, 168 - 92 * Math.sin(k * 2) + 20 * k], 11, 7, 1.5);
    return { q: [0, 0, 720, 360], colori: c, sole: [360, 210], pezzi: [...Finale.foglie(ramo, c), ...Disegno.forme({ legno: v.id, flessibilita: 'Slightly Yielding', lunga: 372 }, 'translate(126 306) rotate(-8) scale(1.28)')] };
  } });
  const lunghezza = v => ({ ...v, tinta: 'terra', ...due([-30, -46, 500, 92], [-125, -130, 700, 260], { ...Disegno.NEUTRA, lunga: Disegno.pollici(v.id) * Disegno.POLLICE }) });
  const flessibile = v => ({ ...v, tinta: 'legno', ...due(STRETTO, LARGO, { ...Disegno.NEUTRA, lunga: 290, flessibilita: v.id }, 'rotate(-7)') });

  window.Quiz = {
    id: 'bacchetta', chiave: 'wizard-quiz-bacchetta', lampade: 7,
    titolo: { it: ['La bottega', 'delle Bacchette'], en: ['The Wand', 'Shop'] },
    credito: { it: 'Domande <span>e tabelle </span>di WizardMore<span>, testi nuovi</span>. Progetto amatoriale, non ufficiale.', en: 'Questions <span>and tables </span>from WizardMore<span>, new wording</span>. An unofficial fan project.' },
    atlante: {
      invito: { it: 'Scopri le bacchette', en: 'Explore the wands' }, titolo: { it: 'Le bacchette', en: 'The wands' }, tinta: 'viola',
      sezioni: [
        { nome: { it: 'Nuclei', en: 'Cores' }, tinta: 'chiedere', veste: 'grandi', colonne: 1, affianca: true, alfabeto: false, gruppi: [{ voci: Guida.parti.nuclei.map(nucleo) }] },
        { nome: { it: 'Legni', en: 'Woods' }, tinta: 'legno', veste: 'griglia', colonne: 2, forma: '3 / 1', cerca: { it: 'Cerca tra 38 legni', en: 'Search 38 woods' }, gruppi: [{ voci: Guida.parti.legni.map(legno) }] },
        { nome: { it: 'Lunghezza', en: 'Length' }, tinta: 'terra', veste: 'grandi', colonne: 1, alfabeto: false, gruppi: [{ voci: Guida.parti.lunghezze.map(lunghezza) }] },
        { nome: { it: 'Flessibilità', en: 'Flexibility' }, tinta: 'foresta', veste: 'griglia', colonne: 2, forma: '3 / 1', gruppi: [{ it: 'Morbide', en: 'Soft' }, { it: 'Una via di mezzo', en: 'In between' }, { it: 'Dure', en: 'Stiff' }].map((nome, i) => ({ nome, voci: Guida.parti.flessibilita[i].map(flessibile) })) },
      ],
    },
    domande: DOMANDE, mescola: () => DOMANDE.map(d => d.id), scena: d => Scene.SCENE[d.id],
    aria: date => ({ umori: [date.length, 0, 7 - date.length, 0], folla: .2 + .8 * date.length / 7 }),
    // Durante il quiz le percentuali non avrebbero senso: ogni risposta sceglie una casella, non accumula punti.
    percentuali: { etichetta: { it: 'Mostra la rarità alla fine', en: 'Show rarity at the end' }, breve: { it: 'Rarità finale', en: 'Final rarity' }, posto: 0 },
    apertura: Luogo.apertura, sotto: { it: '7 domande, 38 legni e 3 nuclei', en: '7 questions, 38 woods and 3 cores' }, invito: { it: 'Trova la tua bacchetta', en: 'Find your wand' },
    esito(date) {
      const e = Punteggio.esito(scelte(date)), legno = LEGNI[e.legno], [nucleo, tinta] = NUCLEI[e.nucleo], flessibile = FLESSIBILITA[e.flessibilita], r = Punteggio.rarita(e);
      const volte = l => Math.round(r.totale / r.uguali).toLocaleString(l, { useGrouping: 'always' }), parte = l => Quote.cifra(r.stessoLegno / r.totale, l);
      return {
        id: e, nome: { it: legno, en: e.legno },
        frase: { it: `Con ${nucleo}, ${unita(e.lunghezza, 'pollici')}, ${flessibile}.`, en: `${e.nucleo} core, ${unita(e.lunghezza, 'inches')}, ${minuscolo(e.flessibilita)}.` },
        nota: { it: `Rispondendo a caso, una bacchetta identica esce una volta su ${volte('it')}, e questo legno ${Quote.nel(parte('it'))} dei casi.`, en: `With random answers, this exact wand comes up once in ${volte('en')} tries, and this wood ${parte('en')} of the time.` },
        scena: Finale.scena(e, tinta), tinta, suono: 'bacchetta', guida: Guida.di(e), invito: { it: 'Tutto sulla tua bacchetta', en: 'Read about your wand' },
        battute: [
          { it: 'Vediamo quale bacchetta sceglie te…', en: 'Let’s see which wand chooses you…' },
          { it: 'Eccola!', en: 'Here it is!' },
        ],
      };
    },
  };
})();
