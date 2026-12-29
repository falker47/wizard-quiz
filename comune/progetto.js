// Com'è nato il progetto, raccontato da chi l'ha fatto. Si apre toccando il credito in fondo a ogni pagina.
(function () {
  const { t } = Lingua, F = Forbici, OCCHIO = '#ffd23f';
  const TITOLO = { it: 'Com’è nato', en: 'How it started' };
  const RACCONTO = [
    { it: 'Ho sempre adorato il quiz ufficiale, però era scomodo poterlo fare una volta sola e dover creare per forza un account.', en: 'I’ve always loved the official quiz, but it was a nuisance that you could only take it once and had to create an account to do it.' },
    { it: 'Cercando in giro mi sono imbattuto in alcuni progetti indipendenti che miglioravano il tutto e andavano molto più a fondo. Erano più completi, ma meno curati da vedere e non sempre facili da usare.', en: 'Looking around, I came across a few independent projects that improved on it and went much deeper. They were more complete, but not as nice to look at and not always easy to use.' },
    { it: 'Così ho voluto unire il meglio, cioè la magia dell’originale, la completezza di quei progetti e la facilità d’uso, e farne una cosa nuova. È un teatro d’ombre con tre quiz, per scoprire la tua casa, la tua bacchetta e il tuo Patronus, e li puoi rifare quando vuoi.', en: 'So I set out to combine the best of it all, the magic of the original, the depth of those projects and something simple to use, and turn it into something new. It’s a shadow theatre with three quizzes, for your house, your wand and your Patronus, and you can take them as often as you like.' },
    { it: 'È gratuito, senza account e senza pubblicità. I risultati restano nel tuo browser e non li vede nessuno, nemmeno io.', en: 'It’s free, with no account and no ads. Your results stay in your browser and nobody else can see them, not even me.' },
    { it: 'Le domande e i punteggi vengono dai quiz di WizardMore, molte sagome degli animali da PhyloPic. A loro va il mio grazie. Questo è un progetto amatoriale, non ufficiale e senza nessun legame con chi ha creato la saga.', en: 'The questions and scoring come from WizardMore’s quizzes, and many of the animal shapes from PhyloPic. My thanks to both. This is a fan project. It’s unofficial and has no connection with the people behind the original stories.' },
  ];
  // La testata: il Cappello sullo sgabello nella luce dell'icona del sito, con chi lancia un incantesimo e una bacchetta sulla sua scatola.
  function figura() {
    const T = 'translate(450 214) scale(.92)', stelle = [[96, 60, 9], [190, 34, 13], [262, 92, 7], [330, 40, 8], [588, 34, 9], [672, 74, 13], [748, 36, 8], [826, 88, 10], [40, 118, 7], [866, 150, 7]];
    return { q: [0, 0, 900, 280], sole: [450, 130], colori: ['#2a1145', '#ffc27a', '#ffedc9', '#8b2a40', '#e0b050', '#14060f'], pezzi: [
      { d: stelle.map(q => F.stella(...q)).join(''), luce: '#ffe9c4', f: .9 },
      { d: 'M-20 262Q220 248 450 252T920 260V300H-20Z' }, { d: 'M408 256L416 214H484L492 256H476L472 226H428L424 256Z' },
      ...F.conBacchetta(F.ragazzo, 214, 258, 1.12), { d: F.stella(...F.punta(214, 258, 1.12), 20), luce: '#ffffff' },
      { d: 'M640 258V226H800V258ZM632 214H808V228H632Z' }, ...(window.Disegno ? Disegno.forme({ ...Disegno.NEUTRA, lunga: 250 }, 'translate(612 206) rotate(-24)') : [{ d: 'M622 206L820 118L822 122L628 218Z' }]),
      { t: T, d: F.CAPPELLO }, { t: T, d: F.PIEGHE, s: 2.5, luce: '#8b2a40' }, { t: T, d: F.OCCHI + F.BOCCA, luce: OCCHIO }] };
  }
  function apri() {
    Pannello.apri({ titolo: TITOLO, tinta: 'viola', tipo: 'progetto', disegna(corpo) {
      corpo.classList.add('prosa'); const testo = Cartolina.el('section'); testo.append(...RACCONTO.map(p => Cartolina.el('p', '', t(p))), Cartolina.el('p', 'mano', 'falker47')); corpo.append(Cartolina.fascia('viola', figura()), testo);
    } });
  }
  // Scrive il credito nel suo bottone: l'ultima frase è sottolineata, così si capisce che si apre.
  function firma(bottone, testo) { bottone.innerHTML = t(testo).replace(/[^.\s][^.]*\.$/, '<u>$&</u>'); bottone.title = t(TITOLO); bottone.onclick = apri; }
  window.Progetto = { apri, firma, RACCONTO, TITOLO };
})();
