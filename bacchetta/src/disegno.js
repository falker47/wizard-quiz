// Le bacchette: una per ogni risultato possibile. Il legno dà colore, manico e intagli, presi dal suo albero; la flessibilità la curva del fusto; il nucleo la luce; la lunghezza è quella vera.
// Distesa da sinistra a destra: pomolo in 0, punta in `lunga`. Un pollice vale 31. Nessuna immagine presa da altri.
(function () {
  const { f1, tondo, ovale, foglia, stella } = Forbici, POLLICE = 31, giri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // Solchi di traverso, avvolti in obliquo: da x a x + passo * n, larghi r.
  const spire = (x, n, passo, r, k = 9) => giri(n, i => `M${f1(x + i * passo)} ${-r}Q${f1(x + i * passo + k * .4)} 0 ${f1(x + i * passo + k)} ${r}`), anelli = (r, ...xs) => xs.map(x => `M${x} ${-r}Q${x + 2.5} 0 ${x} ${r}`).join(''), venatura = (a, b, y, o = 2) => `M${a} ${y}Q${(a + b) / 2} ${y - o} ${b} ${y}`;
  const BACCA = ['#d0402e', '#ff9a7a'], MORA = ['#2c2340', '#8f86c0'];
  // c: [legno, luce, vena] · P: profilo del manico [x, mezzo spessore] · fuori: pezzi pieni che sporgono, del colore del legno o con il loro · rami: tratti che sporgono · solchi, lumi: tratti scuri e chiari [tracciato, spessore] · bacche: tondi colorati [x, y, r, colori] · sopra: un tralcio che passa davanti [colore, luce, tracciato, spessore, foglie]
  const LEGNI = {
    // La foglia a cuore, chiara di sotto.
    'Silver Lime': { c: ['#cfc6ae', '#f6f0de', '#8c8068'], P: [[24, 6], [34, 7], [42, 12], [50, 7], [78, 12], [116, 13], [146, 8]], fuori: ['M34 0C38-17 20-27 6-21C-8-16-18-7-26 0C-18 7-8 16 6 21C20 27 38 17 34 0Z'], solchi: ['M30 0H-12M20 0L8-13M20 0L8 13M8 0L-2-9M8 0L-2 9', anelli(9, 58, 138)], lumi: [venatura(70, 128, -7)] },
    // Tre bacche rosse a guardia del manico.
    Rowan: { c: ['#c58f62', '#efc79c', '#7c4a2a'], P: [[8, 5], [20, 9], [28, 6], [44, 13], [92, 14], [132, 10], [140, 14], [150, 9]], bacche: [[2, -12, 11, BACCA], [2, 12, 11, BACCA], [-13, 0, 11, BACCA]], solchi: ['M50-11L62 0L50 11M66-12L78 0L66 12M82-13L94 0L82 13M98-13L110 0L98 13', anelli(10, 124, 134)], lumi: [venatura(48, 120, -9, 1)] },
    // Il viticcio che si arrampica.
    Vine: { c: ['#a48a68', '#d6c19c', '#5f4b33'], P: [[0, 0], [3, 9], [16, 13], [30, 9], [70, 12], [120, 11], [150, 8]], sopra: ['#8fa648', '#dbe59a', 'M8 3C-14 14-30 2-24-10C-18-22 0-16-4-6C-7 1-15-2-13-7M8 3C24-4 30-15 44-14C58-13 58 13 72 14C88 15 88-14 104-14C120-14 122 12 136 13C142 13 146 10 149 6', 5.500, foglia(46, -14, 11, -2.1) + foglia(74, 14, 11, 1) + foglia(106, -14, 11, -1.1) + foglia(136, 13, 10, 1.900)], solchi: [venatura(14, 34, 5), venatura(56, 66, -2), venatura(84, 94, 3), venatura(112, 122, -4)] },
    // La corona: foglie d'alloro in fila.
    Laurel: { c: ['#a99a57', '#e3d691', '#5e5427'], P: [[0, 0], [3, 10], [14, 14], [24, 9], [36, 8], [90, 9], [142, 8], [150, 12], [158, 8]], fuori: [giri(5, i => foglia(40 + i * 20, -5, 11, -.62) + foglia(40 + i * 20, 5, 11, .62))], solchi: [giri(5, i => `M${42 + i * 20}-7l13-9M${42 + i * 20} 7l13 9`), 'M38 0H142', anelli(9, 24)], lumi: ['M8-8Q14-11 20-8'] },
    // La pigna lunga che pende.
    Spruce: { c: ['#ddb871', '#f9e3ae', '#94692c'], P: [[40, 7], [50, 12], [58, 7], [84, 11], [122, 12], [150, 8]], fuori: ['M-22 0C-20-14 0-20 18-18C34-17 44-10 46 0C44 10 34 17 18 18C0 20-20 14-22 0Z'], solchi: ['M-10-11Q-2-6-4 0Q-2 6-10 11M4-16Q12-8 10 0Q12 8 4 16M20-17Q28-9 26 0Q28 9 20 17M34-14Q40-7 39 0Q40 7 34 14M-10 0H-20M-4 0L10-8M-4 0L10 8M10 0L26-8M10 0L26 8M26 0L39-7M26 0L39 7', anelli(9, 66, 142)], lumi: [venatura(74, 130, -7)] },
    // Il tronco a fasci del carpino, ritorto come un muscolo.
    Hornbeam: { c: ['#c9bb9c', '#f0e6cd', '#81735a'], P: [[0, 0], [2, 12], [12, 16], [26, 13], [48, 15], [72, 12], [98, 15], [124, 11], [148, 9]], solchi: ['M4-9C30-20 40 18 72 11S112-20 146-6M8 10C34 18 44-20 76-12S118 18 148 5M22-14C44-14 52 14 80 14', ''], lumi: ['M30-10Q46-14 60-6M88 8Q104 12 118 2'] },
    // La faggiola a tre spicchi e il legno puntinato.
    Beech: { c: ['#cf9f72', '#f2cfa6', '#875a36'], P: [[22, 8], [34, 6], [46, 13], [100, 15], [140, 9], [148, 13], [156, 8]], fuori: ['M30 0L22-17Q2-18-16 0Q2 18 22 17Z'], solchi: ['M22-16Q8 0 22 16M-14 0H14', anelli(9, 38, 148), giri(14, i => `M${52 + i * 6} ${[-6, 3, 8, -1][i % 4]}h3`)], lumi: ['M0-8Q10-13 18-13'] },
    // Nero, sfaccettato, con due filetti d'avorio.
    Ebony: { c: ['#2b2529', '#7b6f78', '#0d0a0c'], P: [[0, 0], [1, 9], [10, 15], [24, 15], [32, 8], [44, 8], [54, 15], [112, 15], [122, 8], [136, 8], [142, 12], [152, 12], [158, 8]], secco: 1, solchi: ['M10-14L24 0L10 14M54-14L72 0L54 14M112-14L94 0L112 14'], lumi: ['M12-11H22M72 0H94M58-11H108'], bacche: [], filetti: ['#efe3c8', anelli(8, 38, 129), 3.6] },
    // La corteccia bianca con i suoi occhi.
    Aspen: { c: ['#e9e2d0', '#fffdf4', '#8d8672'], P: [[0, 0], [2, 10], [14, 14], [28, 11], [80, 13], [140, 10], [150, 8]], solchi: ['M34-6Q44-13 54-6M36-4Q44 1 52-4M78 5Q90-3 102 5M80 7Q90 13 100 7M118-5Q126-11 134-5M120-3Q126 2 132-3M10-8L22-10M8 6L18 9M62-10L70-11M62 9L72 11M108-9L114-10'], punti: tondo(44, -5, 3.2) + tondo(90, 5, 3.8) + tondo(126, -5, 2.800), lumi: [] },
    // Una fila di gemme che scala, come i rametti nudi d'inverno.
    Larch: { c: ['#d99a55', '#f8cf92', '#8d5522'], P: [[0, 0], [2, 11], [14, 17], [27, 10], [32, 8], [44, 14], [56, 9], [60, 8], [72, 13], [83, 8], [87, 8], [98, 12], [108, 8], [112, 7], [122, 11], [131, 8], [146, 8]], solchi: [anelli(8, 30, 58, 85, 110, 133)], lumi: ['M8-11Q14-15 20-11M39-10Q44-12 49-10M67-9Q72-11 77-9M93-8Q98-10 103-8'] },
    // Una mela con il suo picciolo.
    Apple: { c: ['#c0805c', '#f0b893', '#74402a'], P: [[26, 7], [36, 9], [44, 6], [62, 11], [104, 14], [138, 9], [146, 12], [154, 8]], fuori: ['M26 0C32-16 20-24 6-20C-8-18-16-8-10 0C-16 8-8 18 6 20C20 24 32 16 26 0Z', foglia(-9, -2, 9, -2.500)], solchi: ['M-9 0H0M20-8Q24 0 20 8', anelli(9, 54, 130)], lumi: ['M2-13Q10-16 16-12', venatura(64, 120, -7)] },
    // Aghi lunghi, a due a due.
    Pine: { c: ['#e0a850', '#fbdc96', '#965f1c'], P: [[0, 0], [10, 7], [30, 14], [44, 15], [52, 9], [60, 9], [104, 12], [148, 8]], solchi: ['M4 0L30-9M4 0L30 9M8 0H40M58-6L96-9M62-1L104-4M58 4L100 2M66 8L108 6M100-7L138-6M108 0L146-1M104 6L140 5', anelli(9, 52)], lumi: ['M20-8L38-11'] },
    // Il seme con le ali che gira cadendo.
    Sycamore: { c: ['#e6d3b0', '#fff4da', '#9d8359'], P: [[14, 6], [30, 7], [40, 11], [50, 7], [70, 9], [110, 13], [140, 9], [150, 8]], fuori: ['M14 0C10-6 0-8-6-4C-10-18-4-34 10-36C22-34 20-16 14-6ZM14 0C10 6 0 8-6 4C-10 18-4 34 10 36C22 34 20 16 14 6Z', tondo(7, 0, 9)], solchi: ['M4-10Q2-22 9-30M10-10Q10-20 13-28M4 10Q2 22 9 30M10 10Q10 20 13 28', anelli(8, 58, 140), 'M78 0Q92-8 104 0T130 0'], lumi: ['M3-3Q7-6 11-4'] },
    // La ghianda nella sua coppa.
    'English Oak': { c: ['#b8823f', '#eec07c', '#6b4315'], P: [[30, 8], [40, 14], [52, 14], [60, 8], [74, 13], [118, 14], [140, 9], [148, 13], [156, 8]], fuori: ['M12-15C-4-17-18-8-25 0C-18 8-4 17 12 15Z', 'M10-19Q34-20 34 0Q34 20 10 19Q4 0 10-19Z'], solchi: ['M10-18Q4 0 10 18M14-12L30-2M14-2L28 8M14 8L22 14M30-10L16 4M26-15L14-6M32 0L18 14', anelli(10, 60, 140), 'M78 0C84-12 92-12 92 0C92 10 100 10 102 0C104-12 112-12 116 0'], lumi: ['M-12-6Q-4-11 4-11'] },
    // L'acqua del fiume che lo accompagna.
    Alder: { c: ['#c4703c', '#f3a873', '#733617'], P: [[0, 0], [2, 9], [12, 13], [22, 9], [28, 13], [80, 15], [126, 11], [134, 14], [146, 14], [152, 8]], solchi: ['M30-7Q39-14 48-7T66-7T84-7T102-7T120-7M30 0Q39-7 48 0T66 0T84 0T102 0T120 0M30 7Q39 0 48 7T66 7T84 7T102 7T120 7', anelli(9, 22, 128)], lumi: ['M7-8Q12-10 17-8M136-10H144'] },
    // Gemme nere come il carbone su legno chiaro.
    Ash: { c: ['#d9c08f', '#f8e7bf', '#94794a'], P: [[14, 7], [24, 12], [58, 10], [70, 13], [104, 10], [116, 13], [148, 8]], fuori: [], bacche: [[2, 0, 13, ['#2a2226', '#83757c']], [70, -14, 6, ['#2a2226', '#83757c']], [70, 14, 6, ['#2a2226', '#83757c']], [116, -13, 5, ['#2a2226', '#83757c']], [116, 13, 5, ['#2a2226', '#83757c']]], solchi: [venatura(22, 62, -5, 3) + venatura(22, 62, 1, 3) + venatura(22, 62, 6, 1) + venatura(76, 110, -5, 3) + venatura(76, 110, 1, 3) + venatura(76, 110, 6, 1), venatura(122, 144, 0)], lumi: [venatura(26, 54, -8, 2)] },
    // La nocciola nel suo collare sfrangiato.
    Hazel: { c: ['#b98a58', '#ebc695', '#6c4823'], P: [[28, 8], [40, 10], [96, 12], [140, 11], [148, 8]], fuori: ['M16-17C-2-20-18-10-20 0C-18 10-2 20 16 17Z', 'M36 0L32-13L22-22L18-14L8-20L12-8L4-6L12 0L4 6L12 8L8 20L18 14L22 22L32 13Z'], solchi: ['M12-8Q20 0 12 8M34-8Q26 0 34 8', 'M46-7H58M52-1H70M48 6H62M78-8H92M74 2H88M96 7H112M104-6H122M112 0H130M128 7H140'], lumi: ['M-12-6Q-4-13 6-13'] },
    // Il guscio nero, tutto a solchi.
    'Black Walnut': { c: ['#4a3340', '#9b7888', '#1d1118'], P: [[24, 9], [36, 13], [44, 9], [56, 9], [66, 15], [116, 13], [140, 9], [150, 8]], fuori: [tondo(5, 0, 21)], solchi: ['M-15 0Q-4-9 5 0T25 0M-12-10Q-2-17 8-9T23-9M-12 10Q-2 3 8 11T22 10M-3-19Q5-23 12-18M-3 18Q5 13 12 18', anelli(9, 50, 140), 'M70-9C84-2 96-14 112-8M70 0C84 8 96-4 114 1M72 9C86 15 96 4 110 8'], lumi: ['M-8-12Q0-17 8-15'] },
    // Spine a coppie.
    Acacia: { c: ['#c79d3f', '#f4d67f', '#75550f'], P: [[0, 0], [3, 10], [12, 13], [22, 9], [60, 11], [110, 11], [150, 8]], fuori: [[36, 64, 92, 120].map(x => `M${x - 6}-8L${x + 7}-27L${x + 8}-8ZM${x - 6} 8L${x + 7} 27L${x + 8} 8Z`).join('')], solchi: [venatura(26, 140, 0, 0), anelli(9, 22), 'M30-4H50M58 4H78M86-4H106M114 4H134'], lumi: ['M7-8Q12-10 17-8'] },
    // Palchi sovrapposti, come i rami larghi.
    Cedar: { c: ['#a5492f', '#e88f69', '#561b0d'], P: [[0, 0], [2, 8], [8, 20], [14, 20], [20, 8], [28, 8], [34, 18], [40, 18], [46, 8], [54, 8], [60, 16], [66, 16], [72, 8], [80, 8], [86, 14], [92, 14], [98, 8], [128, 11], [152, 8]], secco: 1, solchi: ['M20 0H28M46 0H54M72 0H80M102 0H146'], lumi: ['M9-16H13M35-14H39M61-12H65M87-10H91', venatura(106, 144, -6, 1)] },
    // Una colonna altissima, tutta scanalature.
    Redwood: { c: ['#8e3222', '#d97355', '#440f08'], P: [[0, 0], [1, 14], [10, 19], [20, 14], [28, 11], [90, 10], [158, 9], [164, 13], [172, 13], [178, 8]], solchi: ['M26-6Q90-3 158-4M24-1Q90 0 158 0M26 5Q90 4 158 4M3 10Q10 13 18 10', anelli(12, 20, 160)], lumi: ['M26-9Q90-7 156-6.500M5-12Q10-15 16-12'] },
    // Una pera, dal picciolo alla pancia.
    Pear: { c: ['#c47a58', '#f3b18d', '#763a22'], P: [[-14, 0], [-12, 4], [0, 14], [18, 22], [38, 21], [58, 13], [86, 9], [118, 10], [140, 12], [152, 8]], rami: [['M-12 0Q-20-2-24-9', 5]], fuori: [foglia(-14, 0, 9, 2.300)], solchi: ['M24 17Q44 14 60 7M10 12Q16 16 22 17', anelli(9, 104, 134)], lumi: ['M6-12Q18-18 34-15Q46-11 58-7'] },
    // Una linea elegante, senza un angolo.
    Elm: { c: ['#8b6f56', '#c9ab8c', '#4a3726'], P: [[0, 0, 12], [3, 7, 11], [16, 10, 7], [38, 11, -2], [66, 12, -8], [96, 11, -6], [128, 9, -1], [156, 8, 0]], rami: [['M4 12C-10 18-24 10-20-1C-16-10-5-7-7 0', 7]], solchi: ['M14 7Q40-5 66-9T152 0M22 11Q44 2 68-3T140 3'], lumi: ['M20 0Q44-14 72-16'] },
    // Rametti a spina di pesce.
    Fir: { c: ['#d8c088', '#f8eabd', '#8c7440'], P: [[0, 0], [2, 11], [12, 15], [22, 11], [32, 14], [132, 12], [146, 8]], solchi: [giri(9, i => `M${36 + i * 10}-11L${44 + i * 10} 0L${36 + i * 10} 11`), 'M34 0H136', anelli(11, 22)], lumi: ['M7-10Q12-12 17-10'] },
    // Metà chiaro e metà arancio, con la coppa rossa della bacca.
    Yew: { c: ['#c77a3a', '#f6d9a4', '#6f3812'], P: [[20, 7], [30, 13], [40, 8], [56, 13], [104, 15], [142, 10], [152, 8]], due: 1, bacche: [[4, 0, 16, BACCA]], punti: ovale(-8, 0, 5, 7), solchi: ['M42-1Q100 2 150-1', anelli(10, 40, 144), 'M60 6H86M96 7H118'], lumi: ['M4-10Q10-12 14-8'] },
    // La foglia a cinque punte e il legno fiammato.
    Maple: { c: ['#d9963c', '#fcd486', '#8a500f'], P: [[26, 7], [38, 13], [46, 8], [62, 13], [114, 14], [142, 9], [152, 8]], fuori: ['M34 0L22-8L25-25L12-17L4-28L-2-14L-18-14L-12-5L-26 0L-12 5L-18 14L-2 14L4 28L12 17L25 25L22 8Z'], solchi: ['M30 0H-16M14 0L6-18M14 0L6 18M6 0L-8-9M6 0L-8 9', anelli(10, 50, 142), giri(6, i => `M${64 + i * 10}-11Q${58 + i * 10} 0 ${68 + i * 10} 11`)], lumi: [] },
    // La sagoma del cipresso: una fiamma stretta.
    Cypress: { c: ['#a98f57', '#e2cb8f', '#5d4a22'], P: [[-20, 0], [-14, 2], [10, 11], [40, 18], [70, 18], [96, 12], [112, 7], [120, 11], [130, 11], [136, 7], [152, 8]], solchi: ['M-8 0Q30-12 98-5M-6 1Q34 0 104 0M-4 3Q30 14 98 6M10 8Q40 16 76 14', ''], lumi: ['M12-7Q40-15 74-13'] },
    // Il fiore a quattro petali.
    Dogwood: { c: ['#cda088', '#f7d8c6', '#865645'], P: [[18, 7], [30, 9], [38, 13], [46, 8], [120, 11], [150, 8]], fuori: ['M8 0C-2-6-8-20 4-26C10-22 16-22 20-26C28-16 18-6 8 0C18-2 32-2 32 0C32 2 18 2 8 0C18 6 28 16 20 26C16 22 10 22 4 26C-8 20-2 6 8 0C2 8-12 14-20 8C-16 3-16-3-20-8C-12-14 2-8 8 0Z'], solchi: ['M8 0L10-18M8 0L10 18M8 0H-13', anelli(9, 46), spire(56, 7, 12, 10, 12)], bacche: [[8, 0, 6, ['#d8b24a', '#fff0b0']]], lumi: [] },
    // Il riccio pieno di spine.
    Chestnut: { c: ['#9a5a2e', '#dc9a62', '#4d270d'], P: [[24, 9], [34, 13], [42, 9], [60, 14], [110, 14], [140, 9], [148, 12], [156, 8]], fuori: [tondo(4, 0, 18) + giri(12, i => { const a = i * 6.283 / 12, p = (r, o) => `${f1(4 + Math.cos(a + o) * r)} ${f1(Math.sin(a + o) * r)}`; return `M${p(15, .26)}L${p(29, 0)}L${p(15, -.26)}Z`; })], solchi: ['M-8 0Q4-12 16 0M-8 0Q4 12 16 0', anelli(10, 42, 140), 'M66-8Q86-3 106-9M64 1Q86 5 112 0M70 8Q88 12 104 8'], lumi: ['M-2-9Q4-13 10-10', venatura(66, 106, -11, 1)] },
    // Due ciliegie e il fiore.
    Cherry: { c: ['#8f3d2b', '#dd8365', '#481408'], P: [[14, 6], [26, 9], [34, 7], [48, 12], [100, 14], [138, 9], [146, 12], [154, 8]], rami: [['M22 0Q8-2 0-12M22 0Q8 2-4 11', 4.500]], bacche: [[-6, -16, 12, ['#b3122c', '#ff8f9b']], [-11, 13, 12, ['#b3122c', '#ff8f9b']]], solchi: [anelli(10, 42, 138), [0, 1, 2, 3, 4].map(i => { const a = i * 1.2566 - 1.57; return `M74 0Q${f1(74 + Math.cos(a - .5) * 11)} ${f1(Math.sin(a - .5) * 11)} ${f1(74 + Math.cos(a) * 12)} ${f1(Math.sin(a) * 12)}Q${f1(74 + Math.cos(a + .5) * 11)} ${f1(Math.sin(a + .5) * 11)} 74 0`; }).join(''), 'M94 0H128'], lumi: [venatura(52, 62, -8, 1) + venatura(90, 128, -8, 2)] },
    // La foglia dai lobi appuntiti, accesa come d'autunno.
    'Red Oak': { c: ['#b0503a', '#ef9a7c', '#5e1d10'], P: [[28, 7], [36, 7], [46, 14], [58, 9], [70, 13], [82, 9], [94, 13], [106, 9], [118, 12], [130, 8], [152, 8]], fuori: ['M40 0Q34-4 30-5Q31-14 22-24Q17-12 13-6Q9-14-2-26Q-4-13-6-6Q-12-13-24-18Q-20-8-20-4Q-28-3-38 0Q-28 3-20 4Q-20 8-24 18Q-12 13-6 6Q-4 13-2 26Q9 14 13 6Q17 12 22 24Q31 14 30 5Q34 4 40 0Z'], solchi: ['M36 0H-28M27 0L22-15M27 0L22 15M7 0L0-17M7 0L0 17M-12 0L-19-11M-12 0L-19 11', anelli(8, 58, 82, 106, 130)], lumi: ['M41-10Q46-12 51-10M65-9Q70-11 75-9M89-9Q94-11 99-9'] },
    // Una spina lunga e una bacca sola.
    Hawthorn: { c: ['#cda66b', '#f5dba8', '#805c28'], P: [[0, 0], [3, 9], [14, 12], [26, 8], [36, 11], [100, 12], [148, 8]], fuori: ['M42-8L60-34L62-9ZM92 9L112 34L112 9ZM128-8L143-25L143-7Z'], bacche: [[-6, 0, 12, BACCA]], solchi: [anelli(9, 26), spire(34, 3, 11, 9, 7), venatura(70, 140, 1, 4) + venatura(70, 104, 6, 2)], lumi: [venatura(66, 122, -7, 2)] },
    // Il bastone nodoso, tutto spuntoni.
    Blackthorn: { c: ['#6d4a34', '#b18461', '#2f1a0e'], P: [[-8, 0], [-6, 11], [6, 21], [22, 19], [32, 10], [44, 12], [54, 9], [74, 13], [86, 9], [104, 12], [118, 9], [136, 11], [150, 8]], fuori: ['M40-8L48-22L54-8ZM60 9L70 23L78 9ZM88-8L98-22L104-9ZM112 8L122 21L128 8ZM138-8L147-19L151-7Z'], solchi: [tondo(8, 2, 9) + tondo(8, 2, 4), 'M44 2h6M72-3h7M100 3h7M132 0h7'], lumi: ['M0-13Q8-17 18-14'] },
    // Foglie strette che pendono lungo il manico.
    Willow: { c: ['#c2b06a', '#ece0a2', '#726329'], P: [[0, 0, 9], [3, 8, 8], [14, 11, 5], [30, 8, 1], [80, 10, -3], [130, 9, -1], [152, 8, 0]], fuori: [foglia(146, -7, 26, 3.32) + foglia(122, 7, 27, 2.95) + foglia(96, -10, 24, 3.350) + foglia(76, 6, 24, 2.92)], solchi: ['M142-9L98-18M118 8L70 18M92-12L52-21M72 7L32 17', venatura(18, 140, 0, 3)], lumi: ['M6 2Q12-1 18-1'] },
    // La noce aperta: due metà e i loro giri.
    Walnut: { c: ['#7e5636', '#bf9066', '#3a2110'], P: [[26, 8], [34, 12], [44, 8], [58, 13], [84, 15], [118, 13], [142, 9], [152, 8]], fuori: ['M30 0C32-18 16-24 4-22C-12-21-22-10-24 0C-22 10-12 21 4 22C16 24 32 18 30 0Z'], solchi: ['M-24 0H30M-14-5C-10-15-2-6 2-14C8-20 10-7 18-13M-14 5C-10 15-2 6 2 14C8 20 10 7 18 13', anelli(9, 44, 142), 'M64 0C64-12 100-12 102 0C100 10 74 10 74 1C76-6 92-5 92 1'], lumi: ['M-12-12Q-4-18 6-18'] },
    // Il bordo a spine della foglia, e la bacca.
    Holly: { c: ['#e2d3b2', '#fffaf0', '#8f8262'], P: [[20, 8], [28, 7], [148, 8], [156, 8]], bacche: [[4, 0, 15, BACCA]], fuori: ['M26 0Q34-8 32-20Q42-12 52-12Q58-16 60-24Q68-13 78-12Q86-15 89-23Q96-12 106-10Q114-12 118-19Q124-8 142 0Q124 8 118 19Q114 12 106 10Q96 12 89 23Q86 15 78 12Q68 13 60 24Q58 16 52 12Q42 12 32 20Q34 8 26 0Z'], solchi: ['M30 0H140M48 0L56-13M48 0L56 13M76 0L85-12M76 0L85 12M104 0L113-10M104 0L113 10'], lumi: ['M4-9Q9-11 13-7'] },
    // Grappoli di bacche nere, a ombrello.
    Elder: { c: ['#5d565a', '#a79da3', '#28232a'], P: [[18, 7], [34, 11], [44, 8], [90, 11], [140, 9], [152, 8]], rami: [['M26 0L2-16M26 0L-6 0M26 0L2 16', 4]], bacche: [[2, -18, 8, MORA], [-9, -9, 7.500, MORA], [-14, 2, 8, MORA], [-7, 12, 7.500, MORA], [4, 19, 8, MORA], [6, -5, 7, MORA], [5, 7, 7, MORA]], solchi: [anelli(9, 44, 140), 'M56-3Q66-8 76-3T96-3T116-3T134-3M56 4Q66-1 76 4T96 4T116 4T134 4'], lumi: [] },
    // Liscio e dritto: una losanga sola.
    Poplar: { c: ['#d4c98f', '#f7f0c6', '#87793d'], P: [[-6, 0], [0, 7], [22, 14], [44, 7], [56, 9], [100, 11], [144, 9], [150, 8]], solchi: ['M6 0L22-9L38 0L22 9ZM70 0L100-7L130 0L100 7Z', anelli(8, 50)], lumi: ['M10-6L22-11'] },
  };
  // Quanto si piega il fusto: da dritto come un chiodo a morbido come un giunco.
  const CURVA = { Unbending: 0, Unyielding: 0, Rigid: 0, Hard: 1, Brittle: 2, Solid: 1, 'Slightly Yielding': 5, 'Reasonably Supple': 8, 'Slightly Springy': 7, Pliant: 10, Supple: 12, 'Quite Flexible': 14, 'Quite Bendy': 17, 'Surprisingly Swishy': 20 };
  // La luce che passa dalle tre fessure del collare: argento, brace, oro.
  const ANIMA = { 'Unicorn hair': '#eef6ff', 'Dragon heartstring': '#ff7a3c', 'Phoenix feather': '#ffd23f' };
  const NEUTRA = { legno: 'English Oak', flessibilita: 'Slightly Yielding' };

  // Un tornito: il profilo sopra, lo stesso capovolto sotto. Con `secco` gli spigoli restano vivi.
  function tornito(punti, secco) {
    const giro = [...punti.map(([x, w, o = 0]) => [x, o - w]), ...[...punti].reverse().map(([x, w, o = 0]) => [x, o + w])]; if (secco) return 'M' + giro.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + 'Z';
    const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let d = ''; giro.forEach((p, i) => { const [x, y] = m(p, giro[(i + 1) % giro.length]); d += i ? `Q${f1(p[0])} ${f1(p[1])} ${f1(x)} ${f1(y)}` : `M${f1(x)} ${f1(y)}`; });
    const [x, y] = m(giro[0], giro[1]); return d + `Q${f1(giro[0][0])} ${f1(giro[0][1])} ${f1(x)} ${f1(y)}Z`;
  }
  // Il fusto nasce dal manico e si assottiglia fino alla punta; la curva gonfia verso l'alto.
  const scarto = (x, da, lunga, piega) => { const t = Math.max(0, (x - da) / (lunga - da)); return -piega * Math.sin(t * Math.PI) * (.6 + .4 * t); };
  function fusto(da, lunga, piega) { return [0, .12, .3, .5, .7, .88, .985, 1].map(t => { const x = da + (lunga - da) * t; return [x, t === 1 ? 1.6 : 8 - 4.8 * t, scarto(x, da, lunga, piega)]; }); }
  // Una fetta del tornito, tra due frazioni del suo spessore: le ombre di sotto, il legno a due colori.
  const fetta = (P, a, b) => 'M' + [...P.map(([x, w, o = 0]) => [x, o + w * a]), ...[...P].reverse().map(([x, w, o = 0]) => [x, o + w * b])].map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L') + 'Z';
  const linea = (da, a, inizio, lunga, piega, su) => giri(13, i => { const x = da + (a - da) * i / 12; return `${i ? 'L' : 'M'}${f1(x)} ${f1(scarto(x, inizio, lunga, piega) + su * (1 - i / 16))}`; });

  // { legno, nucleo, lunghezza, flessibilita } come li dà punteggio.js; `lunga` (in unità) vince sulla lunghezza. `orlo` è il bordo scuro: più spesso quando la bacchetta è piccola.
  function forme({ legno, nucleo, lunghezza, flessibilita, lunga }, t, orlo = 9) {
    const W = LEGNI[legno] || LEGNI[NEUTRA.legno], [base, luce, vena] = W.c, L = lunga || pollici(lunghezza || '12') * POLLICE, piega = CURVA[flessibilita] ?? 5, fine = W.P.at(-1)[0], q = [], pieno = (d, c) => q.push({ t, d, luce: c }), segno = (d, s, c, f) => d && q.push({ t, d, s, luce: c, ...(f && { f }) });
    const manico = tornito(W.P, W.secco), asta = tornito([[fine - 14, 8, 0], ...fusto(fine - 4, L, piega)]), fuori = W.fuori || [], bacche = W.bacche || [], rami = W.rami || [];
    q.push({ t, s: orlo, d: asta + manico + fuori.join('') + bacche.map(([x, y, r]) => tondo(x, y, r)).join('') }); for (const [d, s] of rami) q.push({ t, s: s + orlo, d });
    const ombra = d => q.push({ t, d, luce: vena, f: .34 }); pieno(asta, base); ombra(fetta(fusto(fine - 4, L, piega), .3, .92)); segno(linea(fine + 8, L * .93, fine - 4, L, piega, -3), 2.4, luce, .85); segno(linea(fine + 14, L * .8, fine - 4, L, piega, 3.2), 1.6, vena, .75);
    // Il manico copre l'attacco del fusto; tra i due, il collare con le fessure da cui passa il nucleo.
    pieno(manico, base); if (W.due) pieno(fetta(W.P.slice(2, -1), -.95, -.06), luce); ombra(fetta(W.P, .42, .9));
    for (const d of fuori) pieno(d, base); for (const [d, s] of rami) segno(d, s, base);
    (W.solchi || []).forEach(d => segno(d, 2.4, vena)); if (W.punti) pieno(W.punti, vena); (W.lumi || []).forEach(d => segno(d, 2.4, luce)); if (W.filetti) segno(W.filetti[1], W.filetti[2], W.filetti[0]);
    for (const [x, y, r, [c, l]] of bacche) { pieno(tondo(x, y, r), c); pieno(ovale(f1(x - r * .25), f1(y - r * .4), f1(r * .34), f1(r * .22)), l); }
    if (W.sopra) { const [c1, c2, d, w, f] = W.sopra; q.push({ t, s: w + orlo * .7, d }, { t, s: orlo * .7, d: f }); segno(d, w, c1); pieno(f, c1); segno(d, 1.4, c2); }
    const c = fine + 4; q.push({ t, s: orlo * .8, d: `M${c}-9V9M${c + 9}-8.500V8.500` }); segno(`M${c}-9V9M${c + 9}-8.500V8.500`, 3.6, luce); if (nucleo) pieno(`M${c + 2.600}-6h3.800v3.200h-3.800zM${c + 2.600}-1.600h3.800v3.200h-3.800zM${c + 2.600} 2.800h3.800v3.200h-3.800z`, ANIMA[nucleo]);
    return q;
  }
  const pollici = s => { const [n, mezzi] = String(s).split(' '); return +n + ({ '¼': .25, '½': .5, '¾': .75 }[mezzi] || 0); };
  window.Disegno = { forme, LEGNI, CURVA, ANIMA, NEUTRA, POLLICE, pollici };
})();
