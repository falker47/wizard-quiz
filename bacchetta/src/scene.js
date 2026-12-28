// I 7 fondali della bacchetta, composti con le sagome comuni: segnaposto fino alle immagini definitive.
// q = inquadratura [alto, basso, larghezza minima]; sole = [x, y, raggio] della luce; p() = piani dal più lontano al più vicino.
(function () {
  const { caso, f1, albero, abete, colle, terra, piano, cespuglio, guglia, merli, arco, parete, scaffale, tondo, rett, stella, raggi, ragazzo, bimbo, maga, professore, candela, posa, disco, ali } = Forbici;
  const tinta = (id, i) => TINTE[Dati.DOMANDE.find(d => d.id === id).risposte[i].c], archi = (xs, y, w, h) => xs.map(x => arco(x, y, w, h)).join('');
  // Le risposte come lumi disposti ad arco, ognuna con la sua sagoma.
  const lumi = (id, cx, cy, rx, ry, r, da, a) => { const R = Dati.DOMANDE.find(d => d.id === id).risposte, n = R.length; return R.flatMap((v, i) => { const t = Math.PI * (da + (a - da) * i / (n - 1)); return disco(v.k, f1(cx + Math.cos(t) * rx), f1(cy + Math.sin(t) * ry), r, [tinta(id, i)[3], tinta(id, i)[1]], i, r / 36); }); };
  const spicchio = (x, y, r, a, b) => `M${x} ${y}L${f1(x + Math.cos(a) * r)} ${f1(y + Math.sin(a) * r)}A${r} ${r} 0 0 1 ${f1(x + Math.cos(b) * r)} ${f1(y + Math.sin(b) * r)}Z`;
  const scatole = (x, w, righe, seme) => righe.map((y, j) => { const r = caso(seme + j * 7); let d = rett(x, y, w, 9), q = x + 4; while (q < x + w - 20) { const l = 34 + r() * 40, h = 12 + r() * 8, n = 2 + Math.floor(r() * 4); for (let k = 0; k < n; k++) d += rett(f1(q + r() * 5), f1(y - (k + 1) * (h + 2)), f1(Math.min(l, x + w - q - 4)), f1(h)); q += l + 9; } return d; }).join('');

  const SCENE = {
    height: { q: [225, 890, 780], sole: [500, 520, .1], p: () => [
      { z: .1, p: [{ d: scatole(-160, 280, [330, 440, 550, 660, 770], 3) + scatole(880, 300, [330, 440, 550, 660, 770], 31), v: .5 }] },
      { z: .3, p: [250, 500, 750].map((x, i) => ({ d: arco(x, 860, 206, 580), luce: tinta('height', i)[1], voce: i, f: .92 })) },
      { z: .4, p: [{ d: parete(archi([250, 500, 750], 860, 206, 580)), v: .72, buco: 1 }, { d: [372, 628].map(x => rett(x - 7, 300, 14, 560) + Array.from({ length: 13 }, (_, i) => rett(x - (i % 2 ? 16 : 24), 330 + i * 42, i % 2 ? 32 : 48, 5)).join('')).join('') }] },
      { z: .8, p: [piano(868), ragazzo(250, 872, 2.5), bimbo(500, 872, 1.75), maga(750, 872, 3.6, -1)] }] },
    eyes: { q: [215, 890, 740], sole: [500, 490, .12], p: () => [
      { z: .1, p: [{ d: Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1.12 + i * .076), x = 500 + Math.cos(a) * 330, y = 520 + Math.sin(a) * 210; return `M${f1(x - 9)} ${f1(y)}L${f1(x + Math.cos(a) * 76)} ${f1(y + Math.sin(a) * 92)}L${f1(x + 9)} ${f1(y)}Z`; }).join('') }] },
      { z: .2, p: [{ d: 'M130 500Q500 130 870 500Q500 850 130 500Z' }, { d: 'M168 500Q500 178 832 500Q500 806 168 500Z', luce: '#fff8ea' }, { d: tondo(500, 492, 168) }] },
      { z: .26, p: [...['#5a3828', '#8d5230', '#b98a3e', '#4f9cd6', '#8fa9c4', '#3f9aa0', '#5f9f45', '#97a1ab', '#9a56b8'].map((luce, i) => ({ d: spicchio(500, 492, 158, -Math.PI / 2 + i * .6981, -Math.PI / 2 + (i + 1) * .6981), luce, voce: i })), { d: raggi(500, 492, 76, 154, 54, -Math.PI, 2 * Math.PI, .016), f: .35 }, { d: tondo(500, 492, 72) }, { d: tondo(530, 452, 20) + tondo(474, 520, 9), luce: '#ffffff' }] },
      { z: .85, p: [terra(872, 221, 22), ragazzo(500, 876, 1.3)] }] },
    birth: { q: [215, 890, 680], sole: [500, 470, .13], p: () => [
      { z: .1, p: [{ d: parete(archi([110, 890], 800, 220, 560)), v: .4, buco: 1 }] },
      { z: .3, p: [{ d: `M236 262H764V790H236Z${rett(330, 238, 16, 60)}${rett(654, 238, 16, 60)}` }, { d: rett(256, 330, 488, 440), luce: '#fff3d6' }, ...[0, 1].map(i => ({ d: Array.from({ length: 31 }, (_, k) => k).filter(k => (k + 1) % 2 === i).map(k => rett(270 + k % 7 * 67, 344 + Math.floor(k / 7) * 84, 58, 74)).join(''), luce: tinta('birth', i)[i ? 0 : 3], voce: i })), { d: stella(500, 296, 20) + stella(420, 296, 11) + stella(580, 296, 11), luce: '#ffd98a' }] },
      { z: .85, p: [piano(872), bimbo(500, 874, 1.75), ...candela(262, 870, 46, '#ffd98a'), ...candela(742, 870, 66, '#ffd98a')] }] },
    pride: { q: [215, 890, 800], sole: [500, 700, .1], p: () => [
      { z: .1, p: [{ d: colle(700, 60, 231) + [40, 130, 880, 970].map((x, i) => abete(x, 740, 250 - i * 14, i + 80)).join(''), v: .34 }] },
      { z: .4, p: lumi('pride', 500, 652, 330, 340, 60, 1.03, 1.97) },
      { z: .6, p: [{ d: raggi(500, 700, 34, 150, 15, -Math.PI, 2 * Math.PI, .06), luce: '#fff3c4', f: .85, vivo: 1 }] },
      { z: .85, p: [terra(872, 233, 24), maga(500, 876, 1.95)] }] },
    road: { q: [235, 890, 790], sole: [500, 470, .12], p: () => [
      { z: .1, p: [
        ...[236, 500, 764].map((x, i) => ({ d: rett(x - 124, 240, 248, 620), luce: ['#a8e0e4', '#d8e39a', '#ffc9a0'][i], voce: i })),
        { d: tondo(262, 420, 34), luce: '#fffdf0', voce: 0 }, { d: 'M100 560Q140 540 180 560T260 560T340 560T420 560V860H100Z', luce: '#3f97a0', voce: 0 }, { d: 'M100 640Q140 622 180 640T260 640T340 640V860H100Z', luce: '#1f6674', voce: 0 }, ...posa('veliero', 214, 540, 2.2),
        { d: abete(424, 830, 330, 4) + abete(576, 830, 380, 6) + abete(470, 700, 170, 9) + abete(532, 696, 150, 12) + rett(376, 696, 248, 12) }, { d: 'M448 860Q520 770 490 708H504Q530 770 566 860Z', luce: '#f4f3cf', voce: 1 },
        { d: guglia(700, 640, 40, 90) + guglia(764, 570, 60, 130) + guglia(826, 630, 44, 100) + merli(690, 690, 150, 5) + rett(650, 760, 240, 100) }, { d: [[764, 620], [764, 670], [700, 690], [826, 690]].map(([x, y]) => rett(x - 6, y, 12, 22)).join(''), luce: '#ffd06b', voce: 2, vivo: 1 }] },
      { z: .5, p: [{ d: parete(archi([236, 500, 764], 850, 214, 560)), v: .86, buco: 1 }] },
      { z: .85, p: [terra(860, 241, 20), ragazzo(500, 878, 1.35)] }] },
    fear: { q: [205, 890, 760], sole: [500, 400, .1], p: () => [
      { z: .1, p: [{ d: [-200, -80, 40, 160, 280, 400, 520, 640, 760, 880, 1000, 1120].map(x => rett(x, -300, 7, 1200)).join(''), v: .24 }] },
      { z: .3, p: lumi('fear', 500, 640, 312, 330, 76, 1.04, 1.96) },
      { z: .5, p: [{ d: tondo(452, 640, 11) + tondo(468, 604, 16), luce: '#fff3d6', f: .8 }] },
      { z: .7, p: [{ d: 'M270 880V650c0-26 40-26 40 0v84H760v-34c0-22 36-22 36 0V880H766V850H300V880zM310 752C390 704 500 720 580 742C650 712 716 720 760 748V804H310z' }, bimbo(402, 776, 1.7)] }, { z: .9, p: [piano(872)] }] },
    artefact: { q: [205, 890, 800], sole: [500, 690, .1], p: () => [
      { z: .1, p: [{ d: scaffale(-150, 230, [330, 460, 590, 720], 9, 5) + scaffale(920, 230, [330, 460, 590, 720], 9, 70), v: .5 }, { d: ali(500, 250, 20) + ali(560, 280, 13), v: .6 }] },
      { z: .3, p: [{ d: raggi(500, 730, 60, 520, 19, -Math.PI, Math.PI, .03), luce: '#fff3c4', f: .4, vivo: 1 }] },
      { z: .4, p: lumi('artefact', 500, 650, 336, 342, 62, 1.03, 1.97) },
      { z: .7, p: [{ d: 'M342 700L322 610Q500 560 678 610L658 700Z' }, { d: 'M356 700Q500 660 644 700V730H356Z', luce: '#fff3c4' }, { d: 'M330 722H670V872H330Z' }, { d: 'M330 762H670M404 722V872M596 722V872', s: 4, luce: '#c9a13c' }, { d: rett(482, 746, 36, 42), luce: '#ffd65c' }] },
      { z: .85, p: [piano(870), ragazzo(238, 872, 1.6), ...candela(790, 870, 74, '#ffd98a')] }] },
  };
  window.Scene = { SCENE };
})();
