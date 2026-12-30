// La rivelazione: una lanterna ai piedi del ragazzo proietta l'ombra enorme di un animale.
// La usano il cappello (scuri sulla luce) e il patronus (d'argento sul buio). Animali generici disegnati qui; gli stendardi sono in stemmi.js. Nessun riferimento a quelli ufficiali.
(function () {
  const { caso, f1, foglia, tondo, ovale, raggi, rett, arco, parete, stella, fiamma, felci, colle, seduto, attore, CAPPELLO, OCCHI, BOCCA, G } = Forbici, Q = Math.PI * 2;
  const qui = (x, y, d, altro, s = 1) => ({ t: `translate(${x} ${y}) scale(${s})`, d, ...altro });
  const specchio = (x, y, d, altro) => [1, -1].map(q => ({ t: `translate(${x} ${y}) scale(${q} 1)`, d, ...altro }));
  // Una ciocca: larga alla base, curva, appuntita.
  const ciocca = (x, y, a, l, w, c) => { const X = (r, o) => `${f1(x + Math.cos(a) * r - Math.sin(a) * o)} ${f1(y + Math.sin(a) * r + Math.cos(a) * o)}`; return `M${X(0, -w)}C${X(l * .4, -w * 1.1)} ${X(l * .75, c * l * .5 - w * .5)} ${X(l, c * l)}C${X(l * .7, c * l * .55 + w * .5)} ${X(l * .4, w * 1.2)} ${X(0, w)}Z`; };
  // Segni di pelo: tratti curvi che partono dal centro.
  const pelo = (x, y, a, b, r0, r1, n, seme, da = 0, giro = Q) => { const r = caso(seme); return Array.from({ length: n }, (_, i) => { const t = da + (i + r()) * giro / n, k = r0 + r() * (r1 - r0) * .5, l = (r1 - r0) * (.4 + r() * .4), c = (r() - .35) * .16; return `M${f1(x + Math.cos(t) * k * a)} ${f1(y + Math.sin(t) * k * b)}Q${f1(x + Math.cos(t + c) * (k + l * .55) * a)} ${f1(y + Math.sin(t + c) * (k + l * .55) * b)} ${f1(x + Math.cos(t + c * 1.6) * (k + l) * a)} ${f1(y + Math.sin(t + c * 1.6) * (k + l) * b)}`; }).join(''); };
  const criniera = (x, y, a, b, r0, r1, n, seme) => { const r = caso(seme); return Array.from({ length: n }, (_, i) => { const t = (i + r() * .5) * Q / n, giu = 1 + .22 * Math.max(0, Math.sin(t)); return ciocca(x + Math.cos(t) * r0 * a, y + Math.sin(t) * r0 * b, t, (r1 - r0) * (.8 + r() * .35) * giu, Q * r0 / n * .85, (r() - .35) * .55); }).join('') + ovale(x, y, f1(r0 * a * 1.04), f1(r0 * b * 1.04)); };
  // Una penna: lama arrotondata con una tacca.
  const penna = (x, y, l, w, a) => { const X = (r, o) => `${f1(x + Math.cos(a) * r - Math.sin(a) * o)} ${f1(y + Math.sin(a) * r + Math.cos(a) * o)}`; return `M${X(0, -w * .5)}C${X(l * .4, -w * 1.1)} ${X(l * .8, -w)} ${X(l, -w * .1)}C${X(l * .96, w * .5)} ${X(l * .84, w * .7)} ${X(l * .74, w * .72)}L${X(l * .7, w * .42)}L${X(l * .64, w * .86)}C${X(l * .4, w)} ${X(l * .2, w * .8)} ${X(0, w * .5)}Z`; };
  // La lanterna e il ragazzo, uguali per tutti.
  const lanterna = c => ({ z: .5, dopo: 160, dura: 700, p: [{ d: tondo(500, 770, 176), luce: c[1], f: .32 }, { d: tondo(500, 770, 144), luce: c[1], f: .6 }, { d: tondo(500, 770, 112), luce: c[2] }, { d: raggi(500, 770, 118, 214, 25, -Math.PI, Math.PI, .02), luce: c[2], f: .6, vivo: 1 }] });
  const palchetto = c => ({ z: .8, dopo: 0, dura: 650, p: [{ d: rett(352, 846, 296, 60) + rett(312, 870, 376, 60) }, { d: 'M352 847H648M312 871H688', s: 3, luce: c[3], f: .7 }, seduto(500, 848, 1.2), { t: 'translate(500 680) scale(.4)', d: CAPPELLO }, { t: 'translate(500 680) scale(.4)', d: OCCHI + BOCCA, luce: c[1], vivo: 1 }] });
  // I compagni di casa, visti dalla platea: braccia alzate e cappelli per aria.
  function compagni() {
    const r = caso(61), fila = (da, passo, n, y, s, v) => Array.from({ length: n }, (_, i) => { const x = da + i * passo + (r() - .5) * passo * .24, verso = x < 500 ? 1 : -1, capo = ['corti', 'cappello', 'lunghi', 'corti', 'cappello'][Math.floor(r() * 5)], k = s * (.94 + r() * .12), Y = y + r() * 12 + (Math.abs(x - 500) < 90 ? 26 : 0), alza = r();
      return attore(x, Y, k, { verso, capo, testa: -8 - r() * 8, ...(alza > .5 && { mano: [x + verso * 25 * k, Y - (98 + r() * 8) * k], gesto: alza > .75 ? 'pugno' : 'aperta', gomito: -1 }), ...(alza > .8 && { altra: [x - verso * 25 * k, Y - 98 * k], gomito2: -1 }), ...(v !== undefined && { v }) }); }).flat();
    const lanci = [[170, 622, .24, -24], [318, 716, .19, 18], [702, 700, .2, -14], [838, 612, .24, 26], [-120, 660, .24, 12], [-330, 600, .22, -20], [1130, 648, .22, -16], [1330, 610, .24, 20]];
    return [{ z: .84, dopo: 60, dura: 700, p: fila(-560, 92, 24, 962, 1.200, .78) }, { z: .95, dopo: 160, dura: 700, p: [...lanci.map(([x, y, s, g]) => ({ t: `translate(${x} ${y}) rotate(${g}) scale(${s})`, d: CAPPELLO })), ...fila(-590, 118, 19, 1024, 1.620)] }];
  }

  // ---- Le sale: ogni casa accoglie nel suo posto. Dietro all'ombra, sui lati, così l'animale resta il più grande. ----
  const { stendardo } = Stemmi;
  // Il muro si apre al centro in un arco grande: lì la luce resta libera e l'ombra dell'animale si legge.
  const VOLTA = 'M96 2600V470Q96 40 500 40T904 470V2600Z', orlo = { d: 'M96 2600V470Q96 40 500 40T904 470V2600', s: 22, v: .52 };
  const lungo = (xs, f) => xs.flatMap(f), LATI = [-470, -240, -10, 1010, 1240, 1470];
  const SALE = {
    // La torre: finestre alte sui monti, bracieri accesi sui pilastri.
    leone: c => [{ z: .05, p: [{ d: 'M-900 640L-560 420L-440 520L-260 360L-110 520L0 440L96 560V2600H-900ZM904 560L1000 420L1120 540L1240 350L1420 520L1560 420L1900 640V2600H904Z', v: .2 }] },
      { z: .08, p: [{ d: parete(LATI.map(x => arco(x, 660, 150, 430)).join('') + VOLTA), buco: 1, v: .34 }, { d: LATI.map(x => rett(x - 3, 230, 6, 430) + rett(x - 75, 400, 150, 6) + rett(x - 75, 530, 150, 6)).join(''), v: .34 }, { d: LATI.map(x => rett(x - 92, 656, 184, 18)).join(''), v: .5 }] },
      { z: .1, p: [orlo, ...lungo([-355, 1355], x => [{ d: rett(x - 17, -300, 34, 3000), v: .5 }, { d: tondo(x, 470, 92), luce: c[1], f: .28 }, { d: `M${x - 34} 520h68l-12 26h-44zM${x - 5} 546h10v26h-10z` }, { d: fiamma(x, 524, 2.300) + fiamma(x - 17, 524, 1.500) + fiamma(x + 17, 524, 1.600), luce: c[1], vivo: 1 }]), ...lungo([-125, 1125], x => stendardo('G', x, 250, 96, 250))] }],
    // In cima alla torre più alta: archi sottili aperti sulla notte, stelle e un cannocchiale.
    aquila: c => { const r = caso(12), X = [-820, -670, -520, -370, -220, -70, 20, 980, 1070, 1220, 1370, 1520, 1670, 1820].filter(x => Math.abs(x - 500) > 500); return [{ z: .05, p: [{ d: Array.from({ length: 80 }, () => stella(f1(-560 + r() * 2120), f1(180 + r() * 430), f1(4 + r() * r() * 13))).join(''), luce: c[2], vivo: 1 }] },
      { z: .08, p: [{ d: parete(X.map(x => arco(x, 690, 118, 440)).join('') + VOLTA), buco: 1, v: .26 }, { d: X.map(x => rett(x - 62, 686, 124, 16)).join(''), v: .42 }] },
      { z: .1, p: [orlo, { d: lungo([-460, -170, 1180, 1470], (x) => Array.from({ length: 5 }, (_, i) => rett(f1(x - 52 + (i % 2) * 9), 662 - i * 25, 96 - (i % 3) * 13, 21))).join(''), v: .74 }, { d: lungo([-460, -170, 1180, 1470], x => Array.from({ length: 5 }, (_, i) => rett(f1(x - 36 + (i % 2) * 9), 666 - i * 25, 8, 13))).join(''), luce: c[4], f: .9 }, { d: 'M-330 900L-300 640L-270 900h-14l-10-80h-12l-10 80zM-392 672L-222 556L-206 580L-376 696ZM-222 548L-182 522L-160 554L-200 582Z', v: .86 }, ...lungo([-145, 1145], x => stendardo('R', x, 262, 88, 232))] }]; },
    // La cantina accanto alle cucine: volte basse, finestre tonde, piante appese e botti.
    tasso: c => [{ z: .05, p: [{ d: colle(600, 60, 9) + [-420, -180, 60, 940, 1180, 1420].map((x, i) => Array.from({ length: 7 }, (_, k) => foglia(x - 40 + k * 13, 520 + (i % 2) * 14, 20, -1.57 + (k - 3) * .16)).join('')).join(''), v: .22 }] },
      { z: .08, p: [{ d: parete([-420, -180, 1180, 1420].map(x => tondo(x, 460, 92)).join('') + VOLTA), buco: 1, v: .34 }, { d: [-420, -180, 1180, 1420].map(x => `M${x} 368V552M${x - 92} 460H${x + 92}` + tondo(x, 460, 92)).join(''), s: 9, v: .5 }] },
      { z: .1, p: [orlo, ...lungo([-300, 1300], x => [{ d: `M${x} 180V330`, s: 4 }, { d: `M${x - 34} 330h68l-12 40h-44z` }, { d: felci(x, 332, 120, -.5, 8) + felci(x, 332, 120, -2.640, 8) + felci(x, 340, 130, .35, 8) + felci(x, 340, 130, 2.790, 8), v: .8 }]), ...lungo([[-440, 760, 74], [-270, 772, 64], [1270, 772, 64], [1440, 760, 74], [-360, 654, 60], [1356, 654, 60]], ([x, y, q]) => [{ d: tondo(x, y, q) }, { d: tondo(x, y, q - 10), luce: c[4] }, { d: `M${x - q + 14} ${y}H${x + q - 14}M${x - q * .72} ${f1(y - q * .45)}H${f1(x + q * .72)}M${x - q * .72} ${f1(y + q * .45)}H${f1(x + q * .72)}`, s: 4 }, { d: tondo(x, y + q * .3, 7), luce: c[1] }]), ...lungo([-22, 1022], x => stendardo('H', x, 292, 92, 236))] }],
    // Sotto il lago: vetrate verdi con i pesci che passano, lampade appese alle catene.
    serpe: c => { const pesce = (x, y, s, q = 1) => `M${f1(x - 34 * s * q)} ${y}Q${x} ${f1(y - 22 * s)} ${f1(x + 26 * s * q)} ${y}L${f1(x + 44 * s * q)} ${f1(y - 13 * s)}V${f1(y + 13 * s)}L${f1(x + 26 * s * q)} ${y}Q${x} ${f1(y + 22 * s)} ${f1(x - 34 * s * q)} ${y}Z`, alga = (x, h) => `M${x - 8} 700C${x - 30} ${700 - h * .3} ${x + 24} ${700 - h * .6} ${x} ${700 - h}C${x + 40} ${700 - h * .6} ${x - 8} ${700 - h * .3} ${x + 10} 700Z`;
      return [{ z: .05, p: [{ d: [-500, -430, -200, 30, 60, 960, 990, 1220, 1290, 1490].map((x, i) => alga(x, 120 + (i * 53) % 130)).join(''), v: .24 }, { d: pesce(-410, 380, 1.200) + pesce(-250, 470, .8, -1) + pesce(-215, 440, .6, -1) + pesce(20, 420, .9) + pesce(985, 372, 1, -1) + pesce(1230, 450, 1.300) + pesce(1470, 390, .9, -1) + pesce(1500, 430, .6, -1), v: .4 }] },
        { z: .08, p: [{ d: parete(LATI.map(x => arco(x, 700, 170, 480)).join('') + VOLTA), buco: 1, v: .36 }, { d: LATI.map(x => `M${x} 226V700M${x - 85} 560L${x} 470L${x + 85} 560M${x - 85} 430L${x} 340L${x + 85} 430M${x - 85} 690L${x} 600L${x + 85} 690`).join(''), s: 6, v: .46 }, { d: LATI.map(x => rett(x - 104, 696, 208, 20)).join(''), v: .54 }] },
        { z: .1, p: [orlo, ...lungo([-355, 1355], x => [{ d: `M${x} -300V330`, s: 6 }, { d: tondo(x, 380, 84), luce: c[1], f: .26 }, { d: `M${x - 30} 330h60l12 20h-84zM${x - 26} 424h52l-16 22h-20z` }, { d: `M${x - 34} 352h68l-8 70h-52z`, luce: c[1], vivo: 1 }]), ...lungo([-125, 1125], x => stendardo('S', x, 250, 92, 250))] }]; },
  };
  const ORIGINE = [500, 770];

  const LEONE = c => { const y = 480, l = { luce: c[2] }; return [
    [{ d: criniera(500, y, 1.02, 1, 190, 318, 30, 3), v: .4 }, { d: 'M196 900C206 720 330 650 500 650S794 720 804 900Z', v: .4 }],
    [{ d: criniera(500, y, 1, 1, 160, 262, 26, 5), v: .64 }, { d: pelo(500, y, 1, 1.02, 206, 292, 46, 15), s: 4, luce: c[3], f: .55 }], [{ d: criniera(500, y + 4, 1, 1.02, 122, 208, 24, 8), v: .84 }, { d: pelo(500, y, 1, 1.02, 142, 206, 38, 17), s: 3.5, luce: c[3], f: .5 }, ...specchio(500, y, 'M70-108C76-150 128-160 144-124C152-96 130-72 104-70Z', { v: .84 }), ...specchio(500, y, 'M92-108C98-130 122-132 128-116C130-102 118-92 104-90Z', { luce: c[3] })],
    [qui(500, y, 'M0-124C50-128 94-106 110-62C122-20 108 26 82 62C80 100 48 140 0 142C-48 140-80 100-82 62C-108 26-122-20-110-62C-94-106-50-128 0-124Z'),
      ...specchio(500, y, 'M24-14Q50-42 88-32Q78-4 46-4Q30-6 24-14Z', { luce: c[1] }), ...specchio(500, y, tondo(56, -19, 9)), ...specchio(500, y, 'M16-40Q52-78 102-56Q62-62 26-32Z', l), ...specchio(500, y, 'M14-4Q20 26 36 46Q20 40 8 46Q12 20 6-2Z', { ...l, f: .85 }),
      qui(500, y, 'M-32 52Q0 42 32 52Q24 78 0 86Q-24 78-32 52Z', { luce: c[3] }), qui(500, y, 'M0 88V102M0 102Q22 122 52 100M0 102Q-22 122-52 100', { ...l, s: 6 }), ...specchio(500, y, tondo(48, 80, 3.6) + tondo(62, 70, 3.6) + tondo(60, 86, 3.6), l), qui(500, y, 'M0-104V-66M-18-98Q-12-80-14-66M18-98Q12-80 14-66', { ...l, s: 5, f: .8 }), qui(500, y, 'M-30 128Q0 200 30 128Z')],
    [...specchio(500, 0, 'M150 900C146 820 170 776 214 776S288 820 286 900Z'), ...specchio(500, 0, 'M184 846v-30M216 842v-36M250 846v-30', { ...l, s: 6, f: .8 })]]; };

  function AQUILA(c) {
    const l = { luce: c[2] }, ala = (f) => [1, -1].map(q => ({ t: `translate(500 0) scale(${q} 1)`, d: f() }));
    const braccio = t => [54 + 206 * t, 575 - 178 * Math.sin(t * 1.35) + 16 * t], fila = (n, l0, l1, w, a0, a1) => () => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), [x, y] = braccio(Math.min(1, t * 1.25)), k = Math.sin(Math.min(1, t * 1.02) * 1.57); return penna(x, y, l0 + (l1 - l0) * k, w, a0 + (a1 - a0) * Math.pow(t, .85)); }).join('');
    const nervi = (n, l0, l1, a0, a1) => () => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), [x, y] = braccio(Math.min(1, t * 1.25)), k = Math.sin(Math.min(1, t * 1.02) * 1.57), l = l0 + (l1 - l0) * k, a = a0 + (a1 - a0) * Math.pow(t, .85), [u, z] = [Math.cos(a), Math.sin(a)]; return `M${f1(x + u * l * .56)} ${f1(y + z * l * .56)}L${f1(x + u * l)} ${f1(y + z * l)}`; }).join('');
    const con = (v, a) => a.map(p => ({ ...p, v }));
    return [con(.42, ala(fila(15, 190, 286, 21, 1.72, -.92))), con(.64, ala(fila(13, 124, 180, 19, 1.8, -.8))), [...con(.84, ala(fila(12, 72, 104, 18, 1.9, -.66))), ...ala(nervi(15, 150, 236, 1.72, -.92)).map(p => ({ ...p, s: 3, luce: c[3], f: .55 }))],
      [{ d: [-2, -1, 0, 1, 2].map(i => penna(500 + i * 20, 760, 150, 24, 1.57 - i * .17)).join(''), v: .7 }, ...specchio(500, 0, 'M20 590C80 540 150 410 256 398C286 398 284 424 258 430C190 446 130 540 70 660Z', { v: 1 }), ...specchio(500, 0, Array.from({ length: 7 }, (_, i) => { const [x, y] = braccio(.2 + i * .125); return `M${f1(x - 11)} ${f1(y - 4)}q8 15 21 5`; }).join(''), { ...l, s: 4, f: .7 }),
        qui(500, 500, 'M-58 60C-112 150-118 240-72 330L0 390L72 330C118 240 112 150 58 60Z'),
        ...[['M-66 116C-54 70-52 50-46 28C-52-16-40-66 2-82C42-96 80-76 90-46C94-34 94-16 86-2C74 14 62 18 56 24C50 50 56 76 68 116Z'], ['M84-52C112-50 134-30 132 6C122-10 108-12 92-6C82-2 74 2 66 2C78-14 84-32 84-52Z', { luce: c[4] }], ['M70-14Q96-22 116-16', { s: 4 }], ['M20-44Q42-62 66-46Q58-28 40-30Q28-32 20-44Z', { luce: c[1] }], [tondo(46, -43, 6.5)], ['M8-60Q42-82 80-56', { ...l, s: 5 }], ['M-32-30Q-38 10-32 50M-14-44Q-22 4-14 60', { ...l, s: 4, f: .6 }]].map(([d, k]) => qui(484, 452, d, k, 1.22)),
        qui(500, 500, [0, 1, 2, 3, 4].map(j => Array.from({ length: 5 - (j > 3) }, (_, i, a) => { const x = (i - (5 - (j > 3) - 1) / 2) * 30, y = 104 + j * 32; return `M${x - 11} ${y}q11 20 22 0`; }).join('')).join(''), { ...l, s: 4.5, f: .8 })]];
  }

  const TASSO = c => { const y = 456, l = { luce: c[2] }, ciuffi = (cx, cy, a, b, n, h, seme) => { const r = caso(seme); return Array.from({ length: n }, (_, i) => { const t = -Math.PI - .25 + (i / (n - 1)) * (Math.PI + .5); return ciocca(cx + Math.cos(t) * a * .95, cy + Math.sin(t) * b * .95, t + (r() - .5) * .3, h * (.7 + r() * .6), 15, (r() - .5) * .5); }).join('') + `M${cx - a} ${cy + 60}V${cy}A${a} ${b} 0 0 1 ${cx + a} ${cy}V${cy + 60}Z`; }; return [
    [{ d: ciuffi(500, 850, 372, 560, 62, 46, 4), v: .38 }], [{ d: ciuffi(500, 860, 312, 440, 54, 42, 6), v: .62 }, { d: pelo(500, 860, .72, 1, 230, 420, 64, 19, Math.PI + .16, Math.PI - .32), s: 4, luce: c[3], f: .55 }],
    [...specchio(500, y, 'M84-128C92-176 150-178 160-134C164-104 140-84 112-88Z'), ...specchio(500, y, 'M108-140C116-160 142-158 146-136C140-146 124-150 108-140Z', l), qui(500, y, criniera(0, 0, 1, 1.02, 142, 192, 34, 11), { v: .84 })],
    [qui(500, y, 'M-132-104C-92-156 92-156 132-104C152-58 134 4 104 54C88 112 56 176 0 182C-56 176-88 112-104 54C-134 4-152-58-132-104Z', l),
      ...specchio(500, y, 'M26-141C72-144 112-128 130-104C136-58 112-14 90 30C74 72 54 116 26 146C18 112 40 66 44 20C48-34 26-90 26-141Z'), ...specchio(500, y, 'M52-14Q68-30 86-18Q80 0 64 0Q54-4 52-14Z', { luce: c[1] }), ...specchio(500, y, tondo(69, -12, 5.5)), qui(500, y, ovale(0, 156, 38, 27)), qui(500, y, ovale(-12, 148, 8, 5), { luce: c[1] }), qui(500, y, 'M0 182V196M0 196Q-16 210-34 200M0 196Q16 210 34 200', { s: 6 })],
    [...specchio(500, 0, 'M150 900C140 812 172 764 222 764S304 812 296 900Z'), ...specchio(500, 0, [168, 194, 222, 250, 276].map((x, i) => `M${x - 6} ${794 + Math.abs(i - 2) * 4}q-2 26 6 40q8-14 6-40z`).join(''), l)]]; };

  function SERPE(c) {
    const l = { luce: c[2] };
    // Il corpo è un nastro di spessore variabile lungo una curva; un orlo di luce stacca le spire.
    const P = [[858, 590], [900, 690], [872, 806], [724, 886], [500, 908], [276, 886], [140, 800], [128, 678], [232, 596], [400, 582], [576, 588], [716, 540], [748, 440], [676, 366], [560, 352]];
    const punti = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < 12; k++) { const t = k / 12, f = j => .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t ** 3); punti.push([f(0), f(1)]); } } punti.push(P.at(-1));
    const n = punti.length, w = i => { const t = i / (n - 1); return 5 + 49 * Math.pow(Math.sin(Math.min(1, t * 1.9) * 1.57), 1.2) * (1 - .36 * Math.pow(t, 3)); }, norm = i => { const a = punti[Math.max(0, i - 1)], b = punti[Math.min(n - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / h, (b[0] - a[0]) / h]; };
    const nastro = (o, da = 0, a = n - 1) => { let s = '', q = ''; for (let i = da; i <= a; i++) { const [x, y] = punti[i], [u, v] = norm(i), r = w(i) + o; s += `${i === da ? 'M' : 'L'}${f1(x + u * r)} ${f1(y + v * r)}`; q = `L${f1(x - u * r)} ${f1(y - v * r)}` + q; } return s + q + 'Z'; };
    let rombi = '', ventre = ''; for (let i = 10; i < n - 5; i += 5) { const [x, y] = punti[i], [u, v] = norm(i), r = w(i), L = 17, R = r * .5; rombi += `M${f1(x + u * R)} ${f1(y + v * R)}L${f1(x + v * L)} ${f1(y - u * L)}L${f1(x - u * R)} ${f1(y - v * R)}L${f1(x - v * L)} ${f1(y + u * L)}Z`; }
    for (let i = 8; i < n - 4; i += 2) { const [x, y] = punti[i], [u, v] = norm(i), r = w(i); ventre += `M${f1(x + u * r * .74)} ${f1(y + v * r * .74)}L${f1(x + u * r * .97)} ${f1(y + v * r * .97)}`; }
    const capo = (d, altro, coda = '') => ({ t: 'translate(560 352) rotate(-14)' + coda, d, ...altro }), testa = 'M34-34C10-50-30-56-66-44C-104-30-136-10-146 8C-140 24-104 36-66 44C-30 54 10 48 34 34Z';
    return [[{ d: tondo(500, 560, 330) + tondo(500, 560, 268), buco: 1, v: .3 }, { d: Array.from({ length: 44 }, (_, i) => { const a = i / 44 * Q; return foglia(500 + Math.cos(a) * 326, 560 + Math.sin(a) * 326, 26, a + .9); }).join(''), v: .3 }],
      [{ d: nastro(6), luce: c[1] }, capo(testa, { luce: c[1] }, ' scale(1.09)'), { d: nastro(0) }, capo(testa), { d: rombi, luce: c[1] }, { d: ventre, s: 3.5, luce: c[2], f: .55 },
        capo('M-140 8h-56l-26-16M-196 8l-24 18', { s: 6, luce: '#e2574a' }), capo('M-92-28Q-74-42-52-34Q-62-18-80-18Z', { luce: '#ffe07a' }), capo('M-73-34L-69-19', { s: 5 }), capo('M-138 12Q-100 22-62 16M-20-30Q-8 0-20 30M8-34Q18 0 8 34', { s: 4.5, ...l, f: .8 }), capo(tondo(-128, -2, 3.4), l)]];
  }
  const ANIMALI = { leone: [800, LEONE], aquila: [900, AQUILA], tasso: [820, TASSO], serpe: [880, SERPE] };
  // da: il secondo del film in cui la sala si scopre. L'ombra cresce dalla lanterna un foglio dopo l'altro, la platea salta e poi si calma.
  const { tra, E } = Motore, colpo = t => { const u = Math.max(0, Math.min(1, t)) - 1; return 1 + 2.1 * u ** 3 + 1.1 * u ** 2; };
  function ombra(animale, tinta, da = 0) {
    const [l, disegna] = ANIMALI[animale], c = TINTE[tinta], poi = t => t >= da, fermo = p => ({ ...p, film: t => ({ o: +poi(t) }) });
    const salta = (p, i) => ({ ...p, film: (t, ora) => { const u = t - da, k = t === Infinity ? 0 : Math.exp(-Math.max(0, u - 1.2) * .7); return { o: +poi(t), y: 260 * (1 - tra(u, .1 + i * .12, .8 + i * .12, E.esce)) - (k ? Math.abs(Math.sin(u * 6.2 + i * 1.1)) * 26 * k : 0) }; } });
    return { q: [196, 905, l], sole: [500, 770, .05], p: () => [...SALE[animale](c).map(fermo), ...disegna(c).map((d, i) => ({ z: .1 + i * .05, perno: ORIGINE, film: (t, ora) => { const u = t - da, a = .25 + i * .13; return { o: +(u >= a), s: Math.max(.001, colpo((u - a) / 1.05)) + (t === Infinity ? 0 : .006 * Math.sin(ora * 1.3 + i * .5)) }; }, p: d })), { ...lanterna(c), perno: ORIGINE, film: t => ({ o: +poi(t), s: Math.max(.001, colpo((t - da) / .7)) }) }, fermo(palchetto(c)), ...compagni().map(salta)] };
  }
  // Lo stendardo di una casa, anche fuori dalla sua sala: vessillo('G', x, y, largo, alto).
  const DI = { G: 'leone', R: 'aquila', H: 'tasso', S: 'serpe' }, vessillo = stendardo;
  // L'animale di una casa da solo, per la guida: { q, pezzi }.
  const figura = casa => { const [l, disegna] = ANIMALI[DI[casa]]; return { q: [470 - l / 2, 130, l + 60, 790], pezzi: disegna(TINTE[casa]).flat() }; };
  window.Ombre = { ombra, vessillo, figura };
})();
