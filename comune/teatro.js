// Regia, uguale per tutti i quiz: introduzione, domande, rivelazione. Ogni quiz si descrive in <quiz>/src/quiz.js (window.Quiz).
(function () {
  const { rgb, hex, misto, contrasto, caso, anima, aspetta, ciclo, ridotto, E } = Motore, { icona } = window.Oggetti || Icone, { t } = Lingua, Q = Quiz;
  const $ = i => document.getElementById(i), teatro = $('teatro'), scheda = $('scheda'), domanda = $('domanda'), risposte = $('risposte'), ribalta = $('ribalta'), quinta = $('quinta'), sipario = $('sipario'), proscenio = $('proscenio'), esito = $('esito'), voce = $('voce'), quote = $('quote');
  const ala = matchMedia('(min-aspect-ratio: 6/5)'), basso = matchMedia('(min-aspect-ratio: 6/5) and (max-height: 520px)'), T = Object.fromEntries(Object.entries(TINTE).map(([k, v]) => [k, v.map(rgb)])), perId = Object.fromEntries(Q.domande.map(d => [d.id, d])), NERO = rgb('#0b0a14');
  const palco = Palco.Palco({ cielo: $('cielo'), svg: $('fondali'), aria: $('aria') });
  const PAROLE = {
    alza: { it: 'Alza il sipario', en: 'Raise the curtain' }, dacapo: { it: 'Ricomincia da capo', en: 'Start over' }, ricomincia: { it: 'Rifai il quiz', en: 'Play again' },
    riprendi: n => ({ it: `Riprendi dalla domanda ${n}`, en: `Resume from question ${n}` }), conta: (a, b) => ({ it: `Domanda ${a} di ${b}`, en: `Question ${a} of ${b}` }),
    raccolta: { it: 'Tutti i quiz', en: 'All quizzes' }, indietro: { it: 'Torna alla domanda precedente', en: 'Back to the previous question' }, suono: { it: 'Suono', en: 'Sound' }, nessuna: { it: 'Percentuali: ancora nessuna risposta', en: 'Percentages: no answers yet' },
    scegli: { it: 'Scegli una parola', en: 'Choose a word' }, versioni: { it: 'Lunghezza del quiz', en: 'How long a quiz?' }, scopri: { it: 'Leggi che cosa vuol dire', en: 'Read what it means' }, condividi: { it: 'Condividi', en: 'Share' }, profilo: { it: 'Profilo', en: 'Profile' }, altri: { it: 'Guarda anche', en: 'See also' },
  };
  document.body.dataset.quiz = Q.id; $('anno').textContent = new Date().getFullYear();

  // ---- Memoria: solo in questo browser ----
  const stato = { ordine: null, scelte: {}, n: 0, quote: false };
  // Le versioni del test, se il quiz ne ha più di una: l'ultima scelta si ricorda e viaggia col percorso.
  const V = Q.versioni, SCELTA = Q.chiave + '-versione', valida = v => V?.some(q => q.id === v), base0 = V && (Q.versionePredefinita || (V[1] || V[0]).id);
  const preferita = () => { let v; try { v = localStorage.getItem(SCELTA); } catch { } return valida(v) ? v : base0; }, luciDi = v => V?.find(q => q.id === v)?.lampade || Q.lampade;
  stato.versione = preferita();
  const salva = () => { try { localStorage.setItem(Q.chiave, JSON.stringify(stato)); } catch { } }, scorda = () => { try { localStorage.removeItem(Q.chiave); } catch { } };
  function ricorda() { try { const s = JSON.parse(localStorage.getItem(Q.chiave)); if (s && !valida(s.versione)) s.versione = base0; if (s?.ordine?.length >= luciDi(s.versione) && s.ordine.every(id => perId[id]) && s.n > 0 && s.n < s.ordine.length && s.ordine.slice(0, s.n).every(id => perId[id].risposte[s.scelte[id]])) return s; } catch { } return null; }

  // ---- Colori ----
  // Ogni scena ha la luce del suo luogo e della sua ora (tinta). La risposta scelta la colora per un attimo e resta nella sua luce di ribalta.
  // Dove la scena non ha una tinta sua, come nel patronus, resta quella dell'ultima risposta. Il cartoncino è sempre quasi nero.
  const PRIMA = Q.prima || 'inizio', atmosfera = c => { const q = Q.atmosfera ? Q.atmosfera(T[c], NERO) : [...T[c]]; q[5] = misto(q[5], NERO, .5); return q; };
  const leggibile = (c, su = NERO, min = 7) => [c[1], c[2], c[3]].find(q => contrasto(q, su) >= min) || [1, 1, 1];
  const accendiTitoli = c => document.body.style.setProperty('--luce', hex(leggibile(c)));
  palco.alCambio = scuro => document.body.style.setProperty('--carta', hex(scuro));
  const tinta = id => perId[id].risposte[stato.scelte[id]].c, ultima = () => stato.n ? tinta(stato.ordine[stato.n - 1]) : PRIMA;
  const clima = s => { const c = s.tinta || ultima(); accendiTitoli(T[c]); return base = atmosfera(c); };
  // Solo le risposte già date, nell'ordine in cui sono state chieste: [domanda, indice].
  const date = () => (stato.ordine || []).slice(0, stato.n).map(id => [perId[id], stato.scelte[id]]);
  // Il pulviscolo segue le inclinazioni nascoste; non dice quali sono.
  function umori() { const a = Q.aria(date()); palco.umori = a.umori; palco.folla = a.folla; contaQuote(); }

  // ---- Percentuali facoltative ----
  const P = Q.percentuali, disegnaQuote = P.monta?.(quote);
  function contaQuote() { if (disegnaQuote) quote.setAttribute('aria-label', disegnaQuote(P.valori(date(), stato.versione)) || t(PAROLE.nessuna)); }
  function mostraQuote(v) { stato.quote = v; quote.hidden = !v || !disegnaQuote; $('mostra').setAttribute('aria-checked', String(v)); }
  // Con le percentuali accese la scena si abbassa, così non coprono i soggetti.
  const posto = () => !stato.quote || !disegnaQuote ? 0 : basso.matches ? P.posto * .6 : ala.matches ? 0 : P.posto;

  // ---- Misure ----
  let fase = 'intro', altezza = 0;
  function regione() {
    const W = teatro.clientWidth, H = teatro.clientHeight; if (fase === 'esito') return { x: 0, y: 0, w: W, h: H - esito.offsetHeight };
    const y = posto(); return ala.matches ? { x: 0, y, w: W - scheda.offsetWidth, h: H - 30 - y } : { x: 0, y, w: W, h: H - scheda.offsetHeight - y };
  }
  function disponi(ms = 0) {
    const W = teatro.clientWidth, H = teatro.clientHeight, r = regione(), base = r.y + r.h; palco.misura(W, H, r); Object.assign(ribalta.style, { left: r.x + 'px', width: r.w + 'px', bottom: H - base - (ala.matches && fase !== 'esito' ? 12 : 3) + 'px' });
    quinta.hidden = fase === 'esito'; const da = altezza; altezza = ala.matches ? 0 : base; if (ala.matches) quinta.style.transform = ''; else anima(ms ? da : altezza, altezza, ms || 1, y => quinta.style.transform = ala.matches ? '' : `translateY(${y}px)`, { curva: E.va });
  }
  function rimisura() { vesti(); if (svelato) adattaNome(); disponi(); veline(); }
  let attesa; addEventListener('resize', () => { clearTimeout(attesa); attesa = setTimeout(rimisura, 60); });

  // ---- Luci di ribalta: una per domanda ----
  function lampade() {
    const quante = stato.ordine?.length || luciDi(stato.versione); if (ribalta.children.length !== quante) ribalta.replaceChildren(...Array.from({ length: quante }, () => document.createElement('li')));
    [...ribalta.children].forEach((li, i) => { const fatta = i < stato.n; li.classList.toggle('accesa', fatta); li.classList.toggle('ora', i === stato.n && fase === 'gioco'); if (fatta) li.style.setProperty('--c', hex(leggibile(T[tinta(stato.ordine[i])], NERO, 5))); });
    ribalta.setAttribute('aria-label', t(PAROLE.conta(Math.min(quante, stato.n + 1), quante)));
  }

  // ---- Finestre ----
  function finestra(v, i) {
    const c = T[v.c], b = document.createElement('button'), testo = c[2]; let terra = misto(c[0], c[5], .3); while (contrasto(terra, testo) < 5.4) terra = misto(terra, c[5], .12);
    b.type = 'button'; b.className = 'finestra'; b._c = c; b._seme = i; b._t = v.t; b.style.cssText = `--i:${i};${c === T.latte ? "--riposo:.93;" : ""}--terra:${hex(terra)};--testo:${hex(testo)};--dosso:${hex(misto(terra, c[3], .55))};--ombra:${hex(c[5])};--velina:${hex(misto(c[1], c[2], .4))};--mezza:${hex(misto(c[5], misto(c[1], c[2], .4), .36))}`;
    b.innerHTML = `<span class="carta"><canvas></canvas><span class="velo">${v.k ? icona(v.k) : ''}</span><span class="terra"><span></span></span></span>`; b.querySelector('.terra span').textContent = t(v.t); b.onclick = v.fai;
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
  let occupato = true, specie = -1, corrente = null, montata = null, chiesto = null, base = atmosfera(PRIMA);
  const scenaOra = () => { const s = Q.scena(corrente); return s.specie?.[specie] || s; };
  function guarda(i) { if (occupato || fase !== 'gioco') return; const s = scenaOra(), l = s.luci, v = specie >= 0 && s === Q.scena(corrente) ? specie : i; palco.accendi(v); if (l) palco.luce({ sole: i < 0 ? s.sole : l[i], colori: i < 0 ? base : atmosfera(corrente.risposte[i + (specie >= 0 ? corrente.specie[specie].da : 0)].c) }, 800); }
  let veste = ''; const vesti = () => { const n = risposte.children.length; risposte.dataset.n = n; risposte.className = veste || (n === 9 ? 'nove' : n > 4 || (n === 4 && basso.matches) ? 'righe' : ''); };
  // Una domanda muta non si legge a schermo: la sentono solo i lettori vocali, e le carte prendono il suo posto.
  const testoDomanda = () => t(chiesto) || t(PAROLE.scegli);
  function riempi(testo, voci, tipo = '', muta = false) { chiesto = testo || PAROLE.scegli; domanda.textContent = testoDomanda(); scheda.classList.toggle('muta', !!muta); veste = tipo; risposte.replaceChildren(...voci.map(finestra)); vesti(); }
  const alza = () => { scheda.classList.remove('via'); void scheda.offsetWidth; scheda.classList.add('viva'); }, abbassa = () => { scheda.classList.remove('viva'); scheda.classList.add('via'); return aspetta(ridotto.matches ? 60 : 380); };
  const vociDi = d => d.specie ? d.specie.map((s, i) => ({ ...s, fai: () => scegliSpecie(i) })) : d.risposte.map((r, i) => ({ ...r, fai: () => scegli(i) }));
  // A sinistra c'è sempre la casa, che riporta alla raccolta (il punto è già salvato); sotto, la freccia per tornare alla domanda prima.
  const freccia = v => { $('indietro').hidden = !v; $('raccolta').hidden = false; };
  // Domande vicine possono condividere la scena: allora i cartoni restano fermi e cambiano solo le finestre.
  const cambiaScena = () => { const d = perId[stato.ordine[stato.n]]; return !d || Q.scena(d) !== montata; };
  // Stesso sfondo ma scena diversa: resta il luogo e cambia solo l'ospite.
  const stessoLuogo = () => { const d = perId[stato.ordine[stato.n]], s = d && Q.scena(d); return !!s && !!montata && s.sfondo !== undefined && s.sfondo === montata.sfondo; };
  const escono = () => !cambiaScena() ? null : stessoLuogo() ? palco.passa(false) : palco.esce();

  async function presenta() {
    const nuova = cambiaScena(), tieni = stessoLuogo(); fase = 'gioco'; corrente = perId[stato.ordine[stato.n]]; specie = -1; const d = corrente, s = Q.scena(d); freccia(stato.n > 0);
    riempi(d.testo, vociDi(d), d.veste, d.muta); disponi(420); veline(); lampade(); if (nuova) { palco.monta(s, tieni); montata = s; } else palco.accendi(-1); palco.luce({ colori: clima(s), sole: s.sole }, 900); Suono.fogli(); alza(); occupato = false; const su = !nuova ? null : tieni ? palco.passa(true) : palco.entra(); domanda.focus({ preventScroll: true }); await su;
  }
  // Una domanda può chiedere prima la specie e poi quale: l'animale del Cappello.
  async function scegliSpecie(i) {
    if (occupato) return; occupato = true; palco.accendi(i); segna(i); Suono.passa(i * 2); await aspetta(260); specie = i; const sua = scenaOra(), nuova = sua !== montata; await Promise.all([abbassa(), nuova && palco.esce()]); const s = corrente.specie[i], voci = corrente.risposte.slice(s.da, s.da + 5);
    riempi(s.chiedi, voci.map((r, k) => ({ ...r, fai: () => scegli(s.da + k, k) }))); freccia(true); disponi(320); veline(); if (nuova) { palco.monta(sua); montata = sua; palco.luce({ colori: clima(sua), sole: sua.sole }, 700); Suono.fogli(); palco.entra(); } alza(); occupato = false; domanda.focus({ preventScroll: true });
  }
  const segna = k => [...risposte.children].forEach((b, j) => { b.disabled = true; b.classList.add(j === k ? 'scelta' : 'spenta'); });
  async function scegli(i, tessera = i) {
    if (occupato) return; const d = corrente, r = d.risposte[i], c = T[r.c]; if (specie < 0) palco.accendi(i); else if (montata !== Q.scena(d)) palco.accendi(tessera); occupato = true; segna(tessera);
    stato.scelte[d.id] = i; stato.n++; if (stato.n === stato.ordine.length) stato.ordine.push(...(Q.prosegui?.(date(), stato.versione) || [])); salva(); umori(); lampade(); Suono.scelta(tessera, .2126 * c[0][0] + .7152 * c[0][1] + .0722 * c[0][2]);
    base = atmosfera(r.c); accendiTitoli(c); palco.luce({ colori: base, sole: Q.scena(d).luci?.[i] }, 1250); await aspetta(cambiaScena() && !stessoLuogo() ? 720 : 420);
    await Promise.all([abbassa(), escono()]); if (stato.n < stato.ordine.length) presenta(); else finale();
  }
  async function indietro() {
    if (occupato || fase !== 'gioco' || (specie < 0 && !stato.n)) return; occupato = true;
    if (specie < 0) { stato.n--; delete stato.scelte[stato.ordine[stato.n]]; if (Q.taglia) stato.ordine.length = Q.taglia(stato.n, stato.versione); salva(); umori(); await Promise.all([abbassa(), escono()]); presenta(); return; }
    const madre = Q.scena(corrente), torna = madre !== montata; await Promise.all([abbassa(), torna && palco.esce()]); specie = -1; if (torna) { palco.monta(madre); montata = madre; palco.luce({ colori: clima(madre), sole: madre.sole }, 700); palco.entra(); } else palco.accendi(-1); freccia(stato.n > 0); riempi(corrente.testo, vociDi(corrente), corrente.veste, corrente.muta); disponi(320); veline(); alza(); occupato = false; domanda.focus({ preventScroll: true });
  }

  // ---- Sipario ----
  sipario.innerHTML = Sipario.svg(caso); const [teloSx, teloDx, mantovana] = sipario.children;
  let aperto = 0; function posaTelo(k) { aperto = k; sipario.hidden = k >= 1; teloSx.style.transform = `translateX(${-k * 8}%) scaleX(${1 - .96 * k})`; teloDx.style.transform = `translateX(${k * 8}%) scaleX(${1 - .96 * k})`; mantovana.style.transform = `translateY(${-k * 110}%)`; }
  const muoviTelo = (a, ms) => { Suono.sipario(); return anima(aperto, a, ms, posaTelo, { curva: E.va }); };

  // ---- Proscenio: il faro e la figura del quiz ----
  const CREMA = '#ffe6bd', palchetto = $('ribaltina');
  palchetto.innerHTML = `<g id="faro"><circle cx="300" cy="330" r="286" fill="${CREMA}" opacity=".13"/><circle cx="300" cy="330" r="246" fill="${CREMA}" opacity=".2"/><circle cx="300" cy="330" r="206" fill="#ffd68a"/><circle cx="300" cy="330" r="172" fill="#fff3d6"/></g>
    <path fill="#14060f" d="M-3000 594Q-1200 586 0 593T600 592T3600 594V900H-3000Z"/>${Q.figura.svg}`;
  const figura = Q.figura.prepara($), faro = $('faro');
  const luceFaro = k => faro.setAttribute('transform', `translate(300 330) scale(${Math.max(.001, k)}) translate(-300 -330)`);
  let adesso = 0, salta = null, detto = null, parlaFino = 0; const pausa = ms => Promise.race([aspetta(ms), new Promise(r => salta = r)]); proscenio.addEventListener('click', () => salta?.());
  async function dice(riga) { detto = riga; const testo = t(riga); voce.textContent = testo; voce.classList.add('detta'); Suono.parola(); parlaFino = adesso + Math.min(2.200, testo.length * .045); await pausa(750 + testo.length * 36); voce.classList.remove('detta'); await aspetta(260); }

  // ---- Testi: si riscrivono tutti quando cambia la lingua ----
  let ripresa = null, svelato = null;
  const lettere = nome => { let i = 0; return nome.split(' ').map(p => `<span class="parola" aria-hidden="true">${[...p].map(l => `<span><i style="--i:${i++}">${l}</i></span>`).join('')}</span>`).join(' '); };
  function scriviEsito() { const nome = t(svelato.nome); $('casa').setAttribute('aria-label', nome); $('casa').innerHTML = lettere(nome); $('frase').textContent = t(svelato.frase); $('nota').textContent = t(svelato.nota); $('nota').hidden = !stato.quote || !svelato.nota; scriviStrumenti(); adattaNome(); }
  // Dopo il risultato: la spiegazione, il quadretto da condividere, il profilo, un altro giro e il test che manca.
  function scriviStrumenti() {
    const nome = (id, p) => $(id).lastElementChild.textContent = t(p), q = Profilo.prossimo(Q.id); $('scopri').hidden = !svelato.guida; $('scopri').textContent = t(svelato.invito || PAROLE.scopri);
    nome('condividi', PAROLE.condividi); nome('profilo', PAROLE.profilo); nome('ricomincia', PAROLE.ricomincia); $('prossimo').hidden = !q; if (q) { nome('prossimo', q.nome); $('prossimo').href = q.pagina; $('prossimo').title = t(q.invito); }
  }
  // I nomi lunghi si rimpiccioliscono o vanno a capo, sempre dentro lo schermo.
  function adattaNome() {
    const c = $('casa'), W = esito.clientWidth - 32, alta = teatro.clientHeight * (basso.matches ? .3 : .24); c.style.fontSize = ''; c.classList.remove('lungo');
    const piena = parseFloat(getComputedStyle(c).fontSize), largo = () => { const r = document.createRange(); r.selectNodeContents(c); return r.getBoundingClientRect().width; };
    let s = piena; const prova = (min, ok) => { while (s > min && !ok()) { s *= .95; c.style.fontSize = s + 'px'; } return ok(); };
    if (prova(piena * (c.children.length > 1 ? .62 : .3), () => largo() <= W)) return;
    c.classList.add('lungo'); s = piena * .8; c.style.fontSize = s + 'px'; prova(18, () => largo() <= W && c.offsetHeight <= alta);
  }
  function scrivi() {
    const [sopra, sotto] = t(Q.titolo); document.title = `${sopra} ${sotto}`; $('titolo').innerHTML = `${sopra} <span>${sotto}</span>`; $('credito').textContent = t(Q.credito);
    $('dacapo').textContent = t(PAROLE.dacapo); scriviVersioni(); $('mostra').lastElementChild.textContent = t(P.etichetta);
    for (const [id, p] of [['raccolta', PAROLE.raccolta], ['indietro', PAROLE.indietro], ['audio', PAROLE.suono]]) { $(id).setAttribute('aria-label', t(p)); $(id).title = t(p); }
    if (chiesto) { domanda.textContent = testoDomanda(); for (const b of risposte.children) b.querySelector('.terra span').textContent = t(b._t); }
    if (detto && fase === 'finale') voce.textContent = t(detto); if (svelato) scriviEsito(); contaQuote(); lampade();
  }
  // La scelta della versione. Con un percorso a metà, la sua versione lo riprende; un'altra ne comincia uno nuovo.
  const riprende = () => ripresa && ripresa.versione === stato.versione, versioni = $('versioni');
  function scriviVersioni() {
    const r = riprende(); $('alza').textContent = t(r ? PAROLE.riprendi(ripresa.n + 1) : PAROLE.alza); $('dacapo').hidden = !r; versioni.hidden = !V; if (!V) return; versioni.setAttribute('aria-label', t(PAROLE.versioni));
    if (!versioni.children.length) versioni.append(...V.map((v, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.innerHTML = '<strong></strong><small></small>'; b.onclick = e => { e.stopPropagation(); versione(i); }; return b; }));
    V.forEach((v, i) => { const b = versioni.children[i], ora = v.id === stato.versione; b.setAttribute('aria-checked', String(ora)); b.tabIndex = ora ? 0 : -1; b.firstElementChild.textContent = t(v.nome); b.lastElementChild.textContent = t(v.nota); });
  }
  function versione(i) { stato.versione = V[i].id; try { localStorage.setItem(SCELTA, stato.versione); } catch { } scriviVersioni(); lampade(); }
  versioni.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (V.findIndex(v => v.id === stato.versione) + d + V.length) % V.length; versione(i); versioni.children[i].focus(); });

  // ---- La spiegazione del risultato ----
  function apriGuida() {
    const tue = { nome: svelato.nome, tinta: svelato.tinta, capitoli: svelato.guida.capitoli }, tutte = [tue, ...(svelato.guida.altri || []).filter(a => a.id !== svelato.id)]; let quale = 0;
    const crea = (tag, testo) => { const e = document.createElement(tag); if (testo !== undefined) e.textContent = testo; return e; };
    // Una voce d'elenco è un testo, oppure un nome con la sua descrizione.
    const riga = x => { const li = crea('li'), [n, s] = Array.isArray(x) ? x : [x.nome || x.titolo, x.nome || x.titolo ? x.testo : x]; if (n) li.append(crea('strong', t(n))); if (s) li.append(crea('span', t(s))); return li; };
    Pannello.apri({
      titolo: () => tutte[quale].nome, tinta: () => tutte[quale].tinta, tipo: 'guida',
      disegna(corpo, piede, linguette) {
        if (tutte.length > 1) linguette.append(...tutte.map((v, i) => { const b = crea('button', t(v.nome)), c = Cartolina.cartone(v.tinta); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === quale)); b.tabIndex = i === quale ? 0 : -1; b.style.cssText = `--terra:${c.terra};--testo:${c.testo}`;
          const vai = k => { quale = k; Pannello.ridisegna(); corpo.scrollTop = 0; linguette.children[k].focus({ preventScroll: true }); }; b.onclick = () => vai(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); vai((quale + d + tutte.length) % tutte.length); } }; return b; }));
        for (const c of tutte[quale].capitoli) { const s = crea('section'); if (c.titolo) s.append(crea('h3', t(c.titolo))); if (c.testo) s.append(...t(c.testo).split('\n\n').map(p => crea('p', p))); const voci = Array.isArray(c.elenco) ? c.elenco : t(c.elenco); if (voci?.length) { const ul = crea('ul'); ul.append(...voci.map(riga)); s.append(ul); } corpo.append(s); }
      },
    });
  }
  $('scopri').onclick = apriGuida; $('profilo').onclick = Profilo.apri;
  $('condividi').onclick = () => { const e = svelato, q = Profilo.QUIZ.find(q => q.id === Q.id); Cartolina.condividi({ titolo: PAROLE.condividi, tinta: e.tinta, file: Cartolina.nomeFile(t(e.nome)), testo: () => `${t(q.mio)}: ${t(e.nome)}.`, crea: () => Cartolina.quadretto({ sopra: q.mio, nome: e.nome, frase: e.frase, scena: e.scena, tinta: e.tinta, terreno: e.terreno }) }); };
  Profilo.alChiudere(() => { if (svelato) scriviStrumenti(); });
  // Il risultato entra subito nel profilo; la figura lo raggiunge durante il dialogo, prima che si possa cambiare pagina.
  function ricordaRisultato(e) {
    const r = { id: e.id, nome: e.nome, frase: e.frase, tinta: e.tinta, data: new Date().toISOString(), ...(V && { versione: stato.versione }) }; Profilo.salva(Q.id, { ...r, foto: '' });
    return () => Cartolina.miniatura(e.scena, e.tinta).then(foto => { if (Profilo.risultato(Q.id)?.data === r.data) Profilo.salva(Q.id, { ...r, foto }); }, () => { });
  }

  Lingua.selettore($('lingua')); Lingua.alCambio(() => { scrivi(); rimisura(); });

  // ---- Inizio e fine ----
  function inizio() {
    fase = 'intro'; svelato = null; ripresa = ricorda(); mostraQuote(ripresa ? !!ripresa.quote : stato.quote); stato.versione = ripresa ? ripresa.versione : preferita(); proscenio.className = ''; proscenio.hidden = false; esito.hidden = true; esito.classList.remove('svelato'); freccia(false); scheda.style.visibility = 'hidden'; posaTelo(0); luceFaro(1); figura.inizio(); ribalta.style.opacity = 0; scrivi();
    palco.buio = 0; palco.colori = atmosfera(PRIMA); palco.monta(Q.scena(Q.domande[0])); montata = null; base = palco.colori; accendiTitoli(T[ultima()]); $('alza').focus({ preventScroll: true });
  }
  $('alza').onclick = () => apri(riprende() ? ripresa : null); $('dacapo').onclick = () => apri(null); $('mostra').onclick = e => { e.stopPropagation(); mostraQuote(!stato.quote); };
  async function apri(s) {
    if (occupato === 'apro') return; occupato = 'apro'; Suono.avvia(); if (Suono.muto) Suono.muta(true); const accese = stato.quote; if (s) Object.assign(stato, s, { quote: accese }); else { scorda(); Object.assign(stato, { ordine: Q.mescola(stato.versione), scelte: {}, n: 0 }); }
    parlaFino = adesso + 1; Suono.parola(); palco.colori = clima(Q.scena(perId[stato.ordine[stato.n]])); umori(); await anima(1, 0, 520, luceFaro, { curva: E.entra }); proscenio.hidden = true; scheda.style.visibility = ''; ribalta.style.opacity = 1;
    const su = presenta(); await muoviTelo(1, 1500); await su;
  }
  async function finale() {
    fase = 'finale'; occupato = true; $('indietro').hidden = $('raccolta').hidden = true; umori(); const e = Q.esito(date(), stato.versione), ritrai = ricordaRisultato(e); await muoviTelo(0, 900);
    scheda.style.visibility = 'hidden'; proscenio.className = 'dialogo'; proscenio.hidden = false; figura.attesa(); luceFaro(.001); await anima(0, 1, 400, luceFaro); const scende = figura.arriva(); aspetta(900).then(ritrai); for (const riga of e.battute) await dice(riga); await scende;
    // Buio in sala: si spengono le luci di ribalta, poi il faro.
    Suono.buio(); const li = [...ribalta.children], centro = (li.length - 1) / 2; li.forEach((l, i) => setTimeout(() => l.classList.remove('accesa'), ridotto.matches ? 0 : Math.abs(i - centro) * 18)); await anima(1, 0, 450, luceFaro, { curva: E.entra }); proscenio.hidden = true; await anima(1, 0, 250, k => sipario.style.filter = `brightness(${k})`, { curva: E.lin });
    // A sipario buio si monta l'ultima scena; poi si accende la sua luce.
    fase = 'esito'; esito.hidden = false; svelato = e; esito.style.setProperty('--terreno', e.terreno || ''); scriviEsito();
    palco.colori = T.buio; palco.buio = 1; disponi(); palco.monta(e.scena); montata = null; palco.luce({ sole: e.scena.sole }, 1); await aspetta(350); posaTelo(1); sipario.style.filter = ''; await aspetta(250);
    accendiTitoli(T[e.tinta]); Suono.rivela(e.suono); palco.folla = 1; palco.entra(); palco.luce({ colori: T[e.tinta], buio: 0 }, 1200); li.forEach((l, i) => setTimeout(() => l.classList.add('accesa'), ridotto.matches ? 0 : 700 + Math.abs(i - centro) * 40)); await aspetta(ridotto.matches ? 300 : e.scena.svela || 1500);
    esito.classList.add('svelato'); scorda(); freccia(false); $('casa').focus({ preventScroll: true }); occupato = false;
  }
  $('ricomincia').onclick = async () => { if (occupato) return; occupato = true; await muoviTelo(0, 1200); Suono.riposo(); fase = 'intro'; Object.assign(stato, { ordine: null, scelte: {}, n: 0 }); esito.hidden = true; umori(); lampade(); disponi(); inizio(); occupato = false; };

  // ---- Comandi ----
  const audio = $('audio'), icAudio = () => audio.setAttribute('aria-pressed', String(!Suono.muto)); audio.onclick = () => { Suono.muta(!Suono.muto); icAudio(); }; icAudio(); $('indietro').onclick = indietro;
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input')) return; if (e.key === 'l') { Lingua.altra(); return; } if (e.key === 'm') { audio.click(); return; } if (Pannello.aperto) return;
    if (fase === 'finale') { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !e.target.closest?.('#comandi')) salta?.(); return; } if (fase !== 'gioco') return; if (e.key === 'Backspace') { indietro(); return; }
    const b = [...risposte.querySelectorAll('button:not(:disabled)')], n = +e.key; if (!b.length) return; if (n >= 1 && n <= b.length) { b[n - 1].click(); return; }
    const col = getComputedStyle(risposte).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: col, ArrowUp: -col }[e.key]; if (!d) return; e.preventDefault(); const i = b.indexOf(document.activeElement); b[i < 0 ? 0 : Math.max(0, Math.min(b.length - 1, i + d))].focus();
  });
  addEventListener('pointermove', e => palco.guarda((e.clientX / innerWidth - .5) * 2, (e.clientY / innerHeight - .5) * 2));

  palco.colori = atmosfera(PRIMA); corrente = Q.domande[0]; riempi(corrente.testo, corrente.specie || corrente.risposte, corrente.veste, corrente.muta); disponi(); inizio(); disponi(); occupato = false;
  ciclo((ora, dt) => { adesso = ora; palco.passo(ora, dt); if (!proscenio.hidden) figura.passo(ora, parlaFino > ora); }); document.fonts?.ready.then(rimisura);

  // Per le prove: salta a una domanda o alla rivelazione senza rifare il giro. Non è usato dalla pagina.
  window.Teatro = {
    stato, get occupato() { return !!occupato; }, get fase() { return fase; }, percentuali: mostraQuote,
    async vai(id, scelte = {}) { Object.assign(stato, { ordine: Q.domande.map(d => d.id), scelte: { ...Object.fromEntries(Q.domande.map(d => [d.id, 0])), ...scelte } }); stato.n = stato.ordine.indexOf(id); svelato = null; montata = null; proscenio.hidden = true; esito.hidden = true; esito.classList.remove('svelato'); scheda.style.visibility = ''; ribalta.style.opacity = 1; posaTelo(1); palco.buio = 0; palco.colori = clima(Q.scena(perId[id])); umori(); await presenta(); },
    finale(scelte) { const ordine = Q.domande.map(d => d.id).filter(id => id in scelte); Object.assign(stato, { ordine, scelte, n: ordine.length }); return finale(); },
  };
})();
