// Gruppo 1. La luce è appena nata.
(function () {
  const { caso, f1, albero, abete, colle, erba, terra, foglia, fiore, guglia, merli, casa, tondo, ovale, rett, stella, raggi, attore } = Forbici;
  const { LUME, ALONE, tanti, astri, lume, mago, gobbe, pioggia, cade, folata, spinge, vetta, radice, orlo, cuore, rosa, spira, nastro, spine, frasche, roccia, lumi, scende, galleggia, nota, mosse, falce, mare, guizzi } = Scene;
  Object.assign(Scene.SCENE, {
    // ---- Splendore, Scintillio, Bagliore: la notte delle lanterne sul fiume ----
    '1-1': () => {
      const SX = 640, SY = 330, X = 372, Y = 684, LAN = [[222, 806, 1.1], [420, 836, 1.3], [556, 786, 1], [700, 822, 1.2], [796, 776, .9], [636, 744, .7], [316, 760, .7]], CIELO = [[230, 470, .9], [470, 420, .7], [540, 300, .8], [760, 500, 1], [300, 330, .6], [820, 380, .7], [600, 540, .6], [180, 590, .7]];
      const lant = ([x, y, s]) => `M${f1(x - 15 * s)} ${y}L${f1(x - 20 * s)} ${f1(y - 34 * s)}Q${x} ${f1(y - 44 * s)} ${f1(x + 20 * s)} ${f1(y - 34 * s)}L${f1(x + 15 * s)} ${y}Z`, cuore = ([x, y, s]) => `M${f1(x - 8 * s)} ${f1(y - 4 * s)}L${f1(x - 10 * s)} ${f1(y - 24 * s)}Q${x} ${f1(y - 32 * s)} ${f1(x + 10 * s)} ${f1(y - 24 * s)}L${f1(x + 8 * s)} ${f1(y - 4 * s)}Z`, alone = L => L.map(([x, y, s]) => tondo(x, f1(y - 18 * s), f1(44 * s))).join('');
      const curva = x => 800 - (x - 60) * (740 - x) * .001038;
      return {
        tinta: 'indaco', q: [205, 895, 720], sole: [SX, SY, .07], luci: [[SX, SY, .16], [480, 380, .06], [470, 800, .12]], p: () => [
          { z: .04, p: [astri(41, 60, 90, 540, { voce: 1, riposo: .8 }), astri(42, 120, 80, 560, { voce: 1, solo: 1 }), { d: 'M260 250l-120 70M470 210l-90 54M850 540l-100 58M600 230l-70 40', s: 4, luce: LUME, f: .9, voce: 1, solo: 1 }, { d: tanti(43, 14, r => stella(f1(180 + r() * 660), f1(230 + r() * 300), f1(14 + r() * 16))), luce: '#ffffff', voce: 1, solo: 1, vivo: 1 }] },
          { z: .06, p: [{ d: raggi(SX, SY, 60, 1100, 16, -Math.PI, 2 * Math.PI, .05), luce: '#fff1b8', f: .3, voce: 0, solo: 1, vivo: 1 }, { d: tondo(SX, SY, 74), luce: '#ffe9a8', f: .22, quando: [-1] }, { d: tondo(SX, SY, 170), luce: '#ffe48a', f: .35, voce: 0, solo: 1 }, { d: tondo(SX, SY, 100), luce: '#fff3c4', f: .8, voce: 0, solo: 1 }, { d: stella(SX, SY, 62), luce: '#fff6d8', quando: [-1, 1, 2], vivo: 1 }, { d: stella(SX, SY, 200), luce: '#ffffff', voce: 0, solo: 1, vivo: 1 }] },
          { z: .14, p: [{ d: vetta(200, 610, 260, 140, 6) + vetta(560, 610, 250, 100, 8) + vetta(860, 610, 260, 170, 9), v: .26 }, { d: [150, 196, 238, 690, 742, 800, 850].map((x, i) => casa(x, 616, 40 + i % 3 * 8, 40 + i * 17 % 34, 26)).join('') + guglia(280, 590, 22, 50) + guglia(655, 586, 24, 54), v: .5 }, { d: [[146, 596], [190, 584], [244, 592], [686, 598], [738, 586], [796, 596], [846, 580], [280, 604]].map(([x, y]) => rett(x, y, 7, 10)).join(''), luce: '#ffd98a', vivo: 1 }] },
          { z: .2, p: [mare(614, { v: .62 }), { d: [0, 1, 2, 3, 4, 5, 6].map(k => ovale(SX, 632 + k * 26, 46 - k * 2 + (k % 2) * 14, 4.5)).join(''), luce: '#fff3c4', f: .85, voce: 0, riposo: .5 }, { d: tanti(44, 60, r => stella(f1(130 + r() * 740), f1(626 + r() * 230), f1(5 + r() * 9))), luce: LUME, voce: 1, solo: 1, vivo: 1 }, { d: guizzi(45, 22, 630, 860), s: 3, luce: '#8f9df0', f: .5 }] },
          { z: .24, p: [{ d: alone(CIELO), luce: '#ffb35c', f: .26, voce: 2, solo: 1, moto: galleggia(16, .5) }, { d: CIELO.map(lant).join(''), luce: '#ff8f3a', voce: 2, solo: 1, moto: galleggia(16, .5) }, { d: CIELO.map(cuore).join(''), luce: '#fff1c8', voce: 2, solo: 1, moto: galleggia(16, .5) }] },
          // Il ponte.
          { z: .4, p: [{ d: 'M60 800Q400 468 740 800L668 812Q400 566 132 812ZM30 2600V792H140V2600ZM660 2600V792H772V2600Z' }, { d: 'M' + [80, 120, 170, 230, 300, 370, 440, 500, 560, 620, 680, 720].map(x => `${x} ${f1(curva(x) - 2)}v-34`).join('M') + `M70 ${f1(curva(70) - 34)}Q400 ${f1(468 - 26)} 730 ${f1(curva(730) - 34)}`, s: 6 }, { d: 'M170 760l18 16M240 700l16 18M330 662l8 22M470 662l-8 22M560 700l-16 18M630 760l-18 16', s: 3, luce: '#8f9df0', f: .35 }] },
          { z: .42, p: lume(X + 178, Y - 176, 34, 2) },
          { z: .44, p: [...mosse(1.5, [[[-1], X, Y - 34, 'bacchetta'], [[0], X, Y - 34, { verso: 1, mano: [X + 56, Y - 184], altra: [X - 52, Y - 130], testa: -18 }], [[1], X, Y - 34, { verso: 1, mano: [X + 44, Y - 226], altra: [X - 40, Y - 96], testa: -14 }], [[2], X, Y - 34, { verso: 1, mano: [X + 62, Y - 124], altra: [X + 48, Y - 120], gesto: 'piatta', gesto2: 'piatta', testa: 4 }]], [3, -1, '#b9c6ff']), { d: alone([[X + 66, Y - 126, 1.3]]), luce: '#ffb35c', f: .3, voce: 2, solo: 1 }, { d: lant([X + 66, Y - 126, 1.3]), luce: '#ff8f3a', voce: 2, solo: 1 }, { d: cuore([X + 66, Y - 126, 1.3]), luce: '#fff1c8', voce: 2, solo: 1, vivo: 1 }] },
          // Le lanterne sull'acqua, con il loro riflesso.
          { z: .7, p: [{ d: alone(LAN), luce: '#ffb35c', f: .28, voce: 2, riposo: .5, moto: galleggia(4, 1.1) }, { d: LAN.map(([x, y, s]) => [0, 1, 2].map(k => ovale(x, f1(y + 8 + k * 9), f1((22 - k * 5) * s), 2.6)).join('')).join(''), luce: '#ffb35c', f: .7, voce: 2, riposo: .5 }, { d: LAN.map(lant).join(''), luce: '#ff8f3a', voce: 2, riposo: .5, moto: galleggia(4, 1.1) }, { d: LAN.map(cuore).join(''), luce: '#fff1c8', voce: 2, riposo: .6, vivo: 1, moto: galleggia(4, 1.1) }] },
        ],
      };
    },
    // ---- Sognare, Scoprire, Danzare: una terrazza sotto la luna ----
    '1-2': () => {
      const LX = 604, LY = 400, R = 186, T = `translate(${LX} ${LY}) rotate(-52)`, X = 292, Y = 806, stelle = [[430, 250], [492, 300], [560, 262], [624, 316], [700, 268], [760, 330], [700, 392], [612, 420], [520, 396]], nave = stelle.map(p => p.join(' ')).join('L');
      return {
        tinta: 'notte', q: [205, 895, 720], sole: [LX, LY, .1], luci: [[LX - 40, LY + 40, .12], [600, 330, .08], [440, 640, .13]], p: () => [
          { z: .04, p: [astri(51, 46, 90, 620)] },
          { z: .08, p: [{ d: tondo(LX, LY, 250), luce: '#ffe9b8', f: .12 }, { d: falce(R), t: T, luce: '#ffeec2', quando: [-1, 0, 2] }, { d: falce(R), t: T, luce: '#ffeec2', f: .28, voce: 1, solo: 1 }, { d: tondo(LX - 120, LY + 70, 14) + tondo(LX - 92, LY + 124, 9) + tondo(LX - 138, LY + 20, 8), luce: '#e6cf94', f: .8, quando: [-1, 0, 2] },
            // Il sogno: chi dorme sulla falce, tra nubi e stelle che scivolano via.
            { d: gobbe(560, 620, 1, 3) + gobbe(760, 560, .7, 4) + gobbe(330, 560, .7, 5), luce: '#b9a7e8', f: .55, voce: 0, solo: 1, moto: spinge(16, .4) }, ...attore(LX - 62, LY + 132, 1.6, { capo: 'cappello', corpo: 'siede', giro: -34, verso: 1, mano: [LX - 56, LY + 74], altra: [LX - 62, LY + 80], gesto: 'piatta', gesto2: 'piatta', testa: 14, quando: [0] }), { d: tanti(52, 26, r => { const t = r(); return stella(f1(LX - 40 + t * 280 + (r() - .5) * 50), f1(LY + 20 - t * 170 + (r() - .5) * 60), f1(5 + r() * 9)); }), luce: '#fff3c4', voce: 0, solo: 1, vivo: 1 },
            // La scoperta: una costellazione che non c'era.
            { d: `M${nave}Z M492 300L624 316L612 420M560 262L624 316`, s: 3, luce: ALONE, f: .8, voce: 1, solo: 1 }, { d: stelle.map(([x, y]) => stella(x, y, 24)).join(''), luce: '#ffffff', voce: 1, solo: 1, vivo: 1 }] },
          { z: .2, p: [{ d: [60, 130, 210, 300, 400, 490, 580, 680, 770, 860, 940].map((x, i) => casa(x, 830, 92, 60 + i * 47 % 90, 50)).join('') + guglia(170, 660, 34, 90) + guglia(720, 640, 36, 100), v: .4 }, { d: [[126, 740], [214, 700], [296, 720], [404, 730], [488, 700], [584, 724], [676, 700], [772, 720], [864, 690], [170, 684], [720, 664]].map(([x, y]) => rett(x - 5, y, 10, 14)).join(''), luce: '#ffd98a', vivo: 1 }] },
          // La terrazza, con la balaustra.
          { z: .5, p: [{ d: 'M-900 716H1900V732H-900ZM-900 786H1900V806H-900Z' + Array.from({ length: 34 }, (_, i) => `M${-300 + i * 52} 732q-12 26 0 54h14q12-28 0-54z`).join('') }, mare(804, {}), { d: 'M-900 838H1900M120 806l-70 90M330 806l-30 90M540 806l10 90M750 806l50 90', s: 2.5, luce: '#7f9be0', f: .25 }] },
          { z: .55, p: [{ d: 'M470 812L506 690L542 812M506 690V640M486 760H526', s: 9, quando: [-1, 1, 2] }, { d: 'M440 652L590 566L606 594L456 680Z M584 556L634 528L654 562L604 592ZM424 654l22-12 14 26-22 12z', t: 'rotate(-22 506 640)', quando: [-1, 1, 2] }, { d: 'M462 654L588 582', t: 'rotate(-22 506 640)', quando: [-1, 1, 2], s: 4, luce: '#ffd98a', f: .8, voce: 1, riposo: .5 }, { d: 'M614 494L560 200L900 260L632 512Z', luce: ALONE, f: .16, voce: 1, solo: 1 }] },
          { z: .56, p: lume(X + 120, Y - 214, 34, 1) },
          // Il ballo: un nastro di polvere di stelle.
          { z: .57, p: [{ d: nastro([[150, 790], [300, 700], [470, 760], [600, 640], [430, 560], [300, 620], [420, 470], [640, 460], [760, 330]], 15), luce: '#ffb0d0', voce: 2, solo: 1, moto: spinge(10, 1.2) }, { d: nastro([[200, 830], [360, 740], [560, 790], [700, 680], [560, 590], [380, 540], [520, 410], [700, 390]], 7), luce: '#fff1f6', voce: 2, solo: 1, moto: spinge(14, 1, 1) }, { d: [[230, 560, 1.1], [600, 560, 1.3], [700, 620, .9], [330, 470, .9], [520, 350, 1]].map(a => nota(...a)).join(''), luce: '#ffe3ef', voce: 2, solo: 1, moto: galleggia(12, 1.4) }, { d: tanti(53, 40, r => foglia(140 + r() * 720, 300 + r() * 500, 6 + r() * 7, r() * 6.3)), luce: '#ff9cc4', voce: 2, solo: 1, moto: spinge(30, .8) }] },
          { z: .6, p: mosse(1.7, [[[-1], X, Y, 'bacchetta'], [[1], 386, Y, { verso: 1, mano: [446, 688], altra: [456, 704], testa: -22 }], [[2], 430, Y, { verso: 1, corpo: 'cammina', giro: -9, mano: [506, 566], altra: [340, 610], testa: -12 }]], [3, -1, '#9fb6ff']) }],
      };
    },
    // ---- Foglia, Lama, Spina: la spada tra i rovi ----
    '1-3': () => {
      const ROVI = [[[[60, 880], [150, 700], [190, 500], [300, 330], [470, 250], [620, 270]], 17, 4], [[[940, 890], [850, 720], [830, 520], [730, 350], [590, 262], [430, 280]], 17, 4], [[[180, 880], [120, 640], [230, 430], [380, 330]], 11, 3], [[[820, 880], [900, 660], [790, 470], [660, 340]], 11, 3], [[[260, 870], [330, 800], [300, 700], [220, 640], [160, 560]], 9, 2], [[[760, 870], [690, 800], [720, 690], [800, 630], [860, 540]], 9, 2]];
      const ROSE = [[300, 330, 24], [470, 254, 28], [730, 352, 26], [196, 500, 22], [832, 540, 22], [230, 640, 18], [716, 694, 18], [620, 272, 20], [150, 700, 20]], X = 292, Y = 838;
      return {
        tinta: 'laguna', q: [205, 895, 720], sole: [520, 540, .11], luci: [[420, 420, .13], [520, 560, .13], [560, 470, .08]], p: () => [
          { z: .06, p: [{ d: [120, 230, 400, 620, 760, 880].map((x, i) => albero(x, 760, 430 + i * 53 % 120, 60 + i, { chioma: .4, foglie: false })).join(''), v: .2 }] },
          { z: .1, p: [{ d: raggi(520, 560, 40, 900, 14, -Math.PI, Math.PI, .05), luce: '#eef8ff', f: .34, voce: 1, solo: 1, vivo: 1 }, { d: tondo(520, 560, 210), luce: '#dff0ff', f: .16, voce: 1, riposo: .7 }] },
          { z: .2, p: [{ d: colle(790, 40, 61) + roccia(120, 810, 120, 70, 3) + roccia(880, 810, 130, 80, 4), v: .5 }] },
          { z: .4, p: [{ d: ROVI.map(([P, a, b]) => radice(P, a, b)).join('') }, { d: ROVI.map(([P]) => spine(P, 17, 25)).join('') }, { d: ROVI.map(([P]) => spine(P, 17, 25)).join(''), luce: '#ff5d74', voce: 2, riposo: .12 }, { d: ROVI.map(([P], i) => frasche(P, 13, 15 - i)).join(''), luce: '#b7ec7a', voce: 0, riposo: .3 }, { d: ROVI.map(([P], i) => frasche(P, 19, 22 - i, .02)).join(''), luce: '#7fd257', voce: 0, solo: 1, vivo: 1 },
            ...ROSE.flatMap(([x, y, r]) => rosa(x, y, r * 1.12, x, { voce: 2, solo: 1 })), { d: ROSE.map(([x, y, r]) => spira(x, y, r * 1.12)).join(''), s: 2.5, luce: '#7d0d26', voce: 2, solo: 1 }] },
          // La spada nella roccia.
          { z: .5, p: [{ d: roccia(520, 852, 170, 118, 9, 11) + roccia(410, 856, 80, 52, 12) + roccia(640, 856, 90, 60, 14) }, { d: 'M430 800l40-50M560 744l44 40M500 770l-14 60', s: 4, luce: '#8fd0d0', f: .35 }, { d: 'M509 742L508 470H532L531 742Z', luce: '#e6f1f6', voce: 1, riposo: .72 }, { d: 'M520 742V470H532L531 742Z', luce: '#9db8c8', voce: 1, riposo: .72 }, { d: 'M458 456Q520 474 582 456L586 470Q520 488 454 470ZM512 458V394H528V458ZM520 368a14 14 0 1 0 .1 0z', luce: '#d9b45a', voce: 1, riposo: .6 }, { d: stella(520, 520, 60) + stella(526, 640, 30), luce: '#ffffff', voce: 1, solo: 1, vivo: 1 }] },
          { z: .55, p: lume(664, 612, 34, 4) },
          { z: .6, p: [...mosse(1.65, [[[-1], X, Y, 'bacchetta'], [[0], X, Y, { verso: 1, mano: [X + 40, Y - 188], altra: [X - 40, Y - 92], gesto: 'pugno', testa: -10 }], [[1], 414, 800, { verso: 1, mano: [500, 640], altra: [496, 660], gesto: 'pugno', gesto2: 'pugno', testa: -6 }], [[2], X - 40, Y, { verso: -1, mano: [214, 664], altra: [X + 6, Y - 90], testa: 4 }]], [3, -1, '#9fe0da']),
            // La foglia grande, tenuta come un ombrello.
            { d: foglia(X - 60, Y - 196, 112, -.32), luce: '#a6e05f', voce: 0, solo: 1 }, { d: `M${X - 54} ${Y - 196}L${X + 156} ${Y - 268}M${X + 40} ${Y - 230}L${X + 40} ${Y - 176}`, s: 5, luce: '#4f9a3a', voce: 0, solo: 1 }, { d: tondo(212, 664, 34), luce: '#ff7b8c', f: .3, voce: 2, solo: 1 }, { d: `M206 690c-7 10-9 16-6 22a8 8 0 0 0 13 0c3-6 0-12-7-22zM200 742c-5 8-7 12-4 17a6 6 0 0 0 10 0c2-5-1-9-6-17z`, luce: '#e02f4c', voce: 2, solo: 1 }] },
          { z: .9, p: [{ d: tanti(62, 30, r => foglia(120 + r() * 760, 250 + r() * 560, 7 + r() * 9, r() * 6.3)), luce: '#cdf58f', voce: 0, solo: 1, moto: scende(34) }, terra(858, 63, 30)] }],
      };
    },
    // ---- Cercare, Proteggere, Servire: un fiore acceso nella terra arida ----
    '1-4': () => {
      const FX = 590, FY = 812, X = 312, Y = 826, orme = Array.from({ length: 9 }, (_, i) => [180 + i * 44, 862 - i * 3 + (i % 2) * 12]), GERMOGLI = [[470, 838, .8], [520, 852, 1], [660, 846, 1.1], [720, 834, .8], [770, 852, 1], [420, 856, .9], [820, 838, .7]];
      const petali = (r, k) => Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i - 2) * k, x = FX + Math.cos(a) * 8, y = FY - 118 + Math.sin(a) * 8; return foglia(x, y, r, a); }).join('');
      return {
        tinta: 'temporale', q: [205, 895, 720], sole: [FX, 640, .06], luci: [[430, 620, .09], [FX - 30, 690, .16], [FX, 700, .12]], p: () => [
          { z: .05, p: [astri(71, 26, 100, 480), { d: gobbe(230, 300, 1.2, 2) + gobbe(720, 260, 1.4, 3), luce: '#8fa6ba', f: .3, moto: spinge(20, .3) }] },
          { z: .14, p: [{ d: vetta(180, 760, 300, 180, 5) + vetta(560, 760, 280, 120, 6) + vetta(880, 760, 320, 230, 7), v: .28 }] },
          { z: .26, p: [{ d: colle(772, 30, 72) + albero(180, 800, 380, 25, { foglie: false, chioma: .55, piega: .4 }) + albero(842, 800, 440, 29, { foglie: false, chioma: .5, piega: -.4 }), v: .6 }] },
          // La tempesta che resta fuori dalla cupola.
          { z: .4, p: [{ d: folata(-60, 360, 640, 50, 44) + folata(40, 470, 520, 36, 34) + folata(560, 330, 520, 40, 40) + folata(-40, 590, 300, 24, 26), s: 7, luce: '#dfeaf4', f: .8, voce: 1, solo: 1, moto: spinge(40, 1.6) }, { d: tanti(73, 40, r => foglia(100 + r() * 800, 250 + r() * 300, 6 + r() * 8, r() * 6.3)), voce: 1, solo: 1, moto: spinge(50, 1.9) },
            { d: tondo(FX - 40, 800, 262), luce: '#7fb4ff', f: .26, voce: 1, solo: 1 }, { d: tondo(FX - 40, 800, 262), s: 7, luce: '#dcecff', voce: 1, solo: 1, vivo: 1 }, { d: tondo(FX - 40, 800, 236), s: 3, luce: '#9cc4ff', f: .7, voce: 1, solo: 1, vivo: 1 }] },
          { z: .5, p: [terra(818, 74, 14), { d: 'M150 850l60-10 30 14 50-12M380 866l50-14 40 12M690 862l46-12 38 10 60-16', s: 3, luce: '#9fb6c8', f: .3 }] },
          // Il fiore, con la luce dentro.
          { z: .52, p: [{ d: `M${FX} ${FY + 12}C${FX - 10} ${FY - 40} ${FX + 8} ${FY - 70} ${FX} ${FY - 112}`, s: 6, luce: '#7fc48a' }, { d: foglia(FX - 1, FY - 20, 26, -2.6) + foglia(FX, FY - 40, 24, -.5), luce: '#7fc48a' }, { d: petali(30, .42), luce: '#d8c2ff', quando: [-1, 0, 1] }, { d: petali(46, .62), luce: '#b98cf2', voce: 2, solo: 1 }, { d: petali(32, .5), luce: '#f0e2ff', voce: 2, solo: 1, vivo: 1 }, { d: GERMOGLI.map(([x, y, s]) => `M${x} ${y}q-4-20 2-40`.replace(/-?\d+/g, m => m)).join(''), s: 4, luce: '#8fd89a', voce: 2, solo: 1 }, { d: GERMOGLI.map(([x, y, s]) => fiore(x + 2, y - 42, f1(15 * s), 6, x)).join(''), luce: '#e3c8ff', voce: 2, solo: 1, vivo: 1 }] },
          { z: .53, p: lume(FX, FY - 152, 34, 5) },
          { z: .55, p: [{ d: orme.map(([x, y]) => ovale(x + 4, y, 8, 3.6) + tondo(x - 8, y, 3)).join(''), luce: '#ffd98a', voce: 0, solo: 1, vivo: 1 }, { d: tondo(X + 112, Y - 122, 150), luce: '#ffcf7a', f: .12, voce: 0, solo: 1 }, { d: tondo(X + 112, Y - 122, 92), luce: '#ffcf7a', f: .2, voce: 0, solo: 1 }] },
          { z: .6, p: [...mosse(1.7, [[[-1], X, Y, 'bacchetta'], [[0], X + 40, Y, { verso: 1, corpo: 'cammina', mano: [X + 112, Y - 158], altra: [X + 6, Y - 70], gesto: 'pugno', testa: 6 }], [[1], FX - 110, Y, { verso: 1, mano: [FX - 40, Y - 186], altra: [FX - 180, Y - 176], testa: -10 }], [[2], FX - 118, Y + 4, { verso: 1, corpo: 'ginocchio', mano: [FX - 34, Y - 84], altra: [FX - 46, Y - 74], gesto: 'piatta', gesto2: 'piatta', testa: 14 }]], [3, -1, '#a9c0d6']),
            // La lanterna di chi cerca, l'acqua di chi serve.
            { d: `M${X + 112} ${Y - 158}v16`, s: 3, voce: 0, solo: 1 }, ...lumi([[X + 112, Y - 122]], 17, '#ffd98a', { voce: 0, solo: 1 }), { d: `M${X + 96} ${Y - 142}h32l5 42h-42zM${X + 101} ${Y - 137}h22l3 32h-28z`, buco: 1, voce: 0, solo: 1 }, { d: tanti(75, 16, r => { const x = FX - 34 + r() * 34, y = FY - 74 + r() * 78; return `M${f1(x)} ${f1(y)}q-4 8 0 11q4-3 0-11z`; }), luce: '#cfe6ff', voce: 2, solo: 1, vivo: 1 }] }],
      };
    },
    // ---- Sole, Vento, Pioggia: una collina, un albero, tutto il cielo addosso ----
    '1-5': () => {
      const X = 330, Y = 806, S = 1.75, chi = (q, altro) => attore(X, Y, S, { capo: 'cappello', quando: q, ...altro });
      const pianta = (piega, quando) => ({ d: albero(676, 812, 620, 21, { chioma: .5, piega }) + (piega > 1 ? 'M614 822Q650 806 660 762L700 742Q700 800 738 822Z' : ''), quando });
      const SOFFITTO = k => { const r = caso(77); let d = `M-900-300H1900V${170 + k}H-900Z`; for (let x = -300; x < 1300; x += 62) { const q = 58 + r() * 46; d += tondo(f1(x), f1(188 + k + (r() - .5) * 46), f1(q)); } return d; };
      const FIORI = [[176, 846, 15], [232, 858, 12], [268, 842, 13], [420, 856, 15], [470, 846, 12], [532, 862, 14], [760, 850, 15], [812, 862, 12], [700, 866, 13], [110, 860, 13], [884, 852, 14]];
      return {
        tinta: 'tramonto', q: [205, 895, 720], sole: [330, 610, .1], luci: [[330, 470, .17], [470, 420, .1], [700, 330, .06]], p: () => [
          { z: .04, p: [astri(3, 30, 90, 420, { quando: [-1] })] },
          { z: .08, p: [{ d: tondo(X, 640, 210), luce: '#ffb35c', f: .22, quando: [-1, 1] }, { d: tondo(X, 640, 122), luce: '#ffd27a', f: .8, quando: [-1, 1] }, { d: tondo(X, 640, 100), luce: '#fff0c4', f: .9, quando: [-1, 1] },
            { d: raggi(X, 500, 190, 900, 22, -Math.PI, 2 * Math.PI, .045), luce: '#ffe08a', f: .34, voce: 0, solo: 1, vivo: 1 }, { d: tondo(X, 500, 250), luce: '#ffcf5a', f: .35, voce: 0, solo: 1 }, { d: tondo(X, 500, 176), luce: '#ffe48a', voce: 0, solo: 1 }, { d: tondo(X, 500, 146), luce: '#fffbe0', voce: 0, solo: 1 }] },
          { z: .14, p: [{ d: colle(700, 70, 341), v: .22 }, { d: guglia(120, 660, 30, 70) + guglia(158, 634, 38, 88) + guglia(198, 668, 26, 58) + merli(104, 676, 112, 5), v: .36 }, { d: [[158, 652], [120, 676], [198, 682]].map(([x, y]) => rett(x - 4, y - 12, 8, 13)).join(''), luce: '#ffd98a', vivo: 1 }] },
          // La nube, con la sua pioggia: lontana, finché non la si sceglie.
          { z: .22, p: [{ d: pioggia(4, 26, 330, 500, 330, 690, 34), s: 2.4, luce: ALONE, f: .55, quando: [-1], ritaglio: { d: 'M-900 316H1900V716H-900Z' }, moto: cade(.9) }, { d: gobbe(376, 312, .62, 5), luce: '#b78fc4', f: .95, quando: [-1] }, { d: gobbe(380, 320, .58, 5), luce: '#6d4a86', quando: [-1] },
            { d: SOFFITTO(0), luce: '#9db4c9', voce: 2, solo: 1 }, { d: SOFFITTO(-16), luce: '#51677d', voce: 2, solo: 1 }, { d: SOFFITTO(-64), luce: '#35485b', voce: 2, solo: 1 }] },
          { z: .3, p: [{ d: colle(752, 40, 342) + [40, 96, 150, 830, 884, 940].map((x, i) => abete(x, 772, 90 + i % 3 * 26, i + 71)).join(''), v: .46 }] },
          { z: .5, p: [{ d: folata(60, 520, 380, 34, 34) + folata(180, 610, 300, 26, 24), s: 6, luce: ALONE, f: .4, quando: [-1], moto: spinge(16, .5) },
            { d: folata(-40, 400, 620, 60, 58) + folata(120, 690, 600, 46, 44), s: 11, luce: LUME, f: .8, voce: 1, solo: 1, moto: spinge(26, 1.3) }, { d: folata(-120, 300, 760, 54, 40) + folata(-60, 480, 760, 40, 52) + folata(260, 580, 420, 30, 28), s: 6, luce: ALONE, f: .8, voce: 1, solo: 1, moto: spinge(38, 1.1, 1) }] },
          { z: .62, p: [pianta(.1, [-1, 0, 2]), pianta(1.25, [1])] },
          { z: .7, p: [terra(806, 303, 30)] },
          { z: .72, p: lume(X + 128, Y - 176, 34) },
          { z: .76, p: [...mago(X, Y, S, 1, { quando: [-1] }), ...chi([0], { verso: 1, mano: [X + 62, Y - 172], altra: [X - 62, Y - 172], testa: -16, gomito: 1, gomito2: 1 }),
            ...chi([1], { verso: -1, giro: -7, mano: [X - 14, Y - 178], altra: [X + 62, Y - 128], gesto: 'pugno', gomito: 1, testa: 6, indosso: [{ su: 'corpo', d: 'M0-68C-20-74-34-60-54-66C-74-72-92-62-112-70C-100-58-104-50-116-44C-98-40-92-32-100-20C-78-26-62-22-50-8C-40-18-24-20-12-6L6-40Z' }] }),
            ...orlo(chi([2], { verso: 1, mano: [X + 66, Y - 118], altra: [X - 52, Y - 112], gesto: 'piatta', gesto2: 'piatta', testa: -20 }), 0, -5, '#b9cfe2'), ...chi([2], { verso: 1, mano: [X + 66, Y - 118], altra: [X - 52, Y - 112], gesto: 'piatta', gesto2: 'piatta', testa: -20 })] },
          { z: .9, p: [{ d: tanti(12, 34, r => foglia(-60 + r() * 1120, 260 + r() * 520, 8 + r() * 10, r() * 6.3)), luce: '#ffd98a', voce: 1, solo: 1, moto: spinge(60, 1.7) }, { d: tanti(13, 26, r => foglia(200 + r() * 800, 300 + r() * 460, 7 + r() * 9, r() * 6.3)), v: 1, voce: 1, solo: 1, moto: spinge(44, 2.1, 2) },
            { d: pioggia(8, 84, 40, 1200, 210, 860, 46), s: 3, luce: LUME, f: .62, voce: 2, solo: 1, moto: cade(1.9) }] },
          { z: 1, p: [{ d: colle(862, 10, 305) + erba(858, 306, 40) }, { d: FIORI.map(([x, y]) => `M${x - 1.5} ${y}q-3 16 0 34h3q-2-18 0-34z`).join('') }, { d: FIORI.map(([x, y, r], i) => fiore(x, y, r, 6, i)).join(''), luce: '#ffb35c', voce: 0, riposo: .42 }, { d: FIORI.map(([x, y, r]) => tondo(x, y, f1(r * .3))).join(''), luce: '#fff3c4', voce: 0, riposo: .42 },
            { d: ovale(330, 862, 150, 12) + ovale(700, 872, 120, 10), luce: '#a9c8e6', f: .7, voce: 2, solo: 1 }, { d: [[270, 860, 34, 5], [270, 860, 18, 3], [390, 865, 26, 4], [660, 872, 30, 4], [740, 870, 22, 3]].map(a => ovale(...a)).join(''), s: 2.4, luce: LUME, voce: 2, solo: 1, vivo: 1 }, { d: tanti(17, 30, r => { const x = 60 + r() * 880, y = 806 + r() * 66; return `M${f1(x)} ${f1(y)}l-7-11M${f1(x)} ${f1(y)}l7-11M${f1(x)} ${f1(y)}v-14`; }), s: 2.2, luce: LUME, f: .8, voce: 2, solo: 1, vivo: 1 }] }],
      };
    },
  });
})();
