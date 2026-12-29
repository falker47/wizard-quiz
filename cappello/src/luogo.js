// Il luogo del Cappello: la sala grande a lume di candela. Il Cappello aspetta sullo sgabello, davanti a tutta la scuola.
(function () {
  const F = Forbici, { caso, f1, tondo, ovale, rett, arco, stella, fiamma, raggi, attore, CAPPELLO, OCCHI, BOCCA, PIEGHE } = F, LUME = '#ffd68a', CERA = '#fff0cf';
  // Una candela sospesa: cera chiara, fiamma e un alone.
  const cero = (x, y, s) => [{ d: tondo(x, f1(y - 30 * s), f1(34 * s)), luce: LUME, f: .16 }, { d: `M${f1(x - 5 * s)} ${f1(y)}V${f1(y - 7 * s)}q${f1(5 * s)} ${f1(-5 * s)} ${f1(10 * s)} 0V${f1(y)}q${f1(-1 * s)} ${f1(30 * s)} ${f1(-3 * s)} ${f1(34 * s)}h${f1(-4 * s)}q${f1(-3 * s)} ${f1(-8 * s)} ${f1(-3 * s)} ${f1(-34 * s)}z`, luce: CERA, f: .92 }, { d: fiamma(x - .6, f1(y - 8 * s), f1(.72 * s * 100) / 100), luce: '#fff3c4', vivo: 1 }];
  const STENDARDI = [['G', 222], ['R', 318], ['H', 682], ['S', 778], ['S', -218], ['H', -418], ['R', 1218], ['G', 1418]];
  // Le candele stanno in alto, più rade al centro, dove c'è il titolo, e mai davanti al Cappello o a uno stendardo.
  function candele(seme, n, s0, s1, y0, y1) {
    const r = caso(seme), posti = []; for (let k = 0; k < n * 14 && posti.length < n; k++) { const x = -560 + r() * 2120, y = y0 + r() * (y1 - y0), s = s0 + r() * (s1 - s0); if (Math.abs(x - 500) < (y < 440 ? 340 : 150) || (y > 380 && STENDARDI.some(([, b]) => Math.abs(x - b) < 46)) || posti.some(([a, b]) => Math.hypot(a - x, (b - y) * .7) < 62)) continue; posti.push([x, y, s]); }
    return [0, 1, 2].map(g => ({ g, p: posti.filter((_, i) => i % 3 === g).flatMap(q => cero(...q)) }));
  }
  const dondola = (g, k = 1) => ora => `translate(0 ${(Math.sin(ora * .8 + g * 2.1) * 5 * k).toFixed(1)})`;
  // Il Cappello: pieghe di cuoio, toppe cucite, un orlo di luce. (x, y) è il mezzo della tesa. Gli occhi sbattono e la bocca si muove quando parla.
  function cappello(x, y, s, luce = LUME) {
    const t = `translate(${x} ${y}) scale(${s})`, r = { d: CAPPELLO, t }, palpebra = ora => { const c = ora % 4.7, k = c < .16 ? .12 : 1; return `translate(${x} ${f1(y - 72 * s)}) scale(1 ${k}) translate(${-x} ${f1(72 * s - y)})`; }, labbra = (ora, parla) => { const k = parla ? .5 + .8 * Math.abs(Math.sin(ora * 9.5) * Math.sin(ora * 4.3 + 1)) : .62 + .05 * Math.sin(ora * 1.3); return `translate(${x} ${f1(y - 30 * s)}) scale(1 ${k.toFixed(3)}) translate(${-x} ${f1(30 * s - y)})`; };
    return [{ d: CAPPELLO, t, luce: '#2a1220' }, { d: 'M-52-25C-49-58-43-90-27-121C-15-149 6-172 35-187L46-163C20-150 4-130-6-104C-16-78-18-50-14-20Z', t, ritaglio: r, luce: '#4a2130' }, { d: 'M-102 4C-96-14-66-22-52-25C-20-14 30-14 54-25C70-21 98-14 104 5C70-4 40 4 0 4S-74-4-102 4Z', t, ritaglio: r, luce: '#5a2a38' }, { d: 'M46-163C36-146 37-126 41-102C47-74 50-48 54-25L30-22C32-60 24-110 46-163Z', t, ritaglio: r, luce: '#1a0912' },
      { d: PIEGHE, t, s: 2.6, luce: '#8b3f4a' }, { d: 'M-40-46l14-6M-36-54l6 14M18-126l12 8M28-128l-8 12M-58-8l16 6M-46-12l-4 12', t, s: 2.2, luce: '#c98a5a' }, { d: 'M-27-121C-15-149 6-172 35-187C53-195 67-187 74-170M-52-25C-49-58-43-90-27-121M-102 4C-96-14-66-22-52-25', t, s: 2, luce, f: .75 },
      { d: OCCHI, t, luce, moto: palpebra }, { d: BOCCA, t, luce, moto: labbra }];
  }
  const sgabello = (x, y, s) => { const t = `translate(${x} ${y}) scale(${s})`; return [{ d: 'M-32-64h64v11h-64zM-28-53h9l-7 53h-9zM28-53h-9l7 53h9zM-5-53h10v40h-10zM-29-28h58v6h-58z', t, luce: '#1c0c14' }, { d: 'M-32-63H32', t, s: 2.4, luce: LUME, f: .8 }]; };
  // La scuola, di spalle o quasi: solo teste, cappelli e spalle.
  function platea(seme, da, passo, n, y, s, luce) { const r = caso(seme); return Array.from({ length: n }, (_, i) => { const x = da + i * passo + (r() - .5) * passo * .3, k = s * (.92 + r() * .16); return attore(f1(x), f1(y + r() * 16 + Math.max(0, 1 - Math.abs(x - 500) / 190) * 52), k, { verso: x < 500 ? 1 : -1, capo: ['corti', 'cappello', 'lunghi', 'cappello', 'corti', 'lunghi'][Math.floor(r() * 6)], testa: -6 - r() * 10, luce }); }).flat(); }

  const VETRATA = arco(500, 742, 236, 452), LATI = [-690, -500, -310, -120, 70, 930, 1120, 1310, 1500, 1690], traforo = (x, y, w, h, m = 2) => { let d = ''; for (let i = 1; i <= m; i++) d += `M${f1(x - w / 2 + i * w / (m + 1))} ${y}V${f1(y - h * .66)}`; return d + `M${x - w / 2} ${f1(y - h * .3)}H${x + w / 2}M${x - w / 2} ${f1(y - h * .56)}H${x + w / 2}`; };
  const muro = () => ({ d: `M-900 2600V392${[-795, -605, -415, -225, -35, 165].map(x => `H${x - 16}V318l16-34l16 34V392`).join('')}H500${[835, 1035, 1225, 1415, 1605, 1795].map(x => `H${x - 16}V318l16-34l16 34V392`).join('')}H1900V2600Z` + VETRATA + LATI.map(x => arco(x, 700, 126, 270)).join(''), buco: 1, luce: '#2b1a4e' });
  // Le quinte della sala, dal soffitto stellato al palco di pietra: servono anche al finale.
  const sala = (stendardi = true) => {
    const alte = candele(5, 46, .62, .95, 60, 540), basse = candele(23, 26, 1, 1.42, 90, 500);
    return [
      { z: .03, p: [{ d: 'M-3400 -2600H4400V430H-3400Z', luce: '#150e3a' }, ...[[1500, 760, '#1b1348'], [1060, 600, '#241a5a'], [700, 440, '#30226c'], [430, 290, '#40307f']].map(([a, h, luce]) => ({ d: `M${500 - a} 430Q${500 - a} ${430 - h} 500 ${430 - h}T${500 + a} 430Z`, luce })), { d: (() => { const r = caso(12); return Array.from({ length: 150 }, () => stella(f1(-900 + r() * 2800), f1(-240 + r() * 650), f1(2 + r() * r() * 9))).join(''); })(), luce: '#fff3d6', f: .85, vivo: 1 }] },
      { z: .06, p: [{ d: [-400, 500, 1400].map(x => `M${x - 470} 430Q${x - 330} 150 ${x} 84Q${x + 330} 150 ${x + 470} 430M${x - 330} 392Q${x - 220} 230 ${x} 190Q${x + 220} 230 ${x + 330} 392M${x} 84V190`).join(''), s: 13, luce: '#2b1a4e', f: .85 }, muro(), { d: traforo(500, 742, 236, 452, 3) + LATI.map(x => traforo(x, 700, 126, 270, 1)).join(''), s: 7, luce: '#2b1a4e' }, { d: VETRATA + LATI.map(x => arco(x, 700, 126, 270)).join(''), s: 9, luce: '#4a2f6e' }, { d: tondo(500, 402, 46) + tondo(500, 402, 32), buco: 1, luce: '#2b1a4e' }, { d: LATI.map(x => rett(x - 78, 698, 156, 14)).join('') + rett(364, 740, 272, 14), luce: '#4a2f6e' }] },
      { z: .1, p: !stendardi ? [] : STENDARDI.flatMap(([c, x]) => Ombre.vessillo(c, x, 396, 70, 226)) },
      ...alte.map(({ g, p }) => ({ z: .14 + g * .02, p: p.map(q => ({ ...q, moto: dondola(g) })) })),
      { z: .2, p: [{ d: 'M-3400 770H4400V2600H-3400Z', luce: '#1c0f30' }, { d: 'M210 800V768H790V800ZM160 834V798H840V834Z', luce: '#2f1c4a' }, { d: 'M210 769H790M160 799H840', s: 3.4, luce: LUME, f: .55 }] },
      ...basse.map(({ g, p }) => ({ z: .3 + g * .05, p: p.map(q => ({ ...q, moto: dondola(g + 1, 1.5) })) })),
    ];
  };
  const fascio = (x, y) => [{ d: `M${x - 70} -200H${x + 70}L${x + 210} ${y}H${x - 210}Z`, luce: '#ffe3a0', f: .13 }, { d: `M${x - 34} -200H${x + 34}L${x + 132} ${y}H${x - 132}Z`, luce: '#ffe9b8', f: .16 }, { d: ovale(x, y, 212, 17), luce: '#ffe3a0', f: .3 }];
  const apertura = {
    tinta: 'sala', q: [392, 905, 640], sole: [500, 590, .1], p: () => [...sala(), { z: .4, p: [...fascio(500, 784), { d: (() => { const r = caso(77); return Array.from({ length: 26 }, () => tondo(f1(390 + r() * 220), f1(330 + r() * 420), f1(1.4 + r() * 2.4))).join(''); })(), luce: '#fff6df', f: .8, vivo: 1 }, ...sgabello(500, 786, 1.36), ...cappello(500, 700, 1.24)] },
      { z: .66, p: platea(31, -640, 92, 26, 968, 1.42, '#170a24') }, { z: .86, p: platea(47, -690, 124, 20, 1052, 1.86, '#0b0512') }],
  };

  // ---- Il finale ----
  // Primo atto, nella sala: il Cappello scende sulla testa di chi gioca e pensa. La luce della vetrata passa per i quattro colori, sempre nello stesso ordine: non dice niente.
  // Alla svolta un lampo, e quando si spegne siamo nella sala della casa: l'ombra dell'animale cresce dalla lanterna, i compagni saltano in piedi.
  const { tra, E } = Motore, SVOLTA = 5.2, ANIMALE = { G: 'leone', R: 'aquila', H: 'tasso', S: 'serpe' };
  function finale(casa) {
    const c = TINTE[casa], G = SVOLTA + .34, TESTA = [500, 548], via = t => t < G, zoom = t => 1 + .1 * tra(t, 0, SVOLTA) + .16 * tra(t, SVOLTA - .1, G, E.entra);
    const dentro = p => ({ ...p, perno: TESTA, film: t => ({ s: zoom(t), o: +via(t) }) });
    // Ogni casa accende la vetrata, il raggio e il suo stendardo per poco più di mezzo secondo.
    const pensa = Punteggio.CASE.map((k, i) => { const a = 2 + i * .74, T = TINTE[k], x = [222, 318, 682, 778][i]; return { z: .3, perno: TESTA, film: t => ({ s: zoom(t), o: via(t) ? tra(t, a, a + .22) * (1 - tra(t, a + .62, a + .9)) : 0 }), p: [{ d: VETRATA, luce: T[0], f: .72 }, { d: tondo(500, 560, 250), luce: T[1], f: .2 }, { d: raggi(500, 540, 120, 420, 31, -Math.PI, 2 * Math.PI, .022), luce: T[1], f: .5 }, { d: tondo(x, 500, 112), luce: T[1], f: .3 }, ...Ombre.vessillo(k, x, 396, 82, 262)] }; });
    const cade = t => ({ y: -560 * (1 - tra(t, .5, 1.5, E.esce)) + Math.max(0, Math.sin((t - 1.5) * 9)) * -13 * Math.exp(-(Math.max(0, t - 1.5)) * 3), g: 15 * (1 - tra(t, .5, 1.6)) + 2.2 * Math.sin(t * 2.6) * tra(t, 1.7, 2.2) * (1 - tra(t, 4.4, 4.8)) });
    return {
      q: Ombre.ombra(ANIMALE[casa], casa).q, sole: [500, 770, .05], prima: { tinta: 'sala', q: [270, 905, 640], sole: [500, 590, .1], terreno: '#0b0512', stacco: [340, 1] }, svolta: SVOLTA, svela: 1800, battuta: 1500,
      fatti: [[1.5, p => p.scoppio({ x: 500, y: 560, n: 26, forza: 200, giu: 40, colori: ['#ffd68a', '#fff0cf'] })], [G + .5, p => p.scoppio({ x: 500, y: 700, n: 130, forza: 1500, raggio: 110, giu: 420, vita: 2.2, giro: -1.57, apre: 2.6, grandi: 1.5, colori: [c[1], c[2], c[3], '#ffffff'] })], [G + 1.5, p => { p.scoppio({ x: 130, y: 420, n: 46, forza: 420, giu: 300, vita: 1.8, colori: [c[1], c[2]] }); p.scoppio({ x: 870, y: 420, n: 46, forza: 420, giu: 300, vita: 1.8, colori: [c[1], c[2]] }); }]],
      p: () => [...Ombre.ombra(ANIMALE[casa], casa, G).p(), ...sala().map(dentro), ...pensa,
        dentro({ z: .4, p: [...fascio(500, 784), { ...F.seduto(500, 786, 1.62), luce: '#1a0a18' }] }),
        { z: .42, perno: TESTA, film: t => { const m = cade(t); return { ...m, s: zoom(t), o: +via(t) }; }, p: cappello(500, 566, .86) },
        ...[platea(31, -640, 92, 26, 968, 1.42, '#170a24'), platea(47, -690, 124, 20, 1052, 1.86, '#0b0512')].map((p, i) => dentro({ z: .66 + i * .2, p })),
        // Il lampo che copre il cambio di sala.
        { z: 0, perno: [500, 548], film: t => ({ s: .02 + tra(t, SVOLTA, G, E.entra), o: t < SVOLTA ? 0 : 1 - tra(t, G + .08, G + .75) }), p: [{ d: tondo(500, 548, 2600), luce: c[1] }, { d: tondo(500, 548, 1500), luce: c[2] }] }],
    };
  }
  window.Luogo = { apertura, finale };
})();
