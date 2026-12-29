// Il cappello: 28 domande, quattro case. Qui c'è solo ciò che lo distingue dagli altri quiz; la regia è in comune/teatro.js.
(function () {
  const { DOMANDE, CASE } = Dati;
  const DOTE = { G: { it: 'Coraggio', en: 'Courage' }, R: { it: 'Ingegno', en: 'Wit' }, H: { it: 'Lealtà', en: 'Loyalty' }, S: { it: 'Ambizione', en: 'Ambition' } };
  const scelte = date => Object.fromEntries(date.map(([d, i]) => [d.id, i])), somma = date => Punteggio.somma(DOMANDE, scelte(date));

  window.Quiz = {
    id: 'cappello', chiave: 'teatro-del-cappello', lampade: 28,
    titolo: { it: ['Il Cappello', 'Parlante'], en: ['The Sorting', 'Hat'] },
    credito: { it: 'Domande <span>e punteggio </span>di WizardMore<span>, sagome da PhyloPic</span>. Progetto amatoriale, non ufficiale.', en: 'Questions <span>and scoring </span>from WizardMore<span>, shapes from PhyloPic</span>. An unofficial fan project.' },
    atlante: {
      invito: { it: 'Scopri le case', en: 'Explore the houses' }, titolo: { it: 'Le case', en: 'The houses' }, tinta: 'viola',
      sezioni: [{ veste: 'grandi', alfabeto: false, gruppi: [{ voci: Punteggio.CASE.map(c => ({ ...Guida.scheda(c), nota: DOTE[c], chiusi: true, figura: () => Ombre.figura(c) })) }] }],
    },
    domande: DOMANDE, mescola: () => Punteggio.mescola(DOMANDE), scena: d => Scene.SCENE[d.id],
    aria(date) { const t = somma(date), m = Math.max(1, ...t); return { umori: t.map(v => (v / m) ** 3), folla: .18 + .82 * date.length / 28 }; },
    percentuali: {
      etichetta: { it: 'Mostra le percentuali', en: 'Show percentages' }, breve: { it: 'Percentuali', en: 'Percentages' }, posto: 46, valori: somma,
      monta: el => Quote.stendardi(el, Punteggio.CASE.map(c => ({ nome: CASE[c].nome, fondo: TINTE[c][0], testo: c === 'H' ? '#241503' : '#fff' }))),
    },
    apertura: Luogo.apertura, sotto: { it: '28 domande, 4 case', en: '28 questions, 4 houses' }, invito: { it: 'Indossa il Cappello', en: 'Put on the Hat' },
    esito(date) {
      const { casa, pari } = Punteggio.esito(DOMANDE, scelte(date));
      return {
        ...CASE[casa], id: casa, scena: Luogo.finale(casa), tinta: casa, suono: casa, guida: Guida.di(casa), invito: { it: 'Tutto sulla tua casa', en: 'Read about your house' },
        battute: [
          pari ? { it: 'Sei un caso difficile…', en: 'You’re a tricky one…' } : { it: 'Fammi pensare…', en: 'Let me think…' },
          { it: 'Ho deciso!', en: 'I’ve decided!' },
        ],
      };
    },
  };
})();
