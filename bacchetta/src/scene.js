// I 7 fondali della bacchetta, composti con le sagome comuni.
// tinta = la luce del luogo e dell'ora; q = inquadratura [alto, basso, larghezza minima]; sole = [x, y, raggio] della luce; p() = piani dal più lontano al più vicino.
(function () {
  const { caso, f1, albero, abete, colle, terra, piano, cespuglio, guglia, merli, arco, parete, scaffale, tondo, rett, stella, raggi, ragazzo, bimbo, maga, professore, candela, posa, disco, ali } = Forbici;
  const tinta = (id, i) => TINTE[Dati.DOMANDE.find(d => d.id === id).risposte[i].c], archi = (xs, y, w, h) => xs.map(x => arco(x, y, w, h)).join('');
  // Le risposte come lumi disposti ad arco, ognuna con la sua sagoma.
  const lumi = (id, cx, cy, rx, ry, r, da, a) => { const R = Dati.DOMANDE.find(d => d.id === id).risposte, n = R.length; return R.flatMap((v, i) => { const t = Math.PI * (da + (a - da) * i / (n - 1)); return disco(v.k, f1(cx + Math.cos(t) * rx), f1(cy + Math.sin(t) * ry), r, [tinta(id, i)[3], tinta(id, i)[1]], i, r / 36); }); };
  // Le risposte come lumi in punti scelti a mano, fuori dai comandi in alto.
  const posti = (id, r, punti) => Dati.DOMANDE.find(d => d.id === id).risposte.flatMap((v, i) => disco(v.k, ...punti[i], r, [tinta(id, i)[3], tinta(id, i)[1]], i));
  // L'occhio: l'iride è una sola e prende intera il colore della risposta indicata. Ogni riga: [orlo, fondo, chiaro, corona].
  const IRIDI = [['#1d100b', '#4a2c1e', '#6d4530', '#8a5a3c'], ['#3b1d0e', '#8a4f2b', '#b9764a', '#d99a63'], ['#46330f', '#a5803a', '#8fa34e', '#d9a441'], ['#123c66', '#4a9bd8', '#8ccbf2', '#d8f0ff'], ['#2b3f58', '#7f9cba', '#b4cadd', '#e4edf5'], ['#0d4048', '#2f9a9c', '#74cdbf', '#e2dc90'], ['#1f3d15', '#5a9b3f', '#97c767', '#e3c65a'], ['#3a3a3a', '#8f8f90', '#c4c4c4', '#f2f2f2'], ['#33154f', '#9450b8', '#e08fc9', '#ffd36b']];
  const strato = j => ({ luce: ['#5c5148', '#cfc4b0', '#e6dcc9', '#f6eedd'][j], tinte: IRIDI.map(c => c[j]) });
  const corolla = (x, y, r, n, h, seme) => { const g = caso(seme); return Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, q = i % 2 ? r : r + h * (.5 + g() * .8); return `${i ? 'L' : 'M'}${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; }).join('') + 'Z'; };
  const ciglia = [[196, 424, -2.52, 60], [250, 372, -2.32, 74], [314, 330, -2.1, 84], [384, 302, -1.86, 92], [458, 288, -1.66, 96], [534, 287, -1.46, 96], [608, 300, -1.26, 92], [678, 326, -1.04, 86], [742, 366, -.84, 78], [796, 414, -.64, 66]].map(([x, y, a, l]) => { const s = a < -1.57 ? -1 : 1, X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l, u = Math.cos(a + 1.57) * 10, v = Math.sin(a + 1.57) * 10, mx = x + Math.cos(a - s * .34) * l * .6, my = y + Math.sin(a - s * .34) * l * .6; return `M${f1(x - u)} ${f1(y - v)}Q${f1(mx - u * .5)} ${f1(my - v * .5)} ${f1(X)} ${f1(Y)}Q${f1(mx + u * .5)} ${f1(my + v * .5)} ${f1(x + u)} ${f1(y + v)}Z`; }).join('');
  const BULBO = 'M150 500C236 372 372 318 500 318S764 372 850 494C772 612 640 662 500 662S234 610 150 500Z';
  const scatole = (x, w, righe, seme) => righe.map((y, j) => { const r = caso(seme + j * 7); let d = rett(x, y, w, 9), q = x + 4; while (q < x + w - 20) { const l = 34 + r() * 40, h = 12 + r() * 8, n = 2 + Math.floor(r() * 4); for (let k = 0; k < n; k++) d += rett(f1(q + r() * 5), f1(y - (k + 1) * (h + 2)), f1(Math.min(l, x + w - q - 4)), f1(h)); q += l + 9; } return d; }).join('');

  const BOSCO = { d: rett(385, 200, 230, 700) };

  const SCENE = {
    height: { tinta: 'terra', q: [225, 890, 780], sole: [500, 520, .1], p: () => [
      { z: .1, p: [{ d: scatole(-160, 280, [330, 440, 550, 660, 770], 3) + scatole(880, 300, [330, 440, 550, 660, 770], 31), v: .5 }] },
      { z: .3, p: [250, 500, 750].map((x, i) => ({ d: arco(x, 860, 206, 580), luce: tinta('height', i)[1], voce: i, riposo: .62 })) },
      { z: .4, p: [{ d: parete(archi([250, 500, 750], 860, 206, 580)), v: .46, buco: 1 }, { d: [372, 628].map(x => rett(x - 7, 300, 14, 560) + Array.from({ length: 13 }, (_, i) => rett(x - (i % 2 ? 16 : 24), 330 + i * 42, i % 2 ? 32 : 48, 5)).join('')).join('') }] },
      { z: .8, p: [piano(868), ragazzo(250, 872, 2.5), bimbo(500, 872, 1.75), maga(750, 872, 3.6, -1)] }] },
    eyes: { tinta: 'sabbia', q: [205, 890, 800], sole: [490, 552, .12], p: () => { const t = 'translate(490 552) scale(.84) translate(-500 -484)', dentro = { d: BULBO, t }; return [
      { z: .1, p: [{ d: 'M168 330C262 222 392 190 520 196C640 202 752 244 838 330C740 268 634 244 514 240C392 236 268 262 168 330Z', v: .7 }] },
      { z: .2, p: [{ d: ciglia }, { d: 'M104 508C206 344 356 278 500 278S800 340 896 494C806 646 654 698 500 698S198 644 104 508Z' }, { d: BULBO, luce: '#fff8ea' }, { d: 'M150 500C172 470 196 446 222 426C236 470 230 522 206 550C184 536 166 520 150 500Z', luce: '#f0a08c', f: .75, ritaglio: dentro }] },
      { z: .24, p: [{ d: tondo(500, 484, 168), ...strato(0) }, { d: tondo(500, 484, 154), ...strato(1) }, { d: corolla(500, 484, 96, 46, 44, 4), ...strato(2) }, { d: raggi(500, 484, 64, 150, 62, -Math.PI, Math.PI, .012), ...strato(0), f: .3 }, { d: raggi(500, 484, 70, 138, 38, -Math.PI, Math.PI, .01), ...strato(3), f: .5 }, { d: corolla(500, 484, 68, 30, 20, 9), ...strato(3) }, { d: tondo(500, 484, 64) },
        { d: 'M150 500C236 372 372 318 500 318S764 372 850 494C764 412 636 366 500 366S236 416 150 500Z', f: .3 }, { d: 'M536 404q34-8 48 26q6 30-22 40q-34 6-44-24q-6-32 18-42z', luce: '#ffffff', f: .95 }, { d: tondo(444, 546, 13), luce: '#ffffff', f: .8 }].map(p => ({ ...p, ritaglio: dentro })) },
      { z: .85, p: [terra(872, 221, 22), ragazzo(500, 876, 1.2)] }].map((f, i) => i < 3 ? { ...f, p: f.p.map(p => ({ ...p, t })) } : f); } },
    birth: { tinta: 'tacere', q: [215, 890, 680], sole: [500, 470, .13], p: () => [
      { z: .1, p: [{ d: parete(archi([110, 890], 800, 220, 560)), v: .4, buco: 1 }] },
      { z: .3, p: [{ d: `M236 262H764V790H236Z${rett(330, 238, 16, 60)}${rett(654, 238, 16, 60)}` }, { d: rett(256, 330, 488, 440), luce: '#fff3d6' }, ...[0, 1].map(i => ({ d: Array.from({ length: 31 }, (_, k) => k).filter(k => (k + 1) % 2 === i).map(k => rett(270 + k % 7 * 67, 344 + Math.floor(k / 7) * 84, 58, 74)).join(''), luce: tinta('birth', i)[i ? 0 : 3], voce: i })), { d: stella(500, 296, 20) + stella(420, 296, 11) + stella(580, 296, 11), luce: '#ffd98a' }] },
      { z: .85, p: [piano(872), bimbo(500, 874, 1.75), ...candela(262, 870, 46, '#ffd98a'), ...candela(742, 870, 66, '#ffd98a')] }] },
    pride: { tinta: 'alba', q: [215, 890, 800], sole: [500, 700, .1], p: () => [
      { z: .1, p: [{ d: colle(700, 60, 231) + [40, 130, 880, 970].map((x, i) => abete(x, 740, 250 - i * 14, i + 80)).join(''), v: .34 }] },
      { z: .4, p: posti('pride', 72, [[182, 664], [242, 516], [352, 402], [494, 356], [634, 402], [716, 526], [812, 660]]) },
      { z: .6, p: [{ d: raggi(500, 700, 34, 150, 15, -Math.PI, 2 * Math.PI, .06), luce: '#fff3c4', f: .85, vivo: 1 }] },
      { z: .85, p: [terra(872, 233, 24), maga(500, 876, 1.95)] }] },
    road: { tinta: 'prima', q: [235, 890, 790], sole: [500, 470, .12], p: () => [
      { z: .1, p: [
        ...[236, 500, 764].map((x, i) => ({ d: rett(x - 124, 240, 248, 620), luce: ['#a8e0e4', '#d8e39a', '#ffc9a0'][i], voce: i, riposo: .62 })),
        { d: tondo(262, 420, 34), luce: '#fffdf0', voce: 0, riposo: .62 }, { d: 'M100 560Q140 540 180 560T260 560T340 560T420 560V860H100Z', luce: '#3f97a0', voce: 0, riposo: .62 }, { d: 'M100 640Q140 622 180 640T260 640T340 640V860H100Z', luce: '#1f6674', voce: 0, riposo: .62 }, ...posa('veliero', 214, 540, 2.2),
        ...[{ d: 'M376 690Q440 668 500 684T624 676V860H376Z', luce: '#8fb04e', voce: 1, riposo: .62 }, { d: [404, 440, 560, 596].map((x, i) => abete(x, 704, 130 + (i * 53) % 70, i + 3)).join(''), v: .5 }, { d: 'M412 860C432 800 552 782 520 738C504 716 494 702 502 688H512C512 702 536 716 548 738C578 790 560 810 598 860Z', luce: '#fbf6d4', voce: 1, riposo: .62 }, { d: abete(396, 862, 300, 4) + abete(612, 866, 340, 6), v: .92 }].map(p => ({ ...p, ritaglio: BOSCO })),
        { d: guglia(700, 640, 40, 90) + guglia(764, 570, 60, 130) + guglia(826, 630, 44, 100) + merli(690, 690, 150, 5) + rett(650, 760, 240, 100) }, { d: [[764, 620], [764, 670], [700, 690], [826, 690]].map(([x, y]) => rett(x - 6, y, 12, 22)).join(''), luce: '#ffd06b', voce: 2, riposo: .62, vivo: 1 }] },
      { z: .5, p: [{ d: parete(archi([236, 500, 764], 850, 214, 560)), v: .56, buco: 1 }] },
      { z: .85, p: [terra(860, 241, 20), ragazzo(500, 878, 1.15)] }] },
    fear: { tinta: 'notte', q: [205, 890, 760], sole: [500, 400, .1], p: () => [
      { z: .1, p: [{ d: [-200, -80, 40, 160, 280, 400, 520, 640, 760, 880, 1000, 1120].map(x => rett(x, -300, 7, 1200)).join(''), v: .24 }] },
      { z: .3, p: posti('fear', 86, [[204, 640], [306, 458], [488, 348], [672, 452], [796, 632]]) },
      { z: .5, p: [{ d: tondo(452, 640, 11) + tondo(468, 604, 16), luce: '#fff3d6', f: .8 }] },
      { z: .7, p: [{ d: 'M270 880V650c0-26 40-26 40 0v84H760v-34c0-22 36-22 36 0V880H766V850H300V880zM310 752C390 704 500 720 580 742C650 712 716 720 760 748V804H310z' }, bimbo(402, 776, 1.7)] }, { z: .9, p: [piano(872)] }] },
    artefact: { tinta: 'viola', q: [205, 890, 800], sole: [500, 690, .1], p: () => [
      { z: .1, p: [{ d: scaffale(-150, 230, [330, 460, 590, 720], 9, 5) + scaffale(920, 230, [330, 460, 590, 720], 9, 70), v: .5 }, { d: ali(500, 250, 20) + ali(560, 280, 13), v: .6 }] },
      { z: .3, p: [{ d: raggi(500, 730, 60, 520, 19, -Math.PI, Math.PI, .03), luce: '#fff3c4', f: .4, vivo: 1 }] },
      { z: .4, p: [[206, 690], [246, 540], [356, 424], [500, 378], [644, 424], [754, 556], [794, 706]].flatMap(([x, y], i) => [{ d: tondo(x, y - 66, 84), luce: tinta('artefact', i)[1], f: .5, voce: i }, ...Oggetti.posa(['specchio', 'bottiglia', 'chiave', 'pugnale', 'rotolo', 'gemma', 'guanto'][i], x, y, 148, i)]) },
      { z: .7, p: Oggetti.posa('baule', 500, 876, 330) },
      { z: .85, p: [piano(872), ragazzo(262, 874, 1.35), bimbo(742, 874, 1.35)] }] },
  };
  window.Scene = { SCENE };
})();
