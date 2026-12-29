// Il patronus: da 5 a 38 domande secondo la versione, e 142 esiti. La regia è in comune/teatro.js.
(function () {
  const { DOMANDE } = Dati, { PATRONUS } = Nomi, F = Forbici, { misto } = Motore;
  const classifica = (date, versione) => Punteggio.quote(date, versione).map(([n, quota]) => ({ nome: PATRONUS[n].nome, quota }));

  // La guida da sfogliare: ogni animale con la sua figura d'argento. Solo qui, e solo per chi la apre, si vedono gli animali prima della fine.
  const NOTTE = ['#0b1233', '#24478f', '#3d69b8', '#172a63', '#7a6fc0', '#f1f9ff'], BORDO = 26;
  const figura = n => () => { const pezzi = Bestiario.patronus(n).forma(), [x, y, l, a] = pezzi.q; return { q: [x - BORDO, y - BORDO, l + 2 * BORDO, a + 2 * BORDO], colori: NOTTE, pezzi }; };
  const vortice = () => ({ q: [-150, -135, 300, 270], colori: NOTTE, pezzi: [...[0, 1, 2].map(i => ({ d: 'M' + F.ricciolo(0, 0, 128, 1, i * 2.094, 70).slice(1), s: 9 - i * 2, luce: '#7fb2e6' })), { d: F.tondo(0, 0, 52), luce: '#a9d4f7' }, { d: F.tondo(0, 0, 38), luce: '#e4f3ff' }, { d: F.stella(0, 0, 46), luce: '#ffffff' }] });
  const animale = (n, gruppo) => ({ id: n, nome: PATRONUS[n].nome, nota: gruppo.nome, tinta: 'patrono', capitoli: Guida.scheda(n), figura: figura(n) });

  window.Quiz = {
    id: 'patronus', chiave: 'wizard-quiz-patronus', lampade: 27,
    titolo: { it: ['Il tuo', 'Patronus'], en: ['Your', 'Patronus'] },
    credito: { it: 'Domande <span>e percorsi </span>di WizardMore<span>, sagome da PhyloPic</span>. Progetto amatoriale, non ufficiale.', en: 'Questions <span>and paths </span>from WizardMore<span>, shapes from PhyloPic</span>. An unofficial fan project.' },
    // Gli id restano quelli di sempre, perché stanno nei percorsi già salvati. Il test completo fa anche le undici domande che di solito toccano a pochi: la regola è la stessa, quindi l'esito non cambia.
    versioni: [
      { id: 'breve', nome: { it: 'Originale', en: 'Original' }, nota: { it: '5–7 domande', en: '5–7 questions' }, lampade: 5 },
      { id: 'completa', nome: { it: 'Esteso', en: 'Extended' }, nota: { it: '27–38 domande', en: '27–38 questions' }, lampade: 27 },
      { id: 'completissima', nome: { it: 'Completo', en: 'Complete' }, nota: { it: '38 domande', en: '38 questions' }, lampade: 38 },
    ],
    atlante: {
      invito: { it: 'Scopri i Patronus', en: 'Explore Patronuses' }, titolo: { it: 'I Patronus', en: 'Patronuses' }, tinta: 'viola',
      sezioni: [{
        tinta: 'patrono', veste: 'famiglie', cerca: { it: 'Cerca tra 142 animali', en: 'Search 142 animals' }, prologo: { id: 'che', nome: { it: 'Che cos’è un Patronus', en: 'What a Patronus is' }, tinta: 'patrono', capitoli: [{ testo: Guida.COMUNE }], figura: vortice },
        gruppi: Nomi.GRUPPI.map(g => ({ ...g, figura: figura(g.figura), voci: g.nomi.map(n => animale(n, g)) })),
      }],
    },
    domande: DOMANDE, mescola: versione => Punteggio.inizio(versione), prosegui: (date, versione) => Punteggio.prosegui(date, versione), taglia: Punteggio.taglia, scena: Scene.scena,
    // Al tocco la scena reagisce solo dopo la scelta: resta in vista un attimo in più.
    indugio: 1200,
    aria: date => ({ umori: [0, 0, 3, 1], folla: .2 + .8 * Math.min(1, date.length / 27) }),
    // Sempre notte: la luce della scelta si vede, ma i lumi d'argento restano i più chiari.
    prima: 'notte', atmosfera: ([fondo, luce, centro, medio, contrasto, scuro], nero) => [misto(fondo, nero, .7), misto(misto(luce, fondo, .6), nero, .3), misto(misto(centro, fondo, .45), nero, .12), misto(misto(medio, fondo, .5), nero, .5), contrasto, scuro],
    percentuali: { etichetta: { it: 'Mostra le percentuali', en: 'Show percentages' }, breve: { it: 'Percentuali', en: 'Percentages' }, posto: 64, valori: classifica, monta: el => Quote.strisce(el, 3) },
    apertura: Luogo.apertura, sotto: { it: '142 Patronus possibili', en: '142 possible Patronuses' }, invito: { it: 'Evoca il tuo Patronus', en: 'Cast your Patronus' },
    esito(date, versione) {
      const n = Punteggio.esito(date, versione), p = PATRONUS[n], q = Punteggio.quote([], versione).find(([x]) => x === n)[1];
      return {
        id: n, nome: p.nome, frase: Guida.frase(n), scena: Finale.rivela(n), guida: Guida.di(n), invito: { it: 'Tutto sul tuo Patronus', en: 'Read about your Patronus' }, tinta: 'patrono', terreno: Finale.TERRENO, suono: 'patronus',
        nota: q < .001 ? { it: 'Rispondendo a caso, questo Patronus esce meno di una volta su mille.', en: 'With random answers, this Patronus comes up less than once in a thousand tries.' }
          : { it: `Rispondendo a caso, questo Patronus esce ${Quote.nel(Quote.cifra(q, 'it'))} dei casi.`, en: `With random answers, this Patronus comes up ${Quote.cifra(q, 'en')} of the time.` },
        battute: [
          { it: 'Pensa a un ricordo felice.', en: 'Think of a happy memory.' },
          { it: 'Expecto Patronum!', en: 'Expecto Patronum!' },
        ],
      };
    },
  };
})();
