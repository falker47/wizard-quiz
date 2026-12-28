// Il patronus: da 5 a 38 domande secondo la versione, e 142 esiti. La regia è in comune/teatro.js.
(function () {
  const { DOMANDE } = Dati, { PATRONUS } = Nomi, F = Forbici, { anima, ridotto, misto, E } = Motore, OMBRA = '#14060f';
  const classifica = (date, versione) => Punteggio.quote(date, versione).map(([n, quota]) => ({ nome: PATRONUS[n].nome, quota }));

  // Un lume d'argento sospeso sopra la bacchetta: è ancora senza forma.
  const giro = n => Array.from({ length: n }, (_, i) => `<path fill="none" stroke="#7fb2e6" stroke-width="${9 - i * 2}" stroke-linecap="round" d="M${F.ricciolo(0, 0, 128, 1, i * 2.094, 70).slice(1)}"/>`).join('');
  const svg = `<path fill="${OMBRA}" transform="translate(300 598) scale(1.9)" d="${F.ragazzo(0, 0, 1).d}"/><path d="M357 512L400 452" stroke="${OMBRA}" stroke-width="8" stroke-linecap="round"/>
    <g id="lume"><g id="vortice">${giro(3)}</g><circle r="52" fill="#a9d4f7"/><circle r="38" fill="#e4f3ff"/><path id="nucleo" fill="#fff" d="${F.stella(0, 0, 46)}"/></g>`;
  function prepara($) {
    const lume = $('lume'), vortice = $('vortice'), nucleo = $('nucleo'), c = { y: 262, s: 1, luce: 1 };
    return {
      inizio() { c.y = 262; c.s = 1; }, attesa() { c.y = -260; },
      arriva: () => anima(-260, 262, 1700, y => c.y = y, { curva: E.va }),
      passo(ora, parla) {
        const k = ridotto.matches ? 0 : 1, bersaglio = parla ? 1 + .35 * Math.abs(Math.sin(ora * 9.5) * Math.sin(ora * 4.3 + 1)) : 1; c.luce += (bersaglio - c.luce) * .3;
        lume.setAttribute('transform', `translate(${(300 + k * Math.sin(ora * .7) * 10).toFixed(1)} ${(c.y + k * Math.sin(ora * 1.1) * 8).toFixed(1)}) scale(${c.luce.toFixed(3)})`); vortice.setAttribute('transform', `rotate(${(k * ora * 24 % 360).toFixed(1)})`); nucleo.setAttribute('transform', `rotate(${(k * ora * -16 % 360).toFixed(1)})`);
      },
    };
  }

  window.Quiz = {
    id: 'patronus', chiave: 'wizard-quiz-patronus', lampade: 27,
    titolo: { it: ['La radura', 'del Patronus'], en: ['The Patronus', 'Glade'] },
    credito: { it: 'Parole e percorsi da un quiz di WizardMore, sagome degli animali da PhyloPic. Progetto amatoriale, non ufficiale.', en: 'Words and paths from a WizardMore quiz, animal shapes from PhyloPic. A fan project, not official.' },
    // La completissima fa anche le undici domande che di solito toccano a pochi: la regola è la stessa, quindi l'esito non cambia.
    versioni: [
      { id: 'breve', nome: { it: 'Breve', en: 'Short' }, nota: { it: 'Da 5 parole', en: 'From 5 words' }, lampade: 5 },
      { id: 'completa', nome: { it: 'Completa', en: 'Full' }, nota: { it: 'Da 27 parole', en: 'From 27 words' }, lampade: 27 },
      { id: 'completissima', nome: { it: 'Completissima', en: 'Everything' }, nota: { it: 'Tutte e 38', en: 'All 38' }, lampade: 38 },
    ],
    domande: DOMANDE, mescola: versione => Punteggio.inizio(versione), prosegui: (date, versione) => Punteggio.prosegui(date, versione), taglia: Punteggio.taglia, scena: Scene.scena,
    aria: date => ({ umori: [0, 0, 3, 1], folla: .2 + .8 * Math.min(1, date.length / 27) }),
    // Sempre notte: la luce della scelta si vede, ma i lumi d'argento restano i più chiari.
    prima: 'notte', atmosfera: ([fondo, luce, centro, medio, contrasto, scuro], nero) => [misto(fondo, nero, .7), misto(misto(luce, fondo, .6), nero, .3), misto(misto(centro, fondo, .45), nero, .12), misto(misto(medio, fondo, .5), nero, .5), contrasto, scuro],
    percentuali: { etichetta: { it: 'Mostra le percentuali', en: 'Show percentages' }, posto: 64, valori: classifica, monta: el => Quote.strisce(el, 3) },
    figura: { svg, prepara },
    esito(date, versione) {
      const n = Punteggio.esito(date, versione), p = PATRONUS[n], q = Punteggio.quote([], versione).find(([x]) => x === n)[1], raro = q < .003;
      return {
        id: n, nome: p.nome, frase: p.frase, scena: Scene.rivela(n), guida: Guida.di(n), invito: { it: 'Leggi che cosa dice di te', en: 'Read what it says about you' }, tinta: 'patrono', terreno: Scene.TERRENO, suono: 'patronus',
        nota: q < .001 ? { it: 'Rispondendo a caso, questo patronus esce in meno di un caso su mille.', en: 'Answering at random, this Patronus turns up less than once in a thousand.' }
          : { it: `Rispondendo a caso, questo patronus esce ${Quote.nel(Quote.cifra(q, 'it'))} dei casi.`, en: `Answering at random, this Patronus turns up ${Quote.cifra(q, 'en')} of the time.` },
        battute: [
          { it: 'Hai risposto\nsenza pensare.', en: 'You answered\nwithout thinking.' },
          { it: 'Meglio così: la luce\nnon ama i ragionamenti.', en: 'Good. Light does not care\nfor reasoning.' },
          raro ? { it: 'È uno di quelli rari.\nPiano, adesso.', en: 'This is one of the rare ones.\nGently, now.' } : { it: 'Adesso pensa\na qualcosa di felice.', en: 'Now think of\nsomething happy.' },
          { it: 'Eccolo.', en: 'Here it comes.' },
        ],
      };
    },
  };
})();
