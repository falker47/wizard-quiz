// Le 7 domande della bacchetta e i nomi dei risultati, in italiano e in inglese. L'ordine è quello di data/tabelle.json (lo controlla test/bacchetta.test.mjs).
// Domanda: id, [italiano, inglese], risposte. Risposta: [italiano, inglese, sagoma, tavolozza].
(function (radice) {
  const D = (id, [it, en], risposte) => ({ id, testo: { it, en }, risposte: risposte.map(([it, en, k, c]) => ({ t: { it, en }, k, c })) });
  const DOMANDE = [
    D('height', ['Che statura hai?', 'How tall are you?'], [
      ['Nella media', 'Average', 'statura1', 'sabbia'],
      ['Bassa', 'Short', 'statura0', 'menta'],
      ['Alta', 'Tall', 'statura2', 'prugna']]),
    D('eyes', ['Di che colore hai gli occhi?', 'What colour are your eyes?'], [
      ['Neri o marrone scuro', 'Dark brown or black', 'occhio', 'ebano'],
      ['Marroni', 'Brown', 'occhio', 'terra'],
      ['Nocciola', 'Hazel', 'occhio', 'tacere'],
      ['Azzurri', 'Blue', 'occhio', 'cielo'],
      ['Grigio-azzurri', 'Blue-grey', 'occhio', 'argento'],
      ['Verde-azzurri', 'Blue-green', 'occhio', 'petrolio'],
      ['Verdi', 'Green', 'occhio', 'viale'],
      ['Grigi', 'Grey', 'occhio', 'pietra'],
      ['Un altro colore', 'Another colour', 'occhio', 'viola']]),
    D('birth', ['Il tuo giorno di nascita è un numero…', 'Was the day you were born an even or an odd number?'], [
      ['Pari', 'Even', 'pari', 'indaco'],
      ['Dispari', 'Odd', 'dispari', 'corallo']]),
    D('pride', ['Quale qualità è il tuo orgoglio?', 'Which of your qualities are you proudest of?'], [
      ['Gentilezza', 'Kindness', 'cuore', 'rosa'],
      ['Ottimismo', 'Optimism', 'sole', 'oro'],
      ['Determinazione', 'Determination', 'arcofreccia', 'corallo'],
      ['Resilienza', 'Resilience', 'scudo', 'oliva'],
      ['Immaginazione', 'Imagination', 'veliero', 'menta'],
      ['Intelligenza', 'Intelligence', 'mente', 'indaco'],
      ['Originalità', 'Originality', 'maschera', 'viola']]),
    D('road', ['Un bivio, e nessuno con te. Dove vai?', 'A crossroads, and no one with you. Which way do you go?'], [
      ['A sinistra, verso il mare', 'Left, towards the sea', 'mare', 'petrolio'],
      ['Dritto, verso la foresta', 'Straight on, towards the forest', 'foresta', 'bosco'],
      ['A destra, verso il castello', 'Right, towards the castle', 'castello', 'prugna']]),
    D('fear', ['Che cosa ti fa più paura?', 'What frightens you most?'], [
      ['Il fuoco', 'Fire', 'fuoco', 'corallo'],
      ['Il buio', 'Darkness', 'pipistrello', 'notte'],
      ['L’isolamento', 'Isolation', 'solo', 'pietra'],
      ['Gli spazi stretti', 'Small spaces', 'serratura', 'terra'],
      ['Le altezze', 'Heights', 'torre', 'cielo']]),
    D('artefact', ['Un baule pieno di oggetti magici. Quale prendi?', 'A chest of magical objects. Which one do you take?'], [
      ['Lo specchio ornato', 'The ornate mirror', 'specchio', 'argento'],
      ['La bottiglia impolverata', 'The dusty bottle', 'fiala', 'oliva'],
      ['La chiave d’oro', 'The golden key', 'chiave', 'oro'],
      ['Il pugnale d’argento', 'The silver dagger', 'spada', 'pietra'],
      ['La pergamena legata', 'The bound scroll', 'pergamena', 'sabbia'],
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
    'Slightly Yielding': ['leggermente cedevole', 'intagliata'], 'Quite Flexible': ['piuttosto flessibile', 'intagliata'], Solid: ['solida', 'sfera'], Pliant: ['duttile', 'corda'], Unbending: ['inflessibile', 'sfera'], 'Reasonably Supple': ['abbastanza elastica', 'intagliata'], Rigid: ['rigida', 'sfera'], Supple: ['elastica', 'corda'],
    'Surprisingly Swishy': ['sorprendentemente sferzante', 'corda'], 'Slightly Springy': ['leggermente molleggiata', 'intagliata'], Unyielding: ['per niente cedevole', 'sfera'], Hard: ['dura', 'sfera'], 'Quite Bendy': ['piuttosto pieghevole', 'intagliata'], Brittle: ['fragile', 'sfera'],
  };
  const pub = { DOMANDE, LEGNI, NUCLEI, FLESSIBILITA }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Dati = pub;
})(typeof window === 'object' ? window : globalThis);
