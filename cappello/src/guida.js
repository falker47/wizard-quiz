// Le spiegazioni delle quattro case, in italiano e in inglese. Testi scritti per questo progetto.
// Guida.di('G' | 'R' | 'H' | 'S') -> { capitoli, altri }; in altri ci sono le altre tre case, complete. Guida.scheda(casa) -> una casa sola, per la guida da sfogliare.
(function (radice) {
  const nodo = typeof module === 'object' && module.exports, Dati = nodo ? require('./domande.js') : radice.Dati;
  const C = ([it, en], [ti, te], elenco) => ({ titolo: { it, en }, testo: { it: ti, en: te }, ...(elenco ? { elenco: elenco.map(([it, en]) => ({ it, en })) } : {}) });
  const CHI = ['Chi finisce qui', 'Who ends up here'], FONDATORE = ['Il fondatore', 'The founder'], FONDATRICE = ['La fondatrice', 'The founder'], SEGNI = ['Simbolo ed elemento', 'Emblem and element'], SALA = ['La sala comune', 'The common room'], FAMOSI = ['I più famosi', 'Famous faces'], ALTRI = ['Con le altre case', 'With the other houses'];

  const GUIDE = {
    G: [
      C(CHI, ['Chi fa il primo passo e ci pensa strada facendo. Hai coraggio e generosità, e le ingiustizie proprio non le sopporti. I difetti sono la testa calda, la pochissima pazienza e l’idea che le regole valgano soprattutto per gli altri. La paura ce l’hai anche tu, come tutti. Solo che poi ci vai lo stesso.',
        'People who step forward first and think about it on the way. You’re brave, generous and you can’t stand unfairness. The downside: a hot head, very little patience and a feeling that rules are mostly for other people. You do get scared, like everybody. You just go anyway.']),
      C(FONDATORE, ['Godric Grifondoro, il miglior duellante del suo tempo. Voleva studenti coraggiosi, di qualunque famiglia, e proprio su questo litigò con il suo vecchio amico Serpeverde. La sua spada può ancora spuntare dal Cappello Parlante, se un Grifondoro ne ha davvero bisogno.',
        'Godric Gryffindor, the finest duellist of his day. He wanted brave students and didn’t care which families they came from, and that’s what he and his old friend Slytherin fell out over. His sword can still appear in the Sorting Hat, to a Gryffindor who really needs it.']),
      C(SEGNI, ['Un leone, in rosso e oro. L’elemento è il fuoco, che scalda, illumina e ogni tanto brucia le tende. Il fantasma di casa è Nick-Quasi-Senza-Testa: l’hanno decapitato con un’ascia che non tagliava, e il lavoro è rimasto a metà.',
        'A lion, in scarlet and gold. The element is fire, which gives warmth and light and occasionally gets the curtains. The house ghost is Nearly Headless Nick: someone used a blunt axe on him, and didn’t quite finish the job.']),
      C(SALA, ['In cima a una torre, dietro il ritratto della Signora Grassa. Se dimentichi la parola d’ordine resti fuori, perché lei non fa eccezioni. Dentro trovi poltrone sfondate, un gran fuoco nel camino, la bacheca degli avvisi e sempre qualcuno che a quell’ora dovrebbe dormire.',
        'At the top of a tower, behind the portrait of the Fat Lady. Forget the password and you’ll stay outside, because she makes no exceptions. Inside you’ll find squashy armchairs, a roaring fire and a noticeboard, and somebody’s always up too late.']),
      C(FAMOSI, ['Tanti eroi, e un traditore.', 'Plenty of heroes, and one traitor.'], [
        ['Harry Potter: il Cappello pensava a Serpeverde, lui ha chiesto di no', 'Harry Potter: the Hat considered Slytherin, and he asked it not to'],
        ['Hermione Granger: la prima in quasi tutte le materie, e in giro dopo il coprifuoco quando serve', 'Hermione Granger: top of nearly every class, and out after curfew when it matters'],
        ['Ron Weasley: ha il terrore dei ragni, e nella foresta li ha seguiti lo stesso', 'Ron Weasley: terrified of spiders, and followed them into the forest anyway'],
        ['Albus Silente: preside, genio, e sempre a corto di calzini caldi', 'Albus Dumbledore: headmaster, genius, and always short of warm socks'],
        ['Minerva McGranitt: severa, giusta, e capace di trasformarsi in gatto', 'Minerva McGonagall: strict, fair and able to turn into a cat'],
        ['Neville Paciock: il ragazzo timido che alla fine ha ucciso il serpente di Voldemort', 'Neville Longbottom: the shy boy who ended up killing Voldemort’s snake'],
        ['Sirius Black: un Grifondoro in una famiglia piena di Serpeverde', 'Sirius Black: a Gryffindor from a family full of Slytherins'],
        ['Peter Minus: finito a Grifondoro, ha tradito i suoi migliori amici', 'Peter Pettigrew: sorted into Gryffindor, and betrayed his best friends']]),
      C(ALTRI, ['Con Tassofrasso vai d’accordo subito: è gente leale come te, solo più tranquilla. Corvonero ti aiuta con il piano che non avevi fatto. Serpeverde ti darà sui nervi, anche perché vi somigliate parecchio. Perdere non piace a nessuno dei due.',
        'You’ll get on with Hufflepuff at once: they’re as loyal as you are, and quieter. Ravenclaw can help with the plan you forgot to make. Slytherin will annoy you, partly because you’re so alike. Both of you hate losing.']),
    ],
    R: [
      C(CHI, ['Chi vede una porta chiusa e vuole sapere com’è fatta la serratura. Hai curiosità, testa veloce e battuta pronta, e se passi per una persona un po’ strana non ti dispiace. Però puoi sembrare distante, correggi gli altri a metà frase, e a volte pensi così a lungo che qualcuno ha già fatto al posto tuo.',
        'People who see a locked door and want to know how the lock works. You’re curious, quick and funny, and you don’t much mind being thought odd. On the other hand, you can seem distant, you correct people in mid-sentence, and you sometimes think for so long that someone else has already acted.']),
      C(FONDATRICE, ['Priscilla Corvonero, scozzese, la strega più brillante del suo tempo. Voleva allievi svegli e originali. Si diceva che il suo diadema rendesse più saggio chi lo portava. Sua figlia Helena lo rubò e scappò, e finì male per tutti.',
        'Rowena Ravenclaw, a Scot and the most brilliant witch of her time. She wanted pupils with quick, original minds. Her diadem was said to make its wearer wiser. Her daughter Helena stole it and ran away, and it ended badly for everyone.']),
      C(SEGNI, ['Un’aquila, in blu e bronzo, perché vola più in alto degli altri e vede tutto l’insieme. L’elemento è l’aria. Il fantasma di casa è la Dama Grigia, che da viva era Helena, la figlia di Priscilla. Meglio non nominarle il diadema.',
        'An eagle, in blue and bronze, because it flies higher than the rest and sees the whole picture. The element is air. The house ghost is the Grey Lady. She was Helena in life, Rowena’s daughter, so don’t bring up the diadem.']),
      C(SALA, ['In una torre sul lato ovest del castello. La parola d’ordine non c’è: un batacchio di bronzo a forma d’aquila ti fa un indovinello. Se sbagli aspetti qualcuno che sappia rispondere, e intanto impari qualcosa. Dentro ci sono finestre alte, un soffitto dipinto di stelle e un mare di libri.',
        'In a tower on the west side of the castle. There’s no password: a bronze eagle knocker asks you a riddle. If you get it wrong, you wait for someone who can answer, and you learn something. Inside there are tall windows, a ceiling painted with stars and a great many books.']),
      C(FAMOSI, ['Gente brillante, e qualcuno parecchio strambo.', 'Brilliant people, and a few very strange ones.'], [
        ['Luna Lovegood: nota quello che tutti gli altri hanno deciso di ignorare', 'Luna Lovegood: notices what everyone else has decided to ignore'],
        ['Filius Vitious: piccolissimo, e da giovane campione di duello', 'Filius Flitwick: very small, and a duelling champion in his youth'],
        ['Garrick Olivander: ricorda tutte le bacchette che ha venduto', 'Garrick Ollivander: remembers every wand he has ever sold'],
        ['Cho Chang: gioca da Cercatrice, ed è entrata nell’Esercito di Silente', 'Cho Chang: plays Seeker, and joined Dumbledore’s Army'],
        ['Sibilla Cooman: sul futuro sbaglia quasi sempre, tranne le due volte che contavano davvero', 'Sybill Trelawney: usually wrong about the future, except the two times it really mattered'],
        ['Mirtilla Malcontenta: infesta ancora il bagno in cui è morta', 'Moaning Myrtle: still haunts the bathroom where she died'],
        ['Gilderoy Allock: abbastanza furbo da rubare le avventure degli altri', 'Gilderoy Lockhart: clever enough to steal other people’s adventures']]),
      C(ALTRI, ['I Grifondoro mettono in pratica le tue idee, se riesci a farli stare seduti ad ascoltarle. I Tassofrasso ti ricordano di mangiare e di dormire. Con i Serpeverde c’è stima fra cervelli, e ognuno tiene d’occhio l’altro.',
        'Gryffindor will act on your ideas, if you can get them to sit down and listen. Hufflepuff will remind you to eat and sleep. You and Slytherin respect each other’s brains, and each of you keeps an eye on the other.']),
    ],
    H: [
      C(CHI, ['Chi resta a mettere a posto le sedie quando gli altri se ne sono già andati. Hai pazienza e senso di giustizia, e se prometti una cosa la fai. Il guaio è che ti prendi meno meriti di quelli che hai, e qualcuno scambia la tua gentilezza per debolezza. Di solito se ne accorge troppo tardi.',
        'People who stay to put the chairs away when everyone else has gone. You’re patient, fair and you keep your promises. The catch: you take less credit than you’ve earned, and some people mistake your kindness for weakness. They usually find out too late.']),
      C(FONDATRICE, ['Tosca Tassofrasso. Mentre gli altri tre discutevano su chi meritasse un posto, lei disse che avrebbe insegnato a chiunque, trattando tutti allo stesso modo. Era bravissima con gli incantesimi di cucina, e molti piatti dei banchetti di Hogwarts sono ancora suoi.',
        'Helga Hufflepuff. While the other three argued about who deserved a place, she said she’d teach anyone and treat them all the same. She was brilliant at food charms, and many dishes still served at Hogwarts feasts are hers.']),
      C(SEGNI, ['Un tasso, in giallo e nero. È un animale pacifico finché nessuno lo attacca, e a quel punto tiene testa a bestie molto più grosse di lui. L’elemento è la terra. Il fantasma di casa è il Frate Grasso, il più simpatico del castello.',
        'A badger, in yellow and black. It’s a peaceful animal until something attacks it, and then it can hold off creatures much bigger than itself. The element is earth. The house ghost is the Fat Friar, the friendliest in the castle.']),
      C(SALA, ['Nel seminterrato, a due passi dalle cucine, che è comodissimo. Si entra battendo sulla botte giusta con il ritmo giusto. Se sbagli, ti becchi una doccia di aceto. Dentro è tonda, bassa e piena di sole, con le piante su ogni davanzale.',
        'In the basement, close to the kitchens, which is very handy. You tap the right barrel in the right rhythm; get it wrong and you’re soaked in vinegar. Inside it’s round, low-ceilinged and sunny, with plants on every windowsill.']),
      C(FAMOSI, ['Pochi sbruffoni, e tanta gente che c’era quando contava.', 'Few show-offs, and a lot of people who turned up when it counted.'], [
        ['Cedric Diggory: campione di Hogwarts, e uno che giocava pulito', 'Cedric Diggory: Hogwarts champion, and he played fair'],
        ['Ninfadora Tonks: Auror con i capelli rosa, fa cadere tutto quello che tocca', 'Nymphadora Tonks: Auror, with pink hair and a habit of knocking things over'],
        ['Newt Scamander: sta meglio con le creature magiche che alle feste', 'Newt Scamander: happier with magical creatures than at parties'],
        ['Pomona Sprite: terra sotto le unghie, e le serre più curate che ci siano', 'Pomona Sprout: earth under her nails, and the best-kept greenhouses anywhere'],
        ['Hannah Abbott: da grande sarà la padrona del Paiolo Magico', 'Hannah Abbott: later the landlady of the Leaky Cauldron'],
        ['Ernie Macmillan: un po’ pomposo, ma quando serviva c’era', 'Ernie Macmillan: a bit pompous, and there when he was needed'],
        ['Susan Bones: Voldemort le ha portato via mezza famiglia, e lei è entrata nell’Esercito di Silente', 'Susan Bones: lost much of her family to Voldemort, and joined Dumbledore’s Army']]),
      C(ALTRI, ['Vai d’accordo quasi con tutti, ed è più raro di quanto pensi. Con Grifondoro hai in comune la lealtà, con Corvonero la pazienza. I Serpeverde tendono a sottovalutarti. Lasciali fare, ti torna utile.',
        'You get on with nearly everyone, which is rarer than you think. You share Gryffindor’s loyalty and Ravenclaw’s patience. Slytherin tends to underestimate you. Let them: it’s useful.']),
    ],
    S: [
      C(CHI, ['Chi sa dove vuole arrivare e conosce già tre strade per farlo. Hai ambizione, sangue freddo e una lealtà di ferro verso poche persone. Ti riesce più difficile fidarti degli altri, perdere, e dire la verità quando può costarti qualcosa.',
        'People who know where they want to go and have three ways of getting there. You’re ambitious, cool-headed and fiercely loyal to a small number of people. What’s harder: trusting anyone else, losing, and telling the truth when it might cost you something.']),
      C(FONDATORE, ['Salazar Serpeverde, che sapeva parlare ai serpenti. Voleva insegnare solo ai figli di famiglie tutte magiche. Era il suo lato peggiore, e fu per quello che lasciò la scuola. Prima di andarsene costruì una camera segreta, e dentro ci lasciò qualcosa di vivo e molto grosso.',
        'Salazar Slytherin, who could talk to snakes. He wanted to teach only children from all-magic families. That was the worst of him, and he left the school over it. Before he went he built a secret chamber, and left something very large living inside.']),
      C(SEGNI, ['Un serpente, in verde e argento, silenzioso, paziente e rapido quando serve. L’elemento è l’acqua, che un passaggio lo trova quasi sempre. Il fantasma di casa è il Barone Sanguinario, l’unico di cui Pix abbia paura.',
        'A snake, in green and silver: quiet, patient and quick when it needs to be. The element is water, which finds a way through almost anything. The house ghost is the Bloody Baron, the only one Peeves is afraid of.']),
      C(SALA, ['Nei sotterranei, in parte sotto il lago. La luce è verde, e ogni tanto davanti alle finestre nuota qualcosa di grosso. Si entra da un muro di pietra, con la parola d’ordine. Ci sono divani di pelle, un camino scolpito e un silenzio che mette a disagio gli ospiti.',
        'In the dungeons, partly under the lake, so the light is green and large things sometimes swim past the windows. You get in through a stone wall, with a password. There are leather sofas, a carved fireplace and a silence that makes visitors nervous.']),
      C(FAMOSI, ['Da qui è uscito il mago peggiore di tutti. Ma anche chi, alla fine, ha fatto la cosa giusta.', 'The worst wizard of all came from here. So did some who did the right thing in the end.'], [
        ['Merlino: sì, quel Merlino', 'Merlin: yes, that Merlin'],
        ['Severus Piton: ha servito due padroni, ed è stato fedele a uno solo', 'Severus Snape: served two masters, and was loyal to one'],
        ['Tom Riddle: l’allievo più dotato della scuola, poi diventato Lord Voldemort', 'Tom Riddle: the most gifted pupil in the school, who became Lord Voldemort'],
        ['Draco Malfoy: tante arie, ma al momento decisivo ha abbassato la bacchetta', 'Draco Malfoy: talked big, and lowered his wand when it came to it'],
        ['Horace Lumacorno: colleziona allievi di talento e va matto per l’ananas candito', 'Horace Slughorn: collects talented pupils and loves crystallised pineapple'],
        ['Bellatrix Lestrange: la più devota tra i seguaci di Voldemort', 'Bellatrix Lestrange: Voldemort’s most devoted follower'],
        ['Regulus Black: si è ribellato a Voldemort, e ci ha rimesso la vita', 'Regulus Black: turned against Voldemort, and died for it']]),
      C(ALTRI, ['Tu e Grifondoro siete in gara da mille anni, e nessuno dei due ammetterà mai che è divertente. Corvonero ti piace perché non fa domande stupide. Ascolta più spesso Tassofrasso, che ti dice la verità e non vuole niente in cambio.',
        'You and Gryffindor have been competing for a thousand years, and neither of you will admit to enjoying it. You like Ravenclaw because it doesn’t ask silly questions. Listen to Hufflepuff more often: they’ll tell you the truth and want nothing for it.']),
    ],
  };
  const scheda = id => ({ id, nome: Dati.CASE[id].nome, tinta: id, capitoli: GUIDE[id] });
  const di = id => ({ capitoli: GUIDE[id], altri: Object.keys(GUIDE).filter(k => k !== id).map(scheda) });
  const pub = { di, scheda }; if (nodo) module.exports = pub; else radice.Guida = pub;
})(typeof window === 'object' ? window : globalThis);
