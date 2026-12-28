// Il cappello: 28 domande, quattro case. Qui c'è solo ciò che lo distingue dagli altri quiz; la regia è in comune/teatro.js.
(function () {
  const { DOMANDE, CASE } = Dati, F = Forbici, { anima, ridotto, E } = Motore, OMBRA = '#14060f', LUME = '#ffd68a', ANIMALE = { G: 'leone', R: 'aquila', H: 'tasso', S: 'serpe' };
  const scelte = date => Object.fromEntries(date.map(([d, i]) => [d.id, i])), somma = date => Punteggio.somma(DOMANDE, scelte(date));

  // Il Cappello: sullo sgabello all'inizio, sulla testa di chi gioca alla fine.
  const svg = `<path id="sgabello" fill="${OMBRA}" transform="translate(300 598) scale(2)" d="M-30 0l8-52h44l8 52h-8l-5-32h-34l-5 32zM-32-61h64v10h-64z"/>
    <path id="allievo" fill="${OMBRA}" transform="translate(300 598) scale(2)" d="${F.seduto(0, 0, 1).d}"/>
    <g id="cappello"><g id="dondolo"><path fill="${OMBRA}" d="${F.CAPPELLO}"/><path fill="none" stroke="#8b2a40" stroke-width="2.500" stroke-linecap="round" d="${F.PIEGHE}"/><path id="occhi" fill="${LUME}" d="${F.OCCHI}"/><path id="bocca" fill="${LUME}" d="${F.BOCCA}"/></g></g>`;
  function prepara($) {
    const c = { x: 300, y: 474, s: 1.72, apre: .5 }, cappello = $('cappello'), dondolo = $('dondolo'), bocca = $('bocca'), occhi = $('occhi'), allievo = $('allievo');
    return {
      inizio() { allievo.style.display = 'none'; c.y = 474; c.s = 1.72; },
      attesa() { allievo.style.display = ''; c.y = -260; c.s = .68; },
      arriva: () => anima(-260, 329, 1700, y => c.y = y, { curva: E.va }),
      passo(ora, parla) {
        const bersaglio = parla ? .45 + .75 * Math.abs(Math.sin(ora * 9.5) * Math.sin(ora * 4.3 + 1)) : .42; c.apre += (bersaglio - c.apre) * .35;
        const batte = ridotto.matches || (ora % 4.7) > .14 ? 1 : .1, d = ridotto.matches ? 0 : Math.sin(ora * .9) * 1.5 + (parla ? Math.sin(ora * 6) * 1.1 : 0);
        cappello.setAttribute('transform', `translate(${c.x} ${c.y}) scale(${c.s})`); dondolo.setAttribute('transform', `rotate(${d.toFixed(2)})`);
        bocca.setAttribute('transform', `translate(0 -30) scale(1 ${c.apre.toFixed(3)}) translate(0 30)`); occhi.setAttribute('transform', `translate(0 -72) scale(1 ${batte}) translate(0 72)`);
      },
    };
  }

  window.Quiz = {
    id: 'cappello', chiave: 'teatro-del-cappello', lampade: 28,
    titolo: { it: ['Il teatro', 'del Cappello'], en: ['The Hat’s', 'Theatre'] },
    credito: { it: 'Domande e punteggio da un quiz di WizardMore, sagome degli animali da PhyloPic. Progetto amatoriale, non ufficiale.', en: 'Questions and scoring from a WizardMore quiz, animal shapes from PhyloPic. A fan project, not official.' },
    domande: DOMANDE, mescola: () => Punteggio.mescola(DOMANDE), scena: d => Scene.SCENE[d.id],
    aria(date) { const t = somma(date), m = Math.max(1, ...t); return { umori: t.map(v => (v / m) ** 3), folla: .18 + .82 * date.length / 28 }; },
    percentuali: {
      etichetta: { it: 'Mostra le percentuali', en: 'Show percentages' }, posto: 46, valori: somma,
      monta: el => Quote.stendardi(el, Punteggio.CASE.map(c => ({ nome: CASE[c].nome, fondo: TINTE[c][0], testo: c === 'H' ? '#241503' : '#fff' }))),
    },
    figura: { svg, prepara },
    esito(date) {
      const { casa, pari } = Punteggio.esito(DOMANDE, scelte(date));
      return {
        ...CASE[casa], id: casa, scena: Ombre.ombra(ANIMALE[casa], casa), tinta: casa, suono: casa, guida: Guida.di(casa), invito: { it: 'Scopri la tua casa', en: 'Discover your house' },
        battute: [
          { it: 'Ventotto risposte.\nLe ho ascoltate tutte.', en: 'Twenty-eight answers.\nI heard every one.' },
          { it: 'Da sola, nessuna\ndice chi sei.', en: 'On its own, none of them\nsays who you are.' },
          pari ? { it: 'Due ombre si assomigliano…\nma una si è mossa per prima.', en: 'Two shadows look alike…\nbut one moved first.' } : { it: 'Insieme, però,\nfanno un’ombra.', en: 'Together, though,\nthey cast a shadow.' },
          { it: 'Spegnete le luci.', en: 'Put out the lights.' },
        ],
      };
    },
  };
})();
