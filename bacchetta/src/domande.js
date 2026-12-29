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

  // Legni: nome italiano. L’aspetto di ognuno sta in disegno.js.
  const LEGNI = {
    'Silver Lime': 'Tiglio argentato', Rowan: 'Sorbo', Vine: 'Vite', Laurel: 'Alloro', Spruce: 'Abete rosso', Hornbeam: 'Carpino', Beech: 'Faggio', Ebony: 'Ebano', Aspen: 'Pioppo tremulo',
    Larch: 'Larice', Apple: 'Melo', Pine: 'Pino', Sycamore: 'Sicomoro', 'English Oak': 'Quercia inglese', Alder: 'Ontano', Ash: 'Frassino', Hazel: 'Nocciolo', 'Black Walnut': 'Noce nero',
    Acacia: 'Acacia', Cedar: 'Cedro', Redwood: 'Sequoia', Pear: 'Pero', Elm: 'Olmo', Fir: 'Abete', Yew: 'Tasso', Maple: 'Acero', Cypress: 'Cipresso', Dogwood: 'Corniolo',
    Chestnut: 'Castagno', Cherry: 'Ciliegio', 'Red Oak': 'Quercia rossa', Hawthorn: 'Biancospino', Blackthorn: 'Prugnolo', Willow: 'Salice', Walnut: 'Noce', Holly: 'Agrifoglio', Elder: 'Sambuco', Poplar: 'Pioppo',
  };
  // Nuclei: nome italiano, tavolozza e suggerimento per la scia di luce.
  const NUCLEI = {
    'Unicorn hair': ['crine di unicorno', 'argento'], 'Dragon heartstring': ['corda di cuore di drago', 'chiedere'], 'Phoenix feather': ['piuma di fenice', 'oro'],
  };
  // Flessibilità: aggettivo italiano (riferito alla bacchetta).
  const FLESSIBILITA = {
    'Slightly Yielding': 'leggermente cedevole', 'Quite Flexible': 'piuttosto flessibile', Solid: 'solida', Pliant: 'docile', Unbending: 'inflessibile', 'Reasonably Supple': 'abbastanza elastica', Rigid: 'rigida', Supple: 'elastica',
    'Surprisingly Swishy': 'sorprendentemente agile', 'Slightly Springy': 'leggermente scattante', Unyielding: 'irremovibile', Hard: 'dura', 'Quite Bendy': 'piuttosto arrendevole', Brittle: 'fragile',
  };
  const pub = { DOMANDE, LEGNI, NUCLEI, FLESSIBILITA }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Dati = pub;
})(typeof window === 'object' ? window : globalThis);
