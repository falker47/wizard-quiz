// La scena della pagina iniziale: un solo paesaggio, con la bottega, il castello e il lago uniti da un sentiero, e davanti a ogni luogo una finestra accesa che è il bottone del quiz.
// Schermo largo: tre finestre in fila, il castello in mezzo. Schermo stretto: il castello in alto, bottega e lago sotto.
// Prima dei test è tutto in attesa: notte viola di nessuna casa, insegna con la sola ombra, un Patronus ancora senza forma. Ogni risultato cambia la scena.
(function () {
  const F = Forbici, { rgb, hex, misto } = Motore, { f1, stella, tondo, colle, erba, caso, abete, rett, ali } = F, LUME = '#ffc25c', ARGENTO = '#cfe6ff';
  // Il cielo è sempre la stessa notte viola, dal fondo al buio come in tinte.js. La casa ottenuta lo tinge solo intorno al castello, da dove viene la luce, e verso i bordi si perde nella notte.
  // Per ogni casa: luce, centro, fondo e quanta tinta mettere. Rosso e giallo sul viola si spengono e ne vogliono di più.
  const NOTTE = ['#170b30', '#6d3570', '#d98a86', '#3a1d56', '#e0b050', '#0d0614'], SERA = ['#1f0d2e', '#94466c', '#ffcf94', '#5b2350', '#e0b050', '#0d0614'].map(rgb), CASE = { G: ['#d5482a', '#ffd27c', '#93201f', .7], R: ['#3f74c6', '#dfeaff', '#2a55b0', .56], H: ['#dc9a14', '#fff0a8', '#a06a10', .76], S: ['#249a66', '#d3f5dd', '#17704c', .64] };
  const cielo = (casa, largo) => { const n = NOTTE.map(rgb); if (!casa) return n; const [luce, centro, fondo, forza] = CASE[casa].map((c, i) => i < 3 ? rgb(c) : c), q = forza * (largo ? 1 : .85); return [n[0], misto(n[1], luce, q), misto(luce, centro, .35), misto(n[3], fondo, q * .32), n[4], n[5]]; };
  const nastro = (f, w, n = 60) => { const a = [], b = []; for (let i = 0; i <= n; i++) { const t = i / n, [x, y] = f(t), [u, v] = f(t + .001), [k, j] = f(t - .001), h = Math.hypot(u - k, v - j) || 1, p = -(v - j) / h * w(t), q = (u - k) / h * w(t); a.push(`${f1(x + p)} ${f1(y + q)}`); b.unshift(`${f1(x - p)} ${f1(y - q)}`); } return 'M' + [...a, ...b].join('L') + 'Z'; };
  // Una curva morbida per i punti dati (Catmull-Rom), da 0 a 1.
  const per = P => t => { const n = P.length - 1, u = Math.max(0, Math.min(n - 1e-6, t * n)), i = Math.floor(u), f = u - i, q = k => P[Math.max(0, Math.min(n, k))], [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); };
  const finestra = (x, y, w, h) => `M${f1(x - w / 2)} ${f1(y)}v${f1(-h * .62)}q${w / 2} ${f1(-h * .62)} ${w} 0v${f1(h * .62)}z`;

  // Pezzi di carta in un svg della pagina, con i toni della tavolozza data. I pezzi vicini con lo stesso moto stanno in un gruppo: lo anima il CSS (.moto-…), k ne sfasa il tempo.
  let conta = 0;
  function disegna(pezzi, c) {
    const lontano = misto(c[0], c[3], .45);
    const foglio = p => { const q = p.luce || hex(misto(c[5], lontano, 1 - (p.v ?? 1))), e = `<path d="${p.d}"${p.flusso ? ' class="flusso"' : ''}${p.t ? ` transform="${p.t}"` : ''}${p.buco ? ' fill-rule="evenodd"' : ''}${p.s ? ` fill="none" stroke="${q}" stroke-width="${p.s}" stroke-linecap="round" stroke-linejoin="round"` : ` fill="${q}"`}${p.f ? ` opacity="${p.f}"` : ''}/>`; if (!p.ritaglio) return e; const id = 'orlo' + ++conta; return `<clipPath id="${id}"><path d="${p.ritaglio.d}"${p.ritaglio.t ? ` transform="${p.ritaglio.t}"` : ''}/></clipPath><g clip-path="url(#${id})">${e}</g>`; };
    let fuori = '', moto, k; for (const p of pezzi) { if (p.moto !== moto || p.k !== k) { if (moto) fuori += '</g>'; moto = p.moto; k = p.k; if (moto) fuori += `<g class="moto-${moto}"${k ? ` style="--k:${k}"` : ''}>`; } fuori += foglio(p); }
    return moto ? fuori + '</g>' : fuori;
  }

  // Il castello: la base delle mura è (x, y), sotto c'è la rupe. Alto 410 sopra la base, con la torre maestra in mezzo.
  function rocca(x, y, s, casa) {
    const g = p => ({ ...p, t: `translate(${f1(x)} ${f1(y)}) scale(${f1(s * 100) / 100})${p.t ? ' ' + p.t : ''}` }), cono = ([a, w, h, t]) => `M${a - w / 2} 0V${-h}H${a - w * .66}L${a} ${-h - t}L${a + w * .66} ${-h}H${a + w / 2}V0ZM${a - 1.5} ${-h - t + 6}v-34h3v34z`, vela = ([a, , h, t]) => `M${a + 1.5} ${-h - t - 27}q9-5 17 0t17 0v17q-9 5-17 0t-17 0z`;
    const TORRI = [[-112, 44, 92, 70], [112, 46, 104, 76], [-72, 34, 150, 62], [76, 34, 162, 64]], MASTIO = [2, 58, 268, 100], c = casa && TINTE[casa], tinta = c ? { luce: CASE[casa][2] } : {}, lume = (k, ...F_) => F_.map(q => ({ d: finestra(...q), luce: LUME, moto: 'finestra', k }));
    return { rupe: [{ d: 'M-250 330C-236 240-196 190-176 120C-168 80-150 40-134 6L138 0C150 50 176 78 186 130C204 200 236 250 262 330C300 460 380 620 430 1700H-420C-370 620-290 460-250 330Z' }, { d: 'M-150 60L-128 104L-140 170M-60 40L-84 110L-62 190L-88 250M52 34L74 96L60 170L92 236M140 70L122 130L150 200', s: 3, v: .7 }].map(g),
      mura: [{ d: ali(-60, -330, 8), moto: 'volo', k: 1 }, { d: ali(70, -350, 7), moto: 'volo', k: 2 }, { d: ali(40, -300, 6), moto: 'volo', k: 3 }, ...[MASTIO, ...TORRI].map((q, i) => ({ d: vela(q), ...tinta, moto: 'vela', k: i })), { d: cono(MASTIO), v: .86 }, { d: TORRI.map(cono).join(''), v: .92 }, { d: rett(-128, -66, 260, 74) + Array.from({ length: 13 }, (_, i) => rett(-128 + i * 20.4, -78, 12, 14)).join('') }, { d: 'M-46 0V-190H-54V-206H-42V-198H-28V-206H-14V-198H-2V-206H12V-198H26V-206H40V-198H46V-206H58V-190H50V0Z' },
        { d: [[-42, -92, 13], [22, -84, 13], [-36, -158, 13], [28, -164, 13], [-62, -50, 13], [-16, -236, 11], [6, -224, 11]].map(([a, b, q]) => `M${a} ${b}h${q}`).join(''), s: 2.2, v: .6 },
        // Metà delle finestre è sempre accesa; le altre si accendono, dal basso in alto, quando si indica il castello.
        { d: finestra(2, -10, 42, 58) + finestra(2, -118, 22, 40) + finestra(2, -226, 17, 32) + finestra(-72, -96, 10, 20) + finestra(112, -76, 12, 24) + (c ? '' : finestra(-84, -26, 11, 22)), luce: LUME }, { d: 'M2-10V-58M-19-32H23', s: 3 },
        ...lume(1, [-48, -26, 11, 22], [52, -26, 11, 22]), ...(c ? [] : lume(1, [90, -26, 11, 22])), ...lume(2, [76, -92, 10, 20], ...(c ? [] : [[-112, -64, 12, 24]])), ...lume(3, [-26, -140, 11, 22], [30, -140, 11, 22]), ...lume(4, [-72, -128, 9, 18], [76, -136, 9, 18]), ...(c ? [-88, 92].flatMap(a => Ombre.vessillo(casa, a, -64, 44, 78)) : [])].map(g) };
  }

  // La bottega: casa storta con il tetto che sborda, la vetrina accesa e l'insegna di legno chiaro. Base (x, y), alta 326 con il camino.
  function bottega(x, y, s, bacchetta) {
    const g = p => ({ ...p, t: `translate(${f1(x)} ${f1(y)}) scale(${f1(s * 100) / 100})${p.t ? ' ' + p.t : ''}` }), A = 'translate(6 -170) rotate(-5)', LIBRI = [[-88, -64, 30, 7], [-86, -71, 26, 7], [-48, -64, 28, 7], [-46, -71, 28, 7], [-44, -78, 22, 7], [-10, -64, 30, 7], [-8, -71, 24, 7], [-88, -24, 30, 8], [-84, -32, 24, 8], [-48, -24, 30, 8], [-10, -24, 32, 8], [-8, -32, 28, 8], [-6, -40, 22, 8]];
    const verga = Disegno.forme({ ...(bacchetta || Disegno.NEUTRA), lunga: 372 }, `${A} rotate(-3) scale(.6) translate(-186 0)`), punta = [112, -6];
    const insegna = p => ({ ...p, moto: 'insegna' });
    return [{ d: 'M58-236V-316H54V-326H88V-316H84V-190H58Z' }, { d: 'M71-334C54-352 92-366 76-386S96-414 84-436', s: 8, luce: '#e7c9d6', f: .4, moto: 'fumo' }, { d: 'M-104 0L-112-140H-122L-60-228Q-20-290 6-300Q36-262 74-226L132-138H120L110 0Z' }, { d: 'M-112-140H-122L-60-228Q-20-290 6-300Q36-262 74-226L132-138Z', v: .82 }, { d: 'M-100-156Q-84-146-68-156T-36-156T-4-156T28-156T60-156T92-156T118-150M-78-186Q-62-176-46-186T-14-186T18-186T50-186T82-186M-54-216Q-38-206-22-216T10-216T42-216T66-214', s: 3.4 },
      { d: finestra(4, -228, 26, 34), luce: LUME }, { d: 'M4-228V-260M-9-241H17', s: 3 },
      { d: 'M-92-104H26V-24H-92Z', luce: '#ffcf7a' }, { d: 'M-96-108H30M-96-22H30M-92-64H26M-52-104V-24M-14-104V-24', s: 4 }, { d: LIBRI.map(([a, b, w, h]) => rett(a, b - h, w, h - 1)).join('') }, { d: 'M46 0V-86Q70-116 94-86V0Z', luce: '#7a4522' }, { d: 'M46 0V-86Q70-116 94-86V0Z', luce: LUME, moto: 'finestra', k: 1 }, { d: 'M46 0V-86Q70-116 94-86V0M70 0V-101M80-46h4', s: 3.4 }, { d: 'M-106 0H114V10H-106Z' },
      ...[{ d: 'M-136-31L-60-34L20-31L88-34L137-30L139 2L136 31L70 33L-10 30L-84 33L-137 30L-139-2Z', t: A }, { d: 'M-130-25L-60-28L20-25L88-28L131-24L133 2L130 25L70 27L-10 24L-84 27L-131 24L-133-2Z', t: A, luce: '#ffe0a6' }, { d: 'M-122-12Q-60-16-10-12M30 17Q70 20 122 16M-118 14Q-96 16-74 14', t: A, s: 1.8, luce: '#d9a866' }, { d: tondo(-120, -17, 3) + tondo(121, -16, 3) + tondo(-120, 17, 3) + tondo(121, 17, 3), t: A },
      ...(bacchetta ? [...verga, { d: stella(...punta, 15), t: A, luce: '#ffffff', vivo: 1 }] : [{ ...verga[0], luce: undefined, v: 1 }, ...verga.slice(1).filter(p => !p.s && !p.luce)])].map(insegna),
      // Dalla punta della bacchetta, quando la si indica, escono scintille.
      ...[[112, -52, 15], [84, -66, 9], [126, -84, 11], [60, -50, 7], [98, -104, 8], [36, -62, 6]].map(([a, b, q], i) => ({ d: stella(a, b, q), t: A, luce: '#fff6d8', moto: 'scintilla', k: i + 1 }))].map(g);
  }

  // I tre flussi del vortice salgono dall'acqua attorno allo stesso asse, ognuno con il suo passo, e si intrecciano. Dati i tre istanti, uno per flusso: sei tracciati, prima le parti che passano dietro, poi quelle davanti. Si parte da un momento in cui si vedono bene tutti e tre: con le animazioni ridotte resta quello.
  const flussi = (x, y, w, h) => (istanti = [0, 0, 0]) => {
    const d = Array(6).fill('');
    for (let i = 0; i < 3; i++) {
      const ora = istanti[i] + 2, g = i * 2.094, giro = s => g + .4 + 5 * s - ora + .3 * Math.sin(ora * .73 + g) + .24 * Math.sin(3 * s - ora * 1.55 + g), alto = .78 + .05 * Math.sin(ora * .82 + g), taglia = (da, a, su) => { d[i + 3 * su] += nastro(t => asse(da + (a - da) * t), t => largo(da + (a - da) * t), 40); };
      const asse = s => { const a = giro(s), q = w * (.1 + .31 * Math.max(0, s) ** .85) * (1 + .1 * Math.sin(4.2 * s - ora * 1.36 + g)); return [x + Math.cos(a) * q, y - h * (.05 + alto * s) + Math.sin(a) * q * .06]; };
      // Largo in mezzo, sottile alle estremità, dietro e nelle curve strette, dove altrimenti si accavallerebbe.
      const largo = s => { const [[a, b], [m, n], [u, v]] = [s - .01, s, s + .01].map(asse), k = (u - a) / 2, j = (v - b) / 2, curva = .8 * Math.hypot(k, j) ** 3 / (Math.abs(k * (b - 2 * n + v) - j * (a - 2 * m + u)) + 1e-6), l = h * .05 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, s)) ** .9)) ** .8 * (.7 + .3 * Math.sin(giro(s))) * (1 + .2 * Math.sin(6 * s - ora * 2.1 + g)) + .4; return l / (1 + (l / curva) ** 4) ** .25; };
      // Dove passa dall'altra parte dell'asse il flusso si taglia; il pezzo dietro continua un poco sotto quello davanti, così non si vede la giunta.
      for (let j = 1, da = 0, z = Math.sin(giro(0)); j <= 48; j++) { const s = j / 48, q = Math.sin(giro(s)), a = q > 0 !== z > 0 ? s - q / (q - z) / 48 : s; if (a !== s || j === 48) { const su = z > 0; taglia(su ? da : Math.max(0, da - .008), su ? a : Math.min(1, a + .008), su); da = a; } z = q; }
    }
    return d;
  };
  // Il Patronus sull'acqua: quello trovato, con il suo riflesso, oppure un vortice d'argento che non ha ancora deciso che cosa sarà.
  function argento(x, y, w, h, nome) {
    // Quando lo si indica l'acqua si apre in cerchi e salgono scintille.
    const vita = [...[1, 2, 3].map(k => ({ d: `M${f1(x - w * .42)} ${f1(y + 16)}a${f1(w * .42)} 17 0 1 0 ${f1(w * .84)} 0a${f1(w * .42)} 17 0 1 0 ${f1(-w * .84)} 0Z`, s: 3, luce: '#dcefff', moto: 'cerchio', k })), ...[[-.4, .16, 12], [.36, .3, 15], [-.3, .62, 9], [.44, .7, 10], [.1, .1, 8], [-.46, .42, 7]].map(([a, b, q], i) => ({ d: stella(f1(x + a * w), f1(y - b * h), q), luce: '#f4fbff', moto: 'scintilla', k: i + 1 }))];
    const p = nome && Bestiario.patronus(nome);
    if (p) { const k = Math.min(w / p.misura.largo, h / p.misura.alto), Y = y - (p.vola ? h * .2 : 0), corpo = p.forma({ x, y: Y, stringi: k }), ombra = p.forma({ x, y: 0, stringi: k, alone: 0, occhi: false }).filter(q => !q.ritaglio && !q.s), alto = p.misura.alto * k;
      return [...ombra.filter(q => q.luce === ombra[0].luce).map(q => ({ d: q.d, t: `translate(0 ${f1(y + 6)}) scale(1 -.62) ${q.t}`, luce: '#a9cdf2', f: .26, riflesso: true })), { d: tondo(x, f1(Y - alto * .5), f1(Math.max(alto, p.misura.largo * k) * .56)), luce: ARGENTO, f: .1, moto: 'alone' }, ...corpo.map(p => ({ ...p, moto: 'spirito' })), ...vita]; }
    const r = caso(17);
    return [{ d: tondo(x, f1(y - h * .5), f1(Math.min(h * .56, w * .5))), luce: ARGENTO, f: .1, moto: 'alone' }, { d: tondo(x, f1(y - h * .52), f1(Math.min(h * .36, w * .34))), luce: ARGENTO, f: .16, moto: 'alone' }, ...flussi(x, y, w, h)().map((d, i) => ({ d, luce: ['#8db4e6', '#b4d0f0', '#a0c2ea', '#d6e8ff', '#ffffff', '#eaf5ff'][i], f: i < 3 ? .9 : .97, moto: 'spirito', flusso: true })),
      { d: Array.from({ length: 22 }, () => { const a = r() * 6.28, q = .2 + r() * .8; return stella(f1(x + Math.cos(a) * w * .5 * q), f1(y - h * .52 + Math.sin(a) * h * .52 * q), f1(3 + r() * r() * 13)); }).join(''), luce: '#f4fbff', moto: 'spirito' }, ...vita];
  }

  // Il paesaggio. finestre: per ognuna { x0, x1, y0, y1 } nelle misure della scena (schermo alto 1000), nell'ordine bottega, castello, lago.
  // Il paesaggio è uno solo e continua dentro le finestre, dove però ha un'altra luce: fondo è quello che si vede attraverso il vetro, davanti il luogo, che può uscire dalla cornice.
  function paesaggio({ larga, finestre: [B, C, L], casa, bacchetta, patronus }) {
    // Con il castello in alto (piramide) la strada scende tra le due finestre di sotto e orizzonte e abeti si fanno più piccoli.
    const piramide = B.y0 > C.y1;
    const K = SERA, T = casa ? [K[0], ...CASE[casa].slice(0, 2).map(rgb)] : K, m = q => (q.x0 + q.x1) / 2, lb = B.x1 - B.x0, hb = B.y1 - B.y0, hc = C.y1 - C.y0, r = caso(21), sb = Math.min(lb * .93 / 278, hb / (piramide ? 412 : 372)), sc = Math.min((C.x1 - C.x0) / 290, hc / 480);
    const b = [m(B) - 3 * sb, B.y1 - hb * (piramide ? .12 : .13)], k = [m(C) - 2 * sc, C.y1 - hc * .21], l = [m(L) + 6, L.y1 - hb * (piramide ? .24 : .16)], wl = (L.x1 - L.x0) * .84, porta = [b[0] + 70 * sb, b[1] + 4], soglia = [k[0], k[1] - 6 * sc], piazza = [k[0] - 6 * sc, k[1] + 74 * sc], riva = [L.x0 - 6, l[1] + 14], suolo = Math.max(b[1], l[1]);
    // Dalla porta del castello la strada scende e si divide: a sinistra va alla bottega, a destra al pontile.
    const giu = (a, q) => [piazza[0] + (a[0] - piazza[0]) * q, piazza[1] + (a[1] - piazza[1]) * q ** .72], bivio = [porta[0] + 66 * sb, b[1] + 28];
    const via = piramide ? [[k[0] + 2 * sc, C.y1 - 10], [k[0] - 9, C.y1 + hb * .22], [k[0] + 7, C.y1 + hb * .5], [k[0] - 4, b[1] - hb * .14]] : [], strade = (piramide ? [[porta, [porta[0] + 14, b[1] + 16], [B.x1 - 8, b[1] + 14], [k[0] - 12, b[1] - 4], ...[...via].reverse(), [k[0] + 5 * sc, k[1] + 36 * sc], soglia], [riva, [k[0] + 10, l[1] - 8], ...[...via].reverse(), [k[0] + 5 * sc, k[1] + 36 * sc], soglia]] : [[porta, [porta[0] + 8 * sb, b[1] + 24], bivio, giu(bivio, .66), giu(bivio, .3), piazza, [k[0] + 9 * sc, k[1] + 36 * sc], soglia], [riva, giu(riva, .7), giu(riva, .36), [piazza[0] + 12 * sc, piazza[1] + 8 * sc], [k[0] + 9 * sc, k[1] + 36 * sc], soglia]]).map(P => nastro(per(P), t => (piramide ? 9 : 15) * (1 - t * .6) * Math.min(1, .5 + t * 8))).join('');
    const colmo = k[1] + 58 * sc, sponda = L.x0 + 10, D = 500 + larga / 2, bosco = suolo - hb * (piramide ? .16 : .3);
    const prato = [{ d: piramide ? `M-1900 2600V${f1(b[1] + 8)}L${f1(b[0] - 200)} ${f1(b[1] + 4)}Q${f1(b[0])} ${f1(b[1] - 3)} ${f1(B.x1 - 30)} ${f1(b[1] - 6)}C${f1(B.x1 + 6)} ${f1(b[1] - 40)} ${f1(k[0] - 110 * sc)} ${f1(C.y1 + hb * .2)} ${f1(k[0] - 50 * sc)} ${f1(colmo)}H${f1(k[0] + 50 * sc)}C${f1(k[0] + 110 * sc)} ${f1(C.y1 + hb * .2)} ${f1(L.x0 - 8)} ${f1(l[1] - 60)} ${f1(sponda)} ${f1(l[1])}C${f1(sponda + 22)} ${f1(l[1] + 10)} ${f1(sponda + 50)} ${f1(l[1] + 40)} ${f1(sponda + 72)} ${f1(l[1] + 90)}V2600Z` : `M-1900 2600V${f1(b[1] + 8)}L${f1(b[0] - 200)} ${f1(b[1] + 4)}C${f1(b[0])} ${f1(b[1] - 3)} ${f1(b[0] + 60 * sb)} ${f1(b[1] + 2)} ${f1(b[0] + 130 * sb)} ${f1(b[1])}C${f1(b[0] + 210 * sb)} ${f1(b[1] - 10)} ${f1(k[0] - 190 * sc)} ${f1(colmo + 16)} ${f1(k[0] - 40 * sc)} ${f1(colmo)}C${f1(k[0] + 130 * sc)} ${f1(colmo - 6)} ${f1(sponda - 70)} ${f1(l[1] - 22)} ${f1(sponda)} ${f1(l[1])}C${f1(sponda + 22)} ${f1(l[1] + 10)} ${f1(sponda + 50)} ${f1(l[1] + 40)} ${f1(sponda + 72)} ${f1(l[1] + 90)}V2600Z` }, { d: strade, luce: '#d9a679', f: .55 },
      { d: rett(f1(riva[0] - 14), f1(riva[1] - 7), 128, 11) + [6, 58, 104].map(q => rett(f1(riva[0] + q), f1(riva[1] - 22), 7, 58)).join('') }, { d: `M${f1(riva[0] - 12)} ${f1(riva[1] - 6)}h124`, s: 2.6, luce: '#d9a679', f: .7 }];
    const acqua = `M${f1(sponda - 40)} ${f1(l[1] + 90)}C${f1(sponda - 30)} ${f1(l[1] + 20)} ${f1(sponda + 60)} ${f1(l[1] - 12)} ${f1(l[0])} ${f1(l[1] - 12)}S${f1(l[0] + wl)} ${f1(l[1] - 4)} ${f1(l[0] + 1400)} ${f1(l[1])}V2600H${f1(sponda - 60)}Z`, lontani = [{ d: colle(f1(bosco - hb * .13), 60 * Math.min(1, hb / 520), 12), v: .3 }, { d: colle(f1(bosco), 40, 19) + Array.from({ length: Math.round((larga + 100) / 36) }, (_, i) => abete(f1(500 - larga / 2 - 40 + i * 36), f1(bosco + 16), 112 * Math.min(1, hb / 520) * (.7 + (i * 37) % 60 / 100), i + 40)).join(''), v: .5 }];
    const onda = (a, q, w, k) => ({ d: `M${f1(l[0] + a * wl)} ${f1(l[1] + q)}q${f1(w * wl * .25)} -7 ${f1(w * wl * .5)} 0t${f1(w * wl * .5)} 0`, s: 3.4, luce: ARGENTO, f: .6, moto: 'onda', k }), torri = rocca(...k, sc, casa);
    // Le luci dentro le finestre: tramonto sulla bottega, luna piena dietro il castello (con il colore della casa), notte sul lago, dove il Patronus fa luce da solo.
    const mix = (a, b_, q) => misto(typeof a === 'string' ? rgb(a) : a, typeof b_ === 'string' ? rgb(b_) : b_, q), LUCI = [
      [mix(K[0], K[1], .5), mix(K[1], K[2], .55), mix(K[2], K[1], .1), mix(K[1], K[2], .12), K[4], K[5]],
      [mix(T[1], T[2], .2), mix(T[2], '#ffe9a8', .35), mix(T[2], '#fffdf0', .7), mix(T[1], T[2], .6), K[4], K[5]],
      [mix(K[0], '#0f1c52', .8), mix(K[1], '#4f86cc', .82), mix(K[2], '#a9d4f7', .85), mix(K[0], '#27478f', .88), K[4], mix(K[5], '#0a1030', .6)]];
    const mare = { d: acqua, luce: '#3b5fae' }, spirito = argento(...l, wl, hb * .56, patronus), fondo = [[...lontani, ...(piramide ? [] : torri.rupe), ...prato], [...lontani, ...torri.rupe, ...prato], [...lontani, mare, ...spirito.filter(p => p.riflesso), onda(-.3, 28, .5, 1), onda(-.04, 50, .4, 2), onda(-.42, 78, .62, 3), ...prato]], davanti = [bottega(...b, sb, bacchetta), torri.mura, spirito.filter(p => !p.riflesso)];
    return { luoghi: [0, 1, 2].map(i => ({ luce: LUCI[i], fuoco: [[b[0], b[1] - 250 * sb], [k[0], k[1] - 235 * sc], [l[0], l[1] - hb * .34]][i], flussi: i === 2 && !patronus && flussi(...l, wl, hb * .56), fondo: disegna(fondo[i], LUCI[i]), davanti: disegna(davanti[i], [...LUCI[i].slice(0, 5), K[5]]) })),
      scena: { q: [0, 1000, 0], sole: [500, f1(C.y0 + hc * .36), .05], p: () => [{ z: .05, p: [{ d: Array.from({ length: 90 }, () => stella(f1(500 + (r() - .5) * larga * 1.2), f1(60 + r() * 620), f1(3 + r() * r() * 10))).join(''), luce: '#ffe9c4', f: .9, vivo: 1 }] },
        { z: 0, p: lontani }, { z: 0, p: [torri.rupe[0]] }, { z: 0, p: [{ d: acqua, luce: hex(mix('#3b5fae', K[5], .6)) }] }, { z: 0, p: prato }, { z: 0, p: [{ d: colle(f1(Math.max(B.y1, C.y1) + 16), 8, 33) + erba(f1(Math.max(B.y1, C.y1) + 20), 32, 22) }] }] } };
  }
  window.Viaggio = { paesaggio, cielo };
})();
