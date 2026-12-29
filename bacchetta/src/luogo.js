// Il luogo della Bacchetta: la bottega di sera, con gli scaffali fino al soffitto. Una scatola aperta sul banco, e la bacchetta che ne esce da sola.
(function () {
  const F = Forbici, { caso, f1, tondo, rett, arco, stella, raggi, attore, guglia } = F;
  const LEGNO = ['#2a130b', '#3b1c10', '#542a17', '#1a0a06'], ORO = '#ffcf7a';
  // Scatole viste di testa, impilate sugli scaffali: ogni colore è un solo tracciato. Ognuna ha la sua etichetta.
  const COLORI = ['#7a2b26', '#2f5558', '#8a5a26', '#4a2f52', '#5f3a22'];
  function scaffali(x, w, righe, seme) {
    const col = COLORI.map(() => ''), r = caso(seme); let legno = '', etichette = '';
    for (const y of righe) { legno += rett(x, y, w, 12); let q = x + 6; while (q < x + w - 34) { const l = 40 + r() * 34, n = 3 + Math.floor(r() * 3.6); let Y = y; for (let k = 0; k < n; k++) { const h = 14 + r() * 8, a = Math.min(l - r() * 8, x + w - q - 6), X = q + r() * 4; Y -= h + 1.8; col[Math.floor(r() * col.length)] += rett(f1(X), f1(Y), f1(a), f1(h)); if (r() > .4) etichette += rett(f1(X + a / 2 - 6), f1(Y + h * .26), 13, f1(h * .46)); } q += l + 6; } }
    return [{ d: legno, luce: LEGNO[3] }, ...col.map((d, i) => ({ d, luce: COLORI[i] })), { d: etichette, luce: '#f0d29a', f: .8 }];
  }
  const RIGHE = [-298, -186, -74, 38, 150, 262, 374, 486, 598, 710], montanti = xs => ({ d: xs.map(x => rett(x, -900, 14, 1700)).join(''), luce: LEGNO[3] });
  // Un lume a olio appeso: la catena arriva dal soffitto.
  const lume = (x, y, s) => [{ d: tondo(x, f1(y + 28 * s), f1(120 * s)), luce: ORO, f: .12 }, { d: tondo(x, f1(y + 28 * s), f1(74 * s)), luce: ORO, f: .18 }, { d: `M${x} -900V${y}`, s: 4, luce: LEGNO[3] }, { d: `M${x - 24 * s} ${y}h${48 * s}l${12 * s} ${16 * s}h${-72 * s}zM${x - 30 * s} ${f1(y + 60 * s)}h${60 * s}l${-8 * s} ${14 * s}h${-44 * s}z`, luce: LEGNO[3] }, { d: `M${x - 26 * s} ${f1(y + 17 * s)}h${52 * s}l${3 * s} ${43 * s}h${-58 * s}z`, luce: '#ffe3a0', vivo: 1 }];
  const VETRO = arco(500, 690, 300, 276);
  const tetti = () => ({ d: guglia(396, 640, 54, 120) + guglia(610, 620, 44, 150) + 'M340 700V600L372 566L404 600V640L438 604L480 640V612L520 580L560 612V650L588 628L634 660V600L664 640V700Z', luce: '#8a4a3a' });
  // La scatola aperta: fodera di velluto, coperchio appoggiato dietro.
  const scatola = (x, y, s) => { const t = `translate(${x} ${y}) scale(${s})`; return [{ d: 'M-150-44L-128-104H164L150-44Z', t, luce: '#5c1f22' }, { d: 'M-138-50L-120-95H150L138-50Z', t, luce: '#7d2c2c' }, { d: 'M-160-44H160V0H-160Z', t, luce: '#7a2b26' }, { d: 'M-150-44H150L142-32H-142Z', t, luce: '#2c0b12' }, { d: 'M-142-33Q-100-46-60-36T20-37T142-33V-30H-142Z', t, luce: '#c9a13c' }, { d: rett(-26, -28, 52, 18), t, luce: '#f0d29a' }, { d: 'M-160-44H160', t, s: 3, luce: '#d9734a' }]; };
  const pila = (x, y, w, colori, seme) => { const r = caso(seme); let Y = y; return colori.flatMap(luce => { const h = 24 + r() * 8, X = x + (r() - .5) * 26; Y -= h + 1.5; return [{ d: rett(f1(X), f1(Y), w, f1(h)), luce }, { d: rett(f1(X + w / 2 - 14), f1(Y + h * .24), 28, f1(h * .5)), luce: '#f0d29a', f: .9 }]; }); };
  const banco = () => [{ d: 'M-3400 800H4400V2600H-3400Z', luce: '#2c130b' }, { d: 'M-3400 792H4400V818H-3400Z', luce: '#6e3a1e' }, { d: 'M-3400 793H4400', s: 3, luce: '#d08a48' }, { d: Array.from({ length: 20 }, (_, i) => `M${-1330 + i * 184} 846h152v120h-152z`).join(''), s: 5, luce: '#4a2213' }];

  const T0 = 'translate(334 690) rotate(-27) scale(1.12)', a0 = -27 * Math.PI / 180, PUNTA = [334 + Math.cos(a0) * 372 * 1.12, 690 + Math.sin(a0) * 372 * 1.12], MEZZO = [500, 604];
  const respira = k => ora => `translate(0 ${(Math.sin(ora * 1.1 + k) * 5).toFixed(1)})`;
  // Le quinte della bottega: scaffali, finestra, scala, lumi.
  const stanza = () => [
    { z: .04, p: [{ d: VETRO, luce: '#ffcf80', f: .35 }, tetti()] },
    { z: .08, p: [{ d: 'M-3400 -2600H4400V2600H-3400Z' + VETRO, buco: 1, luce: LEGNO[1] }, ...scaffali(-760, 1070, RIGHE, 3), ...scaffali(690, 1070, RIGHE, 31), ...scaffali(330, 340, RIGHE.slice(0, 6), 60), montanti([-560, -330, -100, 104, 300, 686, 880, 1100, 1330, 1560]), { d: arco(500, 690, 300, 276), s: 22, luce: LEGNO[2] }, { d: 'M500 414V690M350 520H650M350 606H650', s: 8, luce: LEGNO[2] }, { d: rett(326, 684, 348, 20), luce: '#6e3a1e' }] },
    { z: .16, p: [{ d: 'M-3400 -60H4400', s: 9, luce: '#8a5a26' }, { d: 'M836 800L874 -60M936 800L954 -60' + Array.from({ length: 11 }, (_, i) => `M${f1(840 + i * 3.500)} ${742 - i * 76}L${f1(937 + i * 1.700)} ${742 - i * 76}`).join(''), s: 11, luce: '#a5642e' }, ...attore(884, 590, 1.16, { verso: -1, capo: 'corti', testa: -10, mano: [812, 474], altra: [918, 490], gesto: 'aperta', luce: '#1a0a06' })] },
  ];
  const apertura = {
    tinta: 'bottega', tocca: p => p.scoppio({ x: PUNTA[0], y: PUNTA[1], n: 40, forza: 330, giu: 210, colori: ['#fff6df', '#ffd23f', '#ff9a3c'] }), q: [392, 905, 640], sole: [500, 560, .08], p: () => [...stanza(),
      { z: .34, p: [...lume(-8, 372, 1), ...lume(1046, 344, .92), ...lume(-240, 250, 1.1), ...lume(1290, 290, 1.1), ...lume(-470, 330, 1), ...lume(1480, 260, 1)] },
      { z: .4, p: [{ d: tondo(...MEZZO, 178), luce: '#fff0c8', f: .12 }, { d: tondo(...MEZZO, 118), luce: '#fff0c8', f: .14 }, { d: raggi(...MEZZO, 90, 250, 33, -Math.PI, 2 * Math.PI, .022), luce: '#fff6df', f: .26, vivo: 1 }] },
      { z: .5, p: banco() },
      { z: .56, p: [...pila(128, 794, 176, ['#2f5558', '#8a5a26', '#4a2f52'], 5), ...pila(716, 794, 168, ['#7a2b26', '#2f5558'], 8), ...scatola(500, 800, 1.06),
        // Il metro che si srotola da solo, e il campanello del banco.
        { d: 'M906 792C960 792 962 742 920 742C884 742 886 786 918 780C980 768 1000 700 960 652C930 616 890 640 906 668', s: 11, luce: '#e0a53c' }, { d: 'M906 792C960 792 962 742 920 742C884 742 886 786 918 780C980 768 1000 700 960 652C930 616 890 640 906 668', s: 2, luce: '#7a4a1f' }, { d: 'M36 792q0-44 40-44t40 44zM70 748v-10h12v10zM24 792h104v7h-104z', luce: '#d9a441' }] },
      { z: .6, p: [...Disegno.forme({ legno: 'Vine', nucleo: 'Phoenix feather', flessibilita: 'Slightly Yielding', lunga: 372 }, T0).map(p => ({ ...p, moto: respira(0) })), { d: tondo(f1(PUNTA[0]), f1(PUNTA[1]), 46), luce: '#fff0c8', f: .3, moto: respira(0) }, { d: stella(f1(PUNTA[0]), f1(PUNTA[1]), 46), luce: '#ffffff', vivo: 1, moto: respira(0) }, { d: (() => { const r = caso(91); return Array.from({ length: 34 }, () => { const a = r() * 6.283, q = 30 + r() * r() * 170; return stella(f1(PUNTA[0] + Math.cos(a) * q), f1(PUNTA[1] + Math.sin(a) * q * .8), f1(3 + r() * 9)); }).join(''); })(), luce: '#fff3cf', vivo: 1 }] },
    ],
  };
  window.Luogo = { apertura };
})();
