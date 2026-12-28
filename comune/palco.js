// Palco: la luce è una pila di anelli di carta velina su canvas; i fondali sono fogli SVG a profondità diverse; davanti vola il pulviscolo.
(function () {
  const { rgb, hex, misto, caso, anima, ridotto, E } = Motore, N = 'http://www.w3.org/2000/svg', f1 = v => v.toFixed(1), stringi = v => Math.max(0, Math.min(1, v));

  let conta = 0; // i ritagli hanno un nome unico in tutta la pagina
  // Cera e sabbia sulla carta.
  const grana = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = caso(77); for (let i = 0; i < 2600; i++) { const s = r() * r() * 9 + .5; g.fillStyle = r() > .5 ? `rgba(255,255,255,${r() * .07})` : `rgba(0,0,0,${r() * .08})`; g.beginPath(); g.ellipse(r() * 256, r() * 256, s, s * (.4 + r() * .6), r() * 3, 0, 7); g.fill(); } return c; })();
  // Colore dell'anello k (0 centro, 1 bordo) in una tavolozza [fondo, luce, centro, medio, contrasto, scuro].
  const sfuma = (c, k) => k < .28 ? misto(c[2], c[1], k / .28) : k < .6 ? misto(c[1], c[3], (k - .28) / .32) : misto(c[3], c[0], Math.min(1, (k - .6) / .34));
  // Ogni anello è un foglio strappato: bordo irregolare e ombra netta sul foglio di sotto.
  function anelli(g, W, H, X, Y, r, colore, { n = 11, t = 0, scala = 1, sabbia = 1 } = {}) {
    const M = Math.hypot(W, H); g.fillStyle = hex(colore(1)); g.fillRect(0, 0, W, H);
    for (let i = n; i >= 0; i--) {
      const k = i / n, R = r * M * .62 + Math.pow(k, 1.25) * M * .74, bordo = new Path2D();
      for (let a = 0; a <= 72; a++) { const q = a / 72 * 6.2832, w = R * (1 + .018 * Math.sin(q * 5 + i * 1.7 + t) + .011 * Math.sin(q * 13 + i * 3)); bordo.lineTo(X + Math.cos(q) * w, Y + Math.sin(q) * w); }
      g.fillStyle = 'rgba(0,0,0,.055)'; for (const o of [7, 4.500, 2.200]) { g.save(); g.translate(0, o * scala); g.fill(bordo); g.restore(); }
      g.fillStyle = hex(colore(k * .97)); g.fill(bordo);
    }
    g.globalAlpha = sabbia; g.fillStyle = g.createPattern(grana, 'repeat'); g.fillRect(0, 0, W, H); g.globalAlpha = 1;
  }

  function Palco({ cielo, svg, aria }) {
    const g = cielo.getContext('2d'), v = aria && aria.getContext('2d'), mira = { x: 0, y: 0, tx: 0, ty: 0 };
    const io = { colori: null, accesa: -1, buio: 0, umori: [0, 0, 0, 0], folla: .2, regione: { x: 0, y: 0, w: 1, h: 1 } };
    let W = 1, H = 1, dpr = 1, sporco = true, piani = [], forme = [], vive = [], def = null, vb = { x: 0, y: 0, k: 1 }, sole = [500, 500, .1], onda = null, giroLuce = 0;
    const el = (n, a) => { const e = document.createElementNS(N, n); for (const k in a) e.setAttribute(k, a[k]); return e; };

    // Adatta l'inquadratura alla parte libera dello schermo, senza mai tagliare i soggetti.
    function inquadra() {
      if (!def) return; const [a, b, l] = def.q, R = io.regione; let h = b - a, w = h * R.w / R.h; if (w < l) { w = l; h = w * R.h / R.w; }
      const k = w / R.w; vb = { k, x: 500 - w / 2 - R.x * k, y: b - h - R.y * k }; svg.setAttribute('viewBox', `${f1(vb.x)} ${f1(vb.y)} ${f1(W * k)} ${f1(H * k)}`); sporco = true;
    }
    io.misura = (w, h, regione) => { io.regione = regione; if (w !== W || h !== H || dpr !== Math.min(devicePixelRatio || 1, 1.5)) { W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 1.5); cielo.width = W * dpr; cielo.height = H * dpr; if (aria) { aria.width = W; aria.height = H; semina(); } } inquadra(); };

    function dipingi() {
      const X = (sole[0] - vb.x) / vb.k, Y = (sole[1] - vb.y) / vb.k; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const colore = k => { let c = onda ? misto(sfuma(onda.da, k), sfuma(onda.a, k), stringi(onda.p * 2.1 - k * 1.1)) : sfuma(io.colori, k); return io.buio ? misto(c, [.02, .015, .035], io.buio) : c; };
      anelli(g, W, H, X, Y, sole[2], colore, { sabbia: 1 - io.buio });
    }
    // Ogni foglio prende il colore dal buio della tavolozza (tinte: un colore intero per ogni risposta, luce a riposo); le parti accese seguono la risposta indicata.
    function tinge() {
      const c = io.colori, scuro = c[5], lontano = misto(c[0], c[3], .45), nero = [.02, .015, .035];
      for (const e of forme) {
        const p = e._p; let q;
        if (p.tinte) { const t = p.tinte[io.accesa] || p.luce; q = p._t === t ? p._q : (p._t = t, p._q = rgb(t)); }
        else if (p.luce) { const su = p.voce === undefined ? 1 : io.accesa < 0 ? p.riposo || 1 : p.voce === io.accesa ? 1 : .3; q = misto(scuro, p._l || (p._l = rgb(p.luce)), p.bordo ? (p.voce === io.accesa ? 1 : .16) : su); }
        else q = misto(scuro, lontano, 1 - (p.v ?? 1));
        if (io.buio && !p.veglia) q = misto(q, nero, io.buio); const h = hex(q); if (e._h !== h) { e._h = h; e.setAttribute(p.s ? 'stroke' : 'fill', h); }
      }
      io.scuro = io.buio ? misto(scuro, nero, io.buio) : scuro; io.alCambio?.(io.scuro);
    }
    io.tinge = tinge;
    // Con tieni resta tutto fermo tranne l'ospite: serve quando due scene hanno lo stesso sfondo.
    io.monta = (d, tieni) => {
      def = d; svg.replaceChildren(); forme = []; const tagli = new Map();
      // ritaglio: { d, t } tiene un pezzo dentro una sagoma; i pezzi con lo stesso oggetto stanno sotto la stessa forbice.
      const sotto = (q, r) => { if (!r) return q; let g = tagli.get(r); if (!g || g.parentNode !== q || g !== q.lastChild) { const id = 'taglio' + ++conta, c = el('clipPath', { id }), f = el('path', { d: r.d }); if (r.t) f.setAttribute('transform', r.t); c.append(f); g = el('g', { 'clip-path': `url(#${id})` }); q.append(c, g); tagli.set(r, g); } return g; };
      piani = d.p().map(s => { const q = el('g', {}); s.p.forEach(p => { const e = el('path', { d: p.d }); if (p.t) e.setAttribute('transform', p.t); if (p.buco) e.setAttribute('fill-rule', 'evenodd'); if (p.s) { e.setAttribute('fill', 'none'); e.setAttribute('stroke-width', p.s); e.setAttribute('stroke-linecap', 'round'); e.setAttribute('stroke-linejoin', 'round'); } if (p.f) e.setAttribute(p.s ? 'stroke-opacity' : 'fill-opacity', p.f); if (p.tinte && !ridotto.matches) e.style.transition = 'fill .4s, stroke .4s'; e._p = p; forme.push(e); sotto(q, p.ritaglio).append(e); }); svg.append(q); return { g: q, z: s.z, y: ridotto.matches || (tieni && !s.ospite) ? 0 : 1, cresce: s.cresce, ospite: s.ospite }; });
      vive = forme.filter(e => e._p.vivo); io.accesa = -1; inquadra(); tinge(); muovi();
    };
    io.accendi = i => { if (io.accesa !== i) { io.accesa = i; tinge(); } };
    // I cartoni salgono dal palco, prima i lontani; per uscire scendono al contrario.
    io.entra = () => Promise.all(piani.map((p, i) => anima(1, 0, p.cresce ? 2600 : 950, k => p.y = k, { ritardo: p.cresce ? 0 : i * 75, curva: E.esce })));
    io.passa = verso => Promise.all(piani.filter(p => p.ospite).map(p => anima(verso ? 1 : 0, verso ? 0 : 1, verso ? 900 : 380, k => p.y = k, { curva: verso ? E.esce : E.entra })));
    io.esce = () => Promise.all([...piani].reverse().map((p, i) => anima(0, 1, 480, k => p.y = k, { ritardo: i * 45, curva: E.entra })));

    // Cambia luce: la nuova tavolozza si allarga dal centro verso i bordi, anello dopo anello.
    io.luce = ({ colori, sole: s, buio }, ms = 1100) => {
      const id = ++giroLuce, da = [...sole], c0 = io.colori, b0 = io.buio; if (colori) onda = { da: c0, a: colori, p: 0 };
      return anima(0, 1, ms, k => { if (id !== giroLuce) return; if (s) sole = da.map((q, i) => q + (s[i] - q) * E.va(k)); if (colori) { onda.p = k; io.colori = c0.map((q, i) => misto(q, colori[i], E.va(k))); if (k === 1) onda = null; } if (buio !== undefined) io.buio = b0 + (buio - b0) * k; sporco = true; tinge(); }, { curva: E.lin });
    };

    // ---- Pulviscolo: la mescola cambia con le risposte, senza mai dirlo. ----
    let grani = []; const dado = caso(9);
    function semina() { const n = Math.min(64, 26 + W / 26); grani = Array.from({ length: Math.round(n) }, (_, i) => ({ tipo: -1, i, x: dado() * W, y: dado() * H, a: dado() * 6.28, b: .5 + dado(), s: dado() })); }
    const tipo = q => { const t = io.umori.reduce((a, b) => a + b, 0); if (!t) return 2; let s = q * t; for (let i = 0; i < 4; i++) if ((s -= io.umori[i]) <= 0) return i; return 3; };
    function vola(ora, dt) {
      v.clearRect(0, 0, W, H); if (ridotto.matches) return; if (io.buio > .9) return; v.globalAlpha = 1; const c = io.colori, R = io.regione, chi = grani.length * io.folla, luce = hex(c[1]), centro = hex(c[2]), medio = hex(c[3]);
      for (const p of grani) {
        if (p.i > chi) break; if (p.tipo < 0) p.tipo = tipo(dado());
        if (p.tipo === 0) { p.y -= dt * (46 + 60 * p.b); p.x += Math.sin(ora * 2 * p.b + p.a) * dt * 26; v.globalAlpha = .55 + .45 * Math.sin(ora * 9 * p.b + p.a); v.fillStyle = luce; const s = 1.6 + p.s * 2.6; v.beginPath(); v.moveTo(p.x, p.y - s * 1.7); v.lineTo(p.x + s, p.y); v.lineTo(p.x, p.y + s * 1.7); v.lineTo(p.x - s, p.y); v.fill(); }
        else if (p.tipo === 1) { p.x += dt * (24 + 40 * p.b); p.y += dt * (12 + Math.sin(ora * 1.4 * p.b + p.a) * 30); p.a += dt * p.b; const l = 5 + p.s * 7, w = l * Math.abs(Math.cos(ora * 1.7 * p.b + p.a)) + 1; v.globalAlpha = .8; v.fillStyle = centro; v.save(); v.translate(p.x, p.y); v.rotate(p.a); v.fillRect(-w / 2, -l * .7, w, l * 1.4); v.restore(); }
        else if (p.tipo === 2) { p.x += Math.sin(ora * .6 * p.b + p.a) * dt * 22; p.y += Math.cos(ora * .5 * p.b + p.a * 2) * dt * 18; const s = 1.5 + p.s * 2, q = .5 + .5 * Math.sin(ora * 1.6 * p.b + p.a); v.fillStyle = luce; v.globalAlpha = .2 * q; v.beginPath(); v.arc(p.x, p.y, s * 3.6, 0, 7); v.fill(); v.globalAlpha = .35 + .65 * q; v.beginPath(); v.arc(p.x, p.y, s, 0, 7); v.fill(); }
        else { p.x += dt * (10 + 16 * p.b); const y = R.y + R.h * (.56 + p.s * .4), l = 170 + 260 * p.b; v.globalAlpha = .1; v.fillStyle = medio; v.beginPath(); v.ellipse(p.x, y + Math.sin(ora * .4 + p.a) * 7, l, 4 + p.s * 8, 0, 0, 7); v.fill(); if (p.x > W + l) { p.x = -l; p.tipo = -1; } continue; }
        if (p.y < -20 || p.y > R.y + R.h + 6 || p.x > W + 20 || p.x < -20) { p.tipo = tipo(dado()); p.x = p.tipo === 1 ? -10 : dado() * W; p.y = R.y + R.h * (p.tipo === 0 ? .45 + dado() * .55 : dado() * .9); }
      }
      v.globalAlpha = 1;
    }
    function muovi() { for (const p of piani) if (p.ospite) { p.g.setAttribute('transform', `translate(${f1(-mira.x * 26 * p.z)} ${f1(p.y * 34 - mira.y * 9 * p.z)})`); p.g.style.opacity = (1 - p.y).toFixed(2); } else p.g.setAttribute('transform', p.cresce ? `translate(${f1(p.cresce[0] - mira.x * 26 * p.z)} ${p.cresce[1]}) scale(${Math.max(.001, 1 - p.y).toFixed(3)}) translate(${-p.cresce[0]} ${-p.cresce[1]})` : `translate(${f1(-mira.x * 26 * p.z)} ${f1(p.y * 1150 - mira.y * 9 * p.z)})`); }
    io.guarda = (x, y) => { mira.tx = x; mira.ty = y; };
    io.passo = (ora, dt) => {
      if (sporco) { dipingi(); sporco = false; } const k = Math.min(1, dt * 3.4), dx = ridotto.matches ? 0 : Math.sin(ora * .23) * .35; mira.x += (mira.tx + dx - mira.x) * k; mira.y += (mira.ty - mira.y) * k; muovi(); if (aria) vola(ora, dt);
      if (!ridotto.matches) vive.forEach((e, i) => { e.style.opacity = (.84 + .16 * Math.sin(ora * 5 + i * 1.3) * Math.sin(ora * 2.3 + i)).toFixed(2); });
    };
    return io;
  }
  window.Palco = { Palco, anelli, sfuma };
})();
