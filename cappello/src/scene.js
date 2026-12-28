// I 28 fondali. tinta = la luce del luogo e dell'ora; q = inquadratura [alto, basso, larghezza minima]; sole = [x, y, raggio] della luce; p() = piani dal più lontano al più vicino.
(function () {
  const F = Forbici, { caso, f1, albero, abete, colle, erba, terra, piano, felci, cespuglio, fiore, foglie, ali, uccelli, guglia, merli, arco, casa, parete, scaffale, tondo, ovale, rett, stella, raggi, fiamma, ricciolo, ragazzo, bimbo, maga, conBacchetta, punta, professore, signore, troll, volante, candela, lampione, posa, disco, ombraDi } = F;
  const { DOMANDE } = Dati, tinta = (id, i) => TINTE[DOMANDE.find(d => d.id === id).risposte[i].c];
  const archi = (xs, y, w, h) => xs.map(x => arco(x, y, w, h)).join(''), finestre = (punti, w, h) => punti.map(([x, y]) => `M${x - w / 2} ${y}v${-h * .7}q${w / 2} ${-h * .5} ${w} 0v${h * .7}z`).join('');

  // La nuvoletta di chi risponde, e i numeri dell'ordine scelto.
  const pensa = (id, ...dove) => F.pensiero(DOMANDE.find(d => d.id === id).risposte, i => tinta(id, i), ...dove);
  const CIFRE = ['M-7-5L2-12V13', 'M-8-6Q-6-14 1-13Q9-11 6-3Q3 3-8 12H9', 'M-8-10Q0-16 6-10Q8-2-2-1Q10 0 7 8Q2 15-9 10'];
  const cipresso = (x, y, h) => `M${x} ${y}C${f1(x - h * .17)} ${f1(y - h * .1)} ${f1(x - h * .13)} ${f1(y - h * .62)} ${x} ${y - h}C${f1(x + h * .13)} ${f1(y - h * .62)} ${f1(x + h * .17)} ${f1(y - h * .1)} ${x} ${y}Z`;
  // Il fiume scende dalle colline in due anse; increspature e riflessi sono ritagliati dentro le sue rive.
  const FIUME = { d: 'M636 750C618 760 588 770 598 786C612 806 700 806 696 836C692 866 596 884 566 932L540 1040H880C872 960 866 892 838 858C812 826 700 814 680 792C668 778 670 762 664 750Z' };

  const SCENE = {
    // ---- Apertura ----
    'dawn-dusk': { tinta: 'inizio', q: [240, 935, 560], sole: [500, 650, .075], luci: [[290, 700, .09], [710, 700, .09]], p: () => [
      { z: .12, p: [{ d: colle(640, 70, 3) + guglia(250, 545, 34, 70) + guglia(300, 500, 44, 92) + guglia(352, 560, 30, 62) + merli(236, 590, 130, 6), v: .34 }] },
      { z: .3, p: [{ d: colle(735, 90, 8) + albero(745, 740, 190, 12) + albero(840, 748, 150, 19) + albero(120, 730, 130, 4), v: .62 }, { d: uccelli(520, 300, 6), v: .7 }] },
      { z: .62, p: [terra(850, 21), ragazzo(520, 852, 1.45)] },
      { z: 1, p: [{ d: albero(205, 1010, 640, 33, { chioma: .5, piega: .5 }) }, { d: colle(962, 26, 9) + erba(956, 14, 46) + felci(860, 985, 150, -1.9) + felci(880, 985, 170, -1.2) + felci(840, 990, 120, -2.5) }] }] },
    'forest-river': { tinta: 'menta', q: [235, 915, 640], sole: [610, 560, .07], p: () => [
      { z: .1, p: [{ d: colle(640, 110, 31), v: .28 }] },
      { z: .2, p: [{ d: colle(712, 50, 36) + [880, 940, 1010, 1080].map((x, i) => abete(x, 730, 150 + (i * 37) % 60, i + 5)).join(''), v: .5 }] },
      { z: .36, p: [{ d: colle(752, 14, 41), v: .74 }, { ...FIUME, luce: '#5bb4dd', voce: 1, riposo: .82 }, { d: 'M640 756C628 768 610 772 618 786C634 806 720 808 716 838C712 872 622 890 598 940L590 1040H690C690 960 742 900 752 858C758 828 676 812 656 792C646 780 650 764 652 756Z', luce: '#a8e2f4', voce: 1, riposo: .82, ritaglio: FIUME },
        { d: 'M612 780q16 6 34 0M640 800q22 8 46 0M700 822q26 8 54 0M724 846q32 10 66 0M660 872q36 11 74 0M760 884q34 10 68 0M600 910q42 13 86 0M720 922q46 14 96 0', s: 5, luce: '#f2fcff', voce: 1, riposo: .82, ritaglio: FIUME }] },
      { z: .5, p: [{ d: [208, 262, 314, 362, 408, 452].map((x, i) => abete(x, 776, 210 + (i * 53) % 90, i + 11)).join(''), luce: '#b6e07f', voce: 0, riposo: .66 }] },
      { z: .6, p: [{ d: 'M-900 772H400Q470 790 500 860V2600H-900Z', luce: '#2c7a38', voce: 0, riposo: .5 }, { d: 'M-900 858Q240 846 420 852Q520 858 580 886T640 940V2600H-900Z', v: .84 }, { d: [160, 236, 330, 416].map((x, i) => abete(x, 836, 380 - i * 34, i + 21)).join(''), luce: '#6cba4e', voce: 0, riposo: .66 }] },
      { z: .72, p: [{ d: [186, 300].map((x, i) => abete(x, 892, 560 - i * 170, i + 31)).join(''), luce: '#35913f', voce: 0, riposo: .66 }] },
      { z: .85, p: [{ d: 'M-900 884Q200 858 420 878Q520 886 552 930L520 2600H-900Z' + erba(874, 18, 34, -900, 500) + 'M880 908Q1200 860 1900 880V2600H860Z' + erba(886, 19, 40, 900, 1900) }, ragazzo(470, 884, 1.5)] },
      { z: 1, p: [{ d: felci(190, 940, 120, -1.9) + felci(200, 940, 140, -1.3) + felci(210, 945, 120, -.7) + colle(985, 10, 3) }] }] },
    'moon-stars': { tinta: 'luna', q: [215, 875, 640], sole: [375, 440, .085], p: () => [
      { z: .06, p: posa('luna', 330, 420, 5, { luce: '#fff6da', voce: 0 }).slice(0, 1) },
      { z: .1, p: [{ d: [[590, 330, 30], [690, 290, 17], [748, 440, 36], [640, 420, 20], [712, 540, 24], [560, 470, 13], [820, 470, 14], [500, 270, 12], [610, 560, 12], [800, 580, 18]].map(a => stella(...a)).join(''), luce: '#fff6da', voce: 1, vivo: 1 }, { d: 'M590 330L690 290L748 440L712 540L640 420L590 330', s: 2.5, luce: '#fff6da', voce: 1, f: .7 }] },
      { z: .25, p: [{ d: colle(742, 80, 51) + guglia(168, 690, 40, 96) + guglia(226, 640, 54, 120) + guglia(840, 700, 46, 104) + guglia(900, 650, 38, 90), v: .55 }, { d: finestre([[226, 690], [168, 730], [840, 740], [900, 690]], 12, 26), luce: '#ffd98a', vivo: 1 }] },
      { z: .6, p: [{ d: merli(366, 768, 268, 7) + 'M352 800h296v18H352zM634 818l14 22V2600H352V840l14-22z' }, ragazzo(446, 772, 1.6), { d: 'M566 700L540 770M566 700L566 770M566 700L596 770', s: 7 }, { d: 'M512 704l110-76 18 24-112 74zM618 622l16-10 30 42-16 12z' }] },
      { z: 1, p: [{ d: colle(950, 30, 9) + abete(150, 970, 220, 3) + abete(880, 975, 260, 4) }] }] },

    // ---- Chi sei ----
    label: { tinta: 'argento', q: [250, 890, 660], sole: [500, 560, .1], p: () => [
      { z: .1, p: [{ d: parete(archi([60, 500, 940], 780, 330, 660)), v: .34, buco: 1 }] },
      { z: .3, p: [professore(196, 910, 2.35, 1, { v: .6 }, 9), professore(806, 910, 2.35, -1, { v: .6 }, -9)] },
      { z: .5, p: [['pedine', 418, 420, 58, 1], ['librochiuso', 582, 420, 58, -1], ['coniglio', 352, 590, 62, 1], ['specchio', 648, 590, 62, -1]].flatMap(([k, x, y, r, v], i) => [{ d: `${tondo(x, y, r)}M${x - v * r * .5} ${y + r * .4}L${x - v * r * 1.62} ${y + r * .62}L${x - v * r * .3} ${y + r * .94}Z`, s: 10 }, { d: tondo(x, y, r), luce: tinta('label', i)[1], voce: i }, { d: v > 0 ? `M${f1(x - r * .95)} ${f1(y + r * .2)}L${f1(x - r * 1.62)} ${f1(y + r * .62)}L${f1(x - r * .3)} ${f1(y + r * .94)}Z` : `M${f1(x + r * .95)} ${f1(y + r * .2)}L${f1(x + r * 1.62)} ${f1(y + r * .62)}L${f1(x + r * .3)} ${f1(y + r * .94)}Z`, luce: tinta('label', i)[1], voce: i }, ...Oggetti.posa(k, x, y + r * .72, r * 1.44, i)]) },
      { z: .7, p: [professore(84, 930, 2.7, 1, { v: .9 }, 4), professore(918, 930, 2.7, -1, { v: .9 }, -4)] },
      { z: .85, p: [piano(872), ragazzo(500, 874, 1.5)] }] },
    legacy: { tinta: 'tramonto', q: [215, 895, 640], sole: [500, 420, .12], p: () => [
      { z: .1, p: [{ d: parete(archi([150, 500, 850], 800, 300, 620)), v: .3, buco: 1 }, { d: [150, 850].map(x => rett(x - 4, 200, 8, 600) + rett(x - 150, 470, 300, 7)).join(''), v: .3 }] },
      { z: .35, p: [{ d: cespuglio(170, 850, 190, 150, 4) + cespuglio(850, 850, 210, 170, 5), v: .62 }, { d: foglie(8, 34, 120, 880, 230, 780), v: .5 }] },
      { z: .6, p: [{ d: 'M392 872V700h-16v-14h-12v-18h272v18h-12v14h-16V872zM366 850h268v30H366z' }, professore(488, 670, 1.68), { d: 'M430 740h140v64H430z', luce: '#fff3d6', f: .72 }, { d: 'M446 758h108M446 772h84M446 786h96', s: 4 }] },
      { z: .8, p: [...[222, 326, 650, 736].map((x, i) => ({ d: tondo(x, 816, 58), luce: tinta('legacy', i)[1], f: .55, voce: i })), piano(872), ...['sorriso', 'veliero', 'medaglia', 'clessidra'].flatMap((k, i) => Oggetti.posa(k, [222, 326, 650, 736][i], 872, [106, 106, 102, 96][i], i)), maga(812, 874, 1.3, -1)] }] },
    'legacy-2': { tinta: 'tacere', q: [250, 890, 640], sole: [500, 480, .13], p: () => [
      { z: .1, p: [{ d: scaffale(-150, 210, [300, 430, 560, 690, 820], 8, 1) + scaffale(80, 190, [300, 430, 560, 690, 820], 7, 60) + scaffale(740, 190, [300, 430, 560, 690, 820], 7, 130) + scaffale(950, 210, [300, 430, 560, 690, 820], 8, 190), v: .4 }] },
      { z: .4, p: [{ d: 'M500 792C430 748 330 744 206 768V380C330 358 430 360 500 412C570 360 670 358 794 380V768C670 744 570 748 500 792Z' }, { d: 'M500 762C430 720 330 716 224 736V398C330 378 430 382 494 428V758ZM506 758V428C570 382 670 378 776 398V736C670 716 570 720 500 762Z', luce: '#fff1d2', f: .96 }, { d: [0, 1].map(i => `M250 ${438 + i * 22}Q360 ${416 + i * 22} 466 ${458 + i * 22}M534 ${458 + i * 22}Q640 ${416 + i * 22} ${i ? 750 : 710} ${i ? 460 : 431}`).join('') + [0, 1, 2].map(i => `M246 ${668 + i * 20}Q360 ${648 + i * 20} 470 ${686 + i * 20}M530 ${686 + i * 20}Q640 ${648 + i * 20} 754 ${668 + i * 20}`).join(''), s: 4, v: .6 },
        ...['libro', 'cuore', 'corona', 'spada'].flatMap((k, i) => { const x = [294, 420, 580, 706][i], y = [566, 584, 584, 566][i]; return [{ d: tondo(x, y, 66), luce: tinta('legacy-2', i)[1], f: .55, voce: i }, ...Oggetti.posa(k, x, y + 56, 118, i)]; })] },
      { z: .6, p: [{ d: 'M470 784h60l10 50 50 40H410l50-40z' }] }, { z: .8, p: [piano(872), ragazzo(716, 874, .84, -1), ...candela(296, 870, 60, '#ffd98a')] }] },
    potion: { tinta: 'pozione', q: [215, 895, 660], sole: [500, 560, .09], p: () => [
      { z: .1, p: [{ d: parete(arco(500, 820, 640, 680)), v: .38, buco: 1 }] },
      { z: .4, p: ['M452 660C450 580 310 590 272 470', 'M484 660C500 560 400 490 410 370', 'M516 660C500 560 580 490 570 370', 'M548 660C550 580 670 590 698 470'].map((d, i) => ({ d, s: 20, luce: tinta('potion', i)[1], f: .7, voce: i, vivo: 1 })) },
      { z: .5, p: [[268, 446], [408, 336], [568, 336], [700, 452]].flatMap(([x, y], i) => disco(['cuore', 'coppa', 'libro', 'fulmine'][i], x, y, 76, [tinta('potion', i)[3], tinta('potion', i)[1]], i)) },
      { z: .65, p: [{ d: 'M352 648h296l-12 26c38 38 50 88 26 134c-22 42-74 52-162 52s-140-10-162-52c-24-46-12-96 26-134zM336 640q164-34 328 0l-6 18H342z' }, { d: ovale(500, 645, 138, 13), luce: '#fff3d6' }, { d: 'M382 852l-18 34h20l20-30zM618 852l18 34h-20l-20-30z' }] },
      { z: .8, p: [piano(880), { d: [380, 424, 470, 530, 576, 620].map((x, i) => fiamma(x, 884, 1.1 + (i % 3) * .35)).join(''), luce: '#ff9b3d', vivo: 1 }, { d: [402, 500, 600].map(x => fiamma(x, 884, .8)).join(''), luce: '#ffe9a8', vivo: 1 }, { d: 'M746 828L650 604', s: 8 }, ragazzo(780, 884, 1.6, -1, { posa: 'bacchetta' })] }] },
    bush: { tinta: 'rosa', q: [250, 890, 660], sole: [450, 470, .1], p: () => [
      { z: .1, p: [{ d: colle(660, 90, 13) + abete(80, 690, 200, 2) + abete(920, 690, 240, 7) + abete(860, 700, 160, 9), v: .32 }] }, { z: .3, p: [{ d: colle(770, 40, 23) + cespuglio(120, 790, 150, 90, 3) + cespuglio(900, 790, 150, 110, 6), v: .6 }] },
      { z: .5, p: [{ d: cespuglio(560, 880, 270, 420, 12) }, ...[[408, 642, 7], [556, 548, 8], [706, 640, 7], [560, 752, 8]].flatMap(([x, y, n], i) => { const c = tinta('bush', i); return [{ d: fiore(x, y, 124, n, i), luce: c[3], voce: i }, { d: fiore(x, y, 112, n, i), luce: c[1], voce: i }, { d: tondo(x, y, 54) }, { d: tondo(x, y, 49), luce: c[2], voce: i }, ...Oggetti.posa(['fuoco', 'mare', 'pergamena', 'casa'][i], x, y + 38, 78, i)]; })] },
      { z: .7, p: [['M396 516q-34-44 4-84t0-60', 0], ['M556 424q-30-34 6-66t2-60', 1], ['M690 516q30-40-4-76t0-60', 2]].map(([d, i]) => ({ d, s: 8, luce: tinta('bush', i)[1], voce: i, f: .8, vivo: 1 })).concat({ d: ali(300, 420, 22) + ali(250, 520, 14) }) },
      { z: .9, p: [terra(872, 41, 26), bimbo(222, 874, 1.75)] }] },

    // ---- Oggetti ----
    goblets: { tinta: 'viola', q: [205, 862, 660], sole: [500, 468, .1], p: () => [
      { z: .1, p: [{ d: parete(archi([190, 500, 810], 760, 230, 610)), v: .42, buco: 1 }] },
      { z: .16, p: [{ d: [190, 500, 810].map(x => rett(x - 4, 160, 8, 600) + rett(x - 115, 470, 230, 8) + rett(x - 115, 610, 230, 8) + `M${x} 262a52 52 0 1 0 .1 0zM${x} 276a38 38 0 1 1-.1 0z`).join(''), v: .42 }] },
      { z: .5, p: [piano(800), { d: Array.from({ length: 56 }, (_, i) => `M${-900 + i * 50} 800q25 58 50 0z`).join('') }, ...candela(60, 798, 120, '#ffd98a'), ...candela(940, 798, 88, '#ffd98a')] },
      { z: .72, p: [...[256, 420, 584, 746].map((x, i) => ({ d: tondo(x, 672, 112), luce: tinta('goblets', i)[1], f: .45, voce: i })), ...[[256, 808], [420, 816], [584, 816], [746, 808]].flatMap(([x, y], i) => Oggetti.posa('calice' + (i + 1), x, y, 262, i, { L: ['#f1f8ff', '#f0b2e6', '#ffd24a', '#c9ccd8'][i], S: ['#ffffff', '#ffd9f4', '#fff0b0', '#dfe2ee'][i] }))] }] },
    instrument: { tinta: 'petrolio', q: [230, 890, 730], sole: [500, 640, .09], p: () => [
      { z: .1, p: [{ d: parete(arco(500, 860, 780, 720)), v: .36, buco: 1 }, { d: [0, 1, 2, 3, 4].map(i => `M-900 ${600 + i * 26}Q-200 ${480 + i * 26} 200 ${620 + i * 26}T900 ${600 + i * 26}T1900 ${590 + i * 26}`).join(''), s: 3, v: .4 }] },
      // Il palco dell'orchestra a due gradoni: ogni strumento poggia sul suo.
      { z: .4, p: [...[[214, 744], [396, 580], [604, 580], [786, 744]].map(([x, y], i) => ({ d: tondo(x, y - 96, 112), luce: tinta('instrument', i)[1], f: .6, voce: i })), { d: 'M282 2600V580H718V2600Z', v: .72 }, { d: 'M264 566H736V584H264Z' }, { d: 'M300 600H700M340 616v110M420 616v110M500 616v110M580 616v110M660 616v110', s: 4, luce: '#ffd98a', f: .4 }, ...Oggetti.posa('tromba', 396, 568, 190, 1), ...Oggetti.posa('pianoforte', 604, 568, 206, 2)] },
      { z: .6, p: [{ d: 'M86 2600V744H914V2600Z', v: .52 }, { d: 'M68 730H932V748H68Z' }, { d: 'M104 764H896M150 780v84M250 780v84M350 780v84M650 780v84M750 780v84M850 780v84', s: 4, luce: '#ffd98a', f: .4 }, ...Oggetti.posa('violino', 214, 732, 214, 0), ...Oggetti.posa('tamburo', 786, 732, 196, 3)] },
      { z: .85, p: [piano(872), bimbo(500, 874, 1.75), { d: [[180, 420], [270, 360], [742, 400], [820, 340]].map(([x, y]) => `${ovale(x, y, 9, 7)}M${x + 6} ${y}v-36l18 8v8l-14-5v26z`).join('') }] }] },
    garden: { tinta: 'luna', q: [250, 890, 790], sole: [520, 400, .13], p: () => [
      { z: .05, p: [{ d: tondo(520, 418, 104), luce: '#fbf6e2' }, { d: stella(300, 330, 9) + stella(400, 300, 12) + stella(660, 300, 9) + stella(726, 370, 13) + stella(232, 410, 7), luce: '#fff6da', vivo: 1 }] },
      { z: .12, p: [{ d: colle(668, 26, 61), v: .34 }] },
      { z: .2, p: [{ d: `M426 560C428 484 470 452 512 448V424H528V448C570 452 612 484 614 560ZM404 560H636V578H404ZM398 716H642V732H398ZM380 732H660V750H380Z${[416, 466, 558, 608].map(x => `M${x - 5} 578h26v8h-4l3 122h4v8h-32v-8h4l3-122h-4z`).join('')}`, v: .62 }] },
      { z: .32, p: [{ d: [[352, 756, 250], [688, 756, 250], [276, 776, 330], [764, 776, 330]].map(a => cipresso(...a)).join('') + rett(-900, 716, 1236, 60) + rett(704, 716, 1200, 60), v: .72 }] },
      { z: .42, p: [{ d: 'M-900 750H1900V2600H-900Z', v: .84 }, { d: 'M474 750H566L770 900H270Z', luce: '#6f86cf', f: .5 }, { d: 'M464 758H576M446 772H594M420 791H620M386 816H654M340 850H700', s: 4, v: .84 }] },
      { z: .5, p: [{ d: cipresso(120, 850, 520) + cipresso(930, 850, 520) + cipresso(30, 870, 560) + cipresso(1020, 870, 560), v: .94 }, { d: tondo(262, 640, 176), luce: '#cfdcff', f: .2, voce: 0 }, ...Oggetti.posa('melo', 262, 872, 392, 0, { M: '#aab9da', L: '#ffc93f' })] },
      { z: .6, p: [{ d: 'M474 850L470 470H570L654 850Z', luce: '#8ff0e0', f: .22, voce: 2, vivo: 1 }, ...Oggetti.posa('vasca', 566, 884, 186, 2, { M: '#2f8f96', L: '#a5f7e8', S: '#d9fff6' })] },
      { z: .7, p: [{ d: 'M676 890v-18h14v-14h160v14h14v18zM704 858V716h132v142zM690 716v-10h10v-12h140v12h10v10z' }, { d: 'M722 732h96v110h-96z', s: 3, luce: '#93a4cc', voce: 3 }, { d: 'M738 806q32 26 64 0M744 796q-10-8-8-20q10 6 12 18M796 796q10-8 8-20q-10 6-12 18M756 766h28M750 780h40', s: 4, luce: '#cdd8f0', voce: 3 }, ...Oggetti.posa('busto', 770, 698, 222, 3, { M: '#7f8db0', L: '#eef3ff' })] },
      { z: .8, p: Oggetti.posa('funghi', 390, 886, 148, 1, { M: '#cf3f35', L: '#fff0d8' }) },
      { z: 1, p: [terra(884, 71, 26)] }] },
    boxes: { tinta: 'pietra', q: [260, 890, 750], sole: [500, 440, .12], p: () => [
      { z: .1, p: [{ d: parete(archi([230, 500, 770], 800, 210, 560)), v: .36, buco: 1 }] },
      { z: .4, p: [[224, 652], [408, 540], [592, 540], [776, 676]].map(([x, y], i) => ({ d: tondo(x, y, 122), luce: tinta('boxes', i)[1], f: .55, voce: i })) },
      { z: .5, p: [{ d: 'M312 640H688V2600H312ZM326 622h348v20H326z' }, { d: 'M348 596H652L676 626H324Z', luce: '#56657c' }, { d: 'M330 632H670M372 664v52M500 664v52M628 664v52', s: 4, luce: '#c9a13c', f: .8 }, ...Oggetti.posa('scatola2', 410, 622, 190, 1, { L: '#e6e9f5', M: '#525c74' }), ...Oggetti.posa('scatola3', 590, 622, 196, 2, { L: '#ffd24a', M: '#a8761c' })] },
      { z: .65, p: [{ d: 'M126 748H324V2600H126ZM112 730h226v20H112zM676 748H874V2600H676ZM662 730h226v20H662z' }, { d: 'M142 704H308L334 734H116ZM692 704H858L884 734H666Z', luce: '#56657c' }, { d: 'M118 740H332M668 740H882M160 772v90M290 772v90M710 772v90M840 772v90', s: 4, luce: '#c9a13c', f: .8 }, ...Oggetti.posa('scatola1', 225, 731, 196, 0, { L: '#f6c878', M: '#a85f2a' }), ...Oggetti.posa('scatola4', 775, 731, 196, 3, { L: '#e9f0f4', M: '#8795a2' })] },
      { z: .9, p: [piano(874)] }] },

    // ---- Indole ----
    troll: { tinta: 'terra', q: [215, 890, 760], sole: [380, 440, .1], p: () => [
      { z: .1, p: [{ d: parete(arco(370, 720, 300, 520)), v: .4, buco: 1 }, { d: rett(366, 180, 8, 540) + rett(220, 430, 300, 8) + rett(220, 560, 300, 8), v: .4 }] },
      { z: .3, p: [{ d: scaffale(-90, 210, [330, 460, 590, 720], 8, 1) + scaffale(800, 210, [330, 460, 590, 720], 8, 50) + scaffale(1020, 210, [330, 460, 590, 720], 8, 100), v: .68 }, { d: foglie(44, 12, 280, 620, 300, 560), luce: '#fff3d6', f: .8 }] },
      { z: .55, p: [...troll(704, 880, .76, -1), { d: 'M770 880l40-34 26 12 30-26 24 34 40-14 20 28z' }] },
      { z: .75, p: [{ d: 'M116 738H470v18H452V880H434V756H152V880H134V756H116z' }, ...Oggetti.posa('fiala', 184, 740, 126), ...Oggetti.posa('registri', 294, 740, 128), ...Oggetti.posa('rune', 406, 740, 126),
        ...DOMANDE.find(d => d.id === 'troll').risposte.flatMap(({ k }, i) => k.split(' ').flatMap((q, n) => { const x = { fiala: 184, registri: 294, rune: 406 }[q]; return [{ d: tondo(x, 578, 34) }, { d: tondo(x, 578, 28), luce: tinta('troll', i)[1] }, { d: CIFRE[n], t: `translate(${x} 578)`, s: 6 }].map(p => ({ ...p, voce: i, solo: 1 })); }))] }, { z: .9, p: [piano(878)] }] },
    difficulty: { tinta: 'gelo', q: [250, 910, 640], sole: [640, 400, .06], p: () => [
      { z: .1, p: [{ d: colle(650, 120, 81), v: .22 }, { d: casa(806, 676, 46, 34, 26) + casa(862, 682, 40, 30, 22), v: .5 }, { d: rett(796, 654, 8, 9) + rett(812, 654, 8, 9) + rett(858, 662, 8, 9), luce: '#ffc25c', vivo: 1 }] }, { z: .3, p: [{ d: colle(748, 60, 82), v: .42 }] },
      { z: .5, p: [{ d: colle(820, 34, 83), v: .66 }, { d: albero(270, 846, 520, 90, { foglie: false, chioma: .6, piega: .4 }), v: .92 }] },
      { z: .8, p: [{ d: colle(880, 14, 84) }, ragazzo(560, 884, 1.5), ...pensa('difficulty', 664, 600, 74, [580, 730])] },
      { z: 1, p: [{ d: (() => { const r = caso(5); return Array.from({ length: 90 }, () => tondo(-200 + r() * 1400, 230 + r() * 640, f1(2 + r() * 5))).join(''); })(), luce: '#ffffff', f: .95 }] }] },
    vanity: { tinta: 'chiedere', q: [215, 900, 640], sole: [430, 760, .1], p: () => [
      { z: .1, p: [{ d: rett(-900, -300, 2800, 560) + Array.from({ length: 40 }, (_, i) => `M${-900 + i * 70} 258q35 52 70 0z`).join(''), v: .3 }] },
      { z: .2, p: [bimbo(560, 900, 5.3, 1, { v: .52 }), ...posa('corona', 566, 364, 3.4, { v: .52 }), ...DOMANDE.find(d => d.id === 'vanity').risposte.flatMap(({ k }, i) => [{ d: tondo(560, 706, 76), luce: tinta('vanity', i)[1] }, ...Oggetti.posa(k, 560, 760, 108, i)].map(p => ({ ...p, voce: i, solo: 1 })))] },
      { z: .7, p: [piano(872), ...candela(388, 870, 34, '#fff0b0'), bimbo(486, 874, 1.35, -1)] },
      { z: 1, p: [{ d: [160, 236, 316, 690, 768, 850, 930, 70].map((x, i) => tondo(x, 906 + (i % 3) * 8, 27) + `M${x - 50} 2600V${966 + (i % 3) * 8}q0-34 50-34t50 34V2600Z`).join('') }] }] },

    // ---- Magia ----
    power: { tinta: 'prima', q: [215, 890, 740], sole: [500, 640, .12], p: () => [
      { z: .1, p: [{ d: colle(700, 60, 91) + [60, 140, 860, 940].map((x, i) => abete(x, 730, 260 - i * 20, i + 30)).join(''), v: .34 }] },
      { z: .4, p: DOMANDE.find(d => d.id === 'power').risposte.flatMap(({ k }, i) => disco(k, ...[[214, 606], [272, 456], [404, 356], [566, 348], [684, 456], [790, 606]][i], 72, [tinta('power', i)[3], tinta('power', i)[1]], i)) },
      { z: .6, p: [{ d: raggi(...punta(440, 876, 2.1), 26, 130, 13, -Math.PI, 2 * Math.PI, .07), luce: '#fff3c4', f: .9, vivo: 1 }] }, { z: .85, p: [terra(872, 95, 24), ...conBacchetta(ragazzo, 440, 876, 2.1), { d: stella(...punta(440, 876, 2.1), 34), luce: '#ffffff', vivo: 1 }] }] },
    study: { tinta: 'indaco', q: [215, 890, 680], sole: [640, 420, .15], p: () => [
      { z: .06, p: [{ d: tondo(650, 420, 150), luce: '#fff6da', f: .96, voce: 2 }] }, { z: .14, p: [...volante(640, 440, 1.15, -8), { d: ali(470, 300, 13) + ali(430, 330, 9) + ali(850, 560, 11) }] },
      { z: .3, p: [{ d: colle(720, 90, 101), v: .4 }] },
      { z: .46, p: [{ d: colle(790, 40, 102), v: .56 }] },
      { z: .5, p: [{ d: `M120 2600V640H480V2600Z${merli(120, 650, 120, 5)}${guglia(150, 560, 62, 130)}${guglia(236, 470, 78, 160)}${guglia(320, 540, 56, 120)}${guglia(396, 600, 70, 120)}${guglia(470, 660, 44, 92)}`, v: .84 }, { d: finestre([[236, 540], [236, 590], [216, 660], [256, 660], [150, 610], [320, 600], [320, 660], [396, 660], [396, 710], [180, 710], [280, 720], [470, 710]], 12, 28), luce: '#ffd06b', voce: 5, vivo: 1 }] },
      { z: .85, p: [terra(870, 104, 28), ragazzo(606, 874, 1.6, -1), maga(704, 874, 1.6, -1), ...pensa('study', 640, 610, 68, [610, 716]).filter(p => p.voce !== 2 && p.voce !== 5)] }, { z: 1, p: [{ d: abete(900, 950, 420, 12) + abete(980, 960, 520, 13) + abete(60, 960, 300, 14) }] }] },
    // Alone di chi è indicato, dietro alla figura.
    'study-2': { tinta: 'notte', q: [225, 895, 960], sole: [503, 400, .17], p: () => { const alone = (x, y, r, i, k = 1) => [r, r * .72].map(q => ({ d: tondo(x, y, q), luce: tinta('study-2', i)[k], f: .5, voce: i, solo: 1 })); return [
      { z: .06, p: [{ d: tondo(503, 400, 165), luce: '#fff6da' }, { d: ali(700, 262, 24) + ali(752, 296, 15) + ali(300, 262, 18) + ali(262, 290, 11) }] },
      { z: .14, p: [{ d: colle(610, 50, 111) + Array.from({ length: 22 }, (_, i) => abete(-420 + i * 90, 640, 120 + (i * 53) % 80, i + 60)).join(''), luce: '#7fa0de' }] },
      // La cresta: la rupe del lupo, la radura del vampiro, le lapidi sotto il fantasma.
      { z: .3, p: [...alone(259, 470, 132, 5, 4), ...alone(503, 470, 136, 4), ...alone(731, 456, 132, 3), { d: 'M622 640V572q0-24 24-24t24 24v68zM770 640V586q0-20 20-20t20 20v54zM712 640v-54h-14v-13h14v-17h13v17h14v13h-14v54z', luce: '#3f5fb0' }, { d: 'M-900 2600V640Q-300 600 60 628L128 598L172 588L300 586L386 594L420 606Q520 588 610 604T860 610T1900 600V2600Z', luce: '#5676c6' }, ...Oggetti.posa('lupomannaro', 259, 594, 284, 5), ...Oggetti.posa('vampiro', 503, 602, 250, 4), ...Oggetti.posa('fantasma', 731, 574, 246, 3)] },
      // Il lago nella foschia: le figure davanti si staccano da qui.
      { z: .5, p: [{ d: 'M-900 2600V676Q-400 650 0 668T420 664T800 670T1900 656V2600Z', luce: '#c3d8f6', f: .55 }, { d: 'M-900 2600V716Q-300 700 60 712T520 706T940 714T1900 704V2600Z', luce: '#a4cbe6' }, { d: 'M452 726q50-7 106 0q-54 7-106 0M476 742q44-6 78 0q-40 6-78 0M438 759q62-8 128 0q-66 8-128 0M470 777q36-6 88 0q-46 6-88 0M446 796q58-8 116 0q-60 8-116 0', luce: '#fff3d6', f: .85 }] },
      { z: .7, p: [{ d: 'M-900 2600V838Q-300 806 60 826Q200 834 268 856Q300 884 396 886Q500 884 530 856Q600 826 760 830T1900 812V2600Z', luce: '#3a4f9e' }, { d: 'M282 862q22-7 44 0M330 876q18-6 36 0M476 866q22-7 44 0', s: 4, luce: '#f2fbff' }] },
      { z: .8, p: [...alone(142, 752, 132, 0), ...alone(396, 760, 132, 2), ...alone(646, 740, 140, 6), ...alone(868, 770, 114, 1), ...Oggetti.posa('centauro', 142, 868, 250, 0), ...Oggetti.posa('sirena', 396, 872, 250, 2), ...Oggetti.posa('troll', 640, 870, 290, 6), ...Oggetti.posa('goblin', 868, 868, 214, 1)] },
      { z: 1, p: [{ d: colle(890, 8, 6) + erba(888, 8, 20) + abete(-150, 980, 560, 14) + abete(1160, 980, 620, 18) }] }]; } },

    // ---- Dilemmi ----
    bridge: { tinta: 'viale', q: [225, 905, 700], sole: [420, 480, .11], p: () => [
      { z: .1, p: [{ d: 'M-900 2600V420L-300 470L-40 330L90 520L190 560L260 2600ZM1900 2600V400L1200 450L1010 320L900 520L800 560L730 2600Z', v: .3 }] }, { z: .25, p: [{ d: 'M-900 2600V600L60 560L150 690L210 2600ZM1900 2600V590L950 560L860 690L800 2600Z', v: .55 }] },
      { z: .5, p: [{ d: `M-900 742H1900V2600H-900Z${[250, 500, 750].map(x => `M${x - 98} 2600V880Q${x - 98} 806 ${x} 806T${x + 98} 880V2600Z`).join('')}`, buco: 1 }, { d: `M-900 730h2800v14h-2800z${Array.from({ length: 28 }, (_, i) => rett(-880 + i * 100, 700, 26, 34)).join('')}` }, ...troll(650, 734, .56, -1), ragazzo(212, 734, 1.4), maga(296, 734, 1.4), bimbo(376, 734, 1.4), ...pensa('bridge', 330, 466, 76, [226, 576])] },
      { z: .8, p: [{ d: 'M-900 896Q-600 872-300 892T300 890T900 892T1900 888V2600H-900Z', v: .5 }, { d: 'M170 910q40-10 80 0t80 0M430 902q40-10 80 0t80 0M690 912q40-10 80 0t80 0', s: 5, luce: '#fff3d6', f: .8 }] }] },
    cheat: { tinta: 'cielo', q: [118, 890, 700], sole: [640, 440, .09], p: () => [
      { z: .1, p: [{ d: parete(arco(640, 700, 340, 560)), v: .42, buco: 1 }, { d: rett(636, 140, 8, 560) + rett(470, 430, 340, 8) + rett(470, 560, 340, 8) + rett(553, 260, 6, 440) + rett(721, 260, 6, 440), v: .42 }] },
      { z: .3, p: [{ d: scaffale(-40, 370, [300, 440, 580], 13, 40), v: .72 }] },
      { z: .6, p: [professore(330, 872, 1.66), { d: 'M664 878V690H1120V878H1096V716H690V878Z' }, { d: 'M690 690v-15h112v15zM698 675v-13h96v13zM684 662v-16h106v16zM828 690c0-20 8-28 20-28s20 8 20 28zM846 664C858 628 880 590 912 566C906 600 884 634 852 666Z' }, ...candela(990, 690, 58, '#ffd98a')] }, { z: .85, p: [ragazzo(540, 874, 2.4, -1), piano(868), ...pensa('cheat', 476, 420, 80, [526, 580])] }] },
    muggle: { tinta: 'tacere', q: [235, 895, 660], sole: [500, 470, .07], p: () => [
      { z: .1, p: [{ d: colle(700, 20, 121) + casa(150, 760, 120, 270, 90) + casa(290, 760, 110, 220, 80) + casa(700, 760, 120, 240, 90) + casa(850, 760, 140, 310, 100) + casa(20, 760, 130, 210, 70) + casa(990, 760, 120, 230, 80), v: .42 }, { d: [[126, 560], [170, 560], [126, 640], [270, 610], [310, 610], [310, 680], [676, 590], [720, 590], [720, 670], [820, 530], [870, 530], [820, 610], [870, 690]].map(([x, y]) => rett(x - 9, y - 26, 18, 26)).join(''), luce: '#ffc25c', f: .75, vivo: 1 }] },
      { z: .4, p: [{ d: 'M-900 800H1900V2600H-900Z', v: .74 }, ...lampione(500, 872, 370, '#ffe3a0')] },
      { z: .75, p: [piano(872), signore(312, 874, 1.55), ...conBacchetta(ragazzo, 716, 874, 2.7, -1), { d: tondo(...punta(716, 874, 2.7, -1), 40), luce: '#fff3c4', f: .35 }, { d: stella(...punta(716, 874, 2.7, -1), 30), luce: '#fffaf0', vivo: 1 }, ...pensa('muggle', 716, 430, 80, [720, 536])] }] },
    nightmare: { tinta: 'notte', q: [205, 890, 720], sole: [500, 430, .14], p: () => [
      { z: .1, p: [{ d: [-200, -80, 40, 160, 280, 400, 520, 640, 760, 880, 1000, 1120].map(x => rett(x, -300, 7, 1200)).join(''), v: .2 }] },
      { z: .2, p: [{ d: 'M476 224a130 130 0 0 0-64 244l-46 236h220l-46-236a130 130 0 0 0-64-244z', s: 14 }, { d: 'M476 224a130 130 0 0 0-64 244l-46 236h220l-46-236a130 130 0 0 0-64-244z', luce: '#fff3d6', f: .95, voce: 1 }, { d: 'M364 362Q476 246 588 362Q476 466 364 362Z' }, { d: 'M378 362Q476 262 574 362Q476 450 378 362Z', luce: '#ffffff', voce: 1 }, { d: tondo(476, 358, 45) }, { d: tondo(476, 358, 40), luce: '#c43a2a', voce: 1 }, { d: raggi(476, 358, 18, 39, 18, -Math.PI, 2 * Math.PI, .1), luce: '#ffb347', voce: 1 }, { d: tondo(476, 358, 17) }, { d: tondo(490, 344, 9), luce: '#ffffff', voce: 1 }] },
      { z: .32, p: [...Oggetti.posa('torre', 226, 752, 330, 0), ...[[676, 384, 128], [688, 540, 128], [800, 640, 118]].flatMap(([x, y, h]) => Oggetti.posa('senzavolto', x, y, h, 2))] },
      { z: .6, p: [{ d: 'M210 880V640c0-26 40-26 40 0v90H760v-40c0-22 36-22 36 0V880H766V850H240V880zM250 748C330 700 470 716 560 740C640 706 720 716 760 744V800H250z' }, bimbo(368, 770, 1.7), ...Oggetti.posa('urlo', 642, 742, 186, 3)] }, { z: .9, p: [piano(872)] }] },
    road: { tinta: 'pietra', q: [262, 884, 668], sole: [500, 450, .16], p: () => [
      ...[0, 1, 2, 3].map(i => ({ z: .1, p: strada(i) })), { z: .55, p: [{ d: parete(archi([260, 420, 580, 740], 838, 138, 540)) + fori(), v: .42, buco: 1 }] },
      { z: .55, p: [260, 420, 580, 740].map((x, i) => ({ d: arco(x, 846, 152, 558) + arco(x, 838, 138, 540), luce: tinta('road', i)[1], buco: 1, voce: i, riposo: .16 })) }, { z: .9, p: [terra(850, 4, 18), ragazzo(500, 872, 1.3)] }] },
    street: { tinta: 'luna', q: [225, 890, 640], sole: [610, 560, .06], p: () => [
      { z: .06, p: [{ d: tondo(300, 400, 50), luce: '#fbf6e2' }, { d: stella(400, 330, 9) + stella(486, 280, 12) + stella(700, 300, 9) + stella(236, 300, 8) + stella(590, 350, 7), luce: '#fff6da', vivo: 1 }] },
      { z: .1, p: [{ d: raggi(622, 604, 60, 300, 17, -Math.PI, Math.PI, .045), luce: '#c9ffd9', f: .75, vivo: 1 }, { d: [96, 150, 206].map(r => `M${f1(622 - r * .82)} ${f1(604 - r * .57)}A${r} ${r} 0 0 1 ${f1(622 + r * .82)} ${f1(604 - r * .57)}`).join(''), s: 5, luce: '#e8ffee', f: .75, vivo: 1 }] },
      { z: .16, p: [{ d: casa(470, 800, 76, 120, 60) + casa(564, 800, 90, 160, 78) + casa(674, 800, 88, 204, 90) + casa(764, 800, 80, 140, 66), v: .3 }, { d: 'M-900 798Q500 792 1900 798V2600H-900Z', luce: '#5d78c8' }, { d: 'M430 816q30-10 60 0M520 812q26-8 52 0M610 818q30-10 60 0M704 812q28-9 56 0M470 838q34-11 68 0M572 836q34-11 68 0M676 840q34-11 68 0M430 860q36-12 72 0M536 862q38-12 76 0M648 862q38-12 76 0', s: 4, v: .8 }, { d: [[454, 720], [548, 690], [584, 690], [656, 650], [694, 650], [656, 716]].map(([x, y]) => rett(x - 8, y - 24, 17, 24)).join(''), v: .6 }] },
      { z: .4, p: [{ d: `M-900 2600V330H54l58-76 58 76h22V2600Z${rett(134, 190, 26, 80)}M1900 2600V280H880l-62-80-62 80h-18V2600Z${rett(824, 160, 28, 90)}`, v: .86 }, { d: [[70, 460], [140, 460], [70, 580], [140, 580], [70, 690], [788, 420], [866, 420], [866, 540], [788, 660], [940, 420]].map(([x, y]) => rett(x - 17, y - 46, 34, 46)).join(''), v: .6 }, { d: rett(771, 494, 34, 46), luce: '#ffc25c', vivo: 1 }] },
      { z: .6, p: [{ d: 'M-900 762H424V2600H-900ZM-900 742H436V764H-900ZM402 700H452V2600H402ZM394 684H460V704H394Z' + tondo(427, 668, 17) }, { d: 'M-900 768H400M192 794H396M192 820H396M192 846H396M236 770v22M318 770v22M276 796v22M358 796v22M236 822v22M318 822v22M276 848v22M358 848v22M404 740h46M404 780h46M404 820h46', s: 3, v: .7 }, ...ombraDi('gatto-siede', 314, 744, 146, { occhi: '#ffe07a' })] },
      { z: .85, p: [piano(872), ...conBacchetta(ragazzo, 520, 874, 2), { d: tondo(...punta(520, 874, 2), 52), luce: '#d6f0ff', f: .4 }, { d: stella(...punta(520, 874, 2), 32), luce: '#ffffff', vivo: 1 }, ...pensa('street', 520, 480, 76, [524, 610])] }] },
    // ---- Animale ----
    pet: { tinta: 'sabbia', q: [240, 890, 790], sole: [500, 470, .14], p: () => [
      { z: .1, p: [{ d: colle(690, 70, 131) + guglia(780, 600, 44, 100) + guglia(840, 560, 56, 120) + guglia(900, 620, 40, 90) + merli(770, 650, 150, 6), v: .3 }] }, { z: .3, p: [{ d: colle(800, 30, 132), v: .6 }] },
      { z: .6, p: [{ d: 'M112 872V752h276v120zM206 752v-14q0-10 10-10h68q10 0 10 10v14h-10v-12h-68v12z' }, { d: 'M112 790h276M160 752v120M340 752v120', s: 4, luce: '#ffd98a', f: .6 }, ...Oggetti.posa('gatto', 250, 752, 300, 0)] },
      { z: .7, p: [{ d: 'M500 872V668h16v204zM396 656H620q8 0 8 8t-8 8H396q-8 0-8-8t8-8zM478 872q30-26 60 0z' }, ...Oggetti.posa('gufo', 508, 662, 330, 1)] },
      { z: .8, p: [{ d: 'M612 872C622 832 684 812 750 812S880 832 890 872Z', v: .62 }, ...Oggetti.posa('rospo', 746, 836, 262, 2)] }, { z: 1, p: [terra(872, 133, 20)] }],
      // Scelta la specie, la scena diventa la sua, con le cinque varianti.
      specie: [
        // Il salotto della torre, di notte: due sul davanzale, tre sul tappeto.
        { tinta: 'luna', q: [250, 890, 900], sole: [480, 380, .14], p: () => [
          { z: .06, p: [{ d: tondo(480, 330, 92), luce: '#fff6da' }, { d: stella(300, 290, 13) + stella(650, 240, 14) + stella(700, 350, 9) + stella(260, 400, 9) + stella(400, 220, 9), luce: '#fff6da', vivo: 1 }, { d: guglia(430, 520, 40, 90) + guglia(484, 480, 52, 120) + guglia(540, 530, 38, 84) + colle(560, 30, 41), v: .34 }] },
          { z: .2, p: [{ d: parete('M170 580V280Q170 150 480 150T790 280V580Z'), v: .4, buco: 1 }, { d: rett(474, 140, 12, 440) + rett(166, 372, 628, 10), v: .4 }, { d: scaffale(890, 260, [300, 430, 560], 9, 5) + scaffale(-190, 260, [300, 430, 560], 9, 30), v: .62 }] },
          { z: .3, p: [{ d: 'M168 120Q236 400 128 640H40V120ZM792 120Q724 400 832 640H920V120Z', luce: '#8b2a40' }, { d: 'M140 130Q196 410 100 634M100 130Q140 410 70 634M820 130Q764 410 860 634M860 130Q820 410 890 634', s: 5, luce: '#c9566a', f: .7 }, { d: rett(0, 100, 960, 20) }] },
          { z: .45, p: [{ d: 'M172 592H788V2600H172Z', v: .3 }, { d: 'M150 566H810V592H150Z' }, { d: 'M156 572H804', s: 5, luce: '#ffd98a', f: .55 }, ...Oggetti.posa('siamese', 330, 573, 296, 1, { L: '#f6e3c6' }), ...Oggetti.posa('nero', 626, 573, 296, 3, { L: '#ffe07a' })] },
          { z: .62, p: [piano(800), { d: ovale(500, 868, 520, 58), luce: '#7c2440' }, { d: ovale(500, 868, 470, 46), luce: '#a63a52' }, { d: ovale(500, 868, 420, 36), luce: '#7c2440' }] },
          { z: .8, p: [{ d: ovale(498, 872, 176, 26) }, { d: ovale(498, 866, 168, 24), luce: '#4f6fae' }, { d: 'M346 868Q498 900 650 868', s: 5, luce: '#a9c2ee' }, ...Oggetti.posa('rosso', 510, 868, 262, 2, { L: '#f59a5c' }), ...Oggetti.posa('tigrato', 206, 870, 276, 0, { L: '#ecc88c' }), ...Oggetti.posa('bianco', 798, 870, 272, 4, { L: '#ffffff' })] }] },
        // La guferia: travi, archi sulla notte, paglia e lettere.
        { tinta: 'luna', q: [250, 890, 900], sole: [500, 400, .15], p: () => [
          { z: .06, p: [{ d: tondo(500, 300, 74), luce: '#fff6da' }, { d: stella(416, 220, 12) + stella(170, 260, 11) + stella(270, 210, 9) + stella(740, 230, 9) + stella(590, 200, 9), luce: '#fff6da', vivo: 1 }, { d: colle(560, 60, 77) + [60, 150, 420, 500, 700, 830].map((x, i) => abete(x, 600, 120 + i * 9, i + 21)).join(''), v: .34 }] },
          { z: .2, p: [{ d: parete(archi([210, 490, 770], 600, 236, 480)), v: .36, buco: 1 }] },
          { z: .4, p: [{ d: rett(-900, 562, 2800, 24) + 'M496 586h24v2000h-24zM500 664l-72-78h28l66 72zM516 664l72-78h-28l-66 72z', v: .92 }, ...Oggetti.posa('barbagianni', 212, 572, 292, 4, { L: '#f7dfa8' }), ...Oggetti.posa('gufo-bruno', 494, 536, 258, 2, { L: '#dda566' }), ...Oggetti.posa('civetta-nevi', 742, 572, 280, 3, { L: '#ffffff' })] },
          { z: .6, p: [piano(850), { d: erba(852, 31, 34), luce: '#d9a441', f: .9 }] },
          { z: .8, p: [...Oggetti.posa('allocco', 316, 868, 282, 0, { L: '#eac296' }), ...Oggetti.posa('assiolo', 694, 872, 282, 1, { L: '#d3d9e0' }), { d: rett(66, 838, 74, 44), t: 'rotate(-9 100 860)' }, { d: rett(70, 842, 66, 36), luce: '#fff3d6', t: 'rotate(-9 100 860)' }, { d: 'M70 842l33 22l33-22', s: 4, luce: '#b98f56', t: 'rotate(-9 100 860)' }, { d: tondo(103, 864, 6), luce: '#c8283c', t: 'rotate(-9 100 860)' }, { d: rett(856, 846, 70, 40), t: 'rotate(7 890 866)' }, { d: rett(860, 850, 62, 32), luce: '#f7e2b6', t: 'rotate(7 890 866)' }, { d: 'M860 850l31 20l31-20', s: 4, luce: '#b98f56', t: 'rotate(7 890 866)' }] },
          { z: 1, p: [{ d: erba(890, 32, 22), v: .9 }] }] },
        // Lo stagno: canne, ninfee e sassi.
        { tinta: 'menta', q: [250, 890, 900], sole: [520, 420, .15], p: () => [
          { z: .06, p: [{ d: tondo(480, 290, 96), luce: '#fff6da' }] },
          { z: .16, p: [{ d: colle(560, 60, 91) + cespuglio(80, 590, 190, 130, 5) + cespuglio(900, 590, 210, 150, 6) + cespuglio(420, 590, 120, 60, 7), v: .4 }] },
          { z: .3, p: [{ d: 'M-900 600Q0 586 500 594T1900 596V2600H-900Z', luce: '#2f8f8a' }, { d: ovale(500, 640, 120, 10) + ovale(470, 664, 84, 8) + ovale(520, 688, 54, 6), luce: '#d8fff2', f: .7 }, { d: 'M70 690q40-10 80 0M470 730q34-8 68 0M860 680q40-10 80 0M900 730q30-8 60 0', s: 4, luce: '#8fe0d0' }] },
          { z: .44, p: [{ d: [34, 352, 938, 964].map((x, i) => `M${x - 4} 620Q${x} 480 ${x + 8 - i * 3} ${330 + (i * 47) % 90}h7Q${x + 6} 500 ${x + 4} 620z` + ovale(x + 11 - i * 3, 340 + (i * 47) % 90, 9, 32)).join('') }, { d: 'M362 600Q366 646 490 650T620 600ZM596 600Q610 666 746 670T888 600ZM70 624Q84 652 190 654T318 624Z' }, { d: ovale(491, 598, 130, 24) + ovale(742, 598, 146, 46) + ovale(194, 624, 124, 14), luce: '#5f9a63' }, ...Oggetti.posa('raganella', 226, 622, 296, 4, { L: '#a9ecb4', M: '#7f7a45' }), ...Oggetti.posa('rospo-drago', 490, 604, 276, 2, { L: '#ffa273' }), ...Oggetti.posa('calamita', 740, 630, 272, 1, { L: '#e9ef7c' })] },
          { z: .62, p: [{ d: ovale(320, 874, 190, 30) + ovale(690, 876, 190, 28) + ovale(60, 820, 90, 14) + ovale(940, 800, 84, 13) }, { d: ovale(320, 868, 182, 26) + ovale(60, 816, 84, 11) + ovale(940, 796, 78, 10), luce: '#4f9e4a' }, { d: ovale(690, 870, 182, 24), luce: '#6cb552' }, { d: 'M170 866Q320 846 470 866M540 868Q690 850 840 868', s: 4, luce: '#b9e08a' }] },
          { z: .8, p: [...Oggetti.posa('rospo-comune', 316, 874, 270, 0, { L: '#dcd58c' }), ...Oggetti.posa('arlecchino', 698, 868, 270, 3, { L: '#ecb0f2' }), { d: 'M60 812q-26-6-28-26q18 2 28 18q0-24 16-34q10 20-2 36q16-10 30-2q-14 14-44 8z', luce: '#ff9ec2' }, { d: tondo(62, 806, 6), luce: '#ffe08a' }] },
          { z: 1, p: [{ d: [-10, 1010].map((x, i) => `M${x} 960Q${x + 20 - i * 40} 760 ${x + 10 - i * 20} 600h9Q${x + 32 - i * 40} 780 ${x + 14} 960z` + ovale(x + 14 - i * 20, 610, 13, 46)).join('') + erba(900, 9, 34) }] }] },
      ] },

    // ---- Chiusura ----
    'black-white': { tinta: 'inchiostro', q: [235, 895, 640], sole: [500, 560, .06], p: () => [
      { z: .1, p: [{ d: 'M-900 -300H500V2600H-900Z' }, { d: 'M500 -300H1900V2600H500Z', luce: '#ffffff', voce: 1, riposo: .93 }] }, { z: .3, p: [{ d: tondo(330, 420, 70), luce: '#ffffff', voce: 0, riposo: .93 }, { d: tondo(670, 420, 70) }] },
      { z: .4, p: [{ d: albero(262, 800, 430, 141), luce: '#ffffff', voce: 0, riposo: .93 }, { d: albero(738, 800, 430, 141) }] },
      { z: .6, p: [piano(796), ...Array.from({ length: 5 }, (_, j) => ({ d: Array.from({ length: 28 }, (_, i) => { if ((i + j) % 2) return ''; const y0 = 796 + j * j * 9 + j * 10, y1 = 796 + (j + 1) ** 2 * 9 + (j + 1) * 10, X = (q, y) => f1(500 + (q - 14) * .78 * (y - 700)); return `M${X(i, y0)} ${y0}L${X(i + 1, y0)} ${y0}L${X(i + 1, y1)} ${y1}L${X(i, y1)} ${y1}Z`; }).join(''), luce: '#ffffff' }))] },
      { z: .8, p: [ragazzo(420, 874, 2, -1, { luce: '#ffffff' }), ragazzo(580, 874, 2)] }] },
    'heads-tails': { tinta: 'oro', q: [225, 890, 740], sole: [500, 620, .08], p: () => [
      { z: .1, p: [{ d: colle(720, 50, 151), v: .3 }] }, 
      { z: .5, p: ['testa', 'crocemoneta'].flatMap((k, i) => { const x = [342, 658][i]; return [{ d: raggi(x, 520, 148, 190, 22, -Math.PI, 2 * Math.PI, .03), luce: '#fff3d6', f: .7, voce: i, vivo: 1 }, ...Oggetti.posa(k, x, 662, 296, i)]; }) },
      { z: .8, p: [terra(872, 153, 20), bimbo(500, 874, 1.9, 1, { posa: 'avanti' }), { d: ovale(571, 726, 26, 10), luce: '#ffd65c', vivo: 1 }] }] },
    'left-right': { tinta: 'argento', q: [235, 890, 640], sole: [500, 420, .06], p: () => [
      { z: .15, p: [{ d: arco(270, 800, 240, 480), luce: '#8fd3d0', voce: 0, riposo: 0.62 }, { d: arco(730, 800, 240, 480), luce: tinta('left-right', 1)[1], voce: 1, riposo: 0.62 }, { d: tondo(236, 470, 46), luce: '#ffffff', voce: 0, riposo: 0.62 }, { d: tondo(744, 610, 70), luce: '#fff5e2', voce: 1, riposo: 0.62 }, { d: `M150 800V700l40-20 50 40 60-60 90 60V800Z${abete(210, 740, 120, 3)}${abete(330, 750, 150, 5)}M610 800V740q60-40 120-10t130-20V800Z${casa(700, 750, 60, 60, 40)}${casa(780, 745, 50, 90, 46)}`, v: .7 }] },
      { z: .4, p: [{ d: parete(archi([270, 730], 800, 210, 450)), v: .4, buco: 1 }, { d: [270, 730].map(x => arco(x, 806, 250, 490) + arco(x, 800, 226, 466)).join(''), buco: 1 }] },
      { z: .6, p: [piano(800), { d: 'M168 802H372L470 1000H150Z', luce: '#8fd3d0', voce: 0, riposo: 0.62, f: .7 }, { d: 'M628 802H832L850 1000H530Z', luce: tinta('left-right', 1)[1], voce: 1, riposo: 0.62, f: .7 }] },
      { z: .8, p: [{ d: 'M494 884V440h12v444zM500 504h-74l-22-21 22-21h74zM500 520h74l22 21-22 21h-74z' }, ragazzo(398, 888, 2.1), piano(884)] }] },
  };

  // Animali e creature sono figure intere, non lumi: da spenti restano più leggibili.
  for (const s of [...SCENE.pet.specie, SCENE.pet]) { const p = s.p; s.p = () => p().map(f => ({ ...f, p: f.p.map(q => q.voce === undefined ? q : { ...q, riposo: .68 }) })); }

  // Stelle forate nella parete, come in una lanterna di latta.
  function fori() { const r = caso(18); let d = ''; for (let gx = -14; gx < 34; gx++) for (let gy = 0; gy < 9; gy++) { const x = gx * 40 + (gy % 2) * 20, y = 150 + gy * 34, a = Math.min(...[260, 420, 580, 740].map(q => Math.abs(q - x))); if (y > 262 + a * 1.5 && x > 170 && x < 830) continue; d += stella(x, y, f1(3 + r() * 5)); } return d; }
  function strada(i) {
    const x = [260, 420, 580, 740][i], c = tinta('road', i), q = [{ d: `M${x - 78} 290h156v555h-156z`, luce: [c[1], '#5d6fa3', '#b7cf5c', c[1]][i], voce: i, riposo: .6, riposo: 0.62 }];
    if (i === 0) q.push({ d: tondo(x, 516, 46), luce: '#fff8dc', voce: 0, riposo: .6, riposo: 0.62 }, { d: `M${x - 74} 700q74-46 148 0v140h-148z`, luce: '#4f9a3f', voce: 0, riposo: .6, riposo: 0.62 }, { d: albero(x - 50, 740, 200, 51) + albero(x + 52, 748, 180, 52) }, { d: `M${x - 34} 840Q${x - 8} 750 ${x + 2} 690Q${x + 10} 750 ${x + 38} 840Z`, luce: '#f6f4dc', voce: 0, riposo: .6, riposo: 0.62 });
    if (i === 1) q.push({ d: `M${x + 34} 372a24 24 0 1 0 20 40a28 28 0 0 1-20-40z`, luce: '#e9e2d0', voce: 1, riposo: .6, riposo: 0.62 }, { d: `M${x - 74} 840V440l34-46l22 44V840ZM${x + 74} 840V500l-30-44l-24 48V840Z` }, { d: `M${x - 16} 560h-14v-6h20v10zM${x + 18} 640h14v-6h-20v10z` }, ...[[x - 10, 566], [x + 12, 646]].map(([a, b]) => ({ d: `M${a - 8} ${b}h16l3 22h-22z`, luce: '#f2a93b', voce: 1, riposo: .6, riposo: 0.62, vivo: 1 })), { d: `M${x - 18} 840L${x - 3} 720h7L${x + 20} 840Z`, luce: '#8b97bd', voce: 1, riposo: .6, riposo: 0.62 });
    if (i === 2) q.push({ d: albero(x - 44, 800, 330, 61, { chioma: .4 }) + albero(x + 48, 806, 360, 62, { chioma: .42 }) + albero(x + 6, 730, 200, 63) }, { d: `M${x - 26} 840Q${x + 34} 790 ${x - 4} 756Q${x - 26} 738 ${x + 6} 716Q${x - 4} 744 ${x + 16} 760Q${x + 58} 796 ${x + 22} 840Z`, luce: '#e0752f', voce: 2, riposo: .6, riposo: 0.62 });
    if (i === 3) q.push({ d: casa(x - 52, 840, 56, 270, 66) + casa(x + 54, 840, 58, 310, 74) + casa(x + 2, 730, 44, 150, 60) }, { d: finestre([[x - 60, 620], [x - 44, 620], [x - 60, 670], [x + 48, 590], [x + 64, 590], [x + 48, 650], [x, 610]], 10, 18), luce: '#c25a34', voce: 3, riposo: .6, riposo: 0.62, vivo: 1 }, { d: `M${x - 8} 728L${x - 46} 845H${x + 48}L${x + 10} 728Z`, luce: '#d8dde3', voce: 3, riposo: .6, riposo: 0.62 }, { d: [742, 757, 774, 794, 817].map((y, k) => { const w = 12 + k * 8; return `M${x - w} ${y}q${w} ${3 + k} ${2 * w} 0v2q${-w} ${3 + k} ${-2 * w} 0z` + [-.55, .05, .6].map(q => `M${f1(x + w * (q + (k % 2) * .28))} ${y + 1}l${f1(q * 4)} ${15 + k * 4}h1.6l${f1(-q * 4)} ${-15 - k * 4}z`).join(''); }).join('') });
    return q;
  }
  window.Scene = { SCENE };
})();
