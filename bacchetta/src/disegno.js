// La bacchetta rivelata: disegnata da colore del legno, impugnatura e lunghezza vera. Nessuna immagine presa da altri.
(function () {
  const { f1, raggi, stella, terra, ragazzo, tondo } = Forbici;
  // Colore del legno: [base, luce, venatura].
  const COLORI = { chiaro: ['#b98350', '#e6bd88', '#6f4525'], giallo: ['#d9ab57', '#f7dc98', '#8f6524'], rosso: ['#8e3d27', '#cf7a54', '#4a1a10'], scuro: ['#5c3823', '#9a6a45', '#2c180d'], nero: ['#2d262a', '#6d6068', '#0c090b'], bianco: ['#e8dcc6', '#fffaf0', '#a08f74'] };
  // Profili dell'impugnatura: [distanza dal pomolo, mezzo spessore].
  const PROFILI = {
    intagliata: [[0, 0], [2, 9], [14, 17], [27, 11], [33, 8], [40, 14], [52, 14], [58, 8], [72, 12], [100, 16], [128, 12], [138, 8], [145, 14], [156, 14], [163, 9]],
    corda: [[0, 0], [2, 11], [12, 15], [80, 15], [146, 13], [152, 16], [160, 16], [167, 9]],
    sfera: [[0, 0], [3, 13], [20, 23], [37, 13], [42, 8], [50, 13], [58, 8], [100, 12], [146, 11], [154, 16], [162, 16], [169, 9]],
  };
  // Un tornito: il profilo sopra, lo stesso capovolto sotto, con gli spigoli ammorbiditi.
  function tornito(punti) {
    const giro = [...punti, ...[...punti].reverse().map(([x, w]) => [x, -w])].map(([x, y]) => [x, -y]), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let d = '';
    giro.forEach((p, i) => { const q = giro[(i + 1) % giro.length], [x, y] = m(p, q); d += i ? `Q${f1(p[0])} ${f1(p[1])} ${f1(x)} ${f1(y)}` : `M${f1(x)} ${f1(y)}`; });
    const [x, y] = m(giro[0], giro[1]); return d + `Q${f1(giro[0][0])} ${f1(giro[0][1])} ${f1(x)} ${f1(y)}Z`;
  }
  // Le forme della bacchetta, distesa da sinistra a destra: pomolo in 0, punta in `lunga`.
  function forme({ colore, impugnatura, lunga }, t) {
    const [base, luce, vena] = COLORI[colore], P = PROFILI[impugnatura], corpo = tornito([...P, [lunga * .7, 6.5], [lunga - 3, 3.6], [lunga, 2]]), q = [];
    q.push({ t, d: corpo, s: 9 }, { t, d: corpo, luce: base });
    q.push({ t, d: `M176-3L${f1(lunga - 12)}-1`, s: 2.6, luce, f: .85 }, { t, d: `M182 4Q${f1(lunga * .5)} 2 ${f1(lunga * .74)} 2.500`, s: 1.6, luce: vena, f: .8 });
    if (impugnatura === 'corda') q.push({ t, d: Array.from({ length: 11 }, (_, i) => `M${16 + i * 12}-13Q${26 + i * 12} 0 ${22 + i * 12} 13`).join(''), s: 3.4, luce: vena }, { t, d: Array.from({ length: 11 }, (_, i) => `M${20 + i * 12}-12Q${29 + i * 12}-4 ${28 + i * 12} 2`).join(''), s: 2, luce });
    if (impugnatura === 'intagliata') q.push({ t, d: 'M33-7V7M58-7V7M138-7V7M163-8V8M66 0C78-14 88 12 100 0S122-12 134 0', s: 2.6, luce: vena }, { t, d: 'M8-9Q14-14 21-10M42-10H50M147-10H154M82-10Q100-14 116-9', s: 2.4, luce });
    if (impugnatura === 'sfera') q.push({ t, d: 'M41-7V7M59-7V7M151-9V9M166-8V8M8 6Q20 16 33 6', s: 2.6, luce: vena }, { t, d: tondo(14, -8, 4) + 'M66-7Q100-9 142-7', s: 2.4, luce });
    return q;
  }
  const punta = (cx, cy, giro, lunga, scala) => { const a = giro * Math.PI / 180, l = lunga * scala / 2; return [cx + Math.cos(a) * l, cy + Math.sin(a) * l]; };

  // La scena finale: la bacchetta sospesa sopra chi l'ha trovata, con la scia del suo nucleo. Un pollice vale sempre lo stesso.
  function scena({ colore, impugnatura, pollici, tinta }) {
    const c = TINTE[tinta], scala = 1.4, lunga = pollici * 31, cx = 500, cy = 505, giro = -34, [px, py] = punta(cx, cy, giro, lunga, scala), t = `translate(${cx} ${cy}) rotate(${giro}) scale(${scala}) translate(${f1(-lunga / 2)} 0)`;
    const onda = (fase, a) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = lunga * (.02 + i / 60), k = Math.sin(Math.min(1, i / 60) * Math.PI); d += `${i ? 'L' : 'M'}${f1(x)} ${f1(Math.sin(i * .33 + fase) * a * k)}`; } return d; };
    return { q: [205, 905, 800], sole: [px, py, .06], p: () => [
      { z: .1, p: [{ d: raggi(px, py, 60, 330, 21, -Math.PI, 2 * Math.PI, .04), luce: c[2], f: .5, vivo: 1 }] },
      { z: .25, cresce: [500, 800], p: [{ t, d: onda(0, 44), s: 4, luce: c[1], f: .9 }, { t, d: onda(2.1, 34), s: 3, luce: c[2], f: .9 }, { t, d: onda(4.2, 52), s: 2, luce: c[3], f: .9 }] },
      { z: .35, cresce: [500, 800], p: [...forme({ colore, impugnatura, lunga }, t), { d: tondo(px, py, 26), luce: c[2], f: .55 }, { d: stella(f1(px), f1(py), 56), luce: '#ffffff', vivo: 1 }, { d: [[70, -60, 14], [-64, -72, 11], [92, 34, 9], [20, -112, 9], [-30, 84, 8]].map(([x, y, s]) => stella(f1(px + x), f1(py + y), s)).join(''), luce: c[2], vivo: 1 }] },
      { z: .8, dopo: 0, dura: 650, p: [terra(872, 211, 20), ragazzo(500, 876, 1.55)] }] };
  }
  window.Disegno = { forme, scena, COLORI };
})();
