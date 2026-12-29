// Le 28 domande in italiano e in inglese. Testi scritti per questo progetto; pesi [G, R, H, S] uguali a data/weights.json (lo controlla test/punteggio.test.mjs).
// Domanda: id, blocco, [italiano, inglese], risposte. Risposta: [italiano, inglese, pesi, sagoma, tavolozza].
(function (radice) {
  const D = (id, blocco, [it, en], risposte, altro) => ({ id, blocco, testo: { it, en }, risposte: risposte.map(([it, en, p, k, c]) => ({ t: { it, en }, p, k, c })), ...altro });
  const DOMANDE = [
    D('dawn-dusk', 'apertura', ['Alba o tramonto?', 'Dawn or dusk?'], [
      ['Alba', 'Dawn', [100, 100, 0, 0], 'alba', 'alba'],
      ['Tramonto', 'Dusk', [0, 0, 100, 100], 'tramonto', 'tramonto']]),
    D('forest-river', 'apertura', ['Foresta o fiume?', 'Forest or river?'], [
      ['Foresta', 'Forest', [100, 100, 0, 0], 'foresta', 'foresta'],
      ['Fiume', 'River', [0, 0, 100, 100], 'fiume', 'cielo']]),
    D('moon-stars', 'apertura', ['Luna o stelle?', 'Moon or stars?'], [
      ['Luna', 'Moon', [0, 100, 0, 100], 'luna', 'argento'],
      ['Stelle', 'Stars', [100, 0, 100, 0], 'stelle', 'indaco']]),

    D('label', 'identita', ['Quale insulto ti farebbe più male?', 'Which word about you would sting the most?'], [
      ['Banale', 'Ordinary', [0, 0, 0, 100], 'pedine', 'argento'],
      ['Ignorante', 'Ignorant', [0, 100, 0, 0], 'librochiuso', 'terra'],
      ['Codardo', 'Cowardly', [100, 0, 0, 0], 'coniglio', 'rosa'],
      ['Egoista', 'Selfish', [0, 0, 100, 0], 'specchio', 'petrolio']]),
    D('legacy', 'identita', ['Quando non ci sarai più, come vorresti che reagisse chi sente il tuo nome?', 'Long after you’re gone, someone hears your name. What would you like them to do?'], [
      ['Con un sorriso e un po’ di nostalgia', 'Smile, and miss me a little', [0, 0, 100, 0], 'sorriso', 'corallo'],
      ['Chiedendo un’altra delle mie avventure', 'Ask to hear another of my adventures', [100, 0, 0, 0], 'veliero', 'menta'],
      ['Con ammirazione per quello che ho fatto', 'Admire me for what I achieved', [0, 100, 0, 0], 'medaglia', 'sabbia'],
      ['Non importa: conta che cosa pensano di me adesso', 'I don’t mind: I care what they think while I’m alive', [0, 0, 0, 100], 'clessidra', 'prugna']]),
    D('legacy-2', 'identita', ['Per che cosa vorresti passare alla storia?', 'What should the history books call you?'], [
      ['Per la saggezza', 'The Wise', [0, 100, 0, 0], 'libro', 'indaco'],
      ['Per la bontà', 'The Good', [0, 0, 100, 0], 'cuore', 'rosa'],
      ['Per la grandezza', 'The Great', [0, 0, 0, 100], 'corona', 'oliva'],
      ['Per l’audacia', 'The Bold', [100, 0, 0, 0], 'spada', 'corallo']]),
    D('potion', 'identita', ['Puoi inventare una pozione infallibile, ma dà una cosa sola. Quale scegli?', 'You can invent a potion that never fails, but it brings only one thing. Which do you choose?'], [
      ['L’amore', 'Love', [0, 0, 100, 0], 'cuore', 'rosa'],
      ['La gloria', 'Glory', [100, 0, 0, 0], 'coppa', 'oro'],
      ['La saggezza', 'Wisdom', [0, 100, 0, 0], 'libro', 'cielo'],
      ['Il potere', 'Power', [0, 0, 0, 100], 'fulmine', 'viola']]),
    D('bush', 'identita', ['Un cespuglio incantato cambia profumo per attirarti. Di che cosa profuma?', 'An enchanted bush changes its scent to lure you in. What does it smell of?'], [
      ['Di camino acceso', 'A crackling log fire', [100, 0, 0, 0], 'fuoco', 'corallo'],
      ['Di mare', 'The sea', [0, 0, 0, 100], 'mare', 'petrolio'],
      ['Di pergamena nuova', 'Fresh parchment', [0, 100, 0, 0], 'pergamena', 'sabbia'],
      ['Di casa', 'Home', [0, 0, 100, 0], 'casa', 'prugna']]),

    D('goblets', 'oggetti', ['Sul tavolo ci sono quattro calici. Quale bevi?', 'Four goblets are waiting on the table. Which one do you drink from?'], [
      ['Quello argenteo, spumoso e scintillante', 'The frothy silver one, which glitters like diamond dust', [0, 100, 0, 0], 'calice1', 'argento'],
      ['Quello viola: sa di cioccolato e prugne', 'The thick purple one, which smells of chocolate and plums', [0, 0, 100, 0], 'calice2', 'viola'],
      ['Quello dorato, che quasi acceca', 'The golden one, almost too bright to look at, which throws spots of light around the room', [100, 0, 0, 0], 'calice3', 'oro'],
      ['Quello nero, con vapori che danno visioni', 'The inky black one, with fumes that bring strange visions', [0, 0, 0, 100], 'calice4', 'nero']]),
    D('instrument', 'oggetti', ['Quale strumento ascolteresti per ore?', 'Which instrument do you most like to hear?'], [
      ['Il violino', 'The violin', [0, 0, 0, 100], 'violino', 'terra'],
      ['La tromba', 'The trumpet', [0, 0, 100, 0], 'tromba', 'sabbia'],
      ['Il pianoforte', 'The piano', [0, 100, 0, 0], 'pianoforte', 'indaco'],
      ['Il tamburo', 'The drum', [100, 0, 0, 0], 'tamburo', 'chiedere']]),
    D('garden', 'oggetti', ['Entri in un giardino incantato. Che cosa vai a vedere subito?', 'You step into an enchanted garden. What do you go and look at first?'], [
      ['L’albero d’argento con le mele d’oro', 'The tree with silver leaves and golden apples', [0, 100, 0, 0], 'melo', 'argento'],
      ['I grossi funghi rossi che chiacchierano', 'The fat red toadstools, which seem to be chatting', [0, 0, 100, 0], 'funghi', 'chiedere'],
      ['La vasca che ribolle e fa luce', 'The bubbling pool, with something glowing deep down', [0, 0, 0, 100], 'vasca', 'petrolio'],
      ['La statua del mago: ti ha fatto l’occhiolino?', 'The statue of an old wizard, who may have just winked', [100, 0, 0, 0], 'busto', 'pietra']]),
    D('boxes', 'oggetti', ['Quattro scatole misteriose. Quale provi ad aprire?', 'Four mysterious boxes. Which one do you try to open?'], [
      ['La scatolina di tartaruga: qualcosa squittisce', 'The small tortoiseshell one: something inside is squeaking', [0, 0, 100, 0], 'scatola1', 'terra'],
      ['Quella nera lucida, con la runa di Merlino', 'The gleaming black one, marked with Merlin’s rune', [0, 0, 0, 100], 'scatola2', 'nero'],
      ['Lo scrigno d’oro: avverte di segreti e tentazioni', 'The golden casket: it warns of secrets and temptation inside', [0, 100, 0, 0], 'scatola3', 'oro'],
      ['Quella di peltro: si apre solo a chi lo merita', 'The plain pewter one: it opens only for the worthy', [100, 0, 0, 0], 'scatola4', 'pietra']]),

    D('troll', 'indole', ['Un troll nello studio! In che ordine salvi la cura per il vaiolo di drago, i vecchi registri e il libro di rune?', 'A troll in the study! In what order do you save the dragon pox cure, the old records and the rune book?'], [
      ['Cura, registri, libro', 'Cure, records, book', [100, 0, 100, 0], 'fiala registri rune', 'menta'],
      ['Registri, libro, cura', 'Records, book, cure', [0, 0, 0, 100], 'registri rune fiala', 'terra'],
      ['Libro, cura, registri', 'Book, cure, records', [0, 100, 0, 0], 'rune fiala registri', 'indaco'],
      ['Cura, libro, registri', 'Cure, book, records', [100, 0, 0, 0], 'fiala rune registri', 'corallo'],
      ['Registri, cura, libro', 'Records, cure, book', [0, 0, 100, 0], 'registri fiala rune', 'sabbia'],
      ['Libro, registri, cura', 'Book, records, cure', [0, 100, 0, 100], 'rune registri fiala', 'prugna']], { veste: 'terne' }),
    D('difficulty', 'indole', ['Che cosa sopporti di meno?', 'Which of these do you find hardest to cope with?'], [
      ['La fame', 'Hunger', [0, 100, 100, 0], 'piatto', 'terra'],
      ['Il freddo', 'Cold', [0, 0, 100, 100], 'neve', 'neve'],
      ['La solitudine', 'Loneliness', [100, 0, 100, 0], 'solo', 'indaco'],
      ['La noia', 'Boredom', [100, 0, 0, 100], 'orologio', 'sabbia'],
      ['L’indifferenza degli altri', 'Being ignored', [0, 100, 0, 100], 'orecchie', 'prugna']]),
    D('vanity', 'indole', ['Come vorresti che ti guardassero gli altri?', 'What would you most like to be?'], [
      ['Con invidia', 'Envied', [0, 100, 0, 100], 'invidia', 'prima'],
      ['Come un esempio', 'Imitated', [0, 100, 0, 0], 'faro', 'cielo'],
      ['Con fiducia', 'Trusted', [100, 0, 100, 0], 'chiave', 'sabbia'],
      ['Con ammirazione', 'Praised', [100, 0, 0, 50], 'medaglia', 'corallo'],
      ['Con affetto', 'Liked', [0, 0, 100, 0], 'cuore', 'rosa'],
      ['Con timore', 'Feared', [0, 0, 0, 100], 'artigli', 'viola']]),

    D('power', 'magia', ['Puoi avere un solo potere. Quale scegli?', 'You can have one power. Which?'], [
      ['Leggere nel pensiero', 'Reading minds', [0, 100, 0, 100], 'mente', 'indaco'],
      ['Diventare invisibile', 'Invisibility', [100, 0, 50, 0], 'mantello', 'argento'],
      ['Avere una forza sovrumana', 'Superhuman strength', [0, 0, 100, 50], 'braccio', 'corallo'],
      ['Parlare con gli animali', 'Talking to animals', [0, 100, 100, 0], 'zampa', 'viale'],
      ['Cambiare il passato', 'Changing the past', [50, 0, 0, 100], 'clessidra', 'sabbia'],
      ['Cambiare aspetto', 'Changing my appearance at will', [50, 100, 0, 0], 'maschera', 'viola']]),
    D('study', 'magia', ['È il tuo primo giorno in una scuola di magia. Che cosa non vedi l’ora di fare?', 'It’s your first day at a school of magic. What can’t you wait to learn?'], [
      ['Sparire e riapparire altrove', 'Apparating: vanish here, reappear there', [100, 0, 0, 100], 'sparizione', 'prugna'],
      ['Trasformare una cosa in un’altra', 'Transfiguration: turn one thing into another', [0, 100, 0, 0], 'tazza', 'menta'],
      ['Volare su una scopa', 'Flying on a broomstick', [100, 0, 100, 0], 'scopa', 'cielo'],
      ['Lanciare fatture e malefici', 'Hexes and jinxes', [0, 0, 0, 100], 'bacchetta', 'nero'],
      ['Conoscere creature magiche', 'Making friends with magical creatures', [0, 0, 100, 0], 'uovo', 'oliva'],
      ['Scoprire i segreti del castello', 'The castle’s secrets', [100, 0, 0, 0], 'castello', 'terra'],
      ['Imparare ogni tipo di magia', 'Every kind of magic there is', [0, 100, 0, 0], 'libro', 'verita']]),
    D('study-2', 'magia', ['Quale creatura ti interesserebbe studiare di più?', 'Which creature would you be most curious to study?'], [
      ['I centauri', 'Centaurs', [100, 100, 0, 0], 'centauro', 'foresta'],
      ['I goblin', 'Goblins', [0, 100, 0, 50], 'goblin', 'sabbia'],
      ['Le sirene', 'Merpeople', [0, 0, 100, 100], 'sirena', 'petrolio'],
      ['I fantasmi', 'Ghosts', [100, 100, 0, 0], 'fantasma', 'neve'],
      ['I vampiri', 'Vampires', [0, 0, 0, 100], 'vampiro', 'chiedere'],
      ['I lupi mannari', 'Werewolves', [100, 0, 100, 0], 'lupomannaro', 'notte'],
      ['I troll', 'Trolls', [0, 0, 100, 100], 'troll', 'oliva']]),

    D('bridge', 'dilemmi', ['Arrivi a un ponte con due amici. Il troll di guardia vi fa passare tutti, ma prima uno di voi deve battersi con lui. Che fai?', 'You and two friends reach a bridge. The troll on guard will let you all cross, but one of you has to fight it first. What do you do?'], [
      ['Lo confondo, così non combatte nessuno', 'Try to confuse it, so we all cross without a fight', [0, 100, 0, 0], 'spirale', 'cielo'],
      ['Propongo di tirare a sorte', 'Suggest we draw lots to see who fights', [0, 0, 100, 0], 'dado', 'sabbia'],
      ['Lo attacchiamo in tre, a sorpresa', 'Suggest all three of us fight, and not tell the troll', [0, 0, 0, 100], 'terzetto', 'prugna'],
      ['Mi faccio avanti io', 'Offer to fight it myself', [100, 0, 0, 0], 'mano', 'corallo']]),
    D('cheat', 'dilemmi', ['Un compagno ha barato all’esame e ti ha soffiato il primo posto. Il professore ha un sospetto e chiede a te. Che fai?', 'A classmate cheated in an exam and beat you to first place. The teacher suspects it and asks you. What do you do?'], [
      ['Fingo di non saperlo e spero che parli qualcun altro', 'Lie: I say I don’t know, and hope someone else speaks up', [0, 0, 100, 0], 'zitto', 'tacere'],
      ['«Lo chieda a lui.» E a lui: o confessi, o parlo io', 'Say “ask them”, then warn my classmate: own up, or I’ll tell', [100, 0, 0, 0], 'fumetto', 'chiedere'],
      ['Dico la verità: chi bara va scoperto', 'Tell the truth: cheats deserve to be caught', [0, 100, 0, 0], 'bilancia', 'verita'],
      ['Se l’avessi saputo, l’avrei detto prima dell’esame', 'If I’d known, I’d have reported it before the exam began', [0, 0, 0, 100], 'campana', 'prima']]),
    D('muggle', 'dilemmi', ['Un Babbano ti ferma: è convinto che tu sappia fare magie. Che cosa gli rispondi?', 'A Muggle comes up to you, certain that you’re a witch or wizard. What do you say?'], [
      ['«E che cosa te lo fa pensare?»', '“And what makes you think that?”', [0, 100, 0, 0], 'sopracciglio', 'indaco'],
      ['«Certo. Vuoi una fattura in omaggio?»', '“I am. Care for a jinx, on the house?”', [0, 0, 0, 100], 'regalo', 'prima'],
      ['«Esatto.» E me ne vado, lasciandogli il dubbio che scherzassi', '“Quite right.” Then I walk off, leaving them to wonder if I was joking', [100, 0, 0, 0], 'porta', 'corallo'],
      ['«Adesso mi preoccupi. Chiamo un medico?»', '“Now I’m worried about you. Shall I call a doctor?”', [0, 0, 100, 0], 'malato', 'neve']]),
    D('nightmare', 'dilemmi', ['Quale incubo ti farebbe più paura?', 'Which nightmare would scare you most?'], [
      ['Sono su in alto, senza un solo appiglio', 'I’m somewhere terribly high, with nothing to hold on to', [0, 100, 0, 0], 'torre', 'cielo'],
      ['Sono al buio, sotto chiave, e c’è un occhio alla serratura', 'I’m locked in a dark room, and there’s an eye at the keyhole', [100, 0, 0, 0], 'serratura', 'viola'],
      ['Amici e parenti non sanno più chi sono', 'I wake up, and my friends and family don’t know who I am', [0, 0, 100, 0], 'senzavolto', 'pietra'],
      ['Ho una voce ridicola, e ridono tutti', 'I can only speak in a silly voice, and everyone laughs at me', [0, 0, 0, 100], 'urlo', 'rosa']]),
    D('road', 'dilemmi', ['Hai davanti quattro strade. Quale ti attira di più?', 'Four roads lie ahead of you. Which one tempts you most?'], [
      ['Il viale erboso, in pieno sole', 'The wide, grassy lane in full sun', [0, 0, 100, 0], 'viale', 'viale'],
      ['Il vicolo buio e stretto, con le lanterne', 'The dark, narrow alley lit by lanterns', [0, 0, 0, 100], 'lanterna', 'vicolo'],
      ['Il sentiero tutto curve nel bosco', 'The winding woodland path, deep in fallen leaves', [100, 0, 0, 0], 'sentiero', 'bosco'],
      ['La via di ciottoli fra i palazzi antichi', 'The cobbled street between ancient buildings', [0, 100, 0, 0], 'palazzi', 'pietra']]),
    D('street', 'dilemmi', ['È notte, torni a casa e in giro non c’è nessuno. Senti uno strano grido: sembra magico. Che fai?', 'You’re walking home alone at night when you hear a strange cry. It sounds magical. What do you do?'], [
      ['Proseguo a occhi aperti, la mano sulla bacchetta', 'Walk on with care, eyes open, one hand on my hidden wand', [0, 0, 100, 0], 'tasca', 'tacere'],
      ['Tiro fuori la bacchetta e vado a vedere', 'Draw my wand and go looking for whatever made it', [100, 0, 0, 0], 'bacchetta', 'corallo'],
      ['Tiro fuori la bacchetta e non mi muovo da lì', 'Draw my wand and refuse to budge', [0, 0, 0, 100], 'scudo', 'prima'],
      ['Vado nell’ombra e ripasso gli incantesimi', 'Step back into the shadows and run through my best spells', [0, 100, 0, 0], 'mantello', 'notte']]),

    // L'animale si sceglie in due tocchi: prima la specie, poi quale. I pesi restano quelli delle 15 risposte.
    D('pet', 'animale', ['Quale animale porti con te a scuola?', 'Which pet comes to school with you?'], [
      ['Tigrato', 'Tabby', [50, 0, 0, 50], 'tigrato', 'sabbia'],
      ['Siamese', 'Siamese', [25, 0, 0, 100], 'siamese', 'terra'],
      ['Rosso', 'Ginger', [25, 0, 0, 100], 'rosso', 'corallo'],
      ['Nero', 'Black', [25, 0, 0, 100], 'nero', 'nero'],
      ['Bianco', 'White', [25, 0, 0, 100], 'bianco', 'latte'],
      ['Allocco', 'Tawny owl', [25, 100, 0, 0], 'allocco', 'terra'],
      ['Assiolo', 'Screech owl', [25, 100, 0, 0], 'assiolo', 'pietra'],
      ['Gufo bruno', 'Brown owl', [25, 100, 0, 0], 'gufo-bruno', 'ebano'],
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
      ['Nero', 'Black', [100, 0, 0, 100], 'pieno', 'inchiostro'],
      ['Bianco', 'White', [0, 100, 100, 0], 'vuoto', 'latte']]),
    D('heads-tails', 'chiusura', ['Testa o croce?', 'Heads or tails?'], [
      ['Testa', 'Heads', [0, 100, 100, 0], 'testa', 'sabbia'],
      ['Croce', 'Tails', [100, 0, 0, 100], 'crocemoneta', 'prugna']]),
    D('left-right', 'chiusura', ['Sinistra o destra?', 'Left or right?'], [
      ['Sinistra', 'Left', [0, 100, 0, 100], 'sinistra', 'petrolio'],
      ['Destra', 'Right', [100, 0, 100, 0], 'destra', 'corallo']]),
  ];
  const CASE = {
    G: { nome: { it: 'Grifondoro', en: 'Gryffindor' }, frase: { it: 'Quando nessuno osa bussare, bussi tu. A che cosa dire ci pensi dopo.', en: 'When nobody else dares to knock, you do, and you work out what to say afterwards.' } },
    R: { nome: { it: 'Corvonero', en: 'Ravenclaw' }, frase: { it: 'Vuoi sapere come funzionano le cose, e ogni buona risposta ti fa venire altre tre domande.', en: 'You want to know how things work, and one good answer gives you three more questions.' } },
    H: { nome: { it: 'Tassofrasso', en: 'Hufflepuff' }, frase: { it: 'Mantieni la parola, fai la tua parte e resti a dare una mano quando gli altri sono già a casa.', en: 'You keep your word, do your share and stay to help when everyone else has gone home.' } },
    S: { nome: { it: 'Serpeverde', en: 'Slytherin' }, frase: { it: 'Sai che cosa vuoi, ragioni tre mosse avanti e ti prendi cura dei tuoi.', en: 'You know what you want, you plan three moves ahead and you look after your own people.' } },
  };
  const pub = { DOMANDE, CASE }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Dati = pub;
})(typeof window === 'object' ? window : globalThis);
