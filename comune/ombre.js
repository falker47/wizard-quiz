// La rivelazione: una lanterna ai piedi del ragazzo proietta l'ombra enorme di un animale.
// La usano il cappello (scuri sulla luce) e il patronus (d'argento sul buio). Animali generici disegnati qui: nessuno stemma e nessun riferimento a quelli ufficiali.
(function () {
  const { caso, f1, foglia, terra, tondo, ovale, raggi, seduto, CAPPELLO, G } = Forbici, Q = Math.PI * 2;
  const qui = (x, y, d, altro, s = 1) => ({ t: `translate(${x} ${y}) scale(${s})`, d, ...altro });
  const specchio = (x, y, d, altro) => [1, -1].map(q => ({ t: `translate(${x} ${y}) scale(${q} 1)`, d, ...altro }));
  // Una ciocca: larga alla base, curva, appuntita.
  const ciocca = (x, y, a, l, w, c) => { const X = (r, o) => `${f1(x + Math.cos(a) * r - Math.sin(a) * o)} ${f1(y + Math.sin(a) * r + Math.cos(a) * o)}`; return `M${X(0, -w)}C${X(l * .4, -w * 1.1)} ${X(l * .75, c * l * .5 - w * .5)} ${X(l, c * l)}C${X(l * .7, c * l * .55 + w * .5)} ${X(l * .4, w * 1.2)} ${X(0, w)}Z`; };
  const criniera = (x, y, a, b, r0, r1, n, seme) => { const r = caso(seme); return Array.from({ length: n }, (_, i) => { const t = (i + r() * .5) * Q / n, giu = 1 + .22 * Math.max(0, Math.sin(t)); return ciocca(x + Math.cos(t) * r0 * a, y + Math.sin(t) * r0 * b, t, (r1 - r0) * (.8 + r() * .35) * giu, Q * r0 / n * .85, (r() - .35) * .55); }).join('') + ovale(x, y, f1(r0 * a * 1.04), f1(r0 * b * 1.04)); };
  // Una penna: lama arrotondata con una tacca.
  const penna = (x, y, l, w, a) => { const X = (r, o) => `${f1(x + Math.cos(a) * r - Math.sin(a) * o)} ${f1(y + Math.sin(a) * r + Math.cos(a) * o)}`; return `M${X(0, -w * .5)}C${X(l * .4, -w * 1.1)} ${X(l * .8, -w)} ${X(l, -w * .1)}C${X(l * .96, w * .5)} ${X(l * .84, w * .7)} ${X(l * .74, w * .72)}L${X(l * .7, w * .42)}L${X(l * .64, w * .86)}C${X(l * .4, w)} ${X(l * .2, w * .8)} ${X(0, w * .5)}Z`; };
  // La lanterna e il ragazzo, uguali per tutti.
  const lanterna = c => ({ z: .5, dopo: 160, dura: 700, p: [{ d: tondo(500, 800, 176), luce: c[1], f: .32 }, { d: tondo(500, 800, 144), luce: c[1], f: .6 }, { d: tondo(500, 800, 112), luce: c[2] }, { d: raggi(500, 800, 118, 214, 25, -Math.PI, Math.PI, .02), luce: c[2], f: .6, vivo: 1 }] });
  const platea = (seme, luce) => ({ z: .8, dopo: 0, dura: 650, p: [terra(872, seme, 20), seduto(500, 874, 1.2), { t: 'translate(500 706) scale(.37)', d: CAPPELLO }].map(p => luce ? { ...p, luce } : p) });
  const ORIGINE = [500, 800];

  const LEONE = c => { const y = 480, l = { luce: c[2] }; return [
    [{ d: criniera(500, y, 1.02, 1, 190, 318, 30, 3), v: .4 }, { d: 'M196 900C206 720 330 650 500 650S794 720 804 900Z', v: .4 }],
    [{ d: criniera(500, y, 1, 1, 160, 262, 26, 5), v: .64 }], [{ d: criniera(500, y + 4, 1, 1.02, 122, 208, 24, 8), v: .84 }, ...specchio(500, y, 'M70-108C76-150 128-160 144-124C152-96 130-72 104-70Z', { v: .84 }), ...specchio(500, y, 'M92-108C98-130 122-132 128-116C130-102 118-92 104-90Z', { luce: c[3] })],
    [qui(500, y, 'M0-124C50-128 94-106 110-62C122-20 108 26 82 62C80 100 48 140 0 142C-48 140-80 100-82 62C-108 26-122-20-110-62C-94-106-50-128 0-124Z'),
      ...specchio(500, y, 'M24-14Q50-42 88-32Q78-4 46-4Q30-6 24-14Z', { luce: c[1] }), ...specchio(500, y, tondo(56, -19, 9)), ...specchio(500, y, 'M16-40Q52-78 102-56Q62-62 26-32Z', l), ...specchio(500, y, 'M14-4Q20 26 36 46Q20 40 8 46Q12 20 6-2Z', { ...l, f: .85 }),
      qui(500, y, 'M-32 52Q0 42 32 52Q24 78 0 86Q-24 78-32 52Z', { luce: c[3] }), qui(500, y, 'M0 88V102M0 102Q22 122 52 100M0 102Q-22 122-52 100', { ...l, s: 6 }), ...specchio(500, y, tondo(48, 80, 3.6) + tondo(62, 70, 3.6) + tondo(60, 86, 3.6), l), qui(500, y, 'M0-104V-66M-18-98Q-12-80-14-66M18-98Q12-80 14-66', { ...l, s: 5, f: .8 }), qui(500, y, 'M-30 128Q0 200 30 128Z')],
    [...specchio(500, 0, 'M150 900C146 820 170 776 214 776S288 820 286 900Z'), ...specchio(500, 0, 'M184 846v-30M216 842v-36M250 846v-30', { ...l, s: 6, f: .8 })]]; };

  function AQUILA(c) {
    const l = { luce: c[2] }, ala = (f) => [1, -1].map(q => ({ t: `translate(500 0) scale(${q} 1)`, d: f() }));
    const braccio = t => [54 + 206 * t, 575 - 178 * Math.sin(t * 1.35) + 16 * t], fila = (n, l0, l1, w, a0, a1) => () => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), [x, y] = braccio(Math.min(1, t * 1.25)), k = Math.sin(Math.min(1, t * 1.02) * 1.57); return penna(x, y, l0 + (l1 - l0) * k, w, a0 + (a1 - a0) * Math.pow(t, .85)); }).join('');
    const con = (v, a) => a.map(p => ({ ...p, v }));
    return [con(.42, ala(fila(15, 190, 286, 21, 1.72, -.92))), con(.64, ala(fila(13, 124, 180, 19, 1.8, -.8))), con(.84, ala(fila(12, 72, 104, 18, 1.9, -.66))),
      [{ d: [-2, -1, 0, 1, 2].map(i => penna(500 + i * 20, 760, 150, 24, 1.57 - i * .17)).join(''), v: .7 }, ...specchio(500, 0, 'M20 590C80 540 150 410 256 398C286 398 284 424 258 430C190 446 130 540 70 660Z', { v: 1 }), ...specchio(500, 0, Array.from({ length: 7 }, (_, i) => { const [x, y] = braccio(.2 + i * .125); return `M${f1(x - 11)} ${f1(y - 4)}q8 15 21 5`; }).join(''), { ...l, s: 4, f: .7 }),
        qui(500, 500, 'M-58 60C-112 150-118 240-72 330L0 390L72 330C118 240 112 150 58 60Z'),
        ...[['M-66 116C-54 70-52 50-46 28C-52-16-40-66 2-82C42-96 80-76 90-46C94-34 94-16 86-2C74 14 62 18 56 24C50 50 56 76 68 116Z'], ['M84-52C112-50 134-30 132 6C122-10 108-12 92-6C82-2 74 2 66 2C78-14 84-32 84-52Z', { luce: c[4] }], ['M70-14Q96-22 116-16', { s: 4 }], ['M20-44Q42-62 66-46Q58-28 40-30Q28-32 20-44Z', { luce: c[1] }], [tondo(46, -43, 6.5)], ['M8-60Q42-82 80-56', { ...l, s: 5 }], ['M-32-30Q-38 10-32 50M-14-44Q-22 4-14 60', { ...l, s: 4, f: .6 }]].map(([d, k]) => qui(484, 452, d, k, 1.22)),
        qui(500, 500, [0, 1, 2, 3, 4].map(j => Array.from({ length: 5 - (j > 3) }, (_, i, a) => { const x = (i - (5 - (j > 3) - 1) / 2) * 30, y = 104 + j * 32; return `M${x - 11} ${y}q11 20 22 0`; }).join('')).join(''), { ...l, s: 4.5, f: .8 })]];
  }

  const TASSO = c => { const y = 456, l = { luce: c[2] }, pelo = (cx, cy, a, b, n, h, seme) => { const r = caso(seme); return Array.from({ length: n }, (_, i) => { const t = -Math.PI - .25 + (i / (n - 1)) * (Math.PI + .5); return ciocca(cx + Math.cos(t) * a * .95, cy + Math.sin(t) * b * .95, t + (r() - .5) * .3, h * (.7 + r() * .6), 15, (r() - .5) * .5); }).join('') + `M${cx - a} ${cy + 60}V${cy}A${a} ${b} 0 0 1 ${cx + a} ${cy}V${cy + 60}Z`; }; return [
    [{ d: pelo(500, 850, 372, 560, 62, 46, 4), v: .38 }], [{ d: pelo(500, 860, 312, 440, 54, 42, 6), v: .62 }],
    [...specchio(500, y, 'M84-128C92-176 150-178 160-134C164-104 140-84 112-88Z'), ...specchio(500, y, 'M108-140C116-160 142-158 146-136C140-146 124-150 108-140Z', l), qui(500, y, criniera(0, 0, 1, 1.02, 142, 192, 34, 11), { v: .84 })],
    [qui(500, y, 'M-132-104C-92-156 92-156 132-104C152-58 134 4 104 54C88 112 56 176 0 182C-56 176-88 112-104 54C-134 4-152-58-132-104Z', l),
      ...specchio(500, y, 'M26-141C72-144 112-128 130-104C136-58 112-14 90 30C74 72 54 116 26 146C18 112 40 66 44 20C48-34 26-90 26-141Z'), ...specchio(500, y, 'M52-14Q68-30 86-18Q80 0 64 0Q54-4 52-14Z', { luce: c[1] }), ...specchio(500, y, tondo(69, -12, 5.5)), qui(500, y, ovale(0, 156, 38, 27)), qui(500, y, ovale(-12, 148, 8, 5), { luce: c[1] }), qui(500, y, 'M0 182V196M0 196Q-16 210-34 200M0 196Q16 210 34 200', { s: 6 })],
    [...specchio(500, 0, 'M150 900C140 812 172 764 222 764S304 812 296 900Z'), ...specchio(500, 0, [168, 194, 222, 250, 276].map((x, i) => `M${x - 6} ${850 + Math.abs(i - 2) * 4}q-2 30 6 46q8-16 6-46z`).join(''), l)]]; };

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
  const ANIMALI = { leone: [720, LEONE], aquila: [880, AQUILA], tasso: [760, TASSO], serpe: [860, SERPE] };
  // segni: tavolozza dei particolari, se diversa da quella della luce; terreno: colore fisso di terra e ragazzo.
  function ombra(animale, tinta, { segni, terreno } = {}) {
    const [l, disegna] = ANIMALI[animale], c = TINTE[tinta];
    return { q: [205, 905, l], sole: [500, 790, .05], p: () => [...disegna(segni || c).map((d, i) => ({ z: .1 + i * .05, cresce: ORIGINE, dopo: 520 + i * 70, p: d })), lanterna(c), platea(170, terreno)] };
  }
  window.Ombre = { ombra, lanterna, platea };
})();
