// Le 28 domande in italiano e in inglese. Testi scritti per questo progetto; pesi [G, R, H, S] uguali a data/weights.json (lo controlla test/punteggio.test.mjs).
// Domanda: id, blocco, [italiano, inglese], risposte. Risposta: [italiano, inglese, pesi, sagoma, tavolozza].
(function (radice) {
  const D = (id, blocco, [it, en], risposte, altro) => ({ id, blocco, testo: { it, en }, risposte: risposte.map(([it, en, p, k, c]) => ({ t: { it, en }, p, k, c })), ...altro });
  const DOMANDE = [
    D('dawn-dusk', 'apertura', ['Quale ora ti somiglia di più?', 'Dawn or dusk?'], [
      ['L’alba', 'Dawn', [100, 100, 0, 0], 'alba', 'alba'],
      ['Il tramonto', 'Dusk', [0, 0, 100, 100], 'tramonto', 'tramonto']]),
    D('forest-river', 'apertura', ['Dove andresti a perderti?', 'Forest or river?'], [
      ['Nella foresta', 'Forest', [100, 100, 0, 0], 'foresta', 'bosco'],
      ['Lungo il fiume', 'River', [0, 0, 100, 100], 'fiume', 'cielo']]),
    D('moon-stars', 'apertura', ['È notte e alzi gli occhi. Che cosa cerchi?', 'Moon or stars?'], [
      ['La luna', 'Moon', [0, 100, 0, 100], 'luna', 'argento'],
      ['Le stelle', 'Stars', [100, 0, 100, 0], 'stelle', 'indaco']]),

    D('label', 'identita', ['Quale parola, detta di te, brucerebbe di più?', 'Which word about you would sting the most?'], [
      ['Banale', 'Ordinary', [0, 0, 0, 100], 'pedine', 'argento'],
      ['Ignorante', 'Ignorant', [0, 100, 0, 0], 'librochiuso', 'terra'],
      ['Vile', 'Cowardly', [100, 0, 0, 0], 'piuma', 'rosa'],
      ['Egoista', 'Selfish', [0, 0, 100, 0], 'specchio', 'petrolio']]),
    D('legacy', 'identita', ['Fra cent’anni qualcuno sente il tuo nome. Come vorresti che reagisse?', 'A hundred years from now, someone hears your name. How would you like them to react?'], [
      ['Con un sorriso e un po’ di nostalgia', 'With a smile, missing me a little', [0, 0, 100, 0], 'sorriso', 'corallo'],
      ['Chiedendo un’altra delle mie avventure', 'By asking for another of my adventures', [100, 0, 0, 0], 'veliero', 'menta'],
      ['Con ammirazione per quello che ho fatto', 'With admiration for what I achieved', [0, 100, 0, 0], 'medaglia', 'sabbia'],
      ['Poco importa: conta che cosa pensano di me adesso', 'Never mind them: what counts is what people think of me now', [0, 0, 0, 100], 'clessidra', 'prugna']]),
    D('legacy-2', 'identita', ['Per che cosa vorresti passare alla storia?', 'In the history books, what goes after your name?'], [
      ['Per la saggezza', 'The Wise', [0, 100, 0, 0], 'libro', 'indaco'],
      ['Per la bontà', 'The Good', [0, 0, 100, 0], 'cuore', 'rosa'],
      ['Per la grandezza', 'The Great', [0, 0, 0, 100], 'corona', 'oliva'],
      ['Per l’audacia', 'The Bold', [100, 0, 0, 0], 'spada', 'corallo']]),
    D('potion', 'identita', ['Inventi una pozione infallibile, ma può darti una cosa sola. Quale?', 'You invent a potion that never fails, but it can bring you only one thing. Which?'], [
      ['L’amore', 'Love', [0, 0, 100, 0], 'cuore', 'rosa'],
      ['La gloria', 'Glory', [100, 0, 0, 0], 'coppa', 'oro'],
      ['La saggezza', 'Wisdom', [0, 100, 0, 0], 'libro', 'cielo'],
      ['Il potere', 'Power', [0, 0, 0, 100], 'fulmine', 'viola']]),
    D('bush', 'identita', ['Un cespuglio incantato cambia profumo per attirarti. Di che cosa profuma?', 'An enchanted bush changes its scent to lure you in. What does it smell of?'], [
      ['Di legna che arde', 'A crackling log fire', [100, 0, 0, 0], 'fuoco', 'corallo'],
      ['Di mare', 'The sea', [0, 0, 0, 100], 'mare', 'petrolio'],
      ['Di pergamena nuova', 'Fresh parchment', [0, 100, 0, 0], 'pergamena', 'sabbia'],
      ['Di casa', 'Home', [0, 0, 100, 0], 'casa', 'prugna']]),

    D('goblets', 'oggetti', ['Quattro calici ti aspettano sul tavolo. Quale scegli?', 'Four goblets are waiting on the table. Which one do you drink from?'], [
      ['Quello argenteo, che frizza e scintilla', 'The silver one, fizzing and sparkling', [0, 100, 0, 0], 'calice1', 'argento'],
      ['Quello viola, denso, che profuma di dolci', 'The purple one, thick and sweet-smelling', [0, 0, 100, 0], 'calice2', 'viola'],
      ['Quello dorato, che quasi acceca', 'The golden one, almost too bright to look at', [100, 0, 0, 0], 'calice3', 'oro'],
      ['Quello nero, con i vapori che danno visioni', 'The black one, with fumes that bring visions', [0, 0, 0, 100], 'calice4', 'nero']]),
    D('instrument', 'oggetti', ['Quale strumento ti incanta?', 'Which instrument enchants you?'], [
      ['Il violino', 'The violin', [0, 0, 0, 100], 'violino', 'terra'],
      ['La tromba', 'The trumpet', [0, 0, 100, 0], 'tromba', 'sabbia'],
      ['Il pianoforte', 'The piano', [0, 100, 0, 0], 'pianoforte', 'indaco'],
      ['Il tamburo', 'The drum', [100, 0, 0, 0], 'tamburo', 'chiedere']]),
    D('garden', 'oggetti', ['Entri in un giardino incantato. Che cosa vai a vedere per prima?', 'You step into an enchanted garden. What do you go and look at first?'], [
      ['L’albero d’argento con le mele d’oro', 'The silver tree with the golden apples', [0, 100, 0, 0], 'melo', 'argento'],
      ['I funghi rossi, che stanno chiacchierando', 'The red toadstools, deep in conversation', [0, 0, 100, 0], 'funghi', 'corallo'],
      ['La vasca, dove si muove una luce', 'The pool, where a light is moving', [0, 0, 0, 100], 'vasca', 'petrolio'],
      ['La statua del vecchio mago, che fa l’occhiolino', 'The statue of the old wizard, who seems to wink', [100, 0, 0, 0], 'busto', 'oliva']]),
    D('boxes', 'oggetti', ['Quattro scatole chiuse. Quale provi ad aprire?', 'Four closed boxes. Which one do you try to open?'], [
      ['Quella di tartaruga: dentro, qualcosa squittisce', 'The tortoiseshell one: something inside is squeaking', [0, 0, 100, 0], 'scatola1', 'terra'],
      ['Quella nera, con la runa di un grande mago', 'The black one, marked with a great wizard’s rune', [0, 0, 0, 100], 'scatola2', 'nero'],
      ['Lo scrigno d’oro, che promette segreti e tentazioni', 'The golden casket, promising secrets and temptation', [0, 100, 0, 0], 'scatola3', 'oro'],
      ['Quella di peltro: si apre solo a chi lo merita', 'The pewter one: it opens only for the worthy', [100, 0, 0, 0], 'scatola4', 'pietra']]),

    D('troll', 'indole', ['Un troll devasta lo studio del preside. In che ordine salvi la cura, i registri e il libro di rune?', 'A troll is wrecking the study. In what order do you save the cure, the records and the book of runes?'], [
      ['Cura, registri, libro', 'Cure, records, book', [100, 0, 100, 0], 'fiala registri rune', 'menta'],
      ['Registri, libro, cura', 'Records, book, cure', [0, 0, 0, 100], 'registri rune fiala', 'terra'],
      ['Libro, cura, registri', 'Book, cure, records', [0, 100, 0, 0], 'rune fiala registri', 'indaco'],
      ['Cura, libro, registri', 'Cure, book, records', [100, 0, 0, 0], 'fiala rune registri', 'corallo'],
      ['Registri, cura, libro', 'Records, cure, book', [0, 0, 100, 0], 'registri fiala rune', 'sabbia'],
      ['Libro, registri, cura', 'Book, records, cure', [0, 100, 0, 100], 'rune registri fiala', 'prugna']], { veste: 'terne' }),
    D('difficulty', 'indole', ['Che cosa sopporti di meno?', 'What do you find hardest to bear?'], [
      ['La fame', 'Hunger', [0, 100, 100, 0], 'piatto', 'terra'],
      ['Il freddo', 'Cold', [0, 0, 100, 100], 'neve', 'cielo'],
      ['La solitudine', 'Loneliness', [100, 0, 100, 0], 'solo', 'indaco'],
      ['La noia', 'Boredom', [100, 0, 0, 100], 'orologio', 'sabbia'],
      ['L’indifferenza degli altri', 'Being ignored', [0, 100, 0, 100], 'cieco', 'prugna']]),
    D('vanity', 'indole', ['Come vorresti che ti guardassero gli altri?', 'Which would you rather be?'], [
      ['Con invidia', 'Envied', [0, 100, 0, 100], 'occhio', 'prima'],
      ['Come un esempio', 'Imitated', [0, 100, 0, 0], 'faro', 'cielo'],
      ['Con fiducia', 'Trusted', [100, 0, 100, 0], 'chiave', 'sabbia'],
      ['Con ammirazione', 'Praised', [100, 0, 0, 50], 'medaglia', 'corallo'],
      ['Con affetto', 'Liked', [0, 0, 100, 0], 'cuore', 'rosa'],
      ['Con timore', 'Feared', [0, 0, 0, 100], 'artigli', 'viola']]),

    D('power', 'magia', ['Puoi avere un solo potere. Quale?', 'You can have one power. Which?'], [
      ['Leggere nel pensiero', 'Reading minds', [0, 100, 0, 100], 'mente', 'indaco'],
      ['Diventare invisibile', 'Becoming invisible', [100, 0, 50, 0], 'mantello', 'argento'],
      ['Avere una forza sovrumana', 'Having superhuman strength', [0, 0, 100, 50], 'pesi', 'corallo'],
      ['Parlare con gli animali', 'Talking to animals', [0, 100, 100, 0], 'zampa', 'viale'],
      ['Cambiare il passato', 'Changing the past', [50, 0, 0, 100], 'clessidra', 'sabbia'],
      ['Cambiare aspetto', 'Changing how I look', [50, 100, 0, 0], 'maschera', 'viola']]),
    D('study', 'magia', ['A scuola di magia, che cosa non vedi l’ora di fare?', 'At a school of magic, what can’t you wait to do?'], [
      ['Sparire e riapparire altrove', 'Vanish here and appear there', [100, 0, 0, 100], 'spirale', 'prugna'],
      ['Trasformare una cosa in un’altra', 'Turn one thing into another', [0, 100, 0, 0], 'scambio', 'menta'],
      ['Volare su una scopa', 'Fly on a broomstick', [100, 0, 100, 0], 'scopa', 'cielo'],
      ['Lanciare fatture e malefici', 'Cast hexes and jinxes', [0, 0, 0, 100], 'bacchetta', 'nero'],
      ['Curare le creature magiche', 'Care for magical creatures', [0, 0, 100, 0], 'uovo', 'oliva'],
      ['Scoprire i segreti del castello', 'Uncover the castle’s secrets', [100, 0, 0, 0], 'castello', 'terra'],
      ['Imparare tutto il possibile', 'Learn everything I can', [0, 100, 0, 0], 'libro', 'verita']]),
    D('study-2', 'magia', ['Quali creature vorresti studiare?', 'Which creatures would you like to study?'], [
      ['I centauri', 'Centaurs', [100, 100, 0, 0], 'arcofreccia', 'bosco'],
      ['I goblin', 'Goblins', [0, 100, 0, 50], 'moneta', 'sabbia'],
      ['Le sirene', 'Merpeople', [0, 0, 100, 100], 'sirena', 'petrolio'],
      ['I fantasmi', 'Ghosts', [100, 100, 0, 0], 'fantasma', 'neve'],
      ['I vampiri', 'Vampires', [0, 0, 0, 100], 'pipistrello', 'chiedere'],
      ['I lupi mannari', 'Werewolves', [100, 0, 100, 0], 'lupo', 'notte'],
      ['I troll', 'Trolls', [0, 0, 100, 100], 'clava', 'oliva']]),

    D('bridge', 'dilemmi', ['Un troll sbarra il ponte: si passa solo se uno di voi tre lo affronta. Che fai?', 'A troll blocks the bridge: you may cross only if one of you three fights it. What do you do?'], [
      ['Provo a confonderlo, così passiamo tutti', 'Try to confuse it, so we all get across', [0, 100, 0, 0], 'spirale', 'cielo'],
      ['Propongo di tirare a sorte', 'Suggest we draw lots', [0, 0, 100, 0], 'dado', 'sabbia'],
      ['Lo attacchiamo in tre, a sorpresa', 'All three of us attack, by surprise', [0, 0, 0, 100], 'pedine', 'prugna'],
      ['Mi faccio avanti io', 'Step forward myself', [100, 0, 0, 0], 'mano', 'corallo']]),
    D('cheat', 'dilemmi', ['Un compagno ti ha battuto barando. Il professore ha un sospetto e chiede a te: che fai?', 'A classmate beat you by cheating. The professor has a suspicion and asks you: what do you do?'], [
      ['Dico che non ne so nulla, e spero che lo scopra da sé', 'Say I know nothing, and hope the truth comes out', [0, 0, 100, 0], 'lucchetto', 'tacere'],
      ['Dico di chiedere al mio compagno. Se mente, parlo io', 'Send him to my classmate. If they lie, I’ll speak up', [100, 0, 0, 0], 'fumetto', 'chiedere'],
      ['Dico la verità: chi bara se lo merita', 'Tell the truth: cheats have it coming', [0, 100, 0, 0], 'bilancia', 'verita'],
      ['Non serve chiedere: l’avrei detto già prima dell’esame', 'I wouldn’t have waited: I’d have said so before the exam', [0, 0, 0, 100], 'campana', 'prima']]),
    D('muggle', 'dilemmi', ['Un Babbano ti ferma: è sicuro che tu faccia magie. Che cosa gli rispondi?', 'A Muggle stops you, certain that you can do magic. What do you say?'], [
      ['«E che cosa te lo fa pensare?»', '“And what makes you think that?”', [0, 100, 0, 0], 'domanda', 'indaco'],
      ['«Certo. Vuoi una fattura in omaggio?»', '“Of course. Care for a jinx, on the house?”', [0, 0, 0, 100], 'bacchetta', 'prima'],
      ['«Esatto.» E me ne vado, lasciandolo nel dubbio', '“True.” And I walk off, leaving him to wonder', [100, 0, 0, 0], 'porta', 'corallo'],
      ['«Non hai una bella cera. Chiamo un medico?»', '“You don’t look well. Shall I call a doctor?”', [0, 0, 100, 0], 'croce', 'neve']]),
    D('nightmare', 'dilemmi', ['Quale incubo ti sveglia di colpo?', 'Which nightmare wakes you with a start?'], [
      ['Sono in cima a un abisso, senza appigli', 'I’m at a dizzying height, with nothing to hold on to', [0, 100, 0, 0], 'torre', 'cielo'],
      ['Sono al buio, sotto chiave, e un occhio mi spia dalla serratura', 'I’m locked in the dark, and there’s an eye at the keyhole', [100, 0, 0, 0], 'serratura', 'viola'],
      ['Nessuno, nemmeno chi amo, mi riconosce più', 'No one, not even those I love, knows who I am', [0, 0, 100, 0], 'senzavolto', 'pietra'],
      ['Mi esce una voce ridicola, e tutti ridono', 'My voice comes out silly, and everyone laughs', [0, 0, 0, 100], 'urlo', 'rosa']]),
    D('road', 'dilemmi', ['Davanti a te si aprono quattro strade. Quale ti chiama?', 'Four roads open before you. Which one calls you?'], [
      ['Il viale erboso, in pieno sole', 'The grassy lane, full of sunlight', [0, 0, 100, 0], 'sole', 'viale'],
      ['Il vicolo stretto, al lume delle lanterne', 'The narrow alley, lit by lanterns', [0, 0, 0, 100], 'lanterna', 'vicolo'],
      ['Il sentiero che si perde nel bosco', 'The path that loses itself in the woods', [100, 0, 0, 0], 'foresta', 'bosco'],
      ['La via di ciottoli fra i palazzi antichi', 'The cobbled street between ancient buildings', [0, 100, 0, 0], 'palazzi', 'pietra']]),
    D('street', 'dilemmi', ['È notte, sei in strada e senti uno strano grido: sembra magico. Che fai?', 'Late at night, in the street, you hear a strange cry that must be magical. What do you do?'], [
      ['Proseguo con cautela, la mano sulla bacchetta in tasca', 'Go on carefully, one hand on the wand in my pocket', [0, 0, 100, 0], 'orme', 'tacere'],
      ['Estraggo la bacchetta e cerco da dove viene', 'Draw my wand and look for where it came from', [100, 0, 0, 0], 'bacchetta', 'corallo'],
      ['Estraggo la bacchetta e non arretro di un passo', 'Draw my wand and stand my ground', [0, 0, 0, 100], 'scudo', 'prima'],
      ['Resto nell’ombra e ripasso gli incantesimi', 'Stay in the shadows and go over my spells', [0, 100, 0, 0], 'mantello', 'notte']]),

    // L'animale si sceglie in due tocchi: prima la specie, poi quale. I pesi restano quelli delle 15 risposte.
    D('pet', 'animale', ['Chi porti con te a scuola?', 'Who comes to school with you?'], [
      ['Tigrato', 'Tabby', [50, 0, 0, 50], 'tigrato', 'sabbia'],
      ['Siamese', 'Siamese', [25, 0, 0, 100], 'siamese', 'terra'],
      ['Rosso', 'Ginger', [25, 0, 0, 100], 'rosso', 'corallo'],
      ['Nero', 'Black', [25, 0, 0, 100], 'nero', 'nero'],
      ['Bianco', 'White', [25, 0, 0, 100], 'bianco', 'neve'],
      ['Allocco', 'Tawny owl', [25, 100, 0, 0], 'allocco', 'terra'],
      ['Assiolo', 'Screech owl', [25, 100, 0, 0], 'assiolo', 'pietra'],
      ['Gufo bruno', 'Brown owl', [25, 100, 0, 0], 'gufo-bruno', 'tacere'],
      ['Civetta delle nevi', 'Snowy owl', [25, 50, 50, 0], 'civetta-nevi', 'neve'],
      ['Barbagianni', 'Barn owl', [25, 100, 0, 0], 'barbagianni', 'sabbia'],
      ['Rospo comune', 'Common toad', [25, 0, 100, 0], 'rospo-comune', 'oliva'],
      ['Rospo calamita', 'Natterjack toad', [25, 0, 100, 0], 'calamita', 'viale'],
      ['Rospo drago', 'Dragon toad', [50, 0, 50, 0], 'rospo-drago', 'corallo'],
      ['Rospo arlecchino', 'Harlequin toad', [25, 0, 100, 0], 'arlecchino', 'viola'],
      ['Raganella a tre dita', 'Three-toed tree toad', [25, 50, 50, 0], 'raganella', 'menta']], {
      specie: [
        { t: { it: 'Un gatto', en: 'A cat' }, k: 'gatto', c: 'prugna', da: 0, chiedi: { it: 'Quale gatto?', en: 'Which cat?' } },
        { t: { it: 'Un gufo', en: 'An owl' }, k: 'gufo', c: 'cielo', da: 5, chiedi: { it: 'Quale gufo?', en: 'Which owl?' } },
        { t: { it: 'Un rospo', en: 'A toad' }, k: 'rospo', c: 'viale', da: 10, chiedi: { it: 'Quale rospo?', en: 'Which toad?' } }] }),

    D('black-white', 'chiusura', ['Nero o bianco?', 'Black or white?'], [
      ['Nero', 'Black', [100, 0, 0, 100], 'pieno', 'nero'],
      ['Bianco', 'White', [0, 100, 100, 0], 'vuoto', 'neve']]),
    D('heads-tails', 'chiusura', ['Testa o croce?', 'Heads or tails?'], [
      ['Testa', 'Heads', [0, 100, 100, 0], 'testa', 'sabbia'],
      ['Croce', 'Tails', [100, 0, 0, 100], 'crocemoneta', 'prugna']]),
    D('left-right', 'chiusura', ['Sinistra o destra?', 'Left or right?'], [
      ['Sinistra', 'Left', [0, 100, 0, 100], 'sinistra', 'petrolio'],
      ['Destra', 'Right', [100, 0, 100, 0], 'destra', 'corallo']]),
  ];
  const CASE = {
    G: { nome: { it: 'Grifondoro', en: 'Gryffindor' }, frase: { it: 'La tua ombra non arretra. Quando la porta è chiusa e nessuno si muove, qualcuno deve pur bussare: di solito sei tu.', en: 'Your shadow does not step back. When the door is shut and nobody moves, someone has to knock: it is usually you.' } },
    R: { nome: { it: 'Corvonero', en: 'Ravenclaw' }, frase: { it: 'La tua ombra guarda dall’alto. Dove gli altri vedono una risposta, tu trovi una domanda più bella.', en: 'Your shadow looks down from above. Where others see an answer, you find a better question.' } },
    H: { nome: { it: 'Tassorosso', en: 'Hufflepuff' }, frase: { it: 'La tua ombra tiene caldo. Resti quando la festa finisce, e chi ti sta accanto lo sa.', en: 'Your shadow keeps others warm. You stay when the party is over, and those beside you know it.' } },
    S: { nome: { it: 'Serpeverde', en: 'Slytherin' }, frase: { it: 'La tua ombra sa aspettare. Vedi la strada prima che ci sia, e poi la percorri senza far rumore.', en: 'Your shadow knows how to wait. You see the road before it exists, then walk it without a sound.' } },
  };
  const pub = { DOMANDE, CASE }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Dati = pub;
})(typeof window === 'object' ? window : globalThis);
