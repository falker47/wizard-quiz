// Le spiegazioni delle quattro case, in italiano e in inglese. Testi scritti per questo progetto.
// Guida.di('G' | 'R' | 'H' | 'S') -> { capitoli, altri }; in altri ci sono le altre tre case, complete.
(function (radice) {
  const nodo = typeof module === 'object' && module.exports, Dati = nodo ? require('./domande.js') : radice.Dati;
  const C = ([it, en], [ti, te], elenco) => ({ titolo: { it, en }, testo: { it: ti, en: te }, ...(elenco ? { elenco: elenco.map(([it, en]) => ({ it, en })) } : {}) });
  const CHI = ['Chi ci finisce', 'Who ends up here'], FONDATORE = ['Il fondatore', 'The founder'], FONDATRICE = ['La fondatrice', 'The founder'], SEGNI = ['Simbolo ed elemento', 'Emblem and element'], SALA = ['La sala comune', 'The common room'], FAMOSI = ['Volti noti', 'Famous faces'], ALTRI = ['Con le altre case', 'With the other houses'];

  const GUIDE = {
    G: [
      C(CHI, ['Gente che fa un passo avanti prima di aver finito di pensarci. Hai coraggio, generosità e una certa allergia alle ingiustizie. Il rovescio: testa calda, poca pazienza e l’idea che le regole valgano soprattutto per gli altri. Essere coraggiosi, qui, non vuol dire non avere paura: vuol dire andare lo stesso.',
        'People who step forward before they have finished thinking about it. You have courage, generosity and an allergy to unfairness. The flip side: a hot head, little patience and a feeling that rules are mostly for other people. Being brave, here, does not mean having no fear: it means going anyway.']),
      C(FONDATORE, ['Godric Grifondoro, duellante famoso e uomo di spada. Voleva a scuola chi aveva fegato, da qualunque famiglia venisse, e su questo ruppe con Serpeverde, che era stato suo amico. La sua spada torna ancora: compare a un Grifondoro che ne ha davvero bisogno.',
        'Godric Gryffindor, a renowned duellist and a man of the sword. He wanted students with nerve, whatever family they came from, and over that he broke with Slytherin, once his friend. His sword still comes back: it appears to a Gryffindor in real need.']),
      C(SEGNI, ['Il leone, in rosso e oro. L’elemento è il fuoco: scalda, illumina e, se nessuno lo guarda, brucia le tende. Il fantasma di casa è Nick-Quasi-Senza-Testa, vittima di un’ascia poco affilata.',
        'The lion, in scarlet and gold. The element is fire: it warms, it gives light and, if nobody is watching, it burns the curtains. The house ghost is Nearly Headless Nick, victim of a rather blunt axe.']),
      C(SALA, ['In cima a una torre, dietro il ritratto della Signora Grassa. Serve la parola d’ordine: se la dimentichi resti fuori, e lei non fa sconti. Dentro ci sono poltrone sfondate, un camino sempre acceso e rumore fino a tardi.',
        'At the top of a tower, behind the portrait of the Fat Lady. You need the password: forget it and you stay outside, and she gives no discounts. Inside there are battered armchairs, a fire that never goes out and noise until late.']),
      C(FAMOSI, ['Una casa affollata di eroi, e con almeno una macchia.', 'A house crowded with heroes, and with at least one stain.'], [
        ['Harry Potter: il Cappello lo voleva altrove, lui ha chiesto di no', 'Harry Potter: the Hat had another house in mind, he asked it not to'],
        ['Hermione Granger: la più preparata, e la prima a violare il coprifuoco se serve', 'Hermione Granger: the best prepared, and first out after curfew when it matters'],
        ['Ron Weasley: ha paura dei ragni, e nella foresta dei ragni ci è andato', 'Ron Weasley: afraid of spiders, and walked into their forest all the same'],
        ['Albus Silente: preside, genio, sempre a corto di calzini caldi', 'Albus Dumbledore: headmaster, genius, forever short of warm socks'],
        ['Minerva McGranitt: severa, giusta, e all’occorrenza gatto', 'Minerva McGonagall: strict, fair and, when required, a cat'],
        ['Neville Paciock: il coraggio arrivato piano, e rimasto', 'Neville Longbottom: courage that came slowly, and stayed'],
        ['Sirius Black: il solo della sua famiglia a finire qui', 'Sirius Black: the only one of his family to land here'],
        ['Peter Minus: la prova che il Cappello indica una strada, non un destino', 'Peter Pettigrew: proof that the Hat points to a road, not to a destiny']]),
      C(ALTRI, ['Con Tassorosso ci si intende al volo: stessa lealtà, meno rumore. Corvonero aiuta a trovare il piano che ti eri dimenticato di fare. Con Serpeverde sono scintille, anche perché vi somigliate: tutti e due odiate perdere.',
        'With Hufflepuff you get on at once: same loyalty, less noise. Ravenclaw helps you find the plan you forgot to make. With Slytherin sparks fly, partly because you are alike: you both hate losing.']),
    ],
    R: [
      C(CHI, ['Chi, davanti a una porta chiusa, vuole prima capire come è fatta la serratura. Hai curiosità, ironia e un modo tuo di vedere le cose. Il rovescio: puoi sembrare distante, correggere chi parla e pensare così a lungo che nel frattempo qualcun altro ha già agito.',
        'Those who, facing a locked door, first want to know how the lock works. You have curiosity, wit and your own way of seeing things. The flip side: you can seem distant, correct people mid-sentence and think for so long that someone else has already acted.']),
      C(FONDATRICE, ['Priscilla Corvonero, scozzese, la mente più brillante del suo tempo. Cercava allievi svegli e originali. Il suo diadema, si diceva, rendeva più saggio chi lo portava: sua figlia Helena lo rubò, e non fu una buona idea per nessuno.',
        'Rowena Ravenclaw, a Scot and the most brilliant mind of her age. She looked for quick and original pupils. Her diadem was said to make its wearer wiser: her daughter Helena stole it, which turned out well for nobody.']),
      C(SEGNI, ['L’aquila, in blu e bronzo: sale dove gli altri non arrivano e da lì guarda tutto. L’elemento è l’aria. Il fantasma di casa è la Dama Grigia, che poi è proprio Helena, e parla poco volentieri di gioielli.',
        'The eagle, in blue and bronze: it climbs where others cannot and watches everything from there. The element is air. The house ghost is the Grey Lady, who is Helena herself, and does not much enjoy talking about jewellery.']),
      C(SALA, ['In una torre, sul lato ovest del castello. Niente parola d’ordine: un batacchio a forma d’aquila ti fa un indovinello. Se sbagli aspetti qualcuno che risponda per te, e intanto impari. Dentro è tutto finestre alte, stelle sul soffitto e libri.',
        'In a tower on the west side of the castle. No password: an eagle-shaped knocker asks you a riddle. Get it wrong and you wait for someone who can answer, learning something meanwhile. Inside it is all tall windows, stars on the ceiling and books.']),
      C(FAMOSI, ['Teste fini, non sempre teste a posto.', 'Fine minds, not always steady ones.'], [
        ['Luna Lovegood: vede quello che gli altri non guardano', 'Luna Lovegood: sees what others do not look at'],
        ['Filius Vitious: piccolo di statura, campione di duello', 'Filius Flitwick: small in stature, a duelling champion'],
        ['Garrick Olivander: ricorda ogni bacchetta che ha venduto', 'Garrick Ollivander: remembers every wand he ever sold'],
        ['Cho Chang: Cercatrice, e nell’Esercito di Silente', 'Cho Chang: a Seeker, and a member of Dumbledore’s Army'],
        ['Sibilla Cooman: sbaglia quasi tutte le profezie, tranne quelle che contano', 'Sybill Trelawney: wrong about nearly every prophecy, except the ones that matter'],
        ['Mirtilla Malcontenta: non ha più lasciato la scuola, né il bagno', 'Moaning Myrtle: never left the school, nor its bathroom'],
        ['Gilderoy Allock: ingegno notevole, usato tutto per sé', 'Gilderoy Lockhart: considerable talent, spent entirely on himself']]),
      C(ALTRI, ['Con Grifondoro funziona se qualcuno si ferma ad ascoltare: tu porti l’idea, loro le gambe. Tassorosso ti ricorda di mangiare e di dormire. Con Serpeverde c’è rispetto fra gente sveglia, e un occhio sempre aperto.',
        'With Gryffindor it works if somebody stops to listen: you bring the idea, they bring the legs. Hufflepuff reminds you to eat and sleep. With Slytherin there is the respect of sharp people, and one eye always open.']),
    ],
    H: [
      C(CHI, ['Chi resta a rimettere a posto le sedie quando gli altri sono già usciti. Hai pazienza, senso di giustizia e una parola che vale. Il rovescio: ti prendi meno merito di quanto ne hai, e chi scambia la gentilezza per debolezza se ne accorge tardi.',
        'Those who stay to put the chairs back when everyone else has left. You have patience, a sense of fairness and a word that counts. The flip side: you take less credit than you deserve, and people who mistake kindness for weakness find out late.']),
      C(FONDATRICE, ['Tosca Tassorosso. Mentre gli altri tre litigavano su chi meritasse di entrare, lei disse che avrebbe preso tutti e trattato tutti allo stesso modo. Era bravissima negli incantesimi legati al cibo: molte ricette del castello vengono da lei.',
        'Helga Hufflepuff. While the other three argued over who deserved a place, she said she would take everyone and treat them all the same. She had a gift for charms to do with food: many of the castle’s recipes come from her.']),
      C(SEGNI, ['Il tasso, in giallo e nero: tranquillo finché non lo provochi, poi non arretra davanti a niente. L’elemento è la terra. Il fantasma di casa è il Frate Grasso, il più cordiale di tutto il castello.',
        'The badger, in yellow and black: calm until provoked, and then it backs away from nothing. The element is earth. The house ghost is the Fat Friar, the friendliest in the castle.']),
      C(SALA, ['Sotto terra, a due passi dalle cucine: posizione strategica. Si entra picchiettando la botte giusta con il ritmo giusto; se sbagli, ti arriva addosso dell’aceto. Dentro è tonda, bassa, piena di piante e di sole.',
        'Below ground, a few steps from the kitchens: a strategic spot. You get in by tapping the right barrel in the right rhythm; get it wrong and you are doused in vinegar. Inside it is round, low, full of plants and sunlight.']),
      C(FAMOSI, ['Pochi vanitosi, molti che c’erano quando serviva.', 'Few show-offs, many who were there when it counted.'], [
        ['Cedric Diggory: campione della scuola, e uno che giocava pulito', 'Cedric Diggory: school champion, and one who played fair'],
        ['Ninfadora Tonks: Auror, capelli di ogni colore, inciampa ovunque', 'Nymphadora Tonks: an Auror with hair of every colour, trips over everything'],
        ['Newt Scamander: preferiva le creature ai salotti', 'Newt Scamander: preferred creatures to drawing rooms'],
        ['Pomona Sprite: terra sotto le unghie e serre impeccabili', 'Pomona Sprout: earth under her nails and flawless greenhouses'],
        ['Hannah Abbott: poi padrona del Paiolo Magico', 'Hannah Abbott: later landlady of the Leaky Cauldron'],
        ['Ernie Macmillan: un po’ pomposo, ma al momento giusto c’era', 'Ernie Macmillan: a little pompous, but there when it mattered'],
        ['Susan Bones: nell’Esercito di Silente, in una famiglia che aveva già pagato molto', 'Susan Bones: in Dumbledore’s Army, from a family that had already paid dearly']]),
      C(ALTRI, ['Vai d’accordo quasi con tutti, ed è una dote rara. Con Grifondoro condividi la lealtà, con Corvonero la calma. Serpeverde tende a sottovalutarti: lascialo fare, è un vantaggio.',
        'You get on with nearly everyone, which is a rare gift. You share loyalty with Gryffindor and calm with Ravenclaw. Slytherin tends to underestimate you: let them, it is an advantage.']),
    ],
    S: [
      C(CHI, ['Chi sa dove vuole arrivare e ha già in mente tre strade per farlo. Hai ambizione, sangue freddo e una lealtà fortissima, riservata a pochi. Il rovescio: fai fatica a fidarti, a perdere e a dire le cose come stanno, se dirle ti costa.',
        'Those who know where they want to get to and already have three ways of doing it in mind. You have ambition, a cool head and a fierce loyalty, kept for a few. The flip side: you find it hard to trust, to lose, and to say things straight when it costs you.']),
      C(FONDATORE, ['Salazar Serpeverde, che parlava con i serpenti e pensava in grande. Voleva solo allievi di famiglia magica: è la sua pagina peggiore, e per quella lasciò la scuola. Prima di andarsene costruì una camera segreta, con dentro un inquilino scomodo.',
        'Salazar Slytherin, who spoke with snakes and thought big. He wanted only pupils from magical families: it is his worst page, and over it he left the school. Before going he built a secret chamber, with an awkward tenant inside.']),
      C(SEGNI, ['Il serpente, in verde e argento: non fa rumore e non spreca una mossa. L’elemento è l’acqua, che prima o poi passa dappertutto. Il fantasma di casa è il Barone Sanguinario, l’unico fantasma che Pix teme.',
        'The snake, in green and silver: it makes no noise and wastes no move. The element is water, which sooner or later gets through everywhere. The house ghost is the Bloody Baron, the only ghost Peeves is afraid of.']),
      C(SALA, ['Nei sotterranei, sotto il lago: la luce arriva verde, e ogni tanto passa qualcosa di grosso davanti alle finestre. Si entra da un muro di pietra, con la parola d’ordine. Poltrone di pelle, camino scolpito e un silenzio che ad altri mette freddo.',
        'In the dungeons, under the lake: the light comes in green, and now and then something large swims past the windows. You enter through a stone wall, with the password. Leather chairs, a carved fireplace and a silence that gives others the chills.']),
      C(FAMOSI, ['Qui c’è il peggiore di tutti. C’è anche chi, alla fine, ha fatto la cosa giusta.', 'The worst of them all came from here. So did some who, in the end, did the right thing.'], [
        ['Merlino: sì, proprio lui', 'Merlin: yes, that one'],
        ['Severus Piton: due padroni, una sola fedeltà', 'Severus Snape: two masters, one loyalty'],
        ['Tom Riddle: un talento enorme, speso nel modo peggiore', 'Tom Riddle: enormous talent, spent in the worst way'],
        ['Draco Malfoy: molta scena, e al momento decisivo non ha colpito', 'Draco Malfoy: a lot of show, and at the decisive moment he did not strike'],
        ['Horace Lumacorno: colleziona persone promettenti e ananas canditi', 'Horace Slughorn: collects promising people and crystallised pineapple'],
        ['Bellatrix Lestrange: devozione senza freni, dalla parte sbagliata', 'Bellatrix Lestrange: devotion without brakes, on the wrong side'],
        ['Regulus Black: ha cambiato idea, e ci ha messo la vita', 'Regulus Black: changed his mind, and gave his life for it']]),
      C(ALTRI, ['Con Grifondoro è una gara che dura da mille anni. Corvonero ti piace perché non fa domande sciocche. Tassorosso è la casa che dovresti ascoltare più spesso: ti dice la verità senza chiederti niente in cambio.',
        'With Gryffindor it is a contest a thousand years old. You like Ravenclaw because it asks no silly questions. Hufflepuff is the house you should listen to more often: it tells you the truth and asks for nothing in return.']),
    ],
  };
  const scheda = id => ({ id, nome: Dati.CASE[id].nome, tinta: id, capitoli: GUIDE[id] });
  const di = id => ({ capitoli: GUIDE[id], altri: Object.keys(GUIDE).filter(k => k !== id).map(scheda) });
  const pub = { di }; if (nodo) module.exports = pub; else radice.Guida = pub;
})(typeof window === 'object' ? window : globalThis);
