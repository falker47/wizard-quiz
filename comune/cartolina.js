// Il pannello di carta (spiegazioni, condivisione, profilo) e le immagini da condividere.
// Le immagini nascono qui nel browser: la scena si ridipinge alla misura giusta, senza fotografare lo schermo e senza rete.
(function () {
  const { rgb, hex, misto, contrasto, caso } = Motore, { t } = Lingua, N = 'http://www.w3.org/2000/svg', L = 1080, A = 1350, SCURO = '#14060f', CREMA = '#ffe6bd', NERO = rgb('#0b0a14');
  const INDIRIZZO = 'falker47.github.io/wizard-quiz';
  const el = (tag, classe, testo) => { const e = document.createElement(tag); if (classe) e.className = classe; if (testo !== undefined) e.textContent = testo; return e; };
  const tavola = tinta => (TINTE[tinta] || TINTE.inizio).map(rgb);
  // Un cartoncino leggibile preso da una tavolozza: { terra, testo, dosso }.
  function cartone(tinta) {
    const c = tavola(tinta), notte = tinta === 'patrono', scuro = notte ? c[0] : c[5], testo = notte ? c[5] : c[2]; let terra = misto(c[0], scuro, .3); while (contrasto(terra, testo) < 6) terra = misto(terra, scuro, .12);
    return { terra: hex(terra), testo: hex(testo), dosso: hex(misto(terra, c[3], .55)) };
  }
  const chiara = c => hex([c[1], c[2], c[3]].find(q => contrasto(q, NERO) >= 7) || [1, 1, 1]);

  // ---- Pannello ----
  const pannello = el('div'); pannello.id = 'pannello'; pannello.hidden = true;
  for (const [k, v] of [['role', 'dialog'], ['aria-modal', 'true'], ['aria-labelledby', 'pannello-titolo']]) pannello.setAttribute(k, v);
  pannello.innerHTML = `<div class="pergamena">
    <header><button type="button" class="tondino" id="pannello-indietro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4.500M11 5L4 12L11 19"/></svg></button><h2 id="pannello-titolo" tabindex="-1"></h2><div id="pannello-lingua"></div><button type="button" class="tondino" id="pannello-chiudi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
    <div id="pannello-linguette" role="tablist" hidden></div><div id="pannello-corpo"></div><footer id="pannello-piede"></footer></div>`;
  document.body.append(pannello);
  const [titolo, linguette, corpo, piede, chiudiB, indietroB] = ['titolo', 'linguette', 'corpo', 'piede', 'chiudi', 'indietro'].map(i => document.getElementById('pannello-' + i)), sotto = document.getElementById('teatro');
  let voce = null, prima = null, dentro = null;
  const vale = v => typeof v === 'function' ? v() : v;
  function disegna() {
    const c = cartone(vale(voce.tinta)); for (const k in c) pannello.style.setProperty('--' + k, c[k]);
    titolo.textContent = t(vale(voce.titolo)); const chiudi = t({ it: 'Chiudi', en: 'Close' }); chiudiB.setAttribute('aria-label', chiudi); chiudiB.title = chiudi; const elenco = t({ it: 'Torna all’elenco', en: 'Back to the list' }); indietroB.setAttribute('aria-label', elenco); indietroB.title = elenco;
    pannello.dataset.tipo = voce.tipo || ''; corpo.className = ''; corpo.replaceChildren(); piede.replaceChildren(); linguette.replaceChildren(); voce.disegna(corpo, piede, linguette); linguette.hidden = !linguette.children.length; piede.hidden = !piede.children.length;
    scorribile();
  }
  // Un testo che scorre si deve poter scorrere anche da tastiera.
  function scorribile() { if (corpo.scrollHeight > corpo.clientHeight + 1) corpo.tabIndex = 0; else corpo.removeAttribute('tabindex'); }
  function esci() { const f = dentro; dentro = null; pannello.classList.remove('dentro'); f?.(); }
  function nascondi() { if (!voce) return; const v = voce; voce = dentro = null; pannello.classList.remove('dentro'); pannello.hidden = true; if (sotto) sotto.inert = false; (prima?.isConnected ? prima : null)?.focus?.({ preventScroll: true }); prima = null; v.chiuso?.(); }
  const Pannello = {
    get aperto() { return !!voce; }, ridisegna() { if (!voce) return; disegna(); if (!pannello.contains(document.activeElement)) titolo.focus({ preventScroll: true }); },
    // { titolo, tinta, tipo, disegna(corpo, piede, linguette), chiuso() }: titolo e tinta possono essere funzioni.
    apri(v) {
      if (voce) voce.chiuso?.(); else { prima = document.activeElement; if (sotto) sotto.inert = true; if (!history.state?.pannello) try { history.pushState({ pannello: 1 }, ''); } catch { } }
      voce = v; pannello.hidden = false; disegna(); corpo.scrollTop = 0; titolo.focus({ preventScroll: true });
    },
    chiudi() { const passi = history.state?.pannello; nascondi(); if (passi) history.go(-passi); },
    // Un passo dentro, dall'elenco a una scheda: la freccia in alto e il tasto indietro riportano all'elenco e chiamano ritorno().
    get dentro() { return !!dentro; }, entra(ritorno) { dentro = ritorno; pannello.classList.add('dentro'); if (history.state?.pannello === 1) try { history.pushState({ pannello: 2 }, ''); } catch { } },
    // Le linguette in alto: voci { nome, tinta }, quella aperta e che cosa fare quando se ne sceglie un'altra.
    linguette(voci, quale, scegli) {
      const vai = k => { scegli(k); Pannello.ridisegna(); corpo.scrollTop = 0; linguette.children[k].focus({ preventScroll: true }); };
      linguette.append(...voci.map((v, i) => {
        const b = el('button', '', t(v.nome)), c = cartone(v.tinta); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === quale)); b.tabIndex = i === quale ? 0 : -1; b.style.cssText = `--terra:${c.terra};--testo:${c.testo}`;
        b.onclick = () => vai(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); vai((quale + d + voci.length) % voci.length); } }; return b;
      }));
    },
  };
  addEventListener('popstate', () => { if (dentro) esci(); else nascondi(); }); // il tasto indietro torna all'elenco o chiude il pannello, non la pagina
  indietroB.onclick = () => { if (history.state?.pannello === 2) history.back(); else esci(); };
  chiudiB.onclick = Pannello.chiudi; pannello.addEventListener('click', e => { if (e.target === pannello) Pannello.chiudi(); });
  addEventListener('keydown', e => { if (voce && e.key === 'Escape') { e.preventDefault(); Pannello.chiudi(); } });
  Lingua.selettore(document.getElementById('pannello-lingua')); Lingua.alCambio(Pannello.ridisegna);

  // Un capitolo di una spiegazione: titolo, paragrafi ed eventuale elenco. Con spezza le voci «nome: testo» hanno il nome in evidenza.
  function capitolo(c, scatola = el('section'), spezza) {
    if (c.titolo && scatola.tagName === 'SECTION') scatola.append(el('h3', '', t(c.titolo))); if (c.testo) scatola.append(...t(c.testo).split('\n\n').map(p => el('p', '', p)));
    const elenco = voci(c).map(([n, s]) => { const q = spezza && !n ? s.indexOf(': ') : 0; return q > 0 ? [s.slice(0, q), s[q + 2].toUpperCase() + s.slice(q + 3)] : [n, s]; }); if (elenco.length) { const ul = el('ul'); ul.append(...elenco.map(([n, s]) => { const li = el('li'); if (n) li.append(el('strong', '', n)); if (s) li.append(el('span', '', s)); return li; })); scatola.append(ul); } return scatola;
  }
  // Una figura nella luce ad anelli: testata delle schede, riquadri grandi. figura: { q: [x, y, largo, alto], pezzi, colori, sole }; si adatta da sola allo spazio che trova.
  const figurina = ({ q, pezzi }, c) => `<svg viewBox="${q.join(' ')}" aria-hidden="true">${pezzi.map(p => Palco.foglio(p, c)).join('')}</svg>`;
  function fascia(tinta, figura) {
    const f = el('span', 'fascia'), c = figura.colori ? figura.colori.map(rgb) : tavola(tinta), [x, y, w, h] = figura.q, [sx, sy] = figura.sole || [x + w / 2, y + h / 2]; f.innerHTML = '<canvas></canvas>' + figurina(figura, c); const cielo = f.firstChild;
    new ResizeObserver(() => {
      const W = f.offsetWidth, H = f.offsetHeight, d = Math.min(devicePixelRatio || 1, 2), k = Math.min(W / w, H / h); if (!W || !H) return; cielo.width = W * d; cielo.height = H * d; const g = cielo.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0);
      Palco.anelli(g, W, H, W / 2 + (sx - x - w / 2) * k, H / 2 + (sy - y - h / 2) * k, .2 * H / Math.hypot(W, H), q => Palco.sfuma(c, q), { n: 9, scala: .6 });
    }).observe(f); return f;
  }

  // ---- Disegnare la scena fuori dallo schermo ----
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const immagine = src => new Promise((si, no) => { const i = new Image(); i.onload = () => si(i); i.onerror = () => no(new Error('immagine non leggibile')); i.src = src; });
  const daSvg = s => immagine('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s));
  // Un palco intero ma invisibile: stessa luce e stessi fogli di quello vero, alla misura voluta.
  async function scenaSu(g, scena, tinta, w, h, regione) {
    const cielo = tela(1, 1), svg = document.createElementNS(N, 'svg'), p = Palco.Palco({ cielo, svg });
    p.colori = tavola(scena.cielo || tinta); p.misura(w, h, regione); p.monta(scena); await p.luce({ sole: scena.sole }, 1); p.passo(0, 0);
    // I fogli al loro posto: senza la spinta dell'entrata e senza il tremolio.
    for (const f of [...svg.children]) if (f.style.display === 'none') f.remove(); for (const f of svg.children) if (f.tagName === 'g') f.removeAttribute('transform'); for (const f of svg.querySelectorAll('[style]')) f.removeAttribute('style');
    svg.setAttribute('xmlns', N); svg.setAttribute('width', w); svg.setAttribute('height', h);
    g.drawImage(cielo, 0, 0, w, h); g.drawImage(await daSvg(new XMLSerializer().serializeToString(svg)), 0, 0, w, h);
    return hex(p.colori[5]);
  }
  // La scena in piccolo, senza parole, per il profilo.
  async function miniatura(scena, tinta) {
    const c = tela(480, 600); await scenaSu(c.getContext('2d'), scena, tinta, 480, 600, { x: 0, y: 24, w: 480, h: 540 });
    let q = .82, s; do { s = c.toDataURL('image/jpeg', q); q -= .1; } while (s.length * .75 > 88000 && q > .3); return s;
  }

  // ---- Parole sulla tela ----
  const carattere = px => `${px}px Federo, Georgia, serif`;
  function righe(g, testo, largo) { const q = []; let r = ''; for (const p of testo.split(' ')) { const s = r ? r + ' ' + p : p; if (r && g.measureText(s).width > largo) { q.push(r); r = p; } else r = s; } return r ? [...q, r] : q; }
  // Stesso numero di righe, ma lunghe più o meno uguali.
  function pari(g, testo, largo) { const n = righe(g, testo, largo).length; let a = largo * .3, b = largo; while (b - a > 6) { const m = (a + b) / 2; righe(g, testo, m).length > n ? a = m : b = m; } return righe(g, testo, b); }
  // Il nome: più grande possibile su una riga, altrimenti su due.
  function adatta(g, nome, largo, max, min) {
    for (let s = max; s >= min; s -= 2) { g.font = carattere(s); if (g.measureText(nome).width <= largo) return { s, r: [nome] }; }
    for (let s = Math.round(max * .74); s > 20; s -= 2) { g.font = carattere(s); const r = pari(g, nome, largo); if (r.length <= 2 && r.every(x => g.measureText(x).width <= largo)) return { s, r }; }
    return { s: 20, r: [nome] };
  }
  const scrivi = (g, testo, x, y, px, colore, lato = 'center') => { g.font = carattere(px); g.fillStyle = colore; g.textAlign = lato; g.textBaseline = 'alphabetic'; g.fillText(testo, x, y); };
  const pronto = () => document.fonts?.load(carattere(80), 'Aà').catch(() => { });

  // ---- Cornice: un passe-partout tagliato a mano e la mantovana del teatro ----
  function bordo(x, y, w, h, seme, sbalzo = 5) {
    const r = caso(seme), p = new Path2D(), passo = 90, q = []; const o = () => (r() - .5) * 2 * sbalzo;
    for (let i = 0; i < w; i += passo) q.push([x + i, y + o()]); for (let i = 0; i < h; i += passo) q.push([x + w + o(), y + i]); for (let i = w; i > 0; i -= passo) q.push([x + i, y + h + o()]); for (let i = h; i > 0; i -= passo) q.push([x + o(), y + i]);
    q.forEach(([a, b], i) => p[i ? 'lineTo' : 'moveTo'](a, b)); p.closePath(); return p;
  }
  function cornice(g, spessa = 34) {
    const { width: l, height: a } = g.canvas, f = new Path2D(); f.rect(-60, -60, l + 120, a + 120); f.addPath(bordo(spessa, spessa, l - spessa * 2, a - spessa * 2, 12)); g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = SCURO; g.fill(f, 'evenodd'); g.restore();
  }
  async function mantovana(g, alta) { const L = g.canvas.width; const d = document.createElement('div'); d.innerHTML = Sipario.svg(caso); const m = d.querySelector('.mantovana'); m.setAttribute('xmlns', N); m.setAttribute('width', L); m.setAttribute('height', alta); g.drawImage(await daSvg(new XMLSerializer().serializeToString(m)), 0, 0, L, alta); }
  function firma(g, y) { scrivi(g, 'Wizard Quiz', 84, y, 42, CREMA, 'left'); scrivi(g, INDIRIZZO, g.canvas.width - 84, y, 31, CREMA, 'right'); }
  const inPng = c => new Promise((si, no) => c.toBlob(b => b ? si({ blob: b, larga: c.width, alta: c.height }) : no(new Error('immagine vuota')), 'image/png'));

  // ---- La spiegazione sulla tela ----
  // Una voce d'elenco è un testo, oppure un nome con la sua descrizione: [nome, testo].
  const voci = c => ((Array.isArray(c.elenco) ? c.elenco : t(c.elenco)) || []).map(x => { const [n, s] = Array.isArray(x) ? x : [x.nome || x.titolo, x.nome || x.titolo ? x.testo : x]; return [n && t(n), s && t(s)]; });
  // I capitoli in colonna, dall'alto y. Senza disegna misura soltanto; aria allarga gli stacchi tra i capitoli. Restituisce dove finisce.
  function capitoli(g, lista, x, y, largo, disegna = true, aria = 0) {
    const scrive = (testo, px, passo, sx, w, colore) => { g.font = carattere(px); for (const r of righe(g, testo, w)) { y += passo; if (disegna) scrivi(g, r, sx, y, px, colore, 'left'); } };
    lista.forEach((c, i) => {
      if (i) y += 34 + aria; if (c.titolo) { scrive(t(c.titolo), 45, 52, x, largo, '#8b2a40'); y += 5; }
      if (c.testo) t(c.testo).split('\n\n').forEach((p, k) => { if (k) y += 16; scrive(p, 34, 45, x, largo, '#2a0b1c'); });
      for (const [n, s] of voci(c)) { y += 13; const cima = y + 13; if (n) scrive(n, 36, 45, x + 26, largo - 26, '#8b2a40'); if (s) scrive(s, 34, 43, x + 26, largo - 26, '#2a0b1c'); if (disegna) { g.fillStyle = '#a5533f'; g.fillRect(x, cima, 5, y - cima + 9); } }
    });
    return y;
  }
  // Un foglio di pergamena con i capitoli scritti sopra. Restituisce dove finisce il foglio.
  const MARGINE = 40;
  function pergamena(g, lista, x, y, largo, seme, disegna = true, aria = 0) {
    const fine = capitoli(g, lista, x + MARGINE, y + 26, largo - MARGINE * 2, false, aria) + 44; if (!disegna) return fine;
    g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 16; g.shadowOffsetY = 8; g.fillStyle = '#fff1d9'; g.fill(bordo(x, y, largo, fine - y, seme, 4)); g.restore(); capitoli(g, lista, x + MARGINE, y + 26, largo - MARGINE * 2, true, aria); return fine;
  }

  // Il quadretto di un risultato: { sopra, nome, frase, scena, tinta, terreno }.
  async function quadretto(v) {
    await pronto(); const c = tela(L, A), g = c.getContext('2d'), colori = tavola(v.tinta), luce = chiara(colori), fine = 872;
    const scuro = await scenaSu(g, v.scena, v.tinta, L, A, { x: 46, y: 104, w: L - 92, h: fine - 104 });
    // Sotto la scena il terreno prosegue, liscio, e porta le parole.
    g.fillStyle = v.terreno || scuro; g.fillRect(0, fine, L, A - fine); await mantovana(g, 104);
    // Nome e frase si stringono insieme finché tutto sta sopra la firma.
    const cima = fine + 14, spazio = A - 142 - cima; let n, f, px, passo, alto;
    for (let s = 1; s > .55; s -= .05) { n = adatta(g, t(v.nome), L - 190, 176 * s, 104 * s); px = Math.round(43 * Math.max(s, .84)); passo = px * 1.27; g.font = carattere(px); f = pari(g, t(v.frase), L - 180); alto = 50 + n.r.length * n.s * .94 + 22 + f.length * passo; if (alto <= spazio) break; }
    intesta(g, v, cima + Math.max(0, (spazio - alto) / 2) + 40, luce, n, f, px, passo); cornice(g); firma(g, A - 72); return inPng(c);
  }
  function intesta(g, v, y, luce, n, f, px, passo) { scrivi(g, t(v.sopra), L / 2, y, 38, CREMA); y += 10; for (const r of n.r) { y += n.s * .94; scrivi(g, r, L / 2, y, n.s, luce); } y += 22; for (const r of f) { y += passo; scrivi(g, r, L / 2, y, px, '#fff'); } return y; }
  // Lo stesso risultato con tutta la spiegazione sotto: la tela si allunga quanto serve. In più: capitoli.
  async function dettagliato(v) {
    await pronto(); const fine = 742, prova = tela(1, 1).getContext('2d'), n = adatta(prova, t(v.nome), L - 190, 150, 92), px = 40, passo = 51; prova.font = carattere(px); const f = pari(prova, t(v.frase), L - 180);
    const foglio = fine + 122 + n.r.length * n.s * .94 + f.length * passo, sotto = pergamena(prova, v.capitoli, 66, foglio, L - 132, 71, false), alta = Math.ceil(sotto + 136), c = tela(L, alta), g = c.getContext('2d');
    const scuro = await scenaSu(g, v.scena, v.tinta, L, fine + 60, { x: 46, y: 104, w: L - 92, h: fine - 104 }); g.fillStyle = v.terreno || scuro; g.fillRect(0, fine, L, alta - fine); await mantovana(g, 104);
    intesta(g, v, fine + 48, chiara(tavola(v.tinta)), n, f, px, passo); pergamena(g, v.capitoli, 66, foglio, L - 132, 71); cornice(g); firma(g, alta - 72); return inPng(c);
  }
  // Una locandina: figura a sinistra, nome e frase a destra.
  const FOTO = 246;
  // Nome e frase alla misura della locandina. stretta: 0 respira, 1 la riempie, 2 la frase non ci sta intera.
  function parole(g, v, w) {
    const largo = w - FOTO - 82, n = adatta(g, v.manca ? t(v.manca) : t(v.nome), largo, v.manca ? 50 : 84, v.manca ? 34 : 52), max = 5 - n.r.length; g.font = carattere(31);
    let f = v.frase ? pari(g, t(v.frase), largo) : []; if (f.length >= max) f = righe(g, t(v.frase), largo); return { n, f: f.slice(0, max), stretta: Math.min(2, Math.max(0, f.length - max + 1)) };
  }
  async function locandina(g, v, x, y, w, h, i) {
    const q = v.manca ? { terra: '#2c0a1b', testo: CREMA, dosso: '#4d1229' } : cartone(v.tinta), taglio = bordo(x, y, w, h, 30 + i, 4);
    g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 16; g.shadowOffsetY = 8; g.fillStyle = q.terra; g.fill(taglio); g.restore(); g.save(); g.clip(taglio);
    if (v.foto) { const m = await immagine(v.foto).catch(() => null); if (m) { const l = FOTO + 20, k = Math.max(l / m.width, h / m.height); g.drawImage(m, (m.width - l / k) / 2, (m.height - h / k) * .62, l / k, h / k, x, y, l, h); } }
    // Il bordo strappato tra figura e parole, su due fogli.
    for (const [o, colore] of [[0, q.dosso], [12, q.terra]]) { const r = caso(50 + i + o); g.fillStyle = colore; g.beginPath(); g.moveTo(x + w + 9, y - 9); for (let k = 0; k <= 8; k++) g.lineTo(x + FOTO + o + (r() - .5) * 18, y - 9 + k * (h + 18) / 8); g.lineTo(x + w + 9, y + h + 9); g.fill(); }
    if (v.manca) { g.globalAlpha = .55; scrivi(g, '?', x + FOTO / 2, y + h / 2 + 62, 180, CREMA); g.globalAlpha = 1; }
    g.restore(); const sx = x + FOTO + 46, { n, f } = parole(g, v, w);
    let Y = y + (h - (34 + 12 + n.r.length * n.s + 14 + f.length * 40)) / 2 + 26; scrivi(g, t(v.sopra), sx, Y, 31, q.testo, 'left'); Y += 10; for (const r of n.r) { Y += n.s * .95; scrivi(g, r, sx, Y, n.s, q.testo, 'left'); } Y += 14; for (const r of f) { Y += 40; scrivi(g, r, sx, Y, 31, q.testo, 'left'); }
  }
  // Il sipario chiuso dietro alle locandine, con il titolo in alto.
  async function fondale(g, intestazione, max, y) {
    const { width: l, height: a } = g.canvas, telo = l / 2 + 20, d = document.createElement('div'); d.innerHTML = Sipario.svg(caso);
    for (const [i, s] of [...d.children].slice(0, 2).entries()) { s.setAttribute('xmlns', N); s.setAttribute('width', telo); s.setAttribute('height', a); g.drawImage(await daSvg(new XMLSerializer().serializeToString(s)), i ? l - telo : 0, 0, telo, a); }
    await mantovana(g, 104); const q = adatta(g, intestazione, l - 200, max, 56); q.r.forEach((r, i) => scrivi(g, r, l / 2, y - (q.r.length - 1) * 26 + i * q.s, q.s, '#ffe9c4'));
  }
  // Il profilo intero: tre locandine appese al sipario. voci: [{ sopra, nome, frase, tinta, foto } | { sopra, manca }].
  async function manifesto(intestazione, voci) {
    await pronto(); const c = tela(L, A), g = c.getContext('2d'), h = 318; await fondale(g, intestazione, 92, 214);
    for (const [i, v] of voci.entries()) await locandina(g, v, 78, 262 + i * (h + 18), L - 156, h, i);
    cornice(g, 26); firma(g, A - 62); return inPng(c);
  }
  // Lo stesso profilo con le spiegazioni: ogni locandina ha sotto la sua pergamena. In più, per ogni voce: capitoli.
  // Con più di un risultato i fogli stanno su due colonne che finiscono alla stessa altezza: chi ha meno testo prende la colonna più larga, e gli ultimi pixel vanno negli stacchi.
  async function manifestone(intestazione, voci) {
    await pronto(); const due = voci.filter(v => v.capitoli).length > 1, w = L - 156, larga = due ? L * 2 - 114 : L, prova = tela(1, 1).getContext('2d'), h = 318, cima = due ? 300 : 262, STACCO = 40;
    const note = new Map(), alto = (i, largo) => { const k = i + ':' + largo; if (!note.has(k)) note.set(k, voci[i].capitoli ? pergamena(prova, voci[i].capitoli, 0, h - 6, largo - 24, 0, false) : h); return note.get(k); };
    const pila = (fila, largo) => fila.reduce((s, i) => s + alto(i, largo), STACCO * (fila.length - 1)); let scelta = null;
    // Tutti i modi di dividere le voci in due colonne (la prima resta in alto a sinistra), con larghezze tra il 38 e il 62 per cento, scartando quelle in cui una frase non entrerebbe nella sua locandina.
    if (due) for (let m = 0; m < 2 ** (voci.length - 1) - 1; m++) for (let q = -15; q <= 15; q++) {
      const file = [[0], []], larghe = [w + q * 15, w - q * 15]; for (let i = 1; i < voci.length; i++) file[m >> (i - 1) & 1 ? 0 : 1].push(i);
      const strette = file.flatMap((f, k) => f.map(i => parole(prova, voci[i], larghe[k]).stretta)); if (q && strette.includes(2)) continue;
      const alte = file.map((f, k) => pila(f, larghe[k])), costo = Math.max(...alte) + Math.abs(alte[0] - alte[1]) * 2 + Math.abs(q) * 10 + strette.reduce((a, b) => a + b, 0) * 150; if (!scelta || costo < scelta.costo) scelta = { file, larghe, alte, costo };
    }
    else { const fila = [...voci.keys()].sort((a, b) => !!voci[b].capitoli - !!voci[a].capitoli); scelta = { file: [fila], larghe: [w], alte: [pila(fila, w)] }; }
    const lunga = Math.max(...scelta.alte), alta = Math.ceil(cima + lunga + STACCO + 90), c = tela(larga, alta), g = c.getContext('2d'); await fondale(g, intestazione, due ? 124 : 92, due ? 236 : 214);
    for (const [k, fila] of scelta.file.entries()) {
      const largo = scelta.larghe[k], x = k ? 78 + scelta.larghe[0] + 42 : 78, stacchi = fila.reduce((s, i) => s + Math.max(0, (voci[i].capitoli?.length || 0) - 1), 0), aria = stacchi ? (lunga - scelta.alte[k]) / stacchi : 0; let y = cima;
      for (const i of fila) { const v = voci[i], fine = v.capitoli ? pergamena(g, v.capitoli, x + 12, y + h - 6, largo - 24, 80 + i, true, aria) : y + h; await locandina(g, v, x, y, largo, h, i); y = fine + STACCO; }
    }
    cornice(g, 26); firma(g, alta - 62); return inPng(c);
  }

  // ---- Condividere ----
  // { titolo, tinta, file, testo, semplice, dettagli }: semplice() e dettagli() danno i due PNG tra cui scegliere; si rifanno quando cambia la lingua. testo può essere una funzione.
  const VERSIONI = [{ it: 'Quadretto', en: 'Picture' }, { it: 'Con i dettagli', en: 'With the details' }];
  function condividi({ titolo, tinta, file, testo, semplice, dettagli }) {
    let giro = 0, indirizzo = null, quale = 0; const libera = () => { if (indirizzo) URL.revokeObjectURL(indirizzo); indirizzo = null; };
    Pannello.apri({
      titolo, tinta, tipo: 'condividi', chiuso() { giro++; libera(); },
      async disegna(corpo, piede) {
        Pannello.linguette(VERSIONI.map(nome => ({ nome, tinta })), quale, i => quale = i); const crea = quale ? dettagli : semplice, nome = quale ? file.replace('.png', t({ it: '-dettagli.png', en: '-details.png' })) : file;
        const mio = ++giro, avviso = el('p', 'avviso', t({ it: 'Ritaglio la tua immagine…', en: 'Cutting out your picture…' })); avviso.setAttribute('role', 'status'); corpo.append(avviso);
        let blob, larga, alta; try { ({ blob, larga, alta } = await crea()); } catch { if (mio === giro) avviso.textContent = t({ it: 'L’immagine non è venuta. Chiudi e riprova.', en: 'The picture didn’t come out. Close this and try again.' }); return; }
        if (mio !== giro) return; libera(); indirizzo = URL.createObjectURL(blob);
        const img = el('img', 'quadretto'); img.src = indirizzo; img.width = larga; img.height = alta; img.alt = t(vale(testo)); corpo.replaceChildren(img, avviso); avviso.textContent = '';
        // Un'immagine lunga si guarda a tutta larghezza, scorrendo; i tasti restano in vista.
        corpo.classList.toggle('lungo', !!quale); if (quale) corpo.tabIndex = 0;
        const foglio = new File([blob], nome, { type: 'image/png' }), dati = { files: [foglio], title: 'Wizard Quiz', text: `${t(vale(testo))} https://${INDIRIZZO}/` }, tasti = [];
        if (navigator.canShare?.({ files: [foglio] })) { const b = el('button', 'biglietto', t({ it: 'Condividi', en: 'Share' })); b.onclick = () => navigator.share(dati).catch(() => { }); tasti.push(b); }
        const a = el('a', tasti.length ? 'filo' : 'biglietto', t({ it: 'Scarica', en: 'Download' })); a.href = indirizzo; a.download = nome; tasti.push(a);
        if (window.ClipboardItem && navigator.clipboard?.write) { const b = el('button', 'filo', t({ it: 'Copia', en: 'Copy' })); b.onclick = () => navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => avviso.textContent = t({ it: 'Immagine copiata.', en: 'Picture copied.' }), () => avviso.textContent = t({ it: 'Il browser non permette di copiarla: usa Scarica.', en: 'Your browser won’t let us copy it. Use Download instead.' })); tasti.push(b); }
        tasti.forEach(b => { if (b.tagName === 'BUTTON') b.type = 'button'; }); piede.replaceChildren(...tasti); piede.hidden = false;
      },
    });
  }
  const nomeFile = s => 'wizard-quiz-' + s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.png';

  window.Pannello = Pannello; window.Cartolina = { quadretto, dettagliato, manifesto, manifestone, voci, miniatura, condividi, cartone, nomeFile, el, capitolo, fascia, figurina, tavola };
})();
