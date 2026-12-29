// Il luogo del Patronus: la riva di un lago, di notte. Qui si comincia: una bacchetta accesa, un filo d'argento ancora senza forma, le ombre in lontananza.
(function () {
  const F = Forbici, { astri, luna, vetta, cappuccio, canne, mantello, mago, chiarore, LUME, ALONE } = Finale.arredi, { f1, tondo, ovale, colle, erba, abete, albero, guglia, merli, rett, stella, felci, raggi } = F;
  const MAGO = [318, 872, 2.25], PUNTA = F.punta(...MAGO).map(Number), CUORE = [566, 492];
  // Dalla punta della bacchetta il filo sale, gira attorno al suo centro e si perde: una spirale che stringe.
  const spira = t => { if (t < .3) { const u = t / .3, i = 1 - u, [a, b] = PUNTA, c = [CUORE[0] + 40, CUORE[1] + 250], [x, y] = [CUORE[0] + 176, CUORE[1] + 20]; return [i * i * a + 2 * i * u * c[0] + u * u * x, i * i * b + 2 * i * u * c[1] + u * u * y]; } const u = (t - .3) / .7, a = .11 - u * 11.4, q = 177 * (1 - u * .8); return [CUORE[0] + Math.cos(a) * q, CUORE[1] + Math.sin(a) * q * .82]; };
  const fili = (n, da, a, seme, l = 1) => Spirito.fascio(spira, { n, da, a, seme, lungo: .15, grosso: 2.6 * l, largo: t => (5 + 34 * Math.sin(Math.min(1, t * 1.25) * Math.PI) ** .8) * l }).map((d, i) => ({ d, luce: ['#4f92e0', '#a5d3ff', '#ffffff'][i], f: [.75, .85, .96][i] }));
  const gira = (v, x = CUORE[0], y = CUORE[1]) => ora => `rotate(${(Math.sin(ora * .5 * v) * 5).toFixed(2)} ${x} ${y})`;
  const castello = (x, y) => ({ d: merli(x - 96, y - 52, 190, 7) + guglia(x - 78, y - 62, 34, 62) + guglia(x - 34, y - 92, 42, 78) + guglia(x + 16, y - 128, 48, 98) + guglia(x + 62, y - 74, 34, 64) + guglia(x + 98, y - 46, 28, 48) });
  const B = ['#2a4c9c', '#1b3474', '#122453', '#0b1739', '#070d24'], b = (d, i, altro) => ({ d, luce: B[i], ...altro });
  const apertura = {
    tinta: 'notte', tocca: p => p.scoppio({ x: PUNTA[0], y: PUNTA[1], n: 26, forza: 190, giu: -30, vita: 1.6, colori: ['#ffffff', '#cfe6ff', '#8cc4ff'] }), q: [330, 905, 640], sole: [CUORE[0], CUORE[1], .1], p: () => [
      { z: .04, p: [astri(121, 74, -160, 520), { d: tondo(806, 372, 150), luce: ALONE, f: .07 }, ...luna(806, 372, 66)] },
      { z: .07, p: [b(vetta(120, 700, 420, 300, 31) + vetta(520, 700, 360, 200, 33) + vetta(980, 700, 460, 330, 32) + vetta(-420, 700, 460, 360, 35) + vetta(1520, 700, 420, 290, 36), 0), { d: cappuccio(120, 700, 420, 300) + cappuccio(980, 700, 460, 330) + cappuccio(-420, 700, 460, 360) + cappuccio(1520, 700, 420, 290), luce: '#b9d2f5', f: .5 }] },
      { z: .1, p: [{ ...castello(792, 672), luce: B[1] }, { d: [[728, 634], [772, 606], [822, 566], [822, 604], [868, 622], [790, 646], [846, 650], [904, 640]].map(([x, y]) => rett(x - 18, y - 9, 7, 13)).join(''), luce: '#ffd98a', vivo: 1 }, b(colle(676, 22, 81) + Array.from({ length: 34 }, (_, i) => { const x = -880 + i * 84; return x > 670 && x < 920 ? '' : abete(x, 690, 84 + (i * 37) % 74, i + 82); }).join(''), 1)] },
      // Il lago, con la luna e il lume che ci si specchiano.
      { z: .13, p: [{ d: 'M-3400 690H4400V2600H-3400Z', luce: '#1a3372' }, { d: [0, 1, 2, 3, 4, 5].map(k => ovale(806 + (k % 2 ? 8 : -6), 702 + k * 17, 62 - k * 7, 3.6)).join(''), luce: LUME, f: .7, vivo: 1 }, { d: [0, 1, 2, 3, 4, 5, 6].map(k => ovale(560 + (k % 2 ? 22 : -16), 706 + k * 15, 170 - k * 14, 3.4)).join(''), luce: ALONE, f: .42, vivo: 1 }, { d: Array.from({ length: 26 }, (_, i) => ovale(-860 + i * 108 + (i * 53) % 40, 712 + (i * 29) % 84, 34 + (i * 17) % 30, 2.2)).join(''), luce: '#6f9ae0', f: .5 }] },
      { z: .17, p: [...mantello(1010, 470, .5, 1, 5), ...mantello(1130, 420, .66, 1, 6), ...mantello(-60, 440, .56, -1, 7), ...mantello(-230, 390, .74, -1, 8), ...mantello(1350, 470, .8, 1, 9)].map(p => ({ ...p, f: (p.f ?? 1) * .82 })) },
      { z: .26, p: [{ d: raggi(...CUORE, 150, 400, 41, -Math.PI, 2 * Math.PI, .018), luce: ALONE, f: .13, vivo: 1 }, { d: tondo(...CUORE, 176), luce: ALONE, f: .08 }, { d: tondo(...CUORE, 120), luce: ALONE, f: .1 }, { d: tondo(...CUORE, 66), luce: '#dcefff', f: .22 }] },
      { z: .28, p: [...fili(70, .26, .8, 5).map(p => ({ ...p, moto: gira(1) })), ...fili(70, .4, 1, 9, .8).map(p => ({ ...p, moto: gira(-1.3) })), ...fili(46, 0, .42, 13, .7), { d: stella(CUORE[0], CUORE[1], 40), luce: '#ffffff', vivo: 1 }, { d: Array.from({ length: 30 }, (_, i) => { const a = i * 2.4, q = 60 + (i * 47) % 210; return stella(f1(CUORE[0] + Math.cos(a) * q), f1(CUORE[1] + Math.sin(a) * q * .86), f1(3 + (i * 7) % 9)); }).join(''), luce: LUME, vivo: 1 }] },
      { z: .5, p: [b(colle(806, 26, 14) + erba(806, 49, 30), 3), { d: erba(812, 61, 26, 300, 760), luce: '#6f9ae0', f: .6 }] },
      { z: .62, p: [...chiarore(...MAGO), ...mago(...MAGO, { luce: '#060a1c' }), { d: ovale(330, 874, 120, 10), luce: '#060a1c' }] },
      { z: .72, p: [b('M-3400 868H4400V2600H-3400Z' + colle(868, 14, 15) + erba(868, 50, 34), 4)] },
      { z: 1, p: [b(albero(-96, 960, 820, 44, { chioma: .5, piega: -1.6 }) + albero(1130, 960, 800, 47, { chioma: .5, piega: 1.6 }) + albero(-460, 980, 960, 48, { chioma: .5 }) + albero(1500, 980, 940, 52, { chioma: .5 }) + canne(50, 16, -120, 130, 960, 250) + canne(51, 16, 880, 1120, 960, 240) + felci(150, 930, 170, -1.1) + felci(170, 940, 150, -.5) + felci(860, 940, 170, -2.1) + felci(840, 930, 150, -2.7), 4)] },
    ],
  };
  window.Luogo = { apertura };
})();
