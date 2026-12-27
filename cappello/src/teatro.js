// Regia: introduzione, 28 domande, rivelazione. Il punteggio sta in punteggio.js e non viene mai mostrato.
(function () {
  const { rgb, hex, misto, contrasto, caso, anima, aspetta, ciclo, ridotto, E } = Motore, { DOMANDE, SPECIE, TINTE, CASE } = Dati, { SCENE } = Scene, { icona } = Icone, F = Forbici;
  const $ = i => document.getElementById(i), teatro = $('teatro'), scheda = $('scheda'), domanda = $('domanda'), risposte = $('risposte'), ribalta = $('ribalta'), quinta = $('quinta'), sipario = $('sipario'), proscenio = $('proscenio'), esito = $('esito'), voce = $('voce');
  const ala = matchMedia('(min-aspect-ratio: 6/5)'), basso = matchMedia('(min-aspect-ratio: 6/5) and (max-height: 520px)'), T = Object.fromEntries(Object.entries(TINTE).map(([k, v]) => [k, v.map(rgb)])), perId = Object.fromEntries(DOMANDE.map(d => [d.id, d])), NERO = rgb('#0b0a14'), N = 'http://www.w3.org/2000/svg';
  const palco = Palco.Palco({ cielo: $('cielo'), svg: $('fondali'), aria: $('aria') });
  // Dove si sposta la luce quando una risposta parla del cielo.
  const LUCI = { 'dawn-dusk': [[290, 700, .09], [710, 700, .09]] };

  // ---- Memoria: solo in questo browser ----
  const CHIAVE = 'teatro-del-cappello', stato = { ordine: null, scelte: {}, n: 0 };
  const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch { } }, scorda = () => { try { localStorage.removeItem(CHIAVE); } catch { } };
  function ricorda() { try { const s = JSON.parse(localStorage.getItem(CHIAVE)); if (s?.ordine?.length === 28 && s.ordine.every(id => perId[id]) && s.n > 0 && s.n < 28 && s.ordine.slice(0, s.n).every(id => perId[id].risposte[s.scelte[id]])) return s; } catch { } return null; }

  // ---- Colori ----
  // Ogni scelta lascia la sua tavolozza alla scena seguente; il cartoncino resta quasi nero.
  const atmosfera = c => { const t = [...T[c]]; t[5] = misto(t[5], NERO, .5); return t; };
  const leggibile = (c, su = NERO, min = 7) => [c[1], c[2], c[3]].find(q => contrasto(q, su) >= min) || [1, 1, 1];
  const accendiTitoli = c => document.body.style.setProperty('--luce', hex(leggibile(c)));
  palco.alCambio = scuro => document.body.style.setProperty('--carta', hex(scuro));
  const ultima = () => stato.n ? T_scelta(stato.ordine[stato.n - 1]) : 'inizio', T_scelta = id => perId[id].risposte[stato.scelte[id]].c;
  // Il pulviscolo segue le inclinazioni nascoste; non dice quali sono.
  function umori() { const t = Punteggio.somma(DOMANDE, stato.scelte), m = Math.max(1, ...t); palco.umori = [t[0], t[1], t[2], t[3]].map(v => Math.pow(v / m, 3)); palco.folla = .18 + .82 * stato.n / 28; }

  // ---- Misure ----
  let fase = 'intro', altezza = 0;
  function regione() { const W = teatro.clientWidth, H = teatro.clientHeight; if (fase === 'esito') return { x: 0, y: 0, w: W, h: H - esito.offsetHeight }; return ala.matches ? { x: 0, y: 0, w: W - scheda.offsetWidth, h: H - 30 } : { x: 0, y: 0, w: W, h: H - scheda.offsetHeight }; }
  function disponi(ms = 0) {
    const W = teatro.clientWidth, H = teatro.clientHeight, r = regione(); palco.misura(W, H, r); ribalta.style.cssText = `left:${r.x}px;width:${r.w}px;bottom:${H - r.h - (ala.matches && fase !== 'esito' ? 12 : 3)}px`;
    quinta.hidden = fase === 'esito'; const da = altezza; altezza = ala.matches ? 0 : r.h; if (ala.matches) quinta.style.transform = ''; else anima(ms ? da : altezza, altezza, ms || 1, y => quinta.style.transform = ala.matches ? '' : `translateY(${y}px)`, { curva: E.va });
  }
  let attesa; addEventListener('resize', () => { clearTimeout(attesa); attesa = setTimeout(() => { vesti(); disponi(); veline(); }, 60); });

  // ---- Luci di ribalta ----
  ribalta.replaceChildren(...DOMANDE.map(() => document.createElement('li')));
  function lampade() { [...ribalta.children].forEach((li, i) => { const fatta = i < stato.n; li.classList.toggle('accesa', fatta); li.classList.toggle('ora', i === stato.n && fase === 'gioco'); if (fatta) li.style.setProperty('--c', hex(leggibile(T[T_scelta(stato.ordine[i])], NERO, 5))); }); ribalta.setAttribute('aria-label', `Domanda ${Math.min(28, stato.n + 1)} di 28`); }

  // ---- Finestre ----
  function finestra(v, i) {
    const c = T[v.c], b = document.createElement('button'), testo = c[2]; let terra = misto(c[0], c[5], .3); while (contrasto(terra, testo) < 5.4) terra = misto(terra, c[5], .12);
    b.type = 'button'; b.className = 'finestra'; b._c = c; b._seme = i; b.style.cssText = `--i:${i};--terra:${hex(terra)};--testo:${hex(testo)};--dosso:${hex(misto(terra, c[3], .55))};--ombra:${hex(c[5])};--velina:${hex(misto(c[1], c[2], .4))}`;
    b.innerHTML = `<span class="carta"><canvas></canvas><span class="velo">${icona(v.k)}</span><span class="terra"><span></span></span></span>`; b.querySelector('.terra span').textContent = v.t; b.onclick = v.fai;
    b.onpointerenter = e => { if (e.pointerType === 'mouse') { guarda(i); if (!occupato) Suono.passa(i); } }; b.onfocus = () => b.matches(':focus-visible') && guarda(i); b.onpointerleave = b.onblur = () => guarda(-1); return b;
  }
  // La stessa luce ad anelli della scena, in piccolo, dietro ogni sagoma.
  function veline() {
    for (const b of risposte.children) {
      const q = b.querySelector('canvas'), w = b.offsetWidth, h = b.offsetHeight, v = b.querySelector('.velo'), d = Math.min(devicePixelRatio || 1, 2), X = v.offsetLeft + v.offsetWidth / 2, Y = v.offsetTop + v.offsetHeight / 2; if (!w) continue; q.width = w * d; q.height = h * d; q.style.setProperty('--x', X + 'px'); q.style.setProperty('--y', Y + 'px');
      const g = q.getContext('2d'), raggio = Math.max(v.offsetHeight, 60) / Math.hypot(w, h); g.setTransform(d, 0, 0, d, 0, 0); Palco.anelli(g, w, h, X, Y, .34 * raggio, k => Palco.sfuma(b._c, k), { n: 8, t: b._seme * 2.1, scala: .5 });
    }
  }

  // ---- Percorso ----
  let occupato = true, specie = -1, corrente = null, base = atmosfera('inizio');
  function guarda(i) { if (occupato || fase !== 'gioco') return; const v = specie >= 0 ? specie : i; palco.accendi(v); const l = LUCI[corrente?.id]; if (l) palco.luce({ sole: i < 0 ? SCENE[corrente.id].sole : l[i], colori: i < 0 ? base : atmosfera(corrente.risposte[i].c) }, 800); }
  let veste = ''; const vesti = () => { const n = risposte.children.length; risposte.dataset.n = n; risposte.className = veste || (n > 4 || (n === 4 && basso.matches) ? 'righe' : ''); };
  function riempi(testo, voci, tipo = '') { domanda.textContent = testo; veste = tipo; risposte.replaceChildren(...voci.map(finestra)); vesti(); }
  const alza = () => { scheda.classList.remove('via'); void scheda.offsetWidth; scheda.classList.add('viva'); }, abbassa = () => { scheda.classList.remove('viva'); scheda.classList.add('via'); return aspetta(ridotto.matches ? 60 : 380); };
  function vociDi(d) { return d.id === 'pet' ? SPECIE.map((s, i) => ({ ...s, fai: () => scegliSpecie(i) })) : d.risposte.map((r, i) => ({ ...r, fai: () => scegli(i) })); }

  async function presenta() {
    fase = 'gioco'; corrente = perId[stato.ordine[stato.n]]; specie = -1; const d = corrente, s = SCENE[d.id]; $('indietro').hidden = stato.n === 0;
    riempi(d.testo, vociDi(d), d.id === 'troll' ? 'terne' : ''); disponi(420); veline(); lampade(); palco.monta(s); palco.luce({ sole: s.sole }, 900); Suono.fogli(); alza(); occupato = false; const su = palco.entra(); domanda.focus({ preventScroll: true }); await su;
  }
  async function scegliSpecie(i) {
    if (occupato) return; occupato = true; palco.accendi(i); segna(i); Suono.passa(i * 2); await aspetta(260); await abbassa(); specie = i; const s = SPECIE[i], voci = corrente.risposte.slice(s.da, s.da + 5);
    riempi(s.chiedi, voci.map((r, k) => ({ ...r, fai: () => scegli(s.da + k, k) }))); $('indietro').hidden = false; disponi(320); veline(); alza(); occupato = false; domanda.focus({ preventScroll: true });
  }
  const segna = k => [...risposte.children].forEach((b, j) => { b.disabled = true; b.classList.add(j === k ? 'scelta' : 'spenta'); });
  async function scegli(i, tessera = i) {
    if (occupato) return; const d = corrente, r = d.risposte[i], c = T[r.c]; if (specie < 0) palco.accendi(i); occupato = true; segna(tessera);
    stato.scelte[d.id] = i; stato.n++; salva(); umori(); lampade(); Suono.scelta(tessera, .2126 * c[0][0] + .7152 * c[0][1] + .0722 * c[0][2]);
    base = atmosfera(r.c); accendiTitoli(c); palco.luce({ colori: base, sole: LUCI[d.id]?.[i] }, 1250); await aspetta(720);
    await Promise.all([abbassa(), palco.esce()]); if (stato.n < 28) presenta(); else finale();
  }
  async function indietro() {
    if (occupato || fase !== 'gioco') return; occupato = true; await Promise.all([abbassa(), specie >= 0 ? null : palco.esce()]);
    if (specie < 0) { stato.n--; delete stato.scelte[stato.ordine[stato.n]]; salva(); umori(); base = atmosfera(ultima()); accendiTitoli(base); palco.luce({ colori: base }, 900); presenta(); return; }
    specie = -1; palco.accendi(-1); $('indietro').hidden = stato.n === 0; riempi(corrente.testo, vociDi(corrente)); disponi(320); veline(); alza(); occupato = false; domanda.focus({ preventScroll: true });
  }

  // ---- Sipario ----
  const PIEGHE = ['#2c0a1b', '#4d1229', '#6d1b35', '#8b2a40'];
  function telo(lato) {
    const r = caso(lato === 'sx' ? 4 : 11), n = 8; let d = `<rect width="520" height="1000" fill="${PIEGHE[1]}"/>`;
    for (let i = 0; i < n; i++) { const x = i * 65 + r() * 10, w = 52 + r() * 16; [[0, w, PIEGHE[0]], [9, w - 12, PIEGHE[2]], [19, w - 34, PIEGHE[3]]].forEach(([o, l, c], k) => { const a = x + o, b = a + l, q = 6 + r() * 9; d += `<path fill="${c}" d="M${a} 0C${a + q} 260 ${a - q} 520 ${a - q * .4} 1000H${b + q * .7}C${b + q} 640 ${b - q} 300 ${b - k * 3} 0Z"/>`; }); }
    return `<svg class="${lato}" viewBox="0 0 520 1000" preserveAspectRatio="none">${d}</svg>`;
  }
  sipario.innerHTML = telo('sx') + telo('dx') + `<svg class="mantovana" viewBox="0 0 1000 100" preserveAspectRatio="none">${[[PIEGHE[0], 100, 9, 0], [PIEGHE[2], 84, 9, 0], [PIEGHE[3], 62, 9, 0]].map(([c, h, n]) => `<path fill="${c}" d="M0 0H1000V${h * .5}${Array.from({ length: n }, () => `q${-500 / n} ${h * .95} ${-1000 / n} 0`).join('')}Z"/>`).join('')}</svg>`;
  const [teloSx, teloDx, mantovana] = sipario.children;
  let aperto = 0; function posaTelo(k) { aperto = k; sipario.hidden = k >= 1; teloSx.style.transform = `translateX(${-k * 8}%) scaleX(${1 - .96 * k})`; teloDx.style.transform = `translateX(${k * 8}%) scaleX(${1 - .96 * k})`; mantovana.style.transform = `translateY(${-k * 110}%)`; }
  const muoviTelo = (a, ms) => { Suono.sipario(); return anima(aperto, a, ms, posaTelo, { curva: E.va }); };

  // ---- Proscenio: il Cappello, lo sgabello, il ragazzo ----
  const OMBRA = '#14060f', CREMA = '#ffe6bd', palchetto = $('ribaltina');
  palchetto.innerHTML = `<g id="faro"><circle cx="300" cy="330" r="286" fill="${CREMA}" opacity=".13"/><circle cx="300" cy="330" r="246" fill="${CREMA}" opacity=".2"/><circle cx="300" cy="330" r="206" fill="#ffd68a"/><circle cx="300" cy="330" r="172" fill="#fff3d6"/></g>
    <path fill="${OMBRA}" d="M-3000 594Q-1200 586 0 593T600 592T3600 594V900H-3000Z"/><path id="sgabello" fill="${OMBRA}" transform="translate(300 598) scale(2)" d="M-30 0l8-52h44l8 52h-8l-5-32h-34l-5 32zM-32-61h64v10h-64z"/>
    <path id="allievo" fill="${OMBRA}" transform="translate(300 598) scale(2)" d="${F.seduto(0, 0, 1).d}"/>
    <g id="cappello"><g id="dondolo"><path fill="${OMBRA}" d="${F.CAPPELLO}"/><path fill="none" stroke="#8b2a40" stroke-width="2.500" stroke-linecap="round" d="${F.PIEGHE}"/><path id="occhi" fill="#ffd68a" d="${F.OCCHI}"/><path id="bocca" fill="#ffd68a" d="${F.BOCCA}"/></g></g>`;
  const cappello = { x: 300, y: 474, s: 1.72, parla: 0, apre: .5 }, faro = $('faro'); $('allievo').style.display = 'none';
  const luceFaro = k => faro.setAttribute('transform', `translate(300 330) scale(${Math.max(.001, k)}) translate(-300 -330)`);
  function animaCappello(ora) {
    const p = cappello, bersaglio = p.parla > ora ? .45 + .75 * Math.abs(Math.sin(ora * 9.500) * Math.sin(ora * 4.300 + 1)) : .42; p.apre += (bersaglio - p.apre) * .35; const batte = ridotto.matches ? 1 : (ora % 4.700) > .14 ? 1 : .1, d = ridotto.matches ? 0 : Math.sin(ora * .9) * 1.500 + (p.parla > ora ? Math.sin(ora * 6) * 1.100 : 0);
    $('cappello').setAttribute('transform', `translate(${p.x} ${p.y}) scale(${p.s})`); $('dondolo').setAttribute('transform', `rotate(${d.toFixed(2)})`); $('bocca').setAttribute('transform', `translate(0 -30) scale(1 ${p.apre.toFixed(2)}) translate(0 30)`); $('occhi').setAttribute('transform', `translate(0 -72) scale(1 ${batte}) translate(0 72)`);
  }
  let adesso = 0, salta = null; const pausa = ms => Promise.race([aspetta(ms), new Promise(r => salta = r)]); proscenio.addEventListener('click', () => salta?.());
  async function dice(testo) { voce.textContent = testo; voce.classList.add('detta'); Suono.parola(); cappello.parla = adesso + Math.min(2.200, testo.length * .045); await pausa(1100 + testo.length * 46); voce.classList.remove('detta'); await aspetta(420); }

  // ---- Inizio e fine ----
  function inizio() {
    fase = 'intro'; const s = ricorda(); $('alza').textContent = s ? `Riprendi dalla domanda ${s.n + 1}` : 'Alza il sipario'; $('dacapo').hidden = !s; proscenio.className = ''; proscenio.hidden = false; esito.hidden = true; esito.classList.remove('svelato'); $('indietro').hidden = true; scheda.style.visibility = 'hidden'; posaTelo(0); luceFaro(1); Object.assign(cappello, { y: 474, s: 1.72, parla: 0 }); $('allievo').style.display = 'none'; ribalta.style.opacity = 0;
    palco.buio = 0; palco.colori = atmosfera('inizio'); palco.monta(SCENE['dawn-dusk']); base = palco.colori; accendiTitoli(base); $('alza').focus({ preventScroll: true });
    $('alza').onclick = () => apri(s); $('dacapo').onclick = () => apri(null);
  }
  async function apri(ripresa) {
    if (occupato === 'apro') return; occupato = 'apro'; Suono.avvia(); if (Suono.muto) Suono.muta(true); if (ripresa) Object.assign(stato, ripresa); else { scorda(); Object.assign(stato, { ordine: Punteggio.mescola(DOMANDE), scelte: {}, n: 0 }); }
    cappello.parla = adesso + 1; Suono.parola(); base = atmosfera(ultima()); palco.colori = base; accendiTitoli(base); umori(); await anima(1, 0, 520, luceFaro, { curva: E.entra }); proscenio.hidden = true; scheda.style.visibility = ''; ribalta.style.opacity = 1;
    const su = presenta(); await muoviTelo(1, 1500); await su;
  }
  async function finale() {
    fase = 'finale'; occupato = true; $('indietro').hidden = true; const { casa, pari } = Punteggio.esito(DOMANDE, stato.scelte); await muoviTelo(0, 1300);
    scheda.style.visibility = 'hidden'; proscenio.className = 'dialogo'; proscenio.hidden = false; $('allievo').style.display = ''; Object.assign(cappello, { y: -260, s: .68 }); luceFaro(.001); await anima(0, 1, 700, luceFaro); await anima(-260, 329, 1700, y => cappello.y = y, { curva: E.va }); Suono.passa(2);
    for (const riga of ['Ventotto risposte.\nLe ho ascoltate tutte.', 'Da sola, nessuna\ndice chi sei.', pari ? 'Due ombre si assomigliano…\nma una si è mossa per prima.' : 'Insieme, però,\nfanno un’ombra.', 'Spegnete le luci.']) await dice(riga);
    // Buio in sala: si spengono le luci di ribalta, poi il faro.
    Suono.buio(); const li = [...ribalta.children]; li.forEach((l, i) => setTimeout(() => l.classList.remove('accesa'), ridotto.matches ? 0 : Math.abs(i - 13.500) * 42)); await anima(1, 0, 900, luceFaro, { curva: E.entra }); proscenio.hidden = true; await anima(1, 0, 500, k => sipario.style.filter = `brightness(${k})`, { curva: E.lin });
    // A sipario buio si monta l'ombra; poi una lanterna si accende ai piedi del ragazzo.
    fase = 'esito'; const c = CASE[casa]; esito.hidden = false; $('casa').setAttribute('aria-label', c.nome); $('casa').innerHTML = [...c.nome].map((l, i) => `<span aria-hidden="true"><i style="--i:${i}">${l}</i></span>`).join(''); $('frase').textContent = c.frase;
    palco.colori = T.buio; palco.buio = 1; disponi(); palco.monta(SCENE['ombra-' + casa]); palco.luce({ sole: SCENE['ombra-' + casa].sole }, 1); await aspetta(1100); posaTelo(1); sipario.style.filter = ''; await aspetta(900);
    accendiTitoli(T[casa]); Suono.rivela(casa); palco.folla = 1; palco.entra(); palco.luce({ colori: T[casa], buio: 0 }, 2600); li.forEach((l, i) => setTimeout(() => l.classList.add('accesa'), ridotto.matches ? 0 : 1200 + Math.abs(i - 13.500) * 60)); await aspetta(1300);
    esito.classList.add('svelato'); scorda(); $('casa').focus({ preventScroll: true }); occupato = false;
  }
  $('ricomincia').onclick = async () => { if (occupato) return; occupato = true; await muoviTelo(0, 1200); Suono.riposo(); Object.assign(stato, { ordine: null, scelte: {}, n: 0 }); lampade(); occupato = false; disponi(); inizio(); };

  // ---- Comandi ----
  const audio = $('audio'), icAudio = () => audio.setAttribute('aria-pressed', String(!Suono.muto)); audio.onclick = () => { Suono.muta(!Suono.muto); icAudio(); }; icAudio(); $('indietro').onclick = indietro;
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return; if (fase === 'finale') { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) salta?.(); return; } if (e.key === 'm') { audio.click(); return; } if (fase !== 'gioco') return; if (e.key === 'Backspace') { indietro(); return; }
    const b = [...risposte.querySelectorAll('button:not(:disabled)')], n = +e.key; if (!b.length) return; if (n >= 1 && n <= b.length) { b[n - 1].click(); return; }
    const col = getComputedStyle(risposte).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: col, ArrowUp: -col }[e.key]; if (!d) return; e.preventDefault(); const i = b.indexOf(document.activeElement); b[i < 0 ? 0 : Math.max(0, Math.min(b.length - 1, i + d))].focus();
  });
  addEventListener('pointermove', e => palco.guarda((e.clientX / innerWidth - .5) * 2, (e.clientY / innerHeight - .5) * 2));

  palco.colori = atmosfera('inizio'); corrente = DOMANDE[0]; riempi(corrente.testo, corrente.risposte); disponi(); inizio(); disponi(); occupato = false;
  ciclo((ora, dt) => { adesso = ora; palco.passo(ora, dt); if (!proscenio.hidden) animaCappello(ora); }); document.fonts?.ready.then(() => { disponi(); veline(); });

  // Per le prove: salta a una domanda o alla rivelazione senza rifare il giro. Non è usato dalla pagina.
  window.Teatro = { stato, get occupato() { return !!occupato; }, get fase() { return fase; }, async vai(id, scelte = {}) { Object.assign(stato, { ordine: DOMANDE.map(d => d.id), scelte: { ...Object.fromEntries(DOMANDE.map(d => [d.id, 0])), ...scelte } }); stato.n = stato.ordine.indexOf(id); proscenio.hidden = true; esito.hidden = true; scheda.style.visibility = ''; ribalta.style.opacity = 1; posaTelo(1); base = atmosfera(ultima()); palco.buio = 0; palco.colori = base; accendiTitoli(base); umori(); await presenta(); }, finale(scelte) { Object.assign(stato, { ordine: DOMANDE.map(d => d.id), scelte, n: 28 }); return finale(); } };
})();
