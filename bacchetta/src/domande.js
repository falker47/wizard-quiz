// Le 7 domande della bacchetta e i nomi dei risultati, in italiano e in inglese. L'ordine è quello di data/tabelle.json (lo controlla test/bacchetta.test.mjs).
// Domanda: id, [italiano, inglese], risposte. Risposta: [italiano, inglese, sagoma, tavolozza].
(function (radice) {
  const D = (id, [it, en], risposte) => ({ id, testo: { it, en }, risposte: risposte.map(([it, en, k, c]) => ({ t: { it, en }, k, c })) });
  const DOMANDE = [
    D('height', ['Che statura hai per la tua età?', 'How tall are you for your age?'], [
      ['Media', 'Average', 'statura1', 'sabbia'],
      ['Bassa', 'Short', 'statura0', 'menta'],
      ['Alta', 'Tall', 'statura2', 'prugna']]),
    D('eyes', ['Di che colore hai gli occhi?', 'What colour are your eyes?'], [
      ['Neri o castano scuro', 'Dark brown or black', 'occhio0', 'ebano'],
      ['Castani', 'Brown', 'occhio1', 'terra'],
      ['Nocciola', 'Hazel', 'occhio2', 'tacere'],
      ['Azzurri', 'Blue', 'occhio3', 'cielo'],
      ['Grigio-azzurri', 'Blue-grey', 'occhio4', 'argento'],
      ['Verde-azzurri', 'Blue-green', 'occhio5', 'petrolio'],
      ['Verdi', 'Green', 'occhio6', 'foresta'],
      ['Grigi', 'Grey', 'occhio7', 'cenere'],
      ['Un altro colore', 'Another colour', 'occhio8', 'viola']]),
    D('birth', ['Il tuo compleanno cade in un giorno pari o dispari?', 'Were you born on an even or an odd day of the month?'], [
      ['Pari', 'Even', 'pari', 'indaco'],
      ['Dispari', 'Odd', 'dispari', 'corallo']]),
    D('pride', ['Qual è la tua qualità migliore?', 'Which of your qualities are you proudest of?'], [
      ['Gentilezza', 'Kindness', 'cuore', 'rosa'],
      ['Ottimismo', 'Optimism', 'sole', 'oro'],
      ['Determinazione', 'Determination', 'bersaglio', 'corallo'],
      ['Resilienza', 'Resilience', 'scudo', 'oliva'],
      ['Immaginazione', 'Imagination', 'nave-nuvole', 'menta'],
      ['Intelligenza', 'Intelligence', 'mente', 'indaco'],
      ['Originalità', 'Originality', 'piumapavone', 'viola']]),
    D('road', ['Arrivi a un incrocio e non c’è nessuno. Da che parte vai?', 'You’re alone at a crossroads. Which way do you go?'], [
      ['A sinistra, verso il mare', 'Left, towards the sea', 'mare', 'petrolio'],
      ['Dritto, verso la foresta', 'Straight on, towards the forest', 'foresta', 'foresta'],
      ['A destra, verso il castello', 'Right, towards the castle', 'castello', 'prugna']]),
    D('fear', ['Che cosa ti fa più paura?', 'Which of these frightens you most?'], [
      ['Il fuoco', 'Fire', 'fuoco', 'corallo'],
      ['Il buio', 'Darkness', 'buio', 'notte'],
      ['La solitudine', 'Isolation', 'solo', 'pietra'],
      ['Gli spazi stretti', 'Small spaces', 'stretto', 'terra'],
      ['L’altezza', 'Heights', 'torre', 'cielo']]),
    D('artefact', ['Apri un baule pieno di oggetti magici. Quale prendi?', 'You open a chest full of magical objects. Which one do you take?'], [
      ['Lo specchio decorato', 'The ornate mirror', 'specchio', 'argento'],
      ['La bottiglia impolverata', 'The dusty bottle', 'bottiglia', 'oliva'],
      ['La chiave d’oro', 'The golden key', 'chiave', 'oro'],
      ['Il pugnale d’argento', 'The silver dagger', 'pugnale', 'argento'],
      ['La pergamena arrotolata', 'The bound scroll', 'rotolo', 'sabbia'],
      ['Il gioiello scintillante', 'The glittering jewel', 'gemma', 'viola'],
      ['Il guanto nero', 'The black glove', 'guanto', 'nero']]),
  ];

  // Legni: nome italiano e colore della bacchetta.
  const LEGNI = {
    'Silver Lime': ['Tiglio argentato', 'chiaro'], Rowan: ['Sorbo', 'chiaro'], Vine: ['Vite', 'chiaro'], Laurel: ['Alloro', 'chiaro'], Spruce: ['Abete rosso', 'giallo'], Hornbeam: ['Carpino', 'giallo'], Beech: ['Faggio', 'chiaro'], Ebony: ['Ebano', 'nero'], Aspen: ['Pioppo tremulo', 'bianco'],
    Larch: ['Larice', 'giallo'], Apple: ['Melo', 'chiaro'], Pine: ['Pino', 'giallo'], Sycamore: ['Sicomoro', 'bianco'], 'English Oak': ['Quercia inglese', 'chiaro'], Alder: ['Ontano', 'chiaro'], Ash: ['Frassino', 'chiaro'], Hazel: ['Nocciolo', 'chiaro'], 'Black Walnut': ['Noce nero', 'scuro'],
    Acacia: ['Acacia', 'chiaro'], Cedar: ['Cedro', 'rosso'], Redwood: ['Sequoia', 'rosso'], Pear: ['Pero', 'rosso'], Elm: ['Olmo', 'scuro'], Fir: ['Abete', 'giallo'], Yew: ['Tasso', 'chiaro'], Maple: ['Acero', 'giallo'], Cypress: ['Cipresso', 'chiaro'], Dogwood: ['Corniolo', 'chiaro'],
    Chestnut: ['Castagno', 'chiaro'], Cherry: ['Ciliegio', 'rosso'], 'Red Oak': ['Quercia rossa', 'rosso'], Hawthorn: ['Biancospino', 'giallo'], Blackthorn: ['Prugnolo', 'chiaro'], Willow: ['Salice', 'giallo'], Walnut: ['Noce', 'scuro'], Holly: ['Agrifoglio', 'chiaro'], Elder: ['Sambuco', 'nero'], Poplar: ['Pioppo', 'giallo'],
  };
  // Nuclei: nome italiano, tavolozza e suggerimento per la scia di luce.
  const NUCLEI = {
    'Unicorn hair': ['crine di unicorno', 'argento'], 'Dragon heartstring': ['corda di cuore di drago', 'chiedere'], 'Phoenix feather': ['piuma di fenice', 'oro'],
  };
  // Flessibilità: aggettivo italiano (riferito alla bacchetta) e impugnatura.
  const FLESSIBILITA = {
    'Slightly Yielding': ['leggermente cedevole', 'intagliata'], 'Quite Flexible': ['piuttosto flessibile', 'intagliata'], Solid: ['solida', 'sfera'], Pliant: ['docile', 'corda'], Unbending: ['inflessibile', 'sfera'], 'Reasonably Supple': ['abbastanza elastica', 'intagliata'], Rigid: ['rigida', 'sfera'], Supple: ['elastica', 'corda'],
    'Surprisingly Swishy': ['sorprendentemente agile', 'corda'], 'Slightly Springy': ['leggermente scattante', 'intagliata'], Unyielding: ['irremovibile', 'sfera'], Hard: ['dura', 'sfera'], 'Quite Bendy': ['piuttosto arrendevole', 'intagliata'], Brittle: ['fragile', 'sfera'],
  };
  const pub = { DOMANDE, LEGNI, NUCLEI, FLESSIBILITA }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Dati = pub;
})(typeof window === 'object' ? window : globalThis);
