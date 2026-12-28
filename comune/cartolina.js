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
    <header><h2 id="pannello-titolo" tabindex="-1"></h2><button type="button" class="tondino" id="pannello-lingua"></button><button type="button" class="tondino" id="pannello-chiudi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19"/></svg></button></header>
    <div id="pannello-linguette" role="tablist" hidden></div><div id="pannello-corpo"></div><footer id="pannello-piede"></footer></div>`;
  document.body.append(pannello);
  const [titolo, linguette, corpo, piede, chiudiB] = ['titolo', 'linguette', 'corpo', 'piede', 'chiudi'].map(i => document.getElementById('pannello-' + i)), sotto = document.getElementById('teatro');
  let voce = null, prima = null;
  const vale = v => typeof v === 'function' ? v() : v;
  function disegna() {
    const c = cartone(vale(voce.tinta)); for (const k in c) pannello.style.setProperty('--' + k, c[k]);
    titolo.textContent = t(vale(voce.titolo)); const chiudi = t({ it: 'Chiudi', en: 'Close' }); chiudiB.setAttribute('aria-label', chiudi); chiudiB.title = chiudi;
    pannello.dataset.tipo = voce.tipo || ''; corpo.replaceChildren(); piede.replaceChildren(); linguette.replaceChildren(); voce.disegna(corpo, piede, linguette); linguette.hidden = !linguette.children.length; piede.hidden = !piede.children.length;
    // Un testo che scorre si deve poter scorrere anche da tastiera.
    if (corpo.scrollHeight > corpo.clientHeight + 1) corpo.tabIndex = 0; else corpo.removeAttribute('tabindex');
  }
  function nascondi() { if (!voce) return; const v = voce; voce = null; pannello.hidden = true; if (sotto) sotto.inert = false; (prima?.isConnected ? prima : null)?.focus?.({ preventScroll: true }); prima = null; v.chiuso?.(); }
  const Pannello = {
    get aperto() { return !!voce; }, ridisegna() { if (!voce) return; disegna(); if (!pannello.contains(document.activeElement)) titolo.focus({ preventScroll: true }); },
    // { titolo, tinta, tipo, disegna(corpo, piede, linguette), chiuso() }: titolo e tinta possono essere funzioni.
    apri(v) {
      if (voce) voce.chiuso?.(); else { prima = document.activeElement; if (sotto) sotto.inert = true; if (!history.state?.pannello) try { history.pushState({ pannello: 1 }, ''); } catch { } }
      voce = v; pannello.hidden = false; disegna(); corpo.scrollTop = 0; titolo.focus({ preventScroll: true });
    },
    chiudi() { nascondi(); if (history.state?.pannello) history.back(); },
  };
  addEventListener('popstate', nascondi); // il tasto indietro chiude il pannello, non la pagina
  chiudiB.onclick = Pannello.chiudi; pannello.addEventListener('click', e => { if (e.target === pannello) Pannello.chiudi(); });
  addEventListener('keydown', e => { if (voce && e.key === 'Escape') { e.preventDefault(); Pannello.chiudi(); } });
  Lingua.pulsante(document.getElementById('pannello-lingua')); Lingua.alCambio(Pannello.ridisegna);

  // ---- Disegnare la scena fuori dallo schermo ----
  const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const immagine = src => new Promise((si, no) => { const i = new Image(); i.onload = () => si(i); i.onerror = () => no(new Error('immagine non leggibile')); i.src = src; });
  const daSvg = s => immagine('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s));
  // Un palco intero ma invisibile: stessa luce e stessi fogli di quello vero, alla misura voluta.
  async function scenaSu(g, scena, tinta, w, h, regione) {
    const cielo = tela(1, 1), svg = document.createElementNS(N, 'svg'), p = Palco.Palco({ cielo, svg });
    p.colori = tavola(tinta); p.misura(w, h, regione); p.monta(scena); await p.luce({ sole: scena.sole }, 1); p.passo(0, 0);
    // I fogli al loro posto: senza la spinta dell'entrata e senza il tremolio.
    for (const f of svg.children) if (f.tagName === 'g') f.removeAttribute('transform'); for (const f of svg.querySelectorAll('[style]')) f.removeAttribute('style');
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
    const f = new Path2D(); f.rect(-60, -60, L + 120, A + 120); f.addPath(bordo(spessa, spessa, L - spessa * 2, A - spessa * 2, 12)); g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = SCURO; g.fill(f, 'evenodd'); g.restore();
  }
  async function mantovana(g, alta) { const d = document.createElement('div'); d.innerHTML = Sipario.svg(caso); const m = d.querySelector('.mantovana'); m.setAttribute('xmlns', N); m.setAttribute('width', L); m.setAttribute('height', alta); g.drawImage(await daSvg(new XMLSerializer().serializeToString(m)), 0, 0, L, alta); }
  function firma(g, y) { scrivi(g, 'Wizard Quiz', 84, y, 42, CREMA, 'left'); scrivi(g, INDIRIZZO, L - 84, y, 31, CREMA, 'right'); }
  const inPng = c => new Promise((si, no) => c.toBlob(b => b ? si(b) : no(new Error('immagine vuota')), 'image/png'));

  // Il quadretto di un risultato: { sopra, nome, frase, scena, tinta, terreno }.
  async function quadretto(v) {
    await pronto(); const c = tela(L, A), g = c.getContext('2d'), colori = tavola(v.tinta), luce = chiara(colori), fine = 872;
    const scuro = await scenaSu(g, v.scena, v.tinta, L, A, { x: 46, y: 104, w: L - 92, h: fine - 104 });
    // Sotto la scena il terreno prosegue, liscio, e porta le parole.
    g.fillStyle = v.terreno || scuro; g.fillRect(0, fine, L, A - fine); await mantovana(g, 104);
    // Nome e frase si stringono insieme finché tutto sta sopra la firma.
    const cima = fine + 14, spazio = A - 142 - cima; let n, f, px, passo, alto;
    for (let s = 1; s > .55; s -= .05) { n = adatta(g, t(v.nome), L - 190, 176 * s, 104 * s); px = Math.round(43 * Math.max(s, .84)); passo = px * 1.27; g.font = carattere(px); f = pari(g, t(v.frase), L - 180); alto = 50 + n.r.length * n.s * .94 + 22 + f.length * passo; if (alto <= spazio) break; }
    let y = cima + Math.max(0, (spazio - alto) / 2) + 40; scrivi(g, t(v.sopra), L / 2, y, 38, CREMA); y += 10; for (const r of n.r) { y += n.s * .94; scrivi(g, r, L / 2, y, n.s, luce); } y += 22; for (const r of f) { y += passo; scrivi(g, r, L / 2, y, px, '#fff'); }
    cornice(g); firma(g, A - 72); return inPng(c);
  }
  // Il profilo intero: tre locandine appese al sipario. voci: [{ sopra, nome, frase, tinta, foto } | { sopra, manca }].
  async function manifesto(intestazione, voci) {
    await pronto(); const c = tela(L, A), g = c.getContext('2d'), d = document.createElement('div'); d.innerHTML = Sipario.svg(caso);
    for (const [i, s] of [...d.children].slice(0, 2).entries()) { s.setAttribute('xmlns', N); s.setAttribute('width', 560); s.setAttribute('height', A); g.drawImage(await daSvg(new XMLSerializer().serializeToString(s)), i ? L - 560 : 0, 0, 560, A); }
    await mantovana(g, 104); const a = adatta(g, intestazione, L - 200, 92, 56); a.r.forEach((r, i) => scrivi(g, r, L / 2, 214 - (a.r.length - 1) * 26 + i * a.s, a.s, '#ffe9c4'));
    const x = 78, w = L - 156, h = 318, foto = 246;
    for (const [i, v] of voci.entries()) {
      const y = 262 + i * (h + 18), q = v.manca ? { terra: '#2c0a1b', testo: CREMA, dosso: '#4d1229' } : cartone(v.tinta), taglio = bordo(x, y, w, h, 30 + i, 4);
      g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 16; g.shadowOffsetY = 8; g.fillStyle = q.terra; g.fill(taglio); g.restore(); g.save(); g.clip(taglio);
      if (v.foto) { const m = await immagine(v.foto).catch(() => null); if (m) { const l = foto + 20, k = Math.max(l / m.width, h / m.height); g.drawImage(m, (m.width - l / k) / 2, (m.height - h / k) * .62, l / k, h / k, x, y, l, h); } }
      // Il bordo strappato tra figura e parole, su due fogli.
      for (const [o, colore] of [[0, q.dosso], [12, q.terra]]) { const r = caso(50 + i + o); g.fillStyle = colore; g.beginPath(); g.moveTo(x + w + 9, y - 9); for (let k = 0; k <= 8; k++) g.lineTo(x + foto + o + (r() - .5) * 18, y - 9 + k * (h + 18) / 8); g.lineTo(x + w + 9, y + h + 9); g.fill(); }
      if (v.manca) { g.globalAlpha = .55; scrivi(g, '?', x + foto / 2, y + h / 2 + 62, 180, CREMA); g.globalAlpha = 1; }
      g.restore(); const sx = x + foto + 46, largo = w - foto - 82, n = adatta(g, v.manca ? t(v.manca) : t(v.nome), largo, v.manca ? 50 : 84, v.manca ? 34 : 52); g.font = carattere(31); let f = v.frase ? pari(g, t(v.frase), largo) : []; if (f.length > 4 - n.r.length) f = righe(g, t(v.frase), largo).slice(0, 5 - n.r.length);
      let Y = y + (h - (34 + 12 + n.r.length * n.s + 14 + f.length * 40)) / 2 + 26; scrivi(g, t(v.sopra), sx, Y, 31, q.testo, 'left'); Y += 10; for (const r of n.r) { Y += n.s * .95; scrivi(g, r, sx, Y, n.s, q.testo, 'left'); } Y += 14; for (const r of f) { Y += 40; scrivi(g, r, sx, Y, 31, q.testo, 'left'); }
    }
    cornice(g, 26); firma(g, A - 62); return inPng(c);
  }

  // ---- Condividere ----
  // { titolo, tinta, file, testo, crea }: crea() dà il PNG; si rifà quando cambia la lingua. testo può essere una funzione.
  function condividi({ titolo, tinta, file, testo, crea }) {
    let giro = 0, indirizzo = null; const libera = () => { if (indirizzo) URL.revokeObjectURL(indirizzo); indirizzo = null; };
    Pannello.apri({
      titolo, tinta, tipo: 'condividi', chiuso() { giro++; libera(); },
      async disegna(corpo, piede) {
        const mio = ++giro, avviso = el('p', 'avviso', t({ it: 'Ritaglio la carta…', en: 'Cutting the paper…' })); avviso.setAttribute('role', 'status'); corpo.append(avviso);
        let blob; try { blob = await crea(); } catch { if (mio === giro) avviso.textContent = t({ it: 'L’immagine non è riuscita. Chiudi e riprova.', en: 'The picture did not come out. Close this and try again.' }); return; }
        if (mio !== giro) return; libera(); indirizzo = URL.createObjectURL(blob);
        const img = el('img', 'quadretto'); img.src = indirizzo; img.width = L; img.height = A; img.alt = t(vale(testo)); corpo.replaceChildren(img, avviso); avviso.textContent = '';
        const foglio = new File([blob], file, { type: 'image/png' }), dati = { files: [foglio], title: 'Wizard Quiz', text: `${t(vale(testo))} https://${INDIRIZZO}/` }, tasti = [];
        if (navigator.canShare?.({ files: [foglio] })) { const b = el('button', 'biglietto', t({ it: 'Condividi', en: 'Share' })); b.onclick = () => navigator.share(dati).catch(() => { }); tasti.push(b); }
        const a = el('a', tasti.length ? 'filo' : 'biglietto', t({ it: 'Scarica', en: 'Download' })); a.href = indirizzo; a.download = file; tasti.push(a);
        if (window.ClipboardItem && navigator.clipboard?.write) { const b = el('button', 'filo', t({ it: 'Copia', en: 'Copy' })); b.onclick = () => navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => avviso.textContent = t({ it: 'Immagine copiata.', en: 'Picture copied.' }), () => avviso.textContent = t({ it: 'Il browser non lo permette: usa Scarica.', en: 'Your browser won’t allow it: use Download.' })); tasti.push(b); }
        tasti.forEach(b => { if (b.tagName === 'BUTTON') b.type = 'button'; }); piede.replaceChildren(...tasti); piede.hidden = false;
      },
    });
  }
  const nomeFile = s => 'wizard-quiz-' + s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.png';

  window.Pannello = Pannello; window.Cartolina = { quadretto, manifesto, miniatura, condividi, cartone, nomeFile, el };
})();
