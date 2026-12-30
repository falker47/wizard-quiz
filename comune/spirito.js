// Spirito: un Patronus è una figura bianca di luce che porta dentro il suo mondo. Dalla sagoma piatta ricava la forma intera,
// poi ci mette il cielo, il sole e i fogli del paesaggio in cui vive, uno davanti all'altro. L'ora dipende dal manto: alba per i chiari, notte stellata per i neri.
(function () {
  const F = Forbici, { caso } = Motore, { f1, tondo, ovale, rett, stella, abete, casa, colle, erba, guglia, merli, fiamma, foglia, ali, cespuglio, nuvola, canne, acacia } = F;
  const volta = (g, t = '') => { for (const [, n, a] of t.matchAll(/(\w+)\(([^)]*)\)/g)) { const v = a.trim().split(/[\s,]+/).map(Number); if (n === 'translate') g.translate(v[0], v[1] || 0); else if (n === 'scale') g.scale(v[0], v[1] ?? v[0]); else { if (v.length > 1) g.translate(v[1], v[2]); g.rotate(v[0] * Math.PI / 180); if (v.length > 1) g.translate(-v[1], -v[2]); } } };
  // Le misure vere: code, corna e ali possono uscire da quelle della sagoma. Restituisce il riquadro, l'unità con cui disegnare il paesaggio,
  // quota(v), l'altezza sopra cui sta la parte v della figura, e il punto più largo del corpo, dove sta il sole.
  function misura(pezzi, [X, Y, L, A]) {
    const c = Math.max(L, A) / 110, m = 88, w = Math.ceil(L / c) + 2 * m, h = Math.ceil(A / c) + 2 * m, t = document.createElement('canvas'); t.width = w; t.height = h; const g = t.getContext('2d', { willReadFrequently: true }), x0 = X - m * c, y0 = Y - m * c;
    for (const p of pezzi) { g.setTransform(1 / c, 0, 0, 1 / c, -x0 / c, -y0 / c); volta(g, p.t); const d = new Path2D(p.d); if (p.s) { g.lineWidth = p.s; g.lineCap = g.lineJoin = 'round'; g.stroke(d); } else g.fill(d); }
    const px = g.getImageData(0, 0, w, h).data, righe = new Array(h).fill(0); let a = w, b = h, d = 0, e = 0, n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 100) { righe[y]++; n++; a = Math.min(a, x); d = Math.max(d, x); b = Math.min(b, y); e = Math.max(e, y); }
    const q = [x0 + (a - 1) * c, y0 + (b - 1) * c, (d - a + 3) * c, (e - b + 3) * c], u = Math.sqrt(n) * c / 300, quota = v => { let s = 0, y = b; while (y < e && (s += righe[y]) < v * n) y++; return (y0 + y * c - q[1]) / u; };
    let sole = [0, 0, 0]; for (let y = b, s = 0; y <= e; y++) { s += righe[y]; if (s < .3 * n || s > .56 * n) continue; for (let x = a, da = -1; x <= d + 1; x++) { const pieno = px[(y * w + x) * 4 + 3] > 100; if (pieno && da < 0) da = x; if (!pieno && da >= 0) { if (x - da > sole[2]) sole = [(x + da) / 2, y, x - da]; da = -1; } } }
    return { q, u, quota, sole: [(x0 + sole[0] * c - q[0]) / u, (y0 + sole[1] * c - q[1]) / u], largo: sole[2] * c / u, L: q[2] / u, A: q[3] / u };
  }

  // Le ore: tre toni di cielo dall'alto in basso, cinque di paesaggio dal più lontano al più vicino, i segni del manto e del muso.
  const ORE = {
    alba: { cielo: ['#ffffff', '#f4faff', '#dcecfe'], strati: ['#c9e1fb', '#a6cdf6', '#7fb3f0', '#5a96e3', '#3b78cf'], manto: '#6f9fe0', segno: '#13286f', lume: '#ffffff' },
    giorno: { cielo: ['#ffffff', '#e4f1ff', '#b9d9fb'], strati: ['#a9d0f8', '#82b5f0', '#5b96e2', '#3a75d2', '#2558b6'], manto: '#4b83d6', segno: '#10226a', lume: '#ffffff' },
    sera: { cielo: ['#f0f7ff', '#c3dcf8', '#8fb8ea'], strati: ['#8ab4ea', '#6596dd', '#457acb', '#2d5fb4', '#1d4796'], manto: '#3465bd', segno: '#0c1d5e', lume: '#ffffff' },
    notte: { cielo: ['#16307e', '#2348a4', '#4678d2'], strati: ['#5f92e2', '#3d6dc6', '#274fa6', '#183886', '#0e2566'], manto: '#8db6f2', segno: '#e6f2ff', lume: '#f6fbff' },
  };
  const ORA = { c: 'alba', b: 'alba', a: 'giorno', g: 'sera', s: 'notte' };

  // ---- I mondi ----
  // Ogni mondo restituisce i fogli, dal più lontano al più vicino. In un foglio i pezzi portano il numero del loro strato (c) oppure un colore (luce).
  const fila = (m, passo, f, scarto = .7) => { const n = Math.ceil((m.L + passo) / passo); return Array.from({ length: n }, (_, i) => f(f1(i * passo + (m.r() - .5) * passo * scarto), i)).join(''); };
  const monti = (m, y, h, c, neve) => {
    const P = [], passo = h * 1.35; for (let x = -passo * (.3 + m.r() * .5); x < m.L + passo; x += passo * (.8 + m.r() * .4)) P.push([x, y - h * (.62 + m.r() * .4), passo * (.62 + m.r() * .14)]);
    const cima = ([x, a, w]) => `M${f1(x - w)} ${f1(y + 4)}L${f1(x - w * .46)} ${f1(a + (y - a) * .52)}L${f1(x - w * .36)} ${f1(a + (y - a) * .44)}L${f1(x)} ${f1(a)}L${f1(x + w * .3)} ${f1(a + (y - a) * .36)}L${f1(x + w * .42)} ${f1(a + (y - a) * .4)}L${f1(x + w)} ${f1(y + 4)}Z`, cappa = ([x, a, w]) => { const k = y - a; return `M${f1(x)} ${f1(a)}L${f1(x + w * .26)} ${f1(a + k * .31)}L${f1(x + w * .12)} ${f1(a + k * .26)}L${f1(x + w * .03)} ${f1(a + k * .38)}L${f1(x - w * .1)} ${f1(a + k * .27)}L${f1(x - w * .24)} ${f1(a + k * .34)}Z`; };
    return [{ d: P.map(cima).join('') + rett(-20, f1(y), f1(m.L + 40), f1(m.A)), c }, ...(neve ? [{ d: P.map(cappa).join(''), luce: '#ffffff', f: neve }] : [])];
  };
  const dosso = (y, a, seme, c, passo = 90) => ({ d: colle(f1(y), a, seme, passo), c }), abeti = (m, y, h, c, passo = h * .5) => ({ d: fila(m, passo, (x, i) => abete(x, f1(y + (m.r() - .5) * 8), f1(h * (.6 + m.r() * .5)), m.seme + i)) + rett(-20, f1(y - 3), f1(m.L + 40), f1(m.A)), c });
  const astri = (m, n, giu = .55, q = 6) => ({ d: Array.from({ length: n }, () => stella(f1(m.r() * m.L), f1(m.r() * m.y(giu)), f1(1.8 + m.r() * m.r() * q))).join(''), luce: m.ora.lume, f: .95, vivo: 1 });
  const riflessi = (m, y, n = 6) => ({ d: Array.from({ length: n }, (_, k) => ovale(f1(m.sole[0] + (k % 2 ? 9 : -7)), f1(y + 9 + k * 13), f1(58 - k * 6), 2.4)).join(''), luce: '#ffffff', f: .85, vivo: 1 }), acqua = (m, y, c) => ({ d: rett(-20, f1(y), f1(m.L + 40), f1(m.A)), c });
  const onde = (m, y, a, c, passo = 58) => { let d = `M${-passo} ${f1(m.A + 60)}V${f1(y)}`; for (let x = -passo; x < m.L + passo; x += passo) d += `q${f1(passo * .34)} ${f1(-a)} ${f1(passo * .62)} ${f1(-a * .5)}q${f1(-passo * .16)} ${f1(a * .5)} ${f1(passo * .38)} ${f1(a * .5)}`; return { d: d + `V${f1(m.A + 60)}Z`, c }; };
  const uccelli = (m, n = 3) => ({ d: Array.from({ length: n }, (_, i) => ali(f1(m.sole[0] + 34 + i * 17), f1(m.sole[1] - 26 + (i % 2) * 11), f1(8 - i))).join(''), c: 2 }), finestre = (m, y0, y1, n) => ({ d: Array.from({ length: n }, () => rett(f1(m.r() * m.L), f1(y0 + m.r() * (y1 - y0)), 6, 9)).join(''), luce: '#ffffff', f: .95, vivo: 1 });
  // Una fila di case accostate: i tetti a quote diverse, qualche comignolo, le finestre accese.
  const contrada = (m, y, l, c, lumi) => {
    let d = rett(-20, f1(y), f1(m.L + 40), f1(m.A)), f = ''; for (let x = -l * m.r() * .8, i = 0; x < m.L + l; i++) {
      const w = l * (.78 + m.r() * .5), h = l * (.12 + m.r() * .62), t = l * (.34 + m.r() * .2), a = f1(x), b = f1(x + w), g = l * .07, su = y - h; d += `M${a} ${f1(y + 2)}V${f1(su)}H${f1(x - g)}L${f1(x + w * .5)} ${f1(su - t)}L${f1(x + w + g)} ${f1(su)}H${b}V${f1(y + 2)}Z` + (i % 2 ? rett(f1(x + w * .68), f1(su - t * .95), f1(l * .12), f1(t * .7)) : '');
      if (lumi) for (const k of [.24, .6]) if (m.r() > .3) f += rett(f1(x + w * k), f1(su + l * .1), f1(l * .15), f1(l * .2)); x += w;
    }
    return [{ d, c }, ...(f ? [{ d: f, luce: '#ffffff', f: .95, vivo: 1 }] : [])];
  };
  const fronda = (x, y, l, a, n = 7) => Array.from({ length: n }, (_, i) => foglia(x, y, l * (.7 + (i % 2) * .3) / 2, a + (i - (n - 1) / 2) * .36)).join('');
  const MONDI = {
    bosco: m => [[...monti(m, m.y(.62), 96, 0)], [abeti(m, m.y(.7), 84, 1)], [abeti(m, m.y(.82), 104, 2)], [abeti(m, m.y(.97), 92, 3)]],
    neve: m => [[...monti(m, m.y(.6), 118, 1, .95)], [abeti(m, m.y(.72), 78, 2)], [dosso(m.y(.74), 22, m.seme, 0), { d: fila(m, 74, (x, i) => abete(x, f1(m.y(.86)), f1(74 + m.r() * 30), m.seme + i)), c: 3 }], [dosso(m.y(.87), 20, m.seme + 3, 1), { d: Array.from({ length: 30 }, () => tondo(f1(m.r() * m.L), f1(m.r() * m.A), f1(1.4 + m.r() * 2.2))).join(''), luce: '#ffffff', f: .95 }]],
    monti: m => [[...monti(m, m.y(.58), 132, 0, .9)], [...monti(m, m.y(.72), 96, 1, .8), { d: nuvola(f1(m.sole[0] - 96), f1(m.y(.6)), .5) + nuvola(f1(m.sole[0] + 110), f1(m.y(.68)), .42), luce: '#ffffff', f: .85 }], [...monti(m, m.y(.88), 78, 2)], [abeti(m, m.y(.98), 66, 3)]],
    colline: m => [[dosso(m.y(.56), 46, m.seme, 0, 120), { d: merli(f1(m.sole[0] + 62), f1(m.y(.5) - 22), 66, 5) + guglia(f1(m.sole[0] + 72), f1(m.y(.5) - 30), 17, 36) + guglia(f1(m.sole[0] + 96), f1(m.y(.5) - 44), 22, 48) + guglia(f1(m.sole[0] + 120), f1(m.y(.5) - 28), 16, 34), c: 1 }], [dosso(m.y(.66), 38, m.seme + 2, 1, 110), { d: fila(m, 96, x => cespuglio(+x, f1(m.y(.69)), 21, 30, 7)), c: 2 }], [dosso(m.y(.8), 30, m.seme + 5, 2), { d: fila(m, 120, (x, i) => abete(x, f1(m.y(.84)), f1(58 + m.r() * 26), i)), c: 3 }], [dosso(m.y(.92), 18, m.seme + 7, 3), { d: erba(f1(m.y(.92)), m.seme, 20, -20, m.L + 20), c: 3 }]],
    tetti: m => [[{ d: guglia(f1(m.sole[0] + 84), f1(m.y(.44)), 22, 60) + guglia(f1(m.sole[0] - 92), f1(m.y(.5)), 16, 44), c: 0 }, ...contrada(m, m.y(.6), 44, 0)], contrada(m, m.y(.74), 60, 1, 1), contrada(m, m.y(.94), 80, 3, 1)],
    savana: m => [[{ d: tondo(...m.sole.map(f1), f1(m.R * 2.1)), luce: '#ffffff', f: .3 }, dosso(m.y(.6), 26, m.seme, 0, 130)], [dosso(m.y(.68), 18, m.seme + 1, 1), { d: acacia(f1(m.sole[0] - 104), f1(m.y(.7)), 112) + acacia(f1(m.sole[0] + 128), f1(m.y(.7)), 92), c: 2 }], [dosso(m.y(.8), 16, m.seme + 2, 2), { d: erba(f1(m.y(.8)), m.seme, 34, -20, m.L + 20) + acacia(f1(m.sole[0] + 30), f1(m.y(.82)), 66), c: 2 }], [dosso(m.y(.92), 14, m.seme + 3, 3), { d: erba(f1(m.y(.92)), m.seme + 4, 42, -20, m.L + 20), c: 3 }]],
    lago: m => [[...monti(m, m.y(.56), 104, 0, .8)], [abeti(m, m.y(.62), 62, 1)], [acqua(m, m.y(.64), 0), riflessi(m, m.y(.65)), acqua(m, m.y(.82), 1)], [abeti(m, m.y(.99), 74, 3)]],
    canne: m => [[dosso(m.y(.52), 30, m.seme, 0), abeti(m, m.y(.56), 40, 1)], [acqua(m, m.y(.58), 0), riflessi(m, m.y(.59))], [{ d: canne(m.seme, Math.round(m.L / 20), -20, m.L * 2 + 20, f1(m.y(.88) * 2), 190), scala: .5, c: 1 }], [{ d: canne(m.seme + 2, Math.round(m.L / 14), -20, m.L * 2 + 20, f1(m.y(.97) * 2 + 12), 170) + rett(-20, f1(m.y(.95) * 2), f1(m.L * 2 + 40), f1(m.A * 2)), scala: .5, c: 3 }]],
    mare: m => [[acqua(m, m.y(.5), 0), riflessi(m, m.y(.5), 5), uccelli(m), { d: `M${f1(m.sole[0] - 78)} ${f1(m.y(.53))}h38l-7 9h-24zM${f1(m.sole[0] - 60)} ${f1(m.y(.53) - 3)}v-34q18 16 17 34zM${f1(m.sole[0] - 63)} ${f1(m.y(.53) - 3)}v-25q-11 12-11 25z`, c: 3 }], [onde(m, m.y(.64), 16, 1)], [onde(m, m.y(.78), 20, 2, 72)], [onde(m, m.y(.92), 22, 3, 86)]],
    fondale: m => [[{ d: [-.1, .16, .4, .66, .9].map(k => `M${f1(m.L * k)} -20h40l44 ${f1(m.A + 40)}h-96Z`).join(''), luce: '#ffffff', f: .3 }], [dosso(m.y(.68), 40, m.seme, 1), { d: fila(m, 70, x => { const l = 70 + m.r() * 56; return `M${f1(+x - 7)} ${f1(m.y(.7))}q-20 ${f1(-l * .4)} 2 ${f1(-l * .62)}q14 ${f1(-l * .22)} 4 ${f1(-l * .38)}q26 ${f1(l * .3)} 12 ${f1(l * .56)}q-12 ${f1(l * .24)}-4 ${f1(l * .44)}z`; }), c: 1 }], [dosso(m.y(.84), 30, m.seme + 2, 2), { d: fila(m, 54, x => `M${f1(+x - 3)} ${f1(m.y(.86))}v-34q-16-6-16-26q8 12 16 13v-26q3-10 6 0v40q9-4 13-18q5 24-13 30v21z`), c: 2 }], [dosso(m.y(.95), 14, m.seme + 4, 3), { d: Array.from({ length: 16 }, () => { const q = 2.4 + m.r() * 5; return tondo(f1(m.r() * m.L), f1(m.r() * m.y(.9)), f1(q)); }).join(''), s: 1.8, luce: '#ffffff', f: .95 }]],
    cielo: m => [[{ d: nuvola(f1(m.L * .2), f1(m.y(.56)), .62) + nuvola(f1(m.L * .74), f1(m.y(.46)), .56), c: 0 }], [{ d: fila(m, 128, x => nuvola(+x, f1(m.y(.74)), .8 + m.r() * .2)) + rett(-20, f1(m.y(.73)), f1(m.L + 40), f1(m.A)), c: 1 }, uccelli(m, 4)], [{ d: fila(m, 112, x => nuvola(+x, f1(m.y(.9)), .74 + m.r() * .2)) + rett(-20, f1(m.y(.89)), f1(m.L + 40), f1(m.A)), c: 2 }]],
    notte: m => [[astri(m, 14, .7, 9), dosso(m.y(.66), 34, m.seme, 1)], [{ d: fila(m, 64, (x, i) => casa(+x, f1(m.y(.8)), 40, 30 + (i * 31) % 30, 34), .4) + rett(-20, f1(m.y(.79)), f1(m.L + 40), f1(m.A)), c: 2 }, finestre(m, m.y(.68), m.y(.79), 8)], [abeti(m, m.y(.97), 84, 3)]],
    tana: m => [[dosso(m.y(.56), 40, m.seme, 0)], [dosso(m.y(.68), 30, m.seme + 1, 1), { d: erba(f1(m.y(.68)), m.seme, 26, -20, m.L + 20), c: 1 }], [{ d: fila(m, 62, (x, i) => { const s = .9 + m.r() * 1.1, y = m.y(.84); return `M${f1(+x - 17 * s)} ${f1(y - 17 * s)}q${f1(17 * s)} ${f1(-28 * s)} ${f1(34 * s)} 0zM${f1(+x - 4 * s)} ${f1(y - 17 * s)}h${f1(8 * s)}l${f1(2 * s)} ${f1(24 * s)}h${f1(-12 * s)}z`; }), luce: '#ffffff', f: .92 }, dosso(m.y(.84), 14, m.seme + 2, 2)], [dosso(m.y(.95), 14, m.seme + 3, 3), { d: erba(f1(m.y(.94)), m.seme + 5, 34, -20, m.L + 20), c: 3 }]],
    giungla: m => [[dosso(m.y(.6), 40, m.seme, 0), { d: [.12, .5, .86].map((k, i) => { const x = m.L * k, y = m.y(.3) + i * 14; return `M${f1(x - 5)} ${f1(m.A)}Q${f1(x + 8)} ${f1((m.A + y) / 2)} ${f1(x - 2)} ${f1(y)}h6Q${f1(x + 18)} ${f1((m.A + y) / 2)} ${f1(x + 9)} ${f1(m.A)}Z` + fronda(x, y, 58, -.2, 4) + fronda(x, y, 58, -2.9, 4); }).join(''), c: 1 }], [{ d: fila(m, 74, x => fronda(+x, f1(m.y(.82)), 84, -1.57 + (m.r() - .5) * .7, 7)) + rett(-20, f1(m.y(.82)), f1(m.L + 40), f1(m.A)), c: 2 }], [{ d: fila(m, 82, x => fronda(+x, f1(m.y(1) + 8), 78, -1.57 + (m.r() - .5) * .7, 7)), c: 3 }]],
    fuoco: m => [[{ d: fila(m, 46, x => fiamma(+x, f1(m.y(.78)), 2.6 + m.r() * 1.4), .5) + rett(-20, f1(m.y(.76)), f1(m.L + 40), f1(m.A)), c: 0 }], [{ d: fila(m, 42, x => fiamma(+x, f1(m.y(.88)), 2.1 + m.r() * 1.2), .5) + rett(-20, f1(m.y(.86)), f1(m.L + 40), f1(m.A)), c: 1 }], [{ d: fila(m, 38, x => fiamma(+x, f1(m.y(.99)), 1.7 + m.r()), .5), c: 2 }, { d: Array.from({ length: 22 }, () => tondo(f1(m.r() * m.L), f1(m.r() * m.y(.8)), f1(1.4 + m.r() * 2.6))).join(''), luce: '#ffffff', vivo: 1 }]],
  };

  // Il volto: i toni di ogni ora, dal più chiaro al più scuro, e i pezzi scritti in patronus/src/volti.js.
  const VOLTI = {
    alba: { velo: '#ffffff', luce: '#ffffff', mezza: '#c4dcf8', manto: '#8db7ec', scuro: '#4a7fcf', segno: '#13286f', iride: '#9cc8f7', lume: '#ffffff' }, giorno: { velo: '#f6faff', luce: '#ffffff', mezza: '#b9d6f8', manto: '#7aabe8', scuro: '#3a75d2', segno: '#10226a', iride: '#8fc0f5', lume: '#ffffff' },
    sera: { velo: '#dbe9fb', luce: '#f6faff', mezza: '#a9c9f0', manto: '#6b9bdc', scuro: '#2d5fb4', segno: '#0c1d5e', iride: '#b5daff', lume: '#ffffff' }, notte: { velo: '#23479f', luce: '#6f9fe6', mezza: '#3a65c0', manto: '#173080', scuro: '#0e2263', segno: '#061238', iride: '#d6eaff', lume: '#ffffff' },
  };
  // S è la sagoma con il suo volto, dentro il ritaglio della figura, tocco le parole del patronus (manto e particolari) che scelgono tra gli extra.
  function facce(S, t, ora, dentro, tocco) {
    const c = VOLTI[ora], testa = S.testa && { forme: [{ d: S.testa, t }] }, tratto = (d, altro) => ({ d, t, ritaglio: dentro, luce: c.velo, ...altro });
    const pezzi = (voci = [], ritaglio) => voci.flatMap(([tono, d, s, f = 1]) => tono === 'qui' ? tocco.flatMap(k => pezzi(S.extra?.[k], ritaglio)) : [{ d, t, ritaglio, ...(s ? { s } : {}), luce: c[tono], f }]);
    return [...(S.righe && tocco.includes('strisce') ? [tratto(S.righe, { luce: c.scuro, f: .5 })] : []), ...pezzi(S.segni, dentro),
      // Una testa disegnata a parte si stacca dal corpo con un'ombra intorno e un filo di luce sul bordo.
      ...(testa ? [tratto(S.testa, { s: 22, luce: c.scuro, f: .13 }), tratto(S.testa, { s: 10, luce: c.scuro, f: .16 }), { d: S.testa, t, luce: c.velo }] : []), ...(S.velo ? [tratto(S.velo, { f: .97 })] : []), ...pezzi(S.volto, testa || dentro),
      ...(testa ? [{ d: S.testa, t, ritaglio: testa, s: 9, luce: ora === 'notte' ? '#bcd8fb' : '#ffffff', f: .9 }] : [])];
  }

  // I pezzi pronti per il palco o per un foglio. Quelli del paesaggio portano il numero del foglio (strato): nel finale salgono uno dopo l'altro. q è il riquadro della figura.
  function figura(tutti, { q, luogo, tono, seme = 5, volto, tocco }) {
    const pezzi = tutti.filter(p => p.f !== 0), fuori = pezzi.filter(p => !p.ritaglio), forme = fuori.filter(p => !p.s), tratti = fuori.filter(p => p.s), corpi = pezzi.filter(p => p.corpo), ora = ORE[ORA[tono] || 'giorno'], notte = tono === 's', M = misura(fuori, q);
    const intera = { forme: forme.map(({ d, t }) => ({ d, t })) }, t = `translate(${f1(M.q[0])} ${f1(M.q[1])}) scale(${M.u.toFixed(4)})`, m = { ...M, y: M.quota, r: caso(seme * 31 + 7), seme, ora, R: Math.min(46, M.largo * .16) }, dentro = p => ({ t, ritaglio: intera, ...p }), [sx, sy] = m.sole.map(f1), R = f1(m.R);
    // Il cielo sfuma in quattordici fogli quasi uguali: da lontano è una sfumatura sola.
    const { misto, rgb, hex } = Motore, C = ora.cielo.map(rgb), cieli = Array.from({ length: 14 }, (_, i) => { const k = (i + 1) / 14; return { d: rett(-20, f1(M.quota(.05 + i * .045)), f1(m.L + 40), f1(m.A + 40)), luce: hex(k < .5 ? misto(C[0], C[1], k * 2) : misto(C[1], C[2], k * 2 - 1)) }; });
    const astro = notte || luogo === 'notte' ? [{ d: tondo(sx, sy, f1(R * 1.7)), luce: ora.lume, f: .16 }, { d: `M${f1(sx + R * .5)} ${f1(sy - R * .86)}A${R} ${R} 0 1 0 ${f1(sx + R * .5)} ${f1(sy + R * .86)}A${f1(R * .84)} ${f1(R * .84)} 0 0 1 ${f1(sx + R * .5)} ${f1(sy - R * .86)}Z`, luce: ora.lume }] : [[2, .34], [1.46, .5], [1, 1]].map(([k, f]) => ({ d: tondo(sx, sy, f1(R * k)), luce: ora.lume, f }));
    const mondo = (MONDI[luogo] || MONDI.bosco)(m), strati = [astro, ...mondo].flatMap((foglio, i) => foglio.map(({ c, scala, ...p }) => dentro({ ...p, luce: p.luce || ora.strati[c], strato: i, ...(scala ? { t: `${t} scale(${scala})` } : {}) })));
    const manto = p => p.ritaglio && !p.zona && !p.corpo && p.t === p.ritaglio.t, orlo = (s, luce, f) => corpi.map(p => ({ d: p.d, t: p.t, s: f1(s * M.u / p.scala), luce, f })), interno = (s, luce, f) => corpi.map(p => ({ d: p.d, t: p.t, ritaglio: { d: p.d, t: p.t }, s: f1(s * M.u / p.scala), luce, f }));
    const candido = ['#ffffff', .88], segni = { luce: candido, chiaro: candido, orlo: notte ? candido : [ora.manto, .5], medio: [ora.manto, .4], ombra: [ora.manto, .6], buio: [ora.segno, .9], blu: [ora.strati[4], .92] };
    return Object.assign([...[[104, .03], [84, .035], [66, .045], [50, .055], [36, .07], [25, .09], [16, .12]].flatMap(([s, f]) => orlo(s, '#bfdcff', f)), ...orlo(7, '#ffffff', .95), ...tratti.filter(p => !p.zona).map(({ d, t, s }) => ({ d, t, s, luce: ora.cielo[notte ? 2 : 1] })),
      ...forme.map(({ d, t }) => ({ d, t, luce: ora.cielo[0], base: 1 })), ...cieli.map(dentro), ...(notte ? [dentro(astri(m, 26, .62))] : [dentro({ ...astri(m, 9, .5, 5), luce: ora.strati[1] })]), ...strati,
      // Un'ala davanti al corpo ha il suo bordo; se la figura è d'un pezzo solo, la luce le entra un poco dentro.
      ...orlo(4, ora.strati[1], .85).slice(corpi.findIndex(p => p.corpo === 2) + 1).map(p => ({ ...p, ritaglio: intera })), ...(corpi.length > 1 ? [] : [...interno(18, '#ffffff', notte ? .14 : .36), ...interno(6, '#ffffff', notte ? .6 : .8)]),
      ...pezzi.filter(manto).map(({ d, t, ritaglio, chiazze }) => ({ d, t, ritaglio, luce: ora.manto, f: /piume|squame/.test(chiazze) ? .22 : .55 })), ...pezzi.filter(p => p.zona && !(p.s < 12)).map(({ d, t, ritaglio, s }) => ({ d, t, ritaglio, ...(s ? { s } : {}), luce: ora.manto, f: .26 })),
      ...pezzi.filter(p => p.zona && p.s < 12).map(({ d, t, ritaglio, s }) => ({ d, t, ritaglio, s, luce: ora.segno, f: .6 })),
      // Zanne, corna, ali del pavone, macchie dell'orca: ogni particolare ha il suo tono.
      ...pezzi.filter(p => p.segna).map(({ d, t, s, segna }) => { const [luce, f] = segni[segna] || segni.orlo; return { d, t, ritaglio: intera, ...(s ? { s } : {}), luce, f: s ? f * .75 : f }; }),
      ...facce(volto, corpi.find(p => p.corpo === 2).t, ORA[tono] || 'giorno', intera, tocco)], { q: M.q });
  }

  // Un fascio di fili lungo una linea: scie, vortici, il primo lume che esce dalla bacchetta. linea(t) dà il punto, largo(t) la metà del fascio.
  // Restituisce tre tracciati, dal più scuro al più chiaro.
  function fascio(linea, { n = 90, largo = () => 20, da = 0, a = 1, lungo = .16, grosso = 3, seme = 5 } = {}) {
    const r = caso(seme), d = ['', '', ''];
    for (let i = 0; i < n; i++) {
      const t0 = da + (a - da) * r(), l = lungo * (.4 + r()), q = (r() + r() - 1), k = .5 + r() * .9, g = r(), lato = [[], []], N = 7, piega = (r() - .5) * .5;
      for (let j = 0; j <= N; j++) { const s = j / N, t = Math.min(a, t0 + l * s), [x, y] = linea(t), [u, v] = linea(t + .004), h = Math.hypot(u - x, v - y) || 1, nx = -(v - y) / h, ny = (u - x) / h, o = (q + piega * s) * largo(t), w = Math.sin(Math.PI * Math.min(1, s * .94 + .03)) * grosso * k; lato[0].push(`${f1(x + nx * (o + w))} ${f1(y + ny * (o + w))}`); lato[1].unshift(`${f1(x + nx * (o - w))} ${f1(y + ny * (o - w))}`); }
      d[g > .62 ? 2 : g > .28 ? 1 : 0] += `M${lato[0].join('L')}L${lato[1].join('L')}Z`;
    }
    return d;
  }
  const GRADI = ['#4f92e0', '#a5d3ff', '#ffffff'];
  window.Spirito = { figura, fascio, GRADI };
})();
