// Dati e utilità condivise dalle tre direzioni. Script classico: funziona anche aprendo il file con un doppio clic.
(function () {
  // Pesi in ordine G, R, H, S: gli stessi di cappello/data/weights.json.
  // "c" è la tavolozza che la risposta porta nel mondo: [fondo, 1, 2, 3, 4, scuro].
  const DOMANDE = [
    { id: 'dawn-dusk', testo: 'Quale ora ti somiglia di più?', risposte: [
      { k: 'alba', t: 'L’alba', p: [100, 100, 0, 0], c: ['#f0876b', '#ffd27a', '#fff3e6', '#c23a5b', '#35507a', '#4a1833'] },
      { k: 'tramonto', t: 'Il tramonto', p: [0, 0, 100, 100], c: ['#46246b', '#ff9b54', '#e2497a', '#f6e3f0', '#1d5b86', '#180b30'] } ] },
    { id: 'goblets', testo: 'Quattro calici ti aspettano sul tavolo. Da quale bevi?', risposte: [
      { k: 'argento', t: 'Quello d’argento, che frizza e scintilla', p: [0, 100, 0, 0], c: ['#9fb9ca', '#f7fafc', '#2f5d8a', '#d3dfe6', '#7a4fae', '#122436'] },
      { k: 'viola', t: 'Quello viola, denso, che sa di dolce', p: [0, 0, 100, 0], c: ['#6a2360', '#f0c27b', '#d4699b', '#f9e9ef', '#8a4522', '#27091f'] },
      { k: 'oro', t: 'Quello d’oro, così vivo che abbaglia', p: [100, 0, 0, 0], c: ['#f0a81c', '#fff0b8', '#d9481c', '#8c2f12', '#1f6a6b', '#3b1607'] },
      { k: 'nero', t: 'Quello nero, dal fumo pieno di visioni', p: [0, 0, 0, 100], c: ['#10211d', '#35a384', '#c7d8cf', '#5b3585', '#a9b52f', '#070d0b'] } ] },
    { id: 'road', testo: 'Davanti a te si aprono quattro strade. Quale ti chiama?', risposte: [
      { k: 'viale', t: 'Il viale erboso, pieno di sole', p: [0, 0, 100, 0], c: ['#5fa045', '#f1e45c', '#f6f4dc', '#2d6b3c', '#f0a63a', '#123019'] },
      { k: 'vicolo', t: 'Il vicolo stretto, con le lanterne accese', p: [0, 0, 0, 100], c: ['#232c47', '#f2a93b', '#66779c', '#c8452e', '#e9e2d0', '#0b0e17'] },
      { k: 'bosco', t: 'Il sentiero che si perde nel bosco', p: [100, 0, 0, 0], c: ['#1f553a', '#e0752f', '#9cbd40', '#e7dfb8', '#7b3420', '#0b1f16'] },
      { k: 'pietra', t: 'L’acciottolato fra i palazzi antichi', p: [0, 100, 0, 0], c: ['#7387a0', '#efe3c2', '#c25a34', '#d8dde3', '#3a4a63', '#182031'] } ] },
    { id: 'cheat', testo: 'Un compagno ti ha battuto barando, e il professore chiede a te. Che fai?', risposte: [
      { k: 'tacere', t: 'Dico che non ne so nulla, e spero che lo capisca da solo', p: [0, 0, 100, 0], c: ['#d98a3d', '#ffe3a8', '#7a3f1d', '#f7efe0', '#4f7f6a', '#36180a'] },
      { k: 'chiedere', t: 'Lo mando dal mio compagno. Se lui mente, parlerò io', p: [100, 0, 0, 0], c: ['#b8283a', '#ffb347', '#f8e3d4', '#6b1230', '#22506b', '#2e0714'] },
      { k: 'verita', t: 'Dico la verità: chi bara va scoperto', p: [0, 100, 0, 0], c: ['#2b62ad', '#f3f0e4', '#e39a3b', '#8fc3e6', '#1b2f63', '#0a1838'] },
      { k: 'prima', t: 'Non avrei aspettato: lo avrei detto prima dell’esame', p: [0, 0, 0, 100], c: ['#125a50', '#b9e0c4', '#d9c65a', '#3f2a5e', '#0c332f', '#061a18'] } ] },
  ];
  const INIZIO = ['#0f3f5e', '#f2b134', '#e8502e', '#f4f1ec', '#1f8a80', '#0a1a2b'];

  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const lum = c => { const f = v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const contrasto = (a, b) => { const x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const testoSu = (fondo, chiaro = '#ffffff', scuro = '#14080f') => contrasto(fondo, chiaro) >= contrasto(fondo, scuro) ? chiaro : scuro;
  const misto = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');

  function caso(seme) { return function () { seme |= 0; seme = seme + 0x6D2B79F5 | 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // Piccolo motore di interpolazioni: un solo orologio per pagina, fermo quando la scheda è nascosta.
  const attive = new Set();
  const E = {
    esce: t => 1 - Math.pow(1 - t, 4), entra: t => t * t * t,
    va: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lin: t => t,
  };
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)');
  function anima(da, a, ms, passo, { ritardo = 0, curva = E.esce } = {}) {
    if (ridotto.matches) { ms = Math.min(ms, 1); ritardo = Math.min(ritardo, 150); }
    return new Promise(fine => attive.add({ da, a, ms, passo, curva, t: -ritardo, fine }));
  }
  function avanza(dt) {
    for (const x of [...attive]) {
      x.t += dt; if (x.t < 0) continue;
      const k = Math.min(1, x.t / x.ms); x.passo(x.da + (x.a - x.da) * x.curva(k));
      if (k === 1) { attive.delete(x); x.fine(); }
    }
  }
  function ciclo(disegna) {
    let prima = performance.now();
    const giro = ora => { const dt = Math.min(50, ora - prima); prima = ora; avanza(dt); disegna(ora / 1000, dt / 1000); requestAnimationFrame(giro); };
    requestAnimationFrame(giro); // il browser sospende da solo requestAnimationFrame a scheda nascosta
  }

  // Tasti 1-4 e frecce, oltre a Tab e Invio nativi.
  function tasti(contenitore) {
    addEventListener('keydown', e => {
      const b = [...contenitore.querySelectorAll('button:not(:disabled)')]; if (!b.length || e.metaKey || e.ctrlKey || e.altKey) return;
      const n = +e.key; if (n >= 1 && n <= b.length) { b[n - 1].click(); return; }
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
      const i = b.indexOf(document.activeElement); b[(i + d + b.length) % b.length].focus(); e.preventDefault();
    });
  }
  const daHash = () => Math.max(0, Math.min(DOMANDE.length - 1, (parseInt(location.hash.slice(1)) || 1) - 1));

  window.Comune = { DOMANDE, INIZIO, rgb, hex, misto, testoSu, contrasto, caso, anima, E, ciclo, ridotto, tasti, daHash, aspetta: ms => anima(0, 1, ms, () => { }) };
})();
