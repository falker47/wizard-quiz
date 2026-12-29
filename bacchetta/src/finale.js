// La rivelazione della bacchetta, nella stessa bottega della prima domanda: il ramo del suo legno si arrampica sull'arco della finestra,
// nella luce appare la creatura che le ha dato il nucleo, e la bacchetta, lunga quanto deve, scende tra le mani di chi l'ha trovata.
(function () {
  const { f1, caso, tondo, ovale, rett, stella, raggi, piano, attore } = Forbici;

  // ---- Il fogliame: una foglia per albero, dal picciolo in (0, 0) alla punta in (100, 0). Solo comandi assoluti, così si può girare e posare. ----
  const OV = (l, a = 40) => `M4 0Q${a} ${-l} 100 0Q${a} ${l} 4 0Z`;
  const pennata = (n, l, w) => { let d = ''; for (let i = 0; i < n; i++) for (const q of [-1, 1]) { const x = 14 + i * 62 / (n - 1 || 1), a = q * 1.02, c = Math.cos(a), z = Math.sin(a), P = (u, v) => `${f1(x + u * c - v * z)} ${f1(u * z + v * c)}`; d += `M${P(0, 0)}Q${P(l * .45, -w)} ${P(l, 0)}Q${P(l * .45, w)} ${P(0, 0)}Z`; } return d + `M74 0Q${74 + 12} ${-w} 104 0Q${74 + 12} ${w} 74 0ZM0-2L78-1.500V1.500L0 2Z`; };
  const aghi = (n, l, a) => { let d = 'M0-3L92-1V1L0 3Z'; for (let i = 0; i < n; i++) for (const q of [-1, 1]) { const x = 8 + i * 84 / n, L = l * (1 - .5 * i / n), X = f1(x + Math.cos(a) * L), Y = f1(q * Math.sin(a) * L); d += `M${f1(x - 2.500)} 0L${X} ${Y}L${f1(x + 3)} 0Z`; } return d + 'M88-2L112 0L88 2Z'; };
  const FOGLIE = {
    cuore: 'M0 0C2-12-2-32 24-35C56-37 80-14 104 0C80 14 56 37 24 35C-2 32 2 12 0 0Z', tonda: 'M0 0L12-3C10-28 32-42 58-38C82-34 92-14 102 0C92 14 82 34 58 38C32 42 10 28 12 3Z', ovale: OV(46, 46), lancia: OV(30, 40), salice: OV(17, 36),
    quercia: 'M0 0L12-4C8-16 22-22 30-13C28-32 50-36 54-18C56-36 78-32 76-14C88-22 104-12 102 0C104 12 88 22 76 14C78 32 56 36 54 18C50 36 28 32 30 13C22 22 8 16 12 4Z',
    rovere: 'M0 0L14-3Q12-14 4-24Q22-20 30-8Q30-26 24-40Q44-30 52-10Q56-26 54-40Q72-28 74-9Q82-14 94-18Q88-6 110 0Q88 6 94 18Q82 14 74 9Q72 28 54 40Q56 26 52 10Q44 30 24 40Q30 26 30 8Q22 20 4 24Q12 14 14 3Z',
    acero: 'M0 0L22-4L10-24L30-20L26-48L46-34L56-46L62-24L84-30L78-14L108 0L78 14L84 30L62 24L56 46L46 34L26 48L30 20L10 24L22 4Z', vite: 'M0 0L14-6C-2-20 6-40 28-34C28-54 52-56 58-38C72-46 88-36 80-20C94-18 106-8 104 0C106 8 94 18 80 20C88 36 72 46 58 38C52 56 28 54 28 34C6 40-2 20 14 6Z',
    agrifoglio: 'M0 0Q8-8 6-24Q18-16 30-16Q36-26 40-34Q50-20 62-18Q70-24 76-30Q84-14 112 0Q84 14 76 30Q70 24 62 18Q50 20 40 34Q36 26 30 16Q18 16 6 24Q8 8 0 0Z', spino: 'M0 0L18-4Q18-20 30-34Q42-28 46-14Q58-26 74-24Q78-12 100 0Q78 12 74 24Q58 26 46 14Q42 28 30 34Q18 20 18 4Z',
    pennata: pennata(5, 34, 11), pennatina: pennata(8, 26, 7), noce: pennata(4, 42, 15), aghi: aghi(12, 30, .95), aghilunghi: aghi(9, 62, .5), piatti: aghi(13, 26, 1.250), squame: aghi(9, 34, .7),
  };
  // Nervature: si vedono solo sulle foglie larghe.
  const NERVI = { cuore: 1, tonda: 1, ovale: 1, lancia: 1, quercia: 1, rovere: 1, acero: 1, vite: 1, agrifoglio: 1, spino: 1 };
  const ROSSO = '#d0402e', NERA = '#2c2340';
  // Legno: [foglia, misura, quello che pende tra le foglie: [colore, raggio, quanti insieme]].
  const RAMI = {
    'Silver Lime': ['cuore', 46, ['#f3e7b0', 5, 3]], Rowan: ['pennata', 66, [ROSSO, 8, 4]], Vine: ['vite', 50, ['#6a3a7c', 8, 5]], Laurel: ['lancia', 56, [NERA, 7, 2]], Spruce: ['aghi', 62, ['#8a5527', 0, 1, 'pigna']], Hornbeam: ['ovale', 46, 0], Beech: ['ovale', 48, ['#8a5527', 8, 2]], Ebony: ['ovale', 54, ['#e0a02c', 9, 1]], Aspen: ['tonda', 42, 0],
    Larch: ['aghi', 52, ['#a5642e', 0, 1, 'pigna']], Apple: ['ovale', 46, ['#c8392b', 17, 1]], Pine: ['aghilunghi', 60, ['#8a5527', 0, 1, 'pigna']], Sycamore: ['acero', 54, 0], 'English Oak': ['quercia', 54, ['#b9782e', 0, 1, 'ghianda']], Alder: ['tonda', 46, ['#4a2c1c', 8, 2]], Ash: ['pennata', 66, 0], Hazel: ['tonda', 48, ['#b9782e', 11, 2]], 'Black Walnut': ['pennatina', 72, ['#4a5a26', 15, 1]],
    Acacia: ['pennatina', 60, ['#ffd23f', 8, 4]], Cedar: ['aghi', 56, ['#8a4a2e', 0, 1, 'pigna']], Redwood: ['squame', 56, ['#6b2417', 9, 1]], Pear: ['ovale', 44, ['#c9a13c', 15, 1]], Elm: ['ovale', 46, 0], Fir: ['piatti', 58, ['#7a5a34', 0, 1, 'pigna']], Yew: ['piatti', 56, [ROSSO, 9, 1]], Maple: ['acero', 58, 0], Cypress: ['squame', 58, ['#7a6a44', 10, 1]], Dogwood: ['ovale', 46, [ROSSO, 8, 2]],
    Chestnut: ['lancia', 66, ['#8a9a3c', 15, 1]], Cherry: ['lancia', 48, ['#b3122c', 11, 2]], 'Red Oak': ['rovere', 58, ['#a5522e', 0, 1, 'ghianda']], Hawthorn: ['spino', 44, [ROSSO, 8, 3]], Blackthorn: ['ovale', 36, ['#3a3f78', 10, 2]], Willow: ['salice', 72, 0], Walnut: ['noce', 72, ['#6f8a34', 14, 1]], Holly: ['agrifoglio', 50, [ROSSO, 9, 3]], Elder: ['pennata', 64, [NERA, 6, 7]], Poplar: ['cuore', 42, 0],
  };
  // Sposta un tracciato assoluto: scala s, giro a, origine (x, y); q -1 lo specchia.
  const posa = (d, x, y, a, s, q = 1) => { const c = Math.cos(a) * s, z = Math.sin(a) * s; return d.replace(/(-?[\d.]+)[ ,]*(-?[\d.]+)?/g, '$1 $2 ').replace(/([MLQC])((?:\s*-?[\d.]+\s+-?[\d.]+)+)/g, (_, k, n) => { const v = n.trim().split(/\s+/).map(Number); let r = k; for (let i = 0; i < v.length; i += 2) r += `${i ? ' ' : ''}${f1(x + v[i] * c - v[i + 1] * q * z)} ${f1(y + v[i] * z + v[i + 1] * q * c)}`; return r; }); };
  // I tracciati qui sopra sono scritti senza spazi superflui e con H e V: prima si sciolgono in punti interi.
  const sciogli = d => { let X = 0, Y = 0, r = ''; for (const [, k, n] of d.matchAll(/([MLQCHVZ])([^MLQCHVZ]*)/g)) { const v = (n.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number); if (k === 'Z') r += 'Z'; else if (k === 'H') { X = v[0]; r += `L${X} ${Y}`; } else if (k === 'V') { Y = v[0]; r += `L${X} ${Y}`; } else { r += k + v.join(' '); [X, Y] = v.slice(-2); } } return r; };
  for (const k in FOGLIE) FOGLIE[k] = sciogli(FOGLIE[k]);

  // Il ramo che sale lungo una linea: un tralcio, le foglie ai due lati e qualche frutto. punti(t) dà la linea, da 0 a 1.
  function ramo(legno, punti, n, seme, k = 1) {
    const [tipo, misura, frutto] = RAMI[legno], r = caso(seme), D = { gambo: '', dietro: '', davanti: '', nervi: '', frutti: [] }; const lato = [[], []];
    for (let i = 0; i <= 40; i++) { const t = i / 40, [x, y] = punti(t), [u, v] = punti(t + .002), h = Math.hypot(u - x, v - y) || 1, w = 5.500 * k * (1 - t * .8); lato[0].push(`${f1(x - (v - y) / h * w)} ${f1(y + (u - x) / h * w)}`); lato[1].unshift(`${f1(x + (v - y) / h * w)} ${f1(y - (u - x) / h * w)}`); }
    D.gambo = 'M' + [...lato[0], ...lato[1]].join('L') + 'Z';
    for (let i = 0; i < n; i++) {
      const t = (i + .6) / n, [x, y] = punti(t), [u, v] = punti(t + .002), a = Math.atan2(v - y, u - x), q = i % 2 ? 1 : -1, s = misura * k * (.82 + r() * .3) * (1 - t * .28), g = a + q * (.75 + r() * .35), d = posa(FOGLIE[tipo], x, y, g, s / 100, q); D[i % 3 ? 'davanti' : 'dietro'] += d; if (NERVI[tipo]) D.nervi += `M${f1(x + Math.cos(g) * s * .1)} ${f1(y + Math.sin(g) * s * .1)}L${f1(x + Math.cos(g) * s * .84)} ${f1(y + Math.sin(g) * s * .84)}`;
      if (frutto && i % 3 === 1 && t < .94) { const [c, R, quanti, come] = frutto, X = x - Math.sin(a) * -q * 20 * k, Y = y + Math.cos(a) * -q * 20 * k + 8 * k; D.frutti.push({ X, Y, c, R: R * k, quanti, come, k, da: [x, y] }); }
    }
    return D;
  }
  const FRUTTI = { pigna: (x, y, k) => [ovale(f1(x), f1(y + 16 * k), f1(11 * k), f1(20 * k)), [0, 1, 2].map(j => `M${f1(x - (10 - j * 1.500) * k)} ${f1(y + (6 + j * 10) * k)}Q${f1(x)} ${f1(y + (14 + j * 10) * k)} ${f1(x + (10 - j * 1.500) * k)} ${f1(y + (6 + j * 10) * k)}`).join('')],
    ghianda: (x, y, k) => [`M${f1(x - 9 * k)} ${f1(y + 8 * k)}Q${f1(x - 9 * k)} ${f1(y + 27 * k)} ${f1(x)} ${f1(y + 33 * k)}Q${f1(x + 9 * k)} ${f1(y + 27 * k)} ${f1(x + 9 * k)} ${f1(y + 8 * k)}Z`, `M${f1(x - 12 * k)} ${f1(y + 10 * k)}Q${f1(x)} ${f1(y - 8 * k)} ${f1(x + 12 * k)} ${f1(y + 10 * k)}Z`] };
  function foglie(D, c) {
    const q = [{ d: D.gambo }, { d: D.dietro, v: .72 }, { d: D.davanti }, { d: D.nervi, s: 1.8, luce: c[1], f: .55 }];
    for (const { X, Y, c: colore, R, quanti, come, k, da: [x, y] } of D.frutti) {
      q.push({ d: `M${f1(x)} ${f1(y)}L${f1(X)} ${f1(Y)}`, s: 3 });
      if (come) { const [corpo, segni] = FRUTTI[come](X, Y, k); q.push({ d: corpo, s: 5 }, { d: corpo, luce: colore }, come === 'pigna' ? { d: segni, s: 2.200 } : { d: segni }); continue; }
      const P = Array.from({ length: quanti }, (_, j) => quanti === 1 ? [X, Y + R * .6] : [X + Math.cos(j * 2.399) * R * (.75 + j * .16), Y + R * .5 + Math.sin(j * 2.399) * R * (.75 + j * .16)]);
      q.push({ d: P.map(([a, b]) => tondo(a, b, f1(R + 2.600))).join('') }, ...P.flatMap(([a, b]) => [{ d: tondo(a, b, f1(R)), luce: colore }, { d: ovale(f1(a - R * .3), f1(b - R * .4), f1(R * .3), f1(R * .2)), luce: '#ffffff', f: .7 }]));
    }
    return q;
  }

  // ---- Le creature, in ombra sulla luce della finestra. (x, y) è il punto d'appoggio, l la larghezza. ----
  const sagoma = (nome, k, x, y) => { const S = Sagome[nome]; return { S, t: `translate(${x} ${y}) scale(${k.toFixed(4)}) translate(${-S.w / 2} ${-S.h})` }; };
  const penna = (x, y, l, w, a) => { const X = (r, o) => `${f1(x + Math.cos(a) * r - Math.sin(a) * o)} ${f1(y + Math.sin(a) * r + Math.cos(a) * o)}`; return `M${X(0, -w * .5)}Q${X(l * .55, -w * 1.200)} ${X(l, 0)}Q${X(l * .55, w)} ${X(0, w * .5)}Z`; };
  const CREATURE = {
    'Unicorn hair': (x, y, l, c) => { const { S, t } = sagoma('cavallo-trotto', l / 1000, x, y); return [{ d: S.d, t }, { d: 'M38 54L-84-226L92 30Z', t, s: 26 }, { d: 'M38 54L-84-226L92 30Z', t, luce: '#ffe2a0' }, { d: 'M20 0l40-20M-8-62l36-18M-36-122l26-14', t, s: 8 },
      { d: 'M120 34C190-20 260 40 330 26C300 70 380 100 460 76C430 130 340 130 270 110C220 96 160 90 120 34ZM905 210C990 210 960 330 1040 380C1010 420 1060 520 1010 600C980 560 960 520 960 460C930 400 900 330 905 210Z', t, luce: c[3] }, { d: tondo(78, 150, 13), t, luce: c[2], vivo: 1 }]; },
    'Dragon heartstring': (x, y, l, c) => { const { S, t } = sagoma('drago', l / 1000, x, y), ala = (px, py, g, k) => `${t} translate(${px} ${py}) rotate(${g}) scale(${k}) translate(-140 -810)`, A = Sagome['ala-pelle']; return [{ d: A.d, t: ala(480, 506, -48, .78), v: .7 }, { d: S.d, t }, { d: A.d, t: ala(430, 500, -24, .82) }, ...(A.p || []).map(([, d]) => ({ d, t: ala(430, 500, -24, .82), luce: c[3], f: .8 })), { d: tondo(115, 161, 15), t, luce: '#ffd23f', vivo: 1 }]; },
    // La fenice sale con le ali alzate; la coda scende in tre lunghe piume.
    'Phoenix feather': (x, y, l, c) => { const k = l / 400, t = `translate(${x} ${y}) scale(${k.toFixed(3)}) translate(0 -330)`, ventaglio = (n, l0, l1, w, a0, a1) => [1, -1].map(q => ({ d: Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return penna(26 + 74 * u, 92 - 66 * Math.sin(u * 1.5), l0 + (l1 - l0) * Math.sin(u * 1.57), w, a0 + (a1 - a0) * u); }).join('') + 'M8 70Q60 60 104 14Q118 24 92 60Q60 110 14 130Z', t: `${t} scale(${q} 1)` }));
      return [...ventaglio(10, 90, 168, 15, .85, -1.350).map(p => ({ ...p, v: .7 })), ...ventaglio(9, 56, 108, 13, .8, -1.200), { t, d: 'M-6 176C-10 232-44 262-36 330C-20 300 8 262 8 180ZM6 176C12 232 48 256 44 324C26 298-6 262-8 180ZM0 176C10 250-8 300 2 372C14 318 20 250 10 176Z' }, { t, d: tondo(-33, 306, 9) + tondo(41, 300, 9) + tondo(3, 344, 10), luce: c[1] }, { t, d: tondo(-33, 306, 4) + tondo(41, 300, 4) + tondo(3, 344, 4.500) },
        { t, d: 'M0 28C30 40 38 90 26 140C20 168 8 184 0 190C-8 184-24 168-28 138C-34 90-26 44 0 28Z' }, { t, d: 'M-16 40C-22 14-14-6 6-12C22-14 32-4 34 6L56 14L34 22C30 34 24 44 18 52ZM0-10C-10-22-14-34-12-46C-4-38 4-26 8-12ZM8-12C6-26 8-40 16-50C20-38 20-24 16-12Z' }, { t, d: tondo(15, 5, 4.500), luce: '#fff6d8', vivo: 1 }, { t, d: 'M-14 74q14 12 28 0M-18 96q18 14 36 0M-18 118q18 14 36 0M-14 140q14 12 28 0', s: 4, luce: c[3], f: .9 }]; },
  };

  const POSTO = { 'Unicorn hair': [516, 528, 300], 'Dragon heartstring': [530, 516, 292], 'Phoenix feather': [500, 560, 330] };

  // La finestra ad arco: metà altezza dritta, poi due curve fino alla punta.
  const A = { x: 500, l: 214, giu: 712, spalla: 430, cima: 196 }, sagomaArco = (o = 0) => `M${A.x - A.l - o} ${A.giu}V${A.spalla}Q${A.x - A.l - o} ${A.spalla - 150} ${A.x} ${A.cima - o * 1.100}Q${A.x + A.l + o} ${A.spalla - 150} ${A.x + A.l + o} ${A.spalla}V${A.giu}Z`;
  // Il ramo segue il montante e poi la curva, fino quasi alla chiave.
  const lungoArco = lato => t => { const dritto = .42; if (t < dritto) return [A.x + lato * (A.l + 8 + Math.sin(t * 17) * 7), A.giu - 6 - (A.giu - A.spalla - 6) * t / dritto]; const u = (t - dritto) / (1 - dritto) * .93, i = 1 - u; return [A.x + lato * (i * i * (A.l + 8) + 2 * i * u * (A.l + 8)), i * i * A.spalla + 2 * i * u * (A.spalla - 150) + u * u * (A.cima - 8)]; };

  // Il film: due bacchette sbagliate, una scintilla sullo scaffale più alto, poi quella giusta. S è la svolta.
  const { tra, E } = Motore, S0 = 5.6, SBAGLIATE = ['Elm', 'Cherry', 'Pine'], scatto = t => { const u = Math.max(0, Math.min(1, t)) - 1; return 1 + 2.4 * u ** 3 + 1.4 * u ** 2; };
  const nuvola = (x, y, luce, seme) => { const r = caso(seme); return { d: Array.from({ length: 9 }, () => tondo(f1(x + (r() - .5) * 130), f1(y + (r() - .5) * 90), f1(20 + r() * 34))).join(''), luce, f: .62 }; };
  // Una prova andata male: arriva dallo scaffale, trema tra le mani, scoppia e vola via.
  const prova = (legno, a, b, da, via, giro, cx, cy, fumo, seme) => [
    { z: .52, perno: [cx, cy], film: t => { const u = tra(t, a, a + .75), k = tra(t, b, b + .6, E.entra), trema = t > a + .8 && t < b ? Math.sin(t * 58) * (2 + 7 * tra(t, a + .8, b)) : 0; return { x: da[0] * (1 - u) + via[0] * k + trema, y: da[1] * (1 - u) - Math.sin(u * Math.PI) * 60 + via[1] * k, s: .5 + .5 * u, g: giro * (1 - u) * 24 + k * giro * 420, o: tra(t, a, a + .12) * (1 - tra(t, b + .45, b + .6)) }; }, p: Disegno.forme({ legno, nucleo: 'Unicorn hair', flessibilita: 'Pliant', lunga: 300 }, `translate(${cx - 190} ${cy + 26}) rotate(-8) scale(1.28)`) },
    { z: .54, perno: [cx, cy], film: t => ({ s: .3 + 1.3 * tra(t, b, b + .9, E.esce), y: -70 * tra(t, b, b + 1.2), o: tra(t, b, b + .06) * (1 - tra(t, b + .35, b + 1.1)) }), p: [nuvola(cx, cy, fumo, seme)] }];
  // Scatole che cascano dallo scaffale: [x, y, ritardo, colore].
  const cascano = b => [[150, 330, 0, 0], [205, 330, .08, 1], [120, 446, .14, 2], [812, 446, .05, 1], [870, 330, .16, 0]].map(([x, y, r, c], i) => ({ z: .56, perno: [x, y], film: t => { const u = Math.max(0, t - b - r); return { x: (i > 2 ? -1 : 1) * 70 * Math.min(u, 2), y: 900 * Math.min(u, 2) ** 2 - 130 * Math.min(u, 2), g: (i % 2 ? 1 : -1) * 260 * Math.min(u, 2), o: +(u > 0 && u < 1.2) }; }, p: [{ d: rett(x - 38, y - 11, 76, 23), luce: ['#7a2b26', '#2f5558', '#8a5a26'][c] }, { d: rett(x - 9, y - 6, 18, 12), luce: '#f0d29a' }] }));

  function scena(e, tinta) {
    const c = TINTE[tinta], S = Scene.astucci, righe = [150, 262, 374, 486, 598, 710], sx = S(-640, 904, righe, 3), dx = S(736, 904, righe, 31);
    const lunga = Disegno.pollici(e.lunghezza) * Disegno.POLLICE, k = 1.5, giro = -9, cx = 500, cy = 604, a = giro * Math.PI / 180, L = lunga * k, [px, py] = [cx + Math.cos(a) * L / 2, cy + Math.sin(a) * L / 2], t = `translate(${f1(cx - Math.cos(a) * L / 2)} ${f1(cy - Math.sin(a) * L / 2)}) rotate(${giro}) scale(${k})`, luce = Disegno.ANIMA[e.nucleo];
    const errori = SBAGLIATE.filter(l => l !== e.legno), CASELLA = [812, 332], lampi = ['#ffffff', luce, c[1]];
    const mani = [cx - 84, cx + 80].map(x => [x, cy + (x - cx) * Math.tan(a) + 92]);
    return { q: [196, 905, 800], sole: [500, 440, .1], svela: 2200, svolta: S0, prima: { tinta: 'bottega', q: [262, 905, 660], sole: [500, 470, .05], terreno: '#1a0a06', stacco: [500, 1300] },
      fatti: [[2.15, p => p.scoppio({ x: cx, y: cy, n: 70, forza: 620, giu: 520, colori: ['#ff9a3c', '#ffd23f', '#fff0c8'] })], [3.75, p => p.scoppio({ x: cx, y: cy, n: 80, forza: 560, giu: 160, colori: ['#8fe0a0', '#d8ffd0', '#4fae95'] })], [4.5, p => p.scoppio({ x: CASELLA[0], y: CASELLA[1], n: 14, forza: 130, giu: 40, vita: 1.2, colori: lampi })], [5.1, p => p.scoppio({ x: CASELLA[0], y: CASELLA[1], n: 20, forza: 170, giu: 40, vita: 1.2, colori: lampi })], [S0 + .66, p => p.scoppio({ x: px, y: py, n: 150, forza: 820, giu: 260, vita: 2.2, grandi: 1.5, colori: lampi })], [S0 + 1.7, p => p.scoppio({ x: px + Math.cos(a) * L / 2, y: py + Math.sin(a) * L / 2, n: 60, forza: 430, giu: 240, vita: 1.8, colori: lampi })]],
      p: () => [
      { z: .06, p: [{ d: sx.legno + dx.legno + [-560, -330, -100, 70, 250, 740, 920, 1100, 1330, 1560].map(x => rett(x, -300, 11, 1100)).join(''), v: .34 }, { d: sx.etichette + dx.etichette, luce: c[2], f: .5 }] },
      { z: .1, p: [{ d: sagomaArco(), luce: c[2], f: .5 }, { d: raggi(500, 440, 120, 330, 29, -Math.PI, 2 * Math.PI, .03), luce: c[1], f: .32, vivo: 1, ritaglio: { d: sagomaArco() } }] },
      { z: .13, perno: [500, 560], film: (t, ora) => ({ o: tra(t, S0 + 1.1, S0 + 1.9), s: .72 + .28 * tra(t, S0 + 1.1, S0 + 2.1, E.esce) + (t === Infinity ? 0 : .006 * Math.sin(ora * 1.2)), y: 50 * (1 - tra(t, S0 + 1.1, S0 + 2.1, E.esce)) }), p: CREATURE[e.nucleo](...POSTO[e.nucleo], c) },
      { z: .15, p: [{ d: sagomaArco(20) + sagomaArco(), buco: 1, v: .62 }, { d: 'M-900 712H1900V2600H-900Z', v: .3 }, { d: 'M-900 704H1900V726H-900Z', v: .66 }, { d: Array.from({ length: 24 }, (_, i) => `M${-860 + i * 116} 752h92v82h-92z`).join(''), s: 4, v: .46 }] },
      // I due rami partono dal davanzale e crescono fino alla chiave dell'arco.
      ...[-1, 1].map((q, i) => ({ z: .2, perno: [A.x + q * (A.l + 8), A.giu], film: t => { const u = tra(t, S0 + .9 + i * .12, S0 + 2.3 + i * .12, E.esce); return { s: Math.max(.001, u), g: q * -16 * (1 - u), o: +(u > 0) }; }, p: foglie(ramo(e.legno, lungoArco(q), 15, 7 + i * 5, 1.32), c) })),
      { z: .3, film: (t, ora) => ({ o: t >= S0 ? 0 : tra(t, 4, 4.6) * (.75 + .25 * Math.sin(ora * 9)) }), p: [{ d: tondo(...CASELLA, 92), luce, f: .22 }, { d: tondo(...CASELLA, 54), luce, f: .4 }, { d: stella(...CASELLA, 30), luce: '#ffffff' }] },
      ...prova(errori[0], .55, 2.15, [-330, -210], [560, -420], 1, cx, cy, '#5a4636', 5), ...prova(errori[1], 2.6, 3.75, [340, -230], [-520, 260], -1, cx, cy, '#4f8f6a', 9), ...cascano(3.8),
      // La scatola giusta lascia lo scaffale, scende fra le mani e si apre in un lampo.
      { z: .5, perno: CASELLA, film: (t, ora) => { const u = tra(t, S0, S0 + .62), trema = t > 4.2 && t < S0 ? Math.sin(ora * 46) * 2.5 : 0; return { x: (px - CASELLA[0]) * u + trema, y: (py - CASELLA[1]) * u - Math.sin(u * Math.PI) * 90, s: 1 + 2.2 * u, g: -380 * u, o: t < 4 || t > S0 + .66 ? 0 : 1 }; }, p: [{ d: rett(CASELLA[0] - 40, CASELLA[1] - 12, 80, 25), luce: '#5c1f22' }, { d: rett(CASELLA[0] - 40, CASELLA[1] - 12, 80, 6), luce: '#a8483a' }, { d: rett(CASELLA[0] - 10, CASELLA[1] - 4, 20, 13), luce: '#f0d29a' }] },
      { z: .5, perno: [px, py], film: t => ({ s: .1 + 3.4 * tra(t, S0 + .6, S0 + 1.2, E.esce), o: t < S0 + .6 ? 0 : 1 - tra(t, S0 + .72, S0 + 1.25) }), p: [{ d: tondo(f1(px), f1(py), 150), luce, f: .8 }, { d: tondo(f1(px), f1(py), 96), luce: '#ffffff' }] },
      { z: .5, perno: [px, py], film: (t, ora) => { const u = tra(t, S0 + .66, S0 + 1.7, E.esce); return { s: Math.max(.001, scatto((t - S0 - .66) / .9)), g: -400 * (1 - u) + (t === Infinity ? 0 : Math.sin(ora * 1.1) * .8 * u), y: t === Infinity ? 0 : -70 * (1 - u) + Math.sin(ora * 1.3) * 3 * u, o: +(t >= S0 + .66) }; }, p: [{ d: raggi(px, py, 24, 112, 15, -Math.PI, 2 * Math.PI, .05), luce, f: .55, vivo: 1 }, ...Disegno.forme(e, t), { d: tondo(f1(px), f1(py), 26), luce, f: .6 }, { d: stella(f1(px), f1(py), 44), luce: '#ffffff', vivo: 1 }, { d: [[46, -44, 11], [-52, -46, 9], [58, 26, 8], [6, 66, 8], [-40, 40, 6]].map(([x, y, s]) => stella(f1(px + x), f1(py + y), s)).join(''), luce: '#ffffff', vivo: 1 }] },
      { z: .8, dopo: 0, dura: 650, p: [
        // La scala per gli scaffali alti e i lumi: si vedono solo negli schermi larghi.
        { d: 'M1180 872L1236 150M1300 872L1330 150' + Array.from({ length: 9 }, (_, i) => `M${f1(1186 + i * 5.600)} ${800 - i * 72}L${f1(1303 + i * 3)} ${800 - i * 72}`).join(''), s: 11 }, ...[-190, 1040].flatMap(x => [{ d: `M${x - 3} -300h6V262h-6zM${x - 26} 262h52l13 20h-78zM${x - 34} 282h68l-9 58h-50z` }, { d: `M${x - 25} 288h50l-6 44h-38z`, luce: c[1], vivo: 1 }]),
        // L'astuccio aperto, con il cuscino vuoto, e gli altri provati prima.
        { d: 'M150 872V826H330V872ZM140 830L118 772H300L330 830Z' }, { d: 'M160 834H320V846H160Z', luce: c[3] }, { d: 'M132 780H294L312 822H148Z', luce: c[3], f: .8 }, { d: rett(690, 842, 176, 30) + rett(704, 812, 150, 28) + rett(696, 784, 160, 26) }, { d: rett(768, 850, 20, 13) + rett(768, 819, 20, 13) + rett(766, 790, 20, 13), luce: c[2], f: .8 },
        ...attore(496, 880, 1.94, { capo: 'cappello', testa: -16, testone: 1.06, mano: mani[1], altra: mani[0], tagli: c[1], occhio: { guarda: [600, 560] } }), piano(872)] }] };
  }
  window.Finale = { scena, ramo, foglie, FOGLIE, RAMI, CREATURE, POSTO };
})();
