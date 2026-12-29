// Palco: la luce è una pila di anelli di carta velina su canvas; i fondali sono fogli SVG a profondità diverse; davanti vola il pulviscolo.
(function () {
  const { rgb, hex, misto, caso, anima, ridotto, E } = Motore, N = 'http://www.w3.org/2000/svg', f1 = v => v.toFixed(1), stringi = v => Math.max(0, Math.min(1, v));

  // Quanto resta accesa una luce legata a una risposta finché non la si indica: si riconosce, ma è spenta e prende il colore del luogo.
  const SPENTA = .5;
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

  // Un pezzo di carta fermo, scritto come tracciato: per i disegni che stanno nella pagina e non sul palco (pagina iniziale, guide, testate dei pannelli). c è la tavolozza.
  function foglio(p, c) {
    const q = p.luce || hex(misto(c[5], misto(c[0], c[3], .45), 1 - (p.v ?? 1))), e = `<path d="${p.d}"${p.flusso ? ' class="flusso"' : ''}${p.t ? ` transform="${p.t}"` : ''}${p.buco ? ' fill-rule="evenodd"' : ''}${p.s ? ` fill="none" stroke="${q}" stroke-width="${p.s}" stroke-linecap="round" stroke-linejoin="round"` : ` fill="${q}"`}${p.f === undefined ? '' : ` opacity="${p.f}"`}/>`; if (!p.ritaglio) return e;
    const id = 'taglio' + ++conta; return `<clipPath id="${id}">${(p.ritaglio.forme || [p.ritaglio]).map(q => `<path d="${q.d}"${q.t ? ` transform="${q.t}"` : ''}/>`).join('')}</clipPath><g clip-path="url(#${id})">${e}</g>`;
  }

  function Palco({ cielo, svg, aria }) {
    const g = cielo.getContext('2d'), v = aria && aria.getContext('2d'), mira = { x: 0, y: 0, tx: 0, ty: 0 };
    const io = { colori: null, accesa: -1, buio: 0, umori: [0, 0, 0, 0], folla: .2, regione: { x: 0, y: 0, w: 1, h: 1 } };
    let W = 1, H = 1, dpr = 1, sporco = true, piani = [], forme = [], vive = [], mosse = [], attori = [], legate = [], def = null, vb = { x: 0, y: 0, k: 1 }, sole = [500, 500, .1], onda = null, giroLuce = 0, quadro = null;
    // Il film di una scena: a che punto è, fin dove può arrivare, quali fatti sono già successi. Finché nessuno lo gira la scena sta alla fine, com'è nei quadretti.
    let tempo = Infinity, partito = 0, limite = Infinity, fatti = [], ultima = 0, scintille = [];
    const el = (n, a) => { const e = document.createElementNS(N, n); for (const k in a) e.setAttribute(k, a[k]); return e; };

    // Adatta l'inquadratura alla parte libera dello schermo, senza mai tagliare i soggetti.
    function inquadra() {
      if (!def) return; const [a, b, l] = quadro || def.q, R = io.regione; let h = b - a, w = h * R.w / R.h; if (w < l) { w = l; h = w * R.h / R.w; }
      const k = w / R.w; vb = { k, x: 500 - w / 2 - R.x * k, y: b - h - R.y * k }; svg.setAttribute('viewBox', `${f1(vb.x)} ${f1(vb.y)} ${f1(W * k)} ${f1(H * k)}`); sporco = true;
    }
    io.misura = (w, h, regione) => { io.regione = regione; if (w !== W || h !== H || dpr !== Math.min(devicePixelRatio || 1, 1.5)) { W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 1.5); cielo.width = W * dpr; cielo.height = H * dpr; if (aria) { aria.width = W; aria.height = H; semina(); } } inquadra(); };

    function dipingi() {
      const X = (sole[0] - vb.x) / vb.k, Y = (sole[1] - vb.y) / vb.k; g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const colore = k => { let c = onda ? misto(sfuma(onda.da, k), sfuma(onda.a, k), stringi(onda.p * 2.1 - k * 1.1)) : sfuma(io.colori, k); return io.buio ? misto(c, [.02, .015, .035], io.buio) : c; };
      anelli(g, W, H, X, Y, sole[2], colore, { sabbia: 1 - io.buio });
    }
    // Ogni foglio prende il colore dal buio della tavolozza (tinte: un colore intero per ogni risposta, luce a riposo).
    // Le luci legate a una risposta sono spente finché non la si indica; i pezzi "solo" compaiono soltanto allora.
    // Un pezzo con quando: [-1, 0, 2] si vede solo con quelle risposte indicate (-1 = nessuna): così una figura cambia posa invece di raddoppiarsi.
    const meta = p => p.quando ? +p.quando.includes(io.accesa) : p.voce === io.accesa ? 1 : p.solo ? 0 : p.riposo ?? SPENTA, sparisce = p => p.solo || p.quando;
    function tinge() {
      const c = io.colori, scuro = c[5], lontano = misto(c[0], c[3], .45), nero = [.02, .015, .035];
      for (const e of forme) {
        const p = e._p; let q;
        if (p.tinte) { const t = p.tinte[io.accesa] || p.luce; q = p._t === t ? p._q : (p._t = t, p._q = rgb(t)); }
        else if (p.luce) { q = p._l || (p._l = rgb(p.luce)); if (p.voce !== undefined && !sparisce(p)) { const r = p.riposo ?? SPENTA; q = misto(misto(scuro, misto(q, c[3], .9 * (1 - r)), r), q, (e._su - r) / (1 - r)); } }
        else q = misto(scuro, lontano, 1 - (p.v ?? 1));
        if (sparisce(p)) e.setAttribute('opacity', e._su.toFixed(2));
        if (io.buio && !p.veglia) q = misto(q, nero, io.buio); const h = hex(q); if (e._h !== h) { e._h = h; e.setAttribute(p.s ? 'stroke' : 'fill', h); }
      }
      io.scuro = io.buio ? misto(scuro, nero, io.buio) : scuro; io.alCambio?.(io.scuro);
    }
    io.tinge = tinge;
    io.monta = d => {
      def = d; quadro = null; svg.replaceChildren(); forme = []; tempo = limite = Infinity; fatti = []; scintille = []; const tagli = new Map();
      // ritaglio: { d, t }, o { forme: [{ d, t }, …] } se le sagome sono più d'una, tiene un pezzo dentro una sagoma; i pezzi con lo stesso oggetto stanno sotto la stessa forbice.
      const sotto = (q, r) => { if (!r) return q; let g = tagli.get(r); if (!g || g.parentNode !== q || g !== q.lastChild) { const id = 'taglio' + ++conta, c = el('clipPath', { id }); for (const f of r.forme || [r]) c.append(el('path', { d: f.d, ...(f.t ? { transform: f.t } : {}) })); g = el('g', { 'clip-path': `url(#${id})` }); q.append(c, g); tagli.set(r, g); } return g; };
      piani = d.p().map(s => { const q = el('g', {}); s.p.forEach(p => { const e = el('path', { d: p.d }); if (p.t) e.setAttribute('transform', p.t); if (p.buco) e.setAttribute('fill-rule', 'evenodd'); if (p.s) { e.setAttribute('fill', 'none'); e.setAttribute('stroke-width', p.s); e.setAttribute('stroke-linecap', 'round'); e.setAttribute('stroke-linejoin', 'round'); } if (p.f) e.setAttribute(p.s ? 'stroke-opacity' : 'fill-opacity', p.f); if (p.traccia) e.setAttribute('pathLength', 1); if (p.tinte && !ridotto.matches) e.style.transition = 'fill .4s, stroke .4s'; e._p = p; forme.push(e); sotto(q, p.ritaglio).append(e); }); svg.append(q); return { ...s, g: q, y: ridotto.matches ? 0 : 1, giro: 0 }; });
      vive = forme.filter(e => e._p.vivo); mosse = forme.filter(e => e._p.moto); attori = forme.filter(e => e._p.atto); io.accesa = -1; legate = forme.filter(e => e._p.voce !== undefined || e._p.quando); for (const e of legate) e._su = meta(e._p); inquadra(); tinge(); muovi();
    };
    io.accendi = i => { if (io.accesa !== i) { io.accesa = i; if (ridotto.matches) scalda(1); tinge(); } };
    // Una luce si accende e si spegne in un attimo, senza scatti.
    function scalda(k) { let mossa = false; for (const e of legate) { const m = meta(e._p), d = m - e._su; if (!d) continue; e._su = Math.abs(d) < .01 ? m : e._su + d * k; mossa = true; } return mossa; }
    // I cartoni salgono dal palco, prima i lontani; per uscire scendono al contrario. Un piano può avere il suo momento (dopo, dura):
    // prima chi fa la magia, poi quello che ne nasce, che cresce da un punto (cresce) o si disegna come un tratto (traccia).
    const muove = (p, cosa, a, ms, opzioni) => { const id = ++p.giro; return anima(p[cosa], a, ms, k => { if (p.giro === id) p[cosa] = k; }, opzioni); };
    const quando = (p, i) => p.dopo ?? (p.cresce ? 500 : i * 75), quanto = p => p.dura || (p.cresce ? 1500 : 950);
    io.entra = () => Promise.all(piani.map((p, i) => muove(p, 'y', 0, quanto(p), { ritardo: quando(p, i), curva: E.esce })));
    io.mostra = () => { for (const p of piani) p.y = 0; muovi(); };
    io.esce = () => Promise.all([...piani].reverse().map((p, i) => muove(p, 'y', 1, 480, { ritardo: i * 45, curva: E.entra })));

    // Gira il film dal secondo da fino ad a, e lì aspetta. I fatti della scena ([secondo, palco => …]) succedono al loro momento.
    // Con le animazioni ridotte si salta subito al punto d'arrivo.
    io.gira = (da = 0, a = Infinity) => { limite = a; if (ridotto.matches) { tempo = a; fatti = []; } else { partito = ultima - da; tempo = da; fatti = (def.fatti || []).filter(f => f[0] >= da && f[0] < a); } muovi(); };
    io.parla = 0;
    // La camera: stringe su un riquadro diverso da quello della scena, e con null ci torna.
    io.inquadra = (q, ms = 0) => { const da = quadro || def.q, a = q || def.q, d = def; if (!ms) { quadro = q; inquadra(); return; } return anima(0, 1, ms, k => { if (def !== d) return; quadro = da.map((v, i) => v + (a[i] - v) * k); inquadra(); }, { curva: E.va }); };
    // Una manciata di scintille da un punto della scena. forza in unità al secondo, giu è quanto cadono, giro e apre la direzione.
    io.scoppio = ({ x, y, n = 60, forza = 420, colori = ['#ffffff'], giu = 260, vita = 1.4, giro = 0, apre = 6.283, grandi = 1, raggio = 26 }) => { if (ridotto.matches) return; const X = (x - vb.x) / vb.k, Y = (y - vb.y) / vb.k; for (let i = 0; i < n; i++) { const a = giro + (Math.random() - .5) * apre, f = forza / vb.k * (.25 + Math.random() * .85); const q = Math.random() * raggio / vb.k; scintille.push({ x: X + Math.cos(a) * q, y: Y + Math.sin(a) * q, u: Math.cos(a) * f, v: Math.sin(a) * f, g: giu / vb.k, t: 0, vita: vita * (.5 + Math.random() * .7), r: (1 + Math.random() * 2.6) * grandi, c: colori[i % colori.length] }); } if (scintille.length > 420) scintille.splice(0, scintille.length - 420); };
    function sfavilla(dt) {
      if (!scintille.length) return; scintille = scintille.filter(p => (p.t += dt) < p.vita);
      for (const p of scintille) { const k = 1 - p.t / p.vita, f = Math.exp(-2.2 * dt); p.u *= f; p.v = p.v * f + p.g * dt; p.x += p.u * dt; p.y += p.v * dt; const s = p.r * (.5 + k * 1.4); v.fillStyle = p.c; v.globalAlpha = .16 * k; v.beginPath(); v.arc(p.x, p.y, s * 3.4, 0, 7); v.fill(); v.globalAlpha = Math.min(1, k * 1.6); v.beginPath(); v.moveTo(p.x, p.y - s * 2); v.quadraticCurveTo(p.x, p.y, p.x + s * 2, p.y); v.quadraticCurveTo(p.x, p.y, p.x, p.y + s * 2); v.quadraticCurveTo(p.x, p.y, p.x - s * 2, p.y); v.quadraticCurveTo(p.x, p.y, p.x, p.y - s * 2); v.fill(); } v.globalAlpha = 1;
    }

    // Cambia luce: la nuova tavolozza si allarga dal centro verso i bordi, anello dopo anello.
    io.luce = ({ colori, sole: s, buio }, ms = 1100) => {
      const id = ++giroLuce, da = [...sole], c0 = io.colori, b0 = io.buio; if (colori) onda = { da: c0, a: colori, p: 0 };
      return anima(0, 1, ms, k => { if (id !== giroLuce) return; if (s) sole = da.map((q, i) => q + (s[i] - q) * E.va(k)); if (colori) { onda.p = k; io.colori = c0.map((q, i) => misto(q, colori[i], E.va(k))); if (k === 1) onda = null; } if (buio !== undefined) io.buio = b0 + (buio - b0) * k; sporco = true; tinge(); }, { curva: E.lin });
    };

    // ---- Pulviscolo: la mescola cambia con le risposte, senza mai dirlo. Resta piccolo e velato: passa davanti ai volti e non deve sembrare un pezzo della scena. ----
    let grani = []; const dado = caso(9);
    function semina() { const n = Math.min(64, 26 + W / 26); grani = Array.from({ length: Math.round(n) }, (_, i) => ({ tipo: -1, i, x: dado() * W, y: dado() * H, a: dado() * 6.28, b: .5 + dado(), s: dado() })); }
    const tipo = q => { const t = io.umori.reduce((a, b) => a + b, 0); if (!t) return 2; let s = q * t; for (let i = 0; i < 4; i++) if ((s -= io.umori[i]) <= 0) return i; return 3; };
    function vola(ora, dt) {
      v.clearRect(0, 0, W, H); if (ridotto.matches) return; sfavilla(dt); if (io.buio > .9) return; v.globalAlpha = 1; const c = io.colori, R = io.regione, chi = grani.length * io.folla, luce = hex(c[1]), centro = hex(c[2]), medio = hex(c[3]);
      for (const p of grani) {
        if (p.i > chi) break; if (p.tipo < 0) p.tipo = tipo(dado());
        if (p.tipo === 0) { p.y -= dt * (46 + 60 * p.b); p.x += Math.sin(ora * 2 * p.b + p.a) * dt * 26; v.globalAlpha = .55 + .45 * Math.sin(ora * 9 * p.b + p.a); v.fillStyle = luce; const s = 1.6 + p.s * 2.6; v.beginPath(); v.moveTo(p.x, p.y - s * 1.7); v.lineTo(p.x + s, p.y); v.lineTo(p.x, p.y + s * 1.7); v.lineTo(p.x - s, p.y); v.fill(); }
        else if (p.tipo === 1) { p.x += dt * (24 + 40 * p.b); p.y += dt * (12 + Math.sin(ora * 1.4 * p.b + p.a) * 30); p.a += dt * p.b; const l = 3.5 + p.s * 3.5, w = l * Math.abs(Math.cos(ora * 1.7 * p.b + p.a)) / 2 + .5, h = l * .7, r = l * .4; v.globalAlpha = p.i % 2 ? .42 : 0; v.fillStyle = centro; v.save(); v.translate(p.x, p.y); v.rotate(p.a); v.beginPath(); v.moveTo(-w, -h); v.quadraticCurveTo(0, -h - r, w, -h); v.quadraticCurveTo(w + r, 0, w, h); v.quadraticCurveTo(0, h - r, -w, h); v.quadraticCurveTo(-w + r, 0, -w, -h); v.fill(); v.restore(); }
        else if (p.tipo === 2) { p.x += Math.sin(ora * .6 * p.b + p.a) * dt * 22; p.y += Math.cos(ora * .5 * p.b + p.a * 2) * dt * 18; const s = 1.5 + p.s * 2, q = .5 + .5 * Math.sin(ora * 1.6 * p.b + p.a); v.fillStyle = luce; v.globalAlpha = .2 * q; v.beginPath(); v.arc(p.x, p.y, s * 3.6, 0, 7); v.fill(); v.globalAlpha = .35 + .65 * q; v.beginPath(); v.arc(p.x, p.y, s, 0, 7); v.fill(); }
        else { p.x += dt * (10 + 16 * p.b); const y = R.y + R.h * (.56 + p.s * .4), l = 170 + 260 * p.b; v.globalAlpha = .1; v.fillStyle = medio; v.beginPath(); v.ellipse(p.x, y + Math.sin(ora * .4 + p.a) * 7, l, 4 + p.s * 8, 0, 0, 7); v.fill(); if (p.x > W + l) { p.x = -l; p.tipo = -1; } continue; }
        if (p.y < -20 || p.y > R.y + R.h + 6 || p.x > W + 20 || p.x < -20) { p.tipo = tipo(dado()); p.x = p.tipo === 1 ? -10 : dado() * W; p.y = R.y + R.h * (p.tipo === 0 ? .45 + dado() * .55 : dado() * .9); }
      }
      v.globalAlpha = 1;
    }
    function muovi() {
      // Un pezzo con atto: t => { y, o } recita da solo nel film, restando sotto le sue forbici.
      for (const e of attori) { const { y = 0, o = 1 } = e._p.atto(tempo); e.setAttribute('transform', `translate(0 ${f1(y)})${e._p.t ? ' ' + e._p.t : ''}`); e.style.display = o > .004 ? '' : 'none'; if (!e._p.vivo) e.style.opacity = o < .996 ? o.toFixed(3) : ''; }
      for (const p of piani) {
        const x = -mira.x * 26 * p.z, y = -mira.y * 9 * p.z;
        // film: t => { x, y, s, g, o } sposta, ingrandisce, gira (gradi) e fa apparire tutto il piano, attorno a perno.
        if (p.film) { const { x: a = 0, y: b = 0, s = 1, g = 0, o = 1 } = p.film(tempo, ultima), [m, n] = p.perno || [500, 700]; p.g.setAttribute('transform', `translate(${f1(x + a + m)} ${f1(y + b + n + p.y * 1150)})${g ? ` rotate(${f1(g)})` : ''}${s === 1 ? '' : ` scale(${Math.max(.001, s).toFixed(3)})`} translate(${-m} ${-n})`); p.g.style.display = o > .004 ? '' : 'none'; p.g.style.opacity = o < .996 ? o.toFixed(3) : ''; continue; }
        p.g.setAttribute('transform', p.cresce ? `translate(${f1(p.cresce[0] + x)} ${f1(p.cresce[1] + y)}) scale(${Math.max(.001, 1 - p.y).toFixed(3)}) translate(${-p.cresce[0]} ${-p.cresce[1]})` : `translate(${f1(x)} ${f1(p.traccia ? y : p.y * 1150 + y)})`);
        if (p.traccia) p.g.style.opacity = +(p.y < 1);
        // Un tratto si disegna dall'inizio alla fine; quello che lo accompagna si accende strada facendo.
        if (p.traccia && p._y !== p.y) { p._y = p.y; for (const e of p.g.children) if (e._p?.traccia) { e.style.strokeDasharray = p.y ? '1 1' : 'none'; e.style.strokeDashoffset = p.y.toFixed(3); } else e.style.fillOpacity = ((1 - p.y) * (e._p?.f ?? 1)).toFixed(2); }
      }
    }
    io.guarda = (x, y) => { mira.tx = x; mira.ty = y; };
    io.passo = (ora, dt) => {
      ultima = ora; if (tempo !== Infinity && !ridotto.matches) { tempo = Math.min(limite, ora - partito); while (fatti.length && fatti[0][0] <= tempo) fatti.shift()[1](io); }
      if (sporco) { dipingi(); sporco = false; } if (legate.length && scalda(Math.min(1, dt * 11))) tinge(); const k = Math.min(1, dt * 3.4), dx = ridotto.matches ? 0 : Math.sin(ora * .23) * .35; mira.x += (mira.tx + dx - mira.x) * k; mira.y += (mira.ty - mira.y) * k; muovi(); if (aria) vola(ora, dt);
      // Un pezzo con moto: ora => 'transform…' si muove di continuo: pioggia che cade, foglie che oscillano, ruote che girano.
      if (!ridotto.matches) for (const e of mosse) e.setAttribute('transform', e._p.moto(ora, io.parla) + (e._p.t ? ' ' + e._p.t : ''));
      // Lo stile vince sull’attributo: un pezzo "solo" che tremola deve restare invisibile finché non tocca a lui.
      if (!ridotto.matches) vive.forEach((e, i) => { e.style.opacity = ((sparisce(e._p) ? e._su : 1) * (.84 + .16 * Math.sin(ora * 5 + i * 1.3) * Math.sin(ora * 2.3 + i))).toFixed(2); });
    };
    return io;
  }
  window.Palco = { Palco, anelli, sfuma, foglio };
})();
