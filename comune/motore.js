// Colori, caso ripetibile e un piccolo motore di animazione. Script classici: la pagina si apre anche con un doppio clic.
(function () {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const lum = c => { const f = v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const contrasto = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const misto = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');
  function caso(seme) { return function () { seme |= 0; seme = seme + 0x6D2B79F5 | 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  const E = {
    esce: t => 1 - Math.pow(1 - t, 4), entra: t => t * t * t, lin: t => t,
    va: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  };
  // La parte di t fra a e b, da 0 a 1: è il mattone delle scene che si muovono nel tempo.
  const tra = (t, a, b, curva = E.va) => curva(t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a));
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)'), attive = new Set();
  // Con il movimento ridotto le corse diventano istantanee e restano solo pause brevi.
  function anima(da, a, ms, passo, { ritardo = 0, curva = E.esce } = {}) {
    if (ridotto.matches) { ms = 1; ritardo = 0; }
    return new Promise(fine => attive.add({ da, a, ms, passo, curva, t: -ritardo, fine }));
  }
  const aspetta = ms => new Promise(fine => attive.add({ da: 0, a: 1, ms: ridotto.matches ? Math.min(ms, 900) : ms, passo() { }, curva: E.lin, t: 0, fine }));
  function avanza(dt) { for (const x of [...attive]) { x.t += dt; if (x.t < 0) continue; const k = Math.min(1, x.t / x.ms); x.passo(x.da + (x.a - x.da) * x.curva(k)); if (k === 1) { attive.delete(x); x.fine(); } } }
  function ciclo(disegna) {
    let prima = performance.now();
    const giro = ora => { const dt = Math.min(50, ora - prima); prima = ora; avanza(dt); disegna(ora / 1000, dt / 1000); requestAnimationFrame(giro); };
    requestAnimationFrame(giro); // a scheda nascosta il browser lo sospende da solo
  }
  window.Motore = { rgb, hex, misto, contrasto, caso, anima, aspetta, ciclo, ridotto, tra, E };
})();
