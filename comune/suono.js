// Suono generato dal browser: nessun file audio, nessuna melodia presa da altri. Un tappeto lento, un carillon sparso e i rumori della carta.
(function () {
  const CHIAVE = 'teatro-muto', leggi = () => { try { return localStorage.getItem(CHIAVE) === '1'; } catch { return false; } };
  let cx = null, uscita, sala, filtro, tappeto = [], muto = leggi(), prossima = 0, passo = 0, chiaro = .5, zitto = false;
  const hz = n => 220 * Math.pow(2, n / 12); // n semitoni sopra il la3
  // Accordi in re dorico: colore sospeso, mai risolto prima del finale.
  const ACCORDI = [[-19, -7, 0, 3], [-14, -2, 5, 8], [-17, -5, 2, 7], [-12, 0, 3, 10], [-21, -9, -2, 5], [-16, -4, 3, 8]], NOTE = [5, 7, 8, 12, 15, 17, 19, 20, 24, 27];
  const FINALI = { G: [-19, -7, -3, 0, 5], R: [-14, -2, 2, 5, 12], H: [-16, -4, 0, 3, 8], S: [-21, -9, -6, -2, 6], bacchetta: [-17, -5, 2, 7, 10], patronus: [-14, -2, 3, 7, 14] };

  function avvia() {
    if (cx) { cx.resume?.(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; cx = new AC();
    uscita = cx.createGain(); uscita.gain.value = muto ? 0 : .8; const freno = cx.createDynamicsCompressor(); uscita.connect(freno).connect(cx.destination);
    // Riverbero: rumore che si spegne in tre secondi.
    sala = cx.createConvolver(); const l = cx.sampleRate * 3, b = cx.createBuffer(2, l, cx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < l; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / l, 2.8); } sala.buffer = b; const eco = cx.createGain(); eco.gain.value = .5; sala.connect(eco).connect(uscita);
    filtro = cx.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = 420; filtro.Q.value = .6; filtro.connect(uscita); filtro.connect(sala);
    tappeto = [0, 1, 2, 3].map(i => { const v = cx.createGain(); v.gain.value = 0; v.connect(filtro); const o = [-4, 5].map(c => { const q = cx.createOscillator(); q.type = i ? 'triangle' : 'sine'; q.detune.value = c; q.frequency.value = hz(ACCORDI[0][i]); q.connect(v); q.start(); return q; }); v.gain.linearRampToValueAtTime([.1, .055, .04, .03][i], cx.currentTime + 5); return { v, o }; });
    prossima = cx.currentTime + 2.5; setInterval(carillon, 180);
  }
  // Una lamella di carillon: fondamentale più due armoniche stonate che si spengono in fretta.
  function lamella(n, quando, forza = .07, coda = 2.2) { [[1, 1, 1], [2.76, .32, .4], [5.4, .12, .18]].forEach(([m, f, k]) => { const o = cx.createOscillator(), g = cx.createGain(); o.frequency.value = hz(n) * m; g.gain.setValueAtTime(0, quando); g.gain.linearRampToValueAtTime(forza * f, quando + .006); g.gain.exponentialRampToValueAtTime(.0001, quando + coda * k); o.connect(g); g.connect(uscita); g.connect(sala); o.start(quando); o.stop(quando + coda * k + .05); }); }
  function fruscio(quando, durata, da, a, forza, q = .8) { const l = Math.ceil(cx.sampleRate * durata), b = cx.createBuffer(1, l, cx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < l; i++) d[i] = (Math.random() * 2 - 1) * (.55 + .45 * Math.sin(i * .004 + Math.sin(i * .0011) * 4)); const s = cx.createBufferSource(), f = cx.createBiquadFilter(), g = cx.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(da, quando); f.frequency.exponentialRampToValueAtTime(a, quando + durata); g.gain.setValueAtTime(0, quando); g.gain.linearRampToValueAtTime(forza, quando + durata * .25); g.gain.linearRampToValueAtTime(0, quando + durata); s.connect(f).connect(g); g.connect(uscita); g.connect(sala); s.start(quando); }
  function tonfo(quando, forza = .5, da = 74) { const o = cx.createOscillator(), g = cx.createGain(); o.frequency.setValueAtTime(da, quando); o.frequency.exponentialRampToValueAtTime(34, quando + .3); g.gain.setValueAtTime(forza, quando); g.gain.exponentialRampToValueAtTime(.001, quando + .5); o.connect(g); g.connect(uscita); g.connect(sala); o.start(quando); o.stop(quando + .55); }
  function carillon() { if (zitto || muto || document.hidden || cx.currentTime < prossima) return; const t = cx.currentTime + .05, a = ACCORDI[passo % ACCORDI.length], base = NOTE.filter(n => a.some(x => [0, 7, 3, 5].includes((((n - x) % 12) + 12) % 12))); const n = base[Math.floor(Math.random() * base.length)] ?? 12; lamella(n, t, .045 + Math.random() * .025); if (Math.random() < .35) lamella(n + (Math.random() < .5 ? 7 : -5), t + .24, .03); prossima = t + .9 + Math.random() * 2.6; }
  const intona = (a, tempo) => tappeto.forEach((p, i) => p.o.forEach(o => o.frequency.setTargetAtTime(hz(a[i]), cx.currentTime, tempo)));
  const vivo = f => (...a) => { if (cx && !muto) f(cx.currentTime + .01, ...a); };

  window.Suono = {
    avvia, get muto() { return muto; },
    muta(v) { muto = v; try { localStorage.setItem(CHIAVE, v ? '1' : '0'); } catch { } if (cx) uscita.gain.setTargetAtTime(v ? 0 : .8, cx.currentTime, .08); else if (!v) avvia(); },
    passa: vivo((t, i) => lamella(12 + [0, 3, 5, 7, 10, 12, 15][i % 7], t, .014, .5)),
    // Ogni scelta cambia accordo; una tavolozza chiara apre il filtro, una scura lo chiude.
    scelta: vivo((t, i, luce) => { passo++; chiaro = luce; const a = ACCORDI[(passo + i) % ACCORDI.length]; passo = ACCORDI.indexOf(a); intona(a, .9); filtro.frequency.setTargetAtTime(240 + luce * 900, t, 1.2); a.slice(1).concat(a[1] + 24).forEach((n, k) => lamella(n + 12, t + k * .085, .06, 2.6)); }),
    fogli: vivo(t => { for (let i = 0; i < 4; i++) fruscio(t + i * .075, .22, 1500 + i * 500, 3600, .05); }),
    sipario: vivo(t => { fruscio(t, 1.9, 300, 900, .2, .5); for (let i = 0; i < 9; i++) lamella(30 + (i % 3), t + .1 + i * .13, .006, .3); }),
    parola: vivo(t => { fruscio(t, .3, 190, 140, .16, 3); }),
    buio: vivo(t => { zitto = true; tappeto.forEach(p => p.v.gain.setTargetAtTime(0, t, .5)); for (let i = 0; i < 3; i++) { tonfo(t + .5 + i * .95, .5); tonfo(t + .72 + i * .95, .3, 62); } }),
    rivela: vivo((t, casa) => { const a = FINALI[casa]; intona(a, .02); filtro.frequency.cancelScheduledValues(t); filtro.frequency.setValueAtTime(180, t); filtro.frequency.linearRampToValueAtTime(2200, t + 3.2); filtro.frequency.linearRampToValueAtTime(700, t + 11); tappeto.forEach((p, i) => { p.v.gain.cancelScheduledValues(t); p.v.gain.setValueAtTime(0, t); p.v.gain.linearRampToValueAtTime([.24, .14, .11, .09][i], t + 2.4); p.v.gain.linearRampToValueAtTime([.1, .055, .04, .03][i], t + 11); }); tonfo(t, .9, 90); fruscio(t, 3, 200, 5000, .1, .5); [...a.slice(1), ...a.slice(1).map(n => n + 12), a[1] + 24, a[2] + 24].forEach((n, k) => lamella(n + 12, t + .7 + k * .14, .08, 3.4)); setTimeout(() => zitto = false, 5000); }),
    riposo() { zitto = false; if (cx) tappeto.forEach((p, i) => p.v.gain.setTargetAtTime([.1, .055, .04, .03][i], cx.currentTime, 1)); },
  };
})();
