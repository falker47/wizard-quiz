// I 7 fondali del patronus, uno per gruppo di domande, composti con le sagome comuni: segnaposto fino alle immagini definitive.
// I lumi d'argento seguono la risposta indicata. In fondo, la radura della rivelazione.
(function () {
  const { caso, f1, albero, abete, colle, erba, terra, cespuglio, felci, guglia, merli, arco, parete, tondo, ovale, stella, raggi, ricciolo, ragazzo, posa } = Forbici, LUME = '#f4fbff', ALONE = '#cfe6ff';
  const lume = (x, y, r, voce) => [{ d: tondo(x, y, r * 2.1), luce: ALONE, f: .22, voce }, { d: tondo(x, y, r * 1.45), luce: ALONE, f: .4, voce }, { d: tondo(x, y, r), luce: LUME, voce, vivo: 1 }, { d: raggi(x, y, r * 1.2, r * 2.6, 13, -Math.PI, 2 * Math.PI, .05), luce: LUME, f: .55, voce, vivo: 1 }];
  const scia = (d, voce, s = 5) => ({ d, s, luce: ALONE, f: .7, voce, vivo: 1 });
  const occhi = (x, y, s, voce) => ({ d: ovale(x - 17 * s, y, 11 * s, 8 * s) + ovale(x + 17 * s, y, 11 * s, 8 * s), luce: LUME, voce, vivo: 1 });
  const bacchetta = (x, y, s, luce = 1) => [{ d: `M${f1(x + 30 * s)} ${f1(y - 45 * s)}L${f1(x + 52 * s)} ${f1(y - 76 * s)}`, s: 5 }, ...(luce ? [{ d: stella(f1(x + 54 * s), f1(y - 80 * s), 17), luce: LUME, vivo: 1 }] : [])];
  const selva = (y, seme, v, xs = [-160, -70, 20, 110, 890, 980, 1070, 1160]) => ({ d: colle(y, 40, seme) + xs.map((x, i) => abete(x, y + 20, 260 + (i * 61) % 130, seme + i)).join(''), v });
  const fiocchi = (seme, n) => { const r = caso(seme); return Array.from({ length: n }, () => tondo(-300 + r() * 1600, 200 + r() * 680, f1(1.6 + r() * 4))).join(''); };

  const SCENE = [
    // 1. La radura di notte.
    { q: [215, 890, 720], sole: [500, 420, .1], p: () => [
      { z: .1, p: [selva(700, 301, .34)] }, { z: .3, p: [selva(780, 311, .6, [-120, 0, 90, 930, 1020, 1130])] },
      { z: .5, p: [...lume(276, 500, 30, 0), ...lume(500, 380, 36, 1), ...lume(724, 500, 30, 2)] },
      { z: .8, p: [terra(872, 303, 26), ragazzo(500, 876, 1.75), ...bacchetta(500, 876, 1.75)] }, { z: 1, p: [{ d: albero(70, 1000, 780, 44, { chioma: .44, piega: .35 }) + albero(960, 1000, 740, 47, { chioma: .44, piega: -.35 }) }] }] },
    // 2. Il lago.
    { q: [225, 895, 700], sole: [500, 470, .11], p: () => [
      { z: .1, p: [{ d: colle(610, 120, 321), v: .28 }, { d: colle(650, 50, 322) + Array.from({ length: 16 }, (_, i) => abete(-80 + i * 76, 670, 70 + (i * 37) % 60, i + 330)).join(''), v: .5 }] },
      { z: .3, p: [{ d: 'M-3400 690H4400V2600H-3400Z', v: .66 }, ...[330, 670].flatMap((x, i) => [{ d: [0, 1, 2, 3, 4].map(k => ovale(x, 716 + k * 25, 74 - k * 11, 5)).join(''), luce: ALONE, f: .7, voce: i, vivo: 1 }]), { d: 'M120 740q40-9 80 0t80 0M720 770q40-9 80 0t80 0M430 800q40-9 80 0t80 0', s: 3.5, luce: ALONE, f: .4 }] },
      { z: .5, p: [...lume(330, 470, 38, 0), ...lume(670, 470, 38, 1)] },
      { z: .85, p: [{ d: 'M-3400 880H4400V2600H-3400Z' + erba(884, 325, 34) }, ragazzo(500, 884, 1.6), ...bacchetta(500, 884, 1.6), { d: Array.from({ length: 12 }, (_, i) => `M${120 + i * 13} 890q${-6 + i} -60 ${-14 + i * 3} -${96 + (i * 29) % 50}`).join(''), s: 4 }] }] },
    // 3. Il folto: qualcosa guarda.
    { q: [225, 890, 720], sole: [500, 520, .08], p: () => [
      { z: .1, p: [selva(690, 331, .36, [40, 130, 220, 320, 690, 790, 880, 970])] },
      { z: .35, p: [{ d: cespuglio(230, 860, 190, 300, 332) + cespuglio(770, 860, 190, 300, 334), v: .7 }, { d: cespuglio(500, 830, 170, 330, 336), v: .56 }, occhi(500, 610, 1.15, 1), occhi(236, 680, 1.3, 0), occhi(764, 680, 1.3, 2)] },
      { z: .6, p: [scia('M230 520Q300 440 270 360', 0), scia('M500 460Q560 400 510 320', 1), scia('M770 520Q700 440 740 360', 2)] },
      { z: .85, p: [terra(872, 337, 26), ragazzo(500, 876, 1.6), ...bacchetta(500, 876, 1.6)] }, { z: 1, p: [{ d: felci(110, 960, 190, -1.2) + felci(90, 960, 170, -1.9) + felci(900, 960, 200, -1.9) + felci(920, 960, 170, -1.2) + colle(960, 22, 338) }] }] },
    // 4. La collina: due lumi si posano sull'albero.
    { q: [215, 890, 680], sole: [500, 470, .12], p: () => [
      { z: .1, p: [{ d: colle(690, 80, 341), v: .28 }, { d: guglia(150, 640, 34, 76) + guglia(196, 610, 42, 92) + merli(130, 660, 90, 4), v: .34 }] }, { z: .3, p: [{ d: colle(780, 30, 342), v: .56 }] },
      { z: .5, p: [{ d: albero(500, 850, 640, 90, { foglie: false, chioma: .66 }) }, ...lume(320, 500, 32, 0), ...lume(690, 470, 32, 1)] },
      { z: .85, p: [terra(866, 343, 26), ragazzo(330, 872, 1.4), ...bacchetta(330, 872, 1.4)] }] },
    // 5. La luce si avvolge.
    { q: [205, 890, 720], sole: [500, 460, .14], p: () => [
      { z: .1, p: [selva(720, 351, .34)] },
      { z: .4, p: [[500, 470, 250, 1, 0], [500, 470, 250, 1, 2.094], [500, 470, 250, 1, 4.188]].map(([x, y, r, v, a], i) => ({ d: 'M' + ricciolo(x, y, r, v, a, 80).slice(1), s: 11, luce: LUME, f: .85, voce: i, vivo: 1 })) },
      { z: .5, p: [...[0, 1, 2].flatMap(i => { const a = i * 2.094; return lume(f1(500 + Math.cos(a) * 250), f1(470 + Math.sin(a) * 250), 20, i); }), { d: tondo(500, 470, 46), luce: LUME, vivo: 1 }] },
      { z: .85, p: [terra(872, 353, 26), ragazzo(500, 876, 1.35)] }] },
    // 6. La neve: uno di quelli rari.
    { q: [215, 890, 700], sole: [500, 520, .1], p: () => [
      { z: .1, p: [{ d: colle(640, 130, 361), v: .24 }, selva(720, 362, .4)] },
      { z: .4, p: [{ d: parete(arco(500, 860, 420, 560)).replace('M-900 -300H1900V2600H-900Z', '') + arco(500, 860, 330, 490), v: .8, buco: 1 }, ...lume(256, 470, 32, 0), ...lume(744, 470, 32, 1)] },
      { z: .85, p: [terra(872, 363, 12), ragazzo(500, 876, 1.5), ...bacchetta(500, 876, 1.5)] }, { z: 1, p: [{ d: fiocchi(5, 90), luce: LUME, f: .95 }] }] },
    // 7. La soglia.
    { q: [205, 890, 720], sole: [500, 560, .13], p: () => [
      { z: .1, p: [{ d: colle(700, 60, 371) + guglia(90, 640, 44, 110) + guglia(910, 640, 44, 110), v: .34 }] },
      { z: .3, p: [{ d: arco(500, 866, 300, 560), luce: LUME, f: .92, vivo: 1 }, { d: raggi(500, 600, 130, 460, 25, -Math.PI, Math.PI, .022), luce: ALONE, f: .5, vivo: 1 }] },
      { z: .5, p: [{ d: arco(500, 866, 380, 640) + arco(500, 866, 300, 560), buco: 1 }, { d: [-1, 1].map(q => arco(500 + q * 262, 866, 96, 330)).join('') }, ...lume(238, 480, 28, 0), ...lume(762, 480, 28, 1)] },
      { z: .85, p: [{ d: 'M350 872V852H650V872ZM320 892V870H680V892Z' }, terra(880, 373, 18), ragazzo(500, 858, 1.7)] }] },
  ];

  // ---- La rivelazione: colori al contrario, figura d'argento sul buio. Chi gioca resta in ombra. ----
  const TERRENO = '#060a1c', SEGNI = ['#0b1233', '#1d3a78', '#1b336c', '#4f86cc', '#24407f', '#0b1233'], ORIGINE = [500, 800];
  // Senza una sagoma già pronta il patronus resta pura luce: lo disegneranno le immagini definitive.
  const LUCE = () => [
    [{ d: raggi(500, 470, 90, 420, 29, -Math.PI, 2 * Math.PI, .024), v: .42, vivo: 1 }], [0, 1, 2, 3, 4].map(i => ({ d: 'M' + ricciolo(500, 470, 310, 1, i * 1.2566, 90).slice(1), s: 9 - i, v: .8, vivo: 1 })),
    [{ d: tondo(500, 470, 124), luce: '#6fabe6' }, { d: tondo(500, 470, 92), luce: '#b5daf9' }, { d: tondo(500, 470, 64) }, { d: [[236, 330, 16], [330, 250, 11], [690, 268, 18], [784, 380, 12], [760, 600, 14], [250, 610, 12], [408, 640, 9]].map(a => stella(...a)).join(''), vivo: 1 }]];
  const ICONA = { gatto: [9.4, 500, 520], lupo: [9.2, 520, 500], pipistrello: [11.5, 500, 470] };
  const figura = nome => () => { const [s, x, y] = ICONA[nome]; return [[{ d: raggi(500, 470, 190, 430, 29, -Math.PI, 2 * Math.PI, .02), v: .36, vivo: 1 }], posa(nome, x, y, s, { taglio: SEGNI[2] })]; };
  // Il gufo: la sagoma comune, con occhi, becco e piume ritagliati nel buio.
  const GUFO = () => { const t = 'translate(500 520) scale(1.72) translate(-500 -516)', luce = SEGNI[2]; return [[{ d: raggi(500, 470, 190, 430, 29, -Math.PI, 2 * Math.PI, .02), v: .36, vivo: 1 }], [...posa('gufo', 500, 520, 8.95).slice(0, 1), { t, d: tondo(464, 485, 27) + tondo(536, 485, 27), luce }, { t, d: tondo(464, 485, 13) + tondo(536, 485, 13) }, { t, d: 'M488 510h24l-12 26z', luce }, { t, d: 'M444 566q14 14 28 0q14 14 28 0q14 14 28 0q14 14 28 0M458 592q14 14 28 0q14 14 28 0q14 14 28 0', s: 5, luce: SEGNI[3] }]]; };
  function rivela(sagoma) {
    const pezzi = !sagoma ? LUCE : sagoma === 'gufo' ? GUFO : ICONA[sagoma] ? figura(sagoma) : null, c = TINTE.patrono;
    if (!pezzi) return Ombre.ombra(sagoma, 'patrono', { segni: SEGNI, terreno: TERRENO });
    return { q: [205, 905, 760], sole: [500, 470, .1], p: () => [...pezzi().map((p, i) => ({ z: .1 + i * .05, cresce: ORIGINE, p })), Ombre.lanterna(c), Ombre.platea(380, TERRENO)] };
  }
  window.Scene = { SCENE, rivela, TERRENO };
})();
