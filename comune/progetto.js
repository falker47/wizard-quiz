// Com'è nato il progetto, raccontato da chi l'ha fatto. Si apre toccando il credito in fondo a ogni pagina.
(function () {
  const { t } = Lingua;
  const TITOLO = { it: 'Com’è nato', en: 'How it started' };
  const RACCONTO = [
    { it: 'Ho sempre adorato il quiz ufficiale, però era scomodo poterlo fare una volta sola e dover creare per forza un account.', en: 'I’ve always loved the official quiz, but it was a nuisance that you could only take it once and had to create an account to do it.' },
    { it: 'Cercando in giro mi sono imbattuto in alcuni progetti indipendenti che miglioravano il tutto e andavano molto più a fondo. Erano più completi, ma meno curati da vedere e non sempre facili da usare.', en: 'Looking around, I came across a few independent projects that improved on it and went much deeper. They were more complete, but not as nice to look at and not always easy to use.' },
    { it: 'Così ho voluto unire il meglio, cioè la magia dell’originale, la completezza di quei progetti e la facilità d’uso, e farne una cosa nuova. È un teatro d’ombre con tre quiz, per scoprire la tua casa, la tua bacchetta e il tuo Patronus, e li puoi rifare quando vuoi.', en: 'So I set out to combine the best of it all, the magic of the original, the depth of those projects and something simple to use, and turn it into something new. It’s a shadow theatre with three quizzes, for your house, your wand and your Patronus, and you can take them as often as you like.' },
    { it: 'È gratuito, senza account e senza pubblicità. I risultati restano nel tuo browser e non li vede nessuno, nemmeno io.', en: 'It’s free, with no account and no ads. Your results stay in your browser and nobody else can see them, not even me.' },
    { it: 'Le domande e i punteggi vengono dai quiz di WizardMore, molte sagome degli animali da PhyloPic. A loro va il mio grazie. Questo è un progetto amatoriale, non ufficiale e senza nessun legame con chi ha creato la saga.', en: 'The questions and scoring come from WizardMore’s quizzes, and many of the animal shapes from PhyloPic. My thanks to both. This is a fan project. It’s unofficial and has no connection with the people behind the original stories.' },
  ];
  // La traversata: una barca con la lanterna, di notte, verso il castello. Due immagini, una alta per schermo largo e una bassa per telefono, scaricate solo quando servono (le disegna strumenti/traversata.mjs).
  const DOVE = typeof document === 'undefined' ? '' : new URL('crediti/', document.currentScript.src).href, LARGO = '(min-width: 800px) and (min-height: 521px), (min-aspect-ratio: 6/5) and (min-height: 521px)';
  const VEDUTA = { it: 'Di notte una barca con la lanterna attraversa il lago verso un castello illuminato', en: 'At night a boat with a lantern crosses the lake towards a castle with its windows lit' };
  const prepara = () => { new Image().src = `${DOVE}${matchMedia(LARGO).matches ? 'larga' : 'stretta'}.webp`; };
  function apri() {
    Pannello.apri({ titolo: TITOLO, tinta: 'viola', tipo: 'progetto', disegna(corpo) {
      const veduta = Cartolina.el('picture', 'veduta'), testo = Cartolina.el('section', 'racconto prosa'); testo.tabIndex = 0; testo.setAttribute('aria-label', t(TITOLO));
      veduta.innerHTML = `<source media="${LARGO}" srcset="${DOVE}larga.webp"><img src="${DOVE}stretta.webp" alt="${t(VEDUTA)}">`;
      testo.append(...RACCONTO.map(p => Cartolina.el('p', '', t(p))), Cartolina.el('p', 'mano', 'falker47')); corpo.append(veduta, testo);
    } });
  }
  // Scrive il credito nel suo bottone: l'ultima frase è sottolineata, così si capisce che si apre.
  function firma(bottone, testo) { bottone.innerHTML = t(testo).replace(/[^.\s][^.]*\.$/, '<u>$&</u>'); bottone.title = t(TITOLO); bottone.onclick = apri; bottone.onpointerenter = bottone.onfocus = prepara; }
  window.Progetto = { apri, firma, RACCONTO, TITOLO };
})();
