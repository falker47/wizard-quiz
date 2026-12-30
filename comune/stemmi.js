// Gli stendardi delle quattro case: un animale araldico disegnato da zero sul telo del colore della casa, con un filo di metallo sul bordo. Nessun riferimento agli stemmi ufficiali.
// Ogni animale sta in un riquadro 200×240 e guarda a sinistra. Un pezzo è { d, tono, s, orlo }: F figura, C campo (gli intagli), B bianco, N nero; s è un tratto, orlo stacca una penna dall'altra.
(function () {
  const f1 = n => Math.round(n * 10) / 10, Q = Math.PI * 2;
  // Curva morbida per i punti [x, y, mezza larghezza], chiusa a nastro.
  const cr = (P, n = 10) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]]; for (let k = 0; k < n; k++) { const t = k / n; o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } o.push(P.at(-1)); return o; };
  const nastro = (P, extra = 0, da = 0, a = 1) => { let q = cr(P); q = q.slice(Math.floor(da * (q.length - 1)), Math.ceil(a * (q.length - 1)) + 1); const L = [], R = []; q.forEach(([x, y, w], i) => { const [u, v] = q[Math.max(0, i - 1)], [m, n] = q[Math.min(q.length - 1, i + 1)], h = Math.hypot(m - u, n - v) || 1, r = Math.max(.2, w + extra), p = -(n - v) / h * r, s = (m - u) / h * r; L.push(`${f1(x + p)} ${f1(y + s)}`); R.unshift(`${f1(x - p)} ${f1(y - s)}`); }); return 'M' + [...L, ...R].join('L') + 'Z'; };
  const tondo = (x, y, r, q = r) => `M${f1(x - r)} ${y}a${r} ${q} 0 1 0 ${2 * r} 0a${r} ${q} 0 1 0 ${-2 * r} 0Z`;
  // Una punta curva: ciocche e artigli.
  const punta = (x, y, a, l, w, c = 0) => { const X = (r, o) => `${f1(x + Math.cos(a) * r - Math.sin(a) * o)} ${f1(y + Math.sin(a) * r + Math.cos(a) * o)}`; return `M${X(0, -w)}C${X(l * .4, -w * 1.15)} ${X(l * .75, c * l * .5 - w * .5)} ${X(l, c * l)}C${X(l * .7, c * l * .55 + w * .5)} ${X(l * .4, w * 1.2)} ${X(0, w)}Z`; };
  const zampa = (x, y, a, r, n = 3, l = 13) => tondo(x, y, r) + Array.from({ length: n }, (_, i) => { const b = a + (i - (n - 1) / 2) * .62; return punta(x + Math.cos(b) * r * .62, y + Math.sin(b) * r * .62, b, l, r * .36, .22); }).join('');
  const penna = (x, y, l, w, a) => { const X = (r, o) => `${f1(x + Math.cos(a) * r - Math.sin(a) * o)} ${f1(y + Math.sin(a) * r + Math.cos(a) * o)}`; return `M${X(0, -w * .5)}C${X(l * .4, -w * 1.05)} ${X(l * .82, -w)} ${X(l, 0)}C${X(l * .82, w)} ${X(l * .4, w * 1.05)} ${X(0, w * .5)}Z`; };

  function leone() {
    const coda = [[134, 176, 5], [160, 186, 4.6], [178, 166, 4.4], [166, 138, 4.2], [156, 112, 4], [168, 86, 3.6], [180, 70, 3]];
    const dietro = [[128, 164, 20], [120, 186, 14], [136, 206, 8], [122, 226, 7]], alzata = [[118, 166, 19], [90, 172, 13], [84, 196, 7.5], [66, 200, 6.5]];
    const alta = [[98, 100, 16], [70, 112, 10], [46, 104, 7.4], [24, 92, 6.4]], bassa = [[104, 122, 15], [82, 144, 10], [58, 144, 7.4], [38, 138, 6.4]];
    const corpo = [[92, 74, 26], [100, 100, 28], [114, 134, 20], [126, 164, 22]];
    const criniera = [[-2.5, 40, 9, 78, 34], [-2.05, 40, 9, 90, 30], [-1.6, 38, 10, 100, 34], [-1.1, 40, 10, 108, 42], [-.6, 42, 10, 112, 54], [-.15, 42, 10, 114, 68], [.3, 42, 10, 112, 82], [.75, 40, 10, 106, 95], [1.15, 38, 10, 97, 104], [1.55, 34, 9, 86, 104], [1.95, 28, 8, 77, 98]].map(([a, l, w, x, y]) => punta(x, y, a, l * .72, w, .25)).join('');
    return [{ d: nastro(coda) + punta(178, 74, -1.2, 40, 9, .1) + punta(177, 78, -.55, 30, 7, .2) + punta(174, 76, -1.95, 32, 7, -.2), tono: 'F' },
      { d: nastro(dietro) + zampa(114, 229, Math.PI - .1, 8.5) + nastro(bassa) + zampa(33, 136, Math.PI + .1, 8.4), tono: 'F' },
      { d: nastro(corpo), tono: 'F' }, { d: nastro(alzata, 3.4, .34), tono: 'C' }, { d: nastro(alzata) + zampa(60, 201, Math.PI - .15, 8), tono: 'F' },
      { d: nastro(alta, 3.4, .3), tono: 'C' }, { d: nastro(alta) + zampa(19, 89, Math.PI + .35, 8.4), tono: 'F' },
      { d: criniera + tondo(90, 66, 34, 38), tono: 'F' },
      { d: 'M104 34Q112 44 110 56M118 58Q120 70 114 82M106 72Q108 84 101 95M92 82Q94 94 86 104M96 24Q104 28 107 36', s: 3.4, tono: 'C' },
      // La testa di profilo: fronte, naso, fauci aperte, lingua, orecchio.
      { d: 'M97 60C96 40 84 28 68 28C58 28 53 34 50 41L38 46C33 48 33 54 37 57L52 60L49 64L40 66C38 74 44 82 54 82C62 90 78 92 88 84C94 78 97 70 97 60Z', tono: 'F' },
      { d: 'M97 60C96 40 84 28 68 28C58 28 53 34 50 41M88 84C94 78 97 70 97 60', s: 3.4, tono: 'C' },
      { d: 'M36 58L56 61C62 62 64 66 60 69C54 72 46 70 39 67L46 64Z', tono: 'C' }, { d: 'M58 66C48 62 40 64 31 72C41 70 46 74 56 71Z', tono: 'F' },
      { d: 'M56 44Q62 38 70 42Q64 49 56 44Z', tono: 'C' }, { d: 'M76 32C78 20 90 20 92 30C90 38 84 42 78 40Z', tono: 'F' }, { d: 'M82 32Q86 26 88 32Q86 36 82 36Z', tono: 'C' }];
  }
  function tasso() {
    const dietro = [[132, 176, 27], [122, 198, 17], [130, 214, 11], [114, 226, 9]], alzata = [[116, 184, 24], [88, 190, 14], [76, 206, 10], [60, 208, 8.4]];
    const alta = [[102, 108, 19], [72, 120, 12.5], [48, 114, 9.4], [30, 104, 8.4]], bassa = [[108, 134, 18], [82, 154, 12.5], [60, 156, 9.4], [44, 152, 8.4]];
    const corpo = [[104, 66, 24], [116, 100, 36], [126, 142, 40], [130, 182, 32]];
    const pelo = [[134, 60, .0], [146, 78, .15], [156, 98, .3], [163, 120, .45], [166, 142, .6], [164, 164, .8], [158, 184, 1.05]].map(([x, y, a]) => punta(x - 8, y - 8, a + .55, 22, 7, .15)).join('');
    const artigli = (x, y, a, r) => zampa(x, y, a, r, 4, 17);
    return [{ d: pelo + punta(150, 196, .5, 40, 12, .25) + punta(148, 200, .85, 34, 9, .2), tono: 'F' }, { d: nastro(dietro) + artigli(108, 229, Math.PI - .1, 9) + nastro(bassa) + artigli(39, 150, Math.PI, 9.4), tono: 'F' }, { d: nastro(corpo), tono: 'F' },
      { d: nastro(alzata, 3.4, .34), tono: 'C' }, { d: nastro(alzata) + artigli(53, 207, Math.PI - .15, 9), tono: 'F' }, { d: nastro(alta, 3.4, .32), tono: 'C' }, { d: nastro(alta) + artigli(25, 101, Math.PI + .35, 9.4), tono: 'F' },
      // La testa: muso bianco a punta con la fascia scura sull'occhio, orecchio tondo.
      { d: 'M128 70C130 46 116 26 96 24C80 24 62 36 42 50C34 54 32 62 40 66C54 74 66 82 84 88C104 94 124 88 128 70Z', tono: 'C', s: 7 }, { d: 'M128 70C130 46 116 26 96 24C80 24 62 36 42 50C34 54 32 62 40 66C54 74 66 82 84 88C104 94 124 88 128 70Z', tono: 'F' },
      { d: 'M116 44C108 30 92 27 80 34C66 41 56 48 48 54C62 50 80 44 92 44C102 44 110 46 116 44Z', tono: 'B' }, { d: 'M50 63C64 62 80 62 92 68C102 73 110 80 116 80C108 90 94 88 82 84C70 80 60 73 50 63Z', tono: 'B' },
      { d: tondo(78, 53, 4.4), tono: 'B' }, { d: tondo(77, 53, 2.2), tono: 'N' }, { d: tondo(108, 30, 9.5), tono: 'F' }, { d: tondo(107, 30, 4.6), tono: 'B' }];
  }
  function aquila() {
    const ala = q => { const m = x => 100 + q * (x - 100), P = t => [m(120 + 44 * t), 98 - 42 * Math.sin(t * 1.6)]; const fila = (n, l0, l1, w, a0, a1) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), [x, y] = P(Math.min(1, t * 1.1)), a = a0 + (a1 - a0) * t ** .9, l = l0 + (l1 - l0) * Math.sin(Math.min(1, t * 1.05) * 1.57); return penna(x, y, l, w, q > 0 ? a : Math.PI - a); });
      return { lunghe: fila(10, 62, 76, 8, 1.5, -1.38), corte: fila(8, 32, 38, 7.8, 1.6, -1.2), osso: nastro([[m(112), 108, 11], [m(128), 84, 10.5], [m(146), 66, 8.5], [m(166), 59, 5.5]]) }; };
    const A = [ala(1), ala(-1)], coda = [-2, -1, 0, 1, 2].map(i => penna(100 + i * 7, 166, 60 - Math.abs(i) * 5, 9, 1.57 - i * .27));
    const gamba = q => { const m = x => 100 + q * (x - 100); return nastro([[m(114), 150, 11], [m(130), 168, 7], [m(136), 182, 4]]) + [.5, 1.2, 1.9].map(a => punta(m(136), 182, q > 0 ? a : Math.PI - a, 20, 3.6, q > 0 ? .25 : -.25)).join('') + punta(m(136), 182, q > 0 ? -.6 : Math.PI + .6, 10, 3, 0); };
    return [...A.flatMap(a => a.lunghe.map(d => ({ d, tono: 'F', orlo: 2.6 }))), ...A.flatMap(a => a.corte.map(d => ({ d, tono: 'F', orlo: 2.6 }))), { d: A[0].osso + A[1].osso, tono: 'F', orlo: 2.6 }, ...[0, 4, 1, 3, 2].map(i => ({ d: coda[i], tono: 'F', orlo: 2.6 })), { d: gamba(1) + gamba(-1), tono: 'F' },
      { d: 'M84 84C70 108 72 142 86 162Q100 178 114 162C128 142 130 108 116 84Z', tono: 'F', orlo: 2.6 }, { d: 'M88 118q6 10 12 0q6 10 12 0M84 132q8 10 16 0q8 10 16 0M88 146q6 10 12 0q6 10 12 0', s: 3, tono: 'C' },
      // La testa girata, con il becco a uncino e le penne del collo.
      { testa: 1, d: 'M80 104C80 84 78 74 76 62C60 62 52 68 51 82C44 74 44 58 56 50C62 34 82 26 98 32C116 38 122 56 120 74C120 88 124 96 124 106L112 98L108 110L100 99L92 110L88 98Z', tono: 'F', orlo: 2.8 }, { testa: 1, d: 'M75 46Q83 39 92 45Q85 53 75 46Z', tono: 'C' }, { testa: 1, d: 'M104 48Q110 62 107 78M94 62Q98 74 95 88', s: 3, tono: 'C' }, { testa: 1, d: 'M57 55Q64 59 74 59', s: 2.6, tono: 'C' }];
  }
  function serpe() {
    // La testa in alto, due anse larghe e la coda che si assottiglia.
    const P = [[74, 44, 9], [102, 32, 10.5], [134, 48, 12], [138, 82, 13.5], [102, 104, 14.5], [62, 122, 15.5], [50, 158, 15.5], [80, 186, 15.5], [122, 184, 14], [152, 204, 11], [140, 226, 8], [112, 222, 6], [96, 230, 3], [82, 226, 1]];
    const n = cr(P), rombi = n.map((p, i) => [p, i]).filter(([, i]) => i > 9 && i < 104 && i % 6 === 0).map(([[x, y, w], i]) => { const [a, b] = n[i - 1], [c, d] = n[i + 1], h = Math.hypot(c - a, d - b), u = (c - a) / h, v = (d - b) / h, L = 7, R = w * .46; return `M${f1(x + u * L)} ${f1(y + v * L)}L${f1(x - v * R)} ${f1(y + u * R)}L${f1(x - u * L)} ${f1(y - v * L)}L${f1(x + v * R)} ${f1(y - u * R)}Z`; }).join('');
    return [{ d: nastro(P), tono: 'F' }, { d: rombi, tono: 'C' },
      { d: 'M94 28C84 22 66 24 52 34C42 40 34 46 32 52L50 54L36 60C40 68 56 70 70 64C82 60 92 56 98 48Z', tono: 'F' }, { d: 'M34 53L62 51C56 56 48 58 37 60Z', tono: 'C' }, { d: 'M48 54C38 56 30 58 24 66M30 60L18 60', s: 3, tono: 'F' }, { d: 'M60 40Q67 33 75 38Q69 45 60 40Z', tono: 'C' }];
  }
  const FIG = { G: leone, R: aquila, H: tasso, S: serpe }, PRONTE = {};
  // Il telo, la figura e il filo di metallo.
  const COL = {
    G: { campo: '#a3201f', fig: '#ffc94f', metallo: '#e8a531' }, R: { campo: '#1b3a86', fig: '#e2ac74', metallo: '#b9814a' },
    H: { campo: '#eab023', fig: '#21130a', metallo: '#21130a' }, S: { campo: '#0f5f40', fig: '#dfece8', metallo: '#a9b8bb' } };
  const asta = (x, y, w) => ({ d: `M${f1(x - w * .62)} ${y - 8}h${f1(w * 1.24)}v9h${f1(-w * 1.24)}z` + tondo(x - w * .62, y - 4, 8) + tondo(x + w * .62, y - 4, 8) });
  const telo = (x, y, w, h, k = 0) => { const a = w / 2 - k, b = y + (k ? k : 0), p = .42; return `M${f1(x - a)} ${f1(b)}h${f1(2 * a)}V${f1(y + h - k * 1.5)}L${x} ${f1(y + h - w * p - k * .55)}L${f1(x - a)} ${f1(y + h - k * 1.5)}Z`; };
  // Dove due forme dello stesso pezzo si sovrappongono si bucherebbero, se hanno versi opposti: quelle che girano da una parte e quelle che girano dall'altra vanno in due tracciati.
  const gira = q => { if (q.includes('a')) return -1; const n = q.match(/-?[\d.]+/g).map(Number); let a = 0; for (let i = 0; i < n.length; i += 2) { const j = (i + 2) % n.length; a += n[i] * n[j + 1] - n[j] * n[i + 1]; } return Math.sign(a) || 1; };
  const versi = d => { const v = { 1: '', '-1': '' }; d.split('Z').filter(Boolean).forEach(q => v[gira(q)] += q + 'Z'); return Object.values(v).filter(Boolean); };
  const figura = casa => PRONTE[casa] ||= FIG[casa]().flatMap(({ d, tono, s, orlo, testa }) => { const c = COL[casa], g = { testa, luce: { F: c.fig, C: c.campo, B: '#fff6d6', N: '#120a08' }[tono] }; return s ? [{ ...g, d, s }] : [...(orlo ? [{ ...g, d, s: orlo * 2, luce: c.campo }] : []), ...versi(d).map(d => ({ ...g, d }))]; });
  // Lo stendardo intero, appeso alla sua asta: (x, y) è il centro del bordo alto.
  function stendardo(casa, x, y, w, h) {
    const c = COL[casa], t = `translate(${f1(x)} ${f1(y + h * .43)}) scale(${Math.round(w * 4.2) / 1e3}) translate(-101 -124)`, R = casa === 'R' ? ' translate(100 118) scale(.88) translate(-100 -108)' : '';
    return [asta(x, y, w), { d: telo(x, y, w, h), luce: c.metallo }, { d: telo(x, y, w, h, w * .05), luce: c.campo }, { d: telo(x, y, w, h, w * .1), luce: c.metallo }, { d: telo(x, y, w, h, w * .125), luce: c.campo },
      ...figura(casa).map(({ testa, ...p }) => ({ ...p, t: t + R + (testa ? ' translate(100 100) scale(.8) translate(-100 -100)' : '') }))];
  }
  window.Stemmi = { stendardo };
})();
