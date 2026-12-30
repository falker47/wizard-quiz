// Regia, uguale per tutti i quiz: introduzione, domande, rivelazione. Ogni quiz si descrive in <quiz>/src/quiz.js (window.Quiz).
(function () {
  if (!Attesa.libera()) return; // manca un file: resta il messaggio con «Riprova»
  const { rgb, hex, misto, contrasto, caso, anima, aspetta, ciclo, ridotto, E } = Motore, { icona } = window.Oggetti || Icone, { t } = Lingua, Q = Quiz;
  const $ = i => document.getElementById(i), teatro = $('teatro'), scheda = $('scheda'), domanda = $('domanda'), risposte = $('risposte'), ribalta = $('ribalta'), quinta = $('quinta'), sipario = $('sipario'), proscenio = $('proscenio'), esito = $('esito'), insegna = $('insegna'), voce = $('voce'), quote = $('quote');
  const ala = matchMedia('(min-aspect-ratio: 6/5)'), basso = matchMedia('(min-aspect-ratio: 6/5) and (max-height: 520px)'), T = Object.fromEntries(Object.entries(TINTE).map(([k, v]) => [k, v.map(rgb)])), perId = Object.fromEntries(Q.domande.map(d => [d.id, d])), NERO = rgb('#0b0a14');
  const palco = Palco.Palco({ cielo: $('cielo'), svg: $('fondali'), aria: $('aria') });
  const PAROLE = {
    dacapo: { it: 'Ricomincia da capo', en: 'Start over' }, ricomincia: { it: 'Rifai', en: 'Replay' }, rifai: { it: 'Rifai il quiz', en: 'Play this quiz again' }, menu: { it: 'Menu', en: 'Menu' }, principale: { it: 'Menu principale', en: 'Main menu' },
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
  const piena = () => fase === 'finale' || fase === 'esito'; // la scena finale prende tutta la larghezza
  function regione() {
    const W = teatro.clientWidth, H = teatro.clientHeight; if (piena()) return { x: 0, y: 0, w: W, h: H - esito.offsetHeight };
    // All'apertura la scena sta fra il titolo e la cassa; quello che c'è più in alto fa da cielo al titolo.
    if (fase === 'intro') { const y = insegna.offsetHeight; return { x: 0, y, w: W, h: Math.max(80, H - y - $('biglietteria').offsetHeight) }; }
    const y = posto(); return ala.matches ? { x: 0, y, w: W - scheda.offsetWidth, h: H - 30 - y } : { x: 0, y, w: W, h: H - scheda.offsetHeight - y };
  }
  function disponi(ms = 0) {
    const W = teatro.clientWidth, H = teatro.clientHeight, r = regione(), base = r.y + r.h; palco.misura(W, H, r); Object.assign(ribalta.style, { left: r.x + 'px', width: r.w + 'px', bottom: H - base - (ala.matches && !piena() ? 12 : 3) + 'px' });
    quinta.hidden = fase !== 'gioco'; const da = altezza; altezza = ala.matches ? 0 : base; if (ala.matches) quinta.style.transform = ''; else anima(ms ? da : altezza, altezza, ms || 1, y => quinta.style.transform = ala.matches ? '' : `translateY(${y}px)`, { curva: E.va });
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
  const escono = () => cambiaScena() ? palco.esce() : null;

  async function presenta() {
    const nuova = cambiaScena(); fase = 'gioco'; corrente = perId[stato.ordine[stato.n]]; specie = -1; const d = corrente, s = Q.scena(d); freccia(stato.n > 0);
    riempi(d.testo, vociDi(d), d.veste, d.muta); disponi(420); veline(); lampade(); if (nuova) { palco.monta(s); montata = s; } else palco.accendi(-1); palco.luce({ colori: clima(s), sole: s.sole }, 900); Suono.fogli(); alza(); occupato = false; const su = nuova ? palco.entra() : null; domanda.focus({ preventScroll: true }); await su;
  }
  // Una domanda può chiedere prima la specie e poi quale: l'animale del Cappello.
  async function scegliSpecie(i) {
    if (occupato) return; occupato = true; palco.accendi(i); segna(i); Suono.passa(i * 2); await aspetta(260); specie = i; const sua = scenaOra(), nuova = sua !== montata; await Promise.all([abbassa(), nuova && palco.esce()]); const s = corrente.specie[i], voci = corrente.risposte.slice(s.da, s.da + 5);
    riempi(s.chiedi, voci.map((r, k) => ({ ...r, fai: () => scegli(s.da + k, k) }))); freccia(true); disponi(320); veline(); if (nuova) { palco.monta(sua); montata = sua; palco.luce({ colori: clima(sua), sole: sua.sole }, 700); Suono.fogli(); palco.entra(); } alza(); occupato = false; domanda.focus({ preventScroll: true });
  }
  const segna = k => [...risposte.children].forEach((b, j) => { b.disabled = true; b.classList.add(j === k ? 'scelta' : 'spenta'); });
  async function scegli(i, tessera = i) {
    if (occupato) return; const d = corrente, r = d.risposte[i], c = T[r.c], vista = palco.accesa === tessera; if (specie < 0) palco.accendi(i); else if (montata !== Q.scena(d)) palco.accendi(tessera); occupato = true; segna(tessera);
    stato.scelte[d.id] = i; stato.n++; if (stato.n === stato.ordine.length) stato.ordine.push(...(Q.prosegui?.(date(), stato.versione) || [])); salva(); umori(); lampade(); Suono.scelta(tessera, .2126 * c[0][0] + .7152 * c[0][1] + .0722 * c[0][2]);
    base = atmosfera(r.c); accendiTitoli(c); palco.luce({ colori: base, sole: Q.scena(d).luci?.[i] }, 1250); await aspetta(!cambiaScena() ? 420 : vista ? 720 : Q.indugio || 720);
    await Promise.all([abbassa(), escono()]); if (stato.n < stato.ordine.length) presenta(); else finale();
  }
  async function indietro() {
    if (occupato || fase !== 'gioco' || (specie < 0 && !stato.n)) return; occupato = true;
    if (specie < 0) { stato.n--; delete stato.scelte[stato.ordine[stato.n]]; if (Q.taglia) stato.ordine.length = Q.taglia(stato.n, stato.versione); salva(); umori(); await Promise.all([abbassa(), escono()]); presenta(); return; }
    const madre = Q.scena(corrente), torna = madre !== montata; await Promise.all([abbassa(), torna && palco.esce()]); specie = -1; if (torna) { palco.monta(madre); montata = madre; palco.luce({ colori: clima(madre), sole: madre.sole }, 700); palco.entra(); } else palco.accendi(-1); freccia(stato.n > 0); riempi(corrente.testo, vociDi(corrente), corrente.veste, corrente.muta); disponi(320); veline(); alza(); occupato = false; domanda.focus({ preventScroll: true });
  }

  // ---- Sipario ----
  sipario.innerHTML = Sipario.svg(caso); const [teloSx, teloDx, mantovana] = sipario.children;
  // k apre i teli, m alza la mantovana. All'apertura i teli restano raccolti ai lati e la mantovana resta giù: è la cornice del luogo.
  let aperto = [0, 0]; function posaTelo(k, m = k) { aperto = [k, m]; sipario.hidden = k >= 1 && m >= 1; teloSx.style.transform = `translateX(${-k * 8}%) scaleX(${1 - .96 * k})`; teloDx.style.transform = `translateX(${k * 8}%) scaleX(${1 - .96 * k})`; mantovana.style.transform = `translateY(${-m * 110}%)`; }
  const muoviTelo = (a, ms, m = a) => { const [k0, m0] = aperto; Suono.sipario(); return anima(0, 1, ms, k => posaTelo(k0 + (a - k0) * k, m0 + (m - m0) * k), { curva: E.va }); }, RACCOLTO = .87;

  // ---- Le battute del finale: stanno dove poi appare il nome. Un tocco le salta. ----
  let adesso = 0, salta = null, detto = null, parlaFino = 0; const pausa = ms => Promise.race([aspetta(ms), new Promise(r => salta = r)]); teatro.addEventListener('click', e => { if (fase === 'finale' && !e.target.closest('#comandi')) salta?.(); });
  async function dice(riga) { detto = riga; const testo = t(riga); voce.textContent = testo; voce.classList.add('detta'); Suono.parola(); parlaFino = adesso + Math.min(2.200, testo.length * .045); await pausa(750 + testo.length * 36); voce.classList.remove('detta'); await aspetta(260); }

  // ---- Testi: si riscrivono tutti quando cambia la lingua ----
  let ripresa = null, svelato = null;
  const lettere = nome => { let i = 0; return nome.split(' ').map(p => `<span class="parola" aria-hidden="true">${[...p].map(l => `<span><i style="--i:${i++}">${l}</i></span>`).join('')}</span>`).join(' '); };
  function scriviEsito() { const nome = t(svelato.nome); $('casa').setAttribute('aria-label', nome); $('casa').innerHTML = lettere(nome); $('frase').textContent = t(svelato.frase); $('nota').textContent = t(svelato.nota); $('nota').hidden = !stato.quote || !svelato.nota; scriviStrumenti(); adattaNome(); }
  // Dopo il risultato: la spiegazione, il quadretto da condividere, il profilo, un altro giro, il menu principale e il test che manca. Cinque tasti in fila: nomi corti, quelli interi nel suggerimento.
  function scriviStrumenti() {
    const nome = (id, p) => $(id).lastElementChild.textContent = t(p), q = Profilo.prossimo(Q.id); $('scopri').hidden = !svelato.guida; $('scopri').textContent = t(svelato.invito || PAROLE.scopri);
    nome('condividi', PAROLE.condividi); nome('profilo', PAROLE.profilo); nome('ricomincia', PAROLE.ricomincia); nome('menu', PAROLE.menu); $('ricomincia').title = t(PAROLE.rifai); $('menu').title = t(PAROLE.principale); $('prossimo').hidden = !q; if (q) { nome('prossimo', q.corto); $('prossimo').href = q.pagina; $('prossimo').title = t(q.invito); }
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
    const [sopra, sotto] = t(Q.titolo); document.title = `${sopra} ${sotto}`; $('titolo').innerHTML = `${sopra} <span>${sotto}</span>`; $('sotto').textContent = t(Q.sotto); Progetto.firma($('credito'), Q.credito);
    $('dacapo').textContent = t(PAROLE.dacapo); scriviVersioni(); $('mostra').querySelector('.piena').textContent = t(P.etichetta); $('mostra').querySelector('.breve').textContent = t(P.breve); $('esplora').lastElementChild.textContent = t(Q.atlante.invito);
    for (const [id, p] of [['raccolta', PAROLE.raccolta], ['indietro', PAROLE.indietro], ['audio', PAROLE.suono]]) { $(id).setAttribute('aria-label', t(p)); $(id).title = t(p); }
    if (chiesto) { domanda.textContent = testoDomanda(); for (const b of risposte.children) b.querySelector('.terra span').textContent = t(b._t); }
    if (detto && fase === 'finale') voce.textContent = t(detto); if (svelato) scriviEsito(); contaQuote(); lampade();
  }
  // La scelta della versione. Con un percorso a metà, la sua versione lo riprende; un'altra ne comincia uno nuovo.
  const riprende = () => ripresa && ripresa.versione === stato.versione, versioni = $('versioni');
  function scriviVersioni() {
    const r = riprende(); $('alza').textContent = t(r ? PAROLE.riprendi(ripresa.n + 1) : Q.invito); $('dacapo').hidden = !r; versioni.hidden = !V; if (!V) return; versioni.setAttribute('aria-label', t(PAROLE.versioni));
    if (!versioni.children.length) versioni.append(...V.map((v, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.innerHTML = '<strong></strong><small></small>'; b.onclick = e => { e.stopPropagation(); versione(i); }; return b; }));
    V.forEach((v, i) => { const b = versioni.children[i], ora = v.id === stato.versione; b.setAttribute('aria-checked', String(ora)); b.tabIndex = ora ? 0 : -1; b.firstElementChild.textContent = t(v.nome); b.lastElementChild.textContent = t(v.nota); });
  }
  function versione(i) { stato.versione = V[i].id; try { localStorage.setItem(SCELTA, stato.versione); } catch { } scriviVersioni(); lampade(); }
  versioni.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (V.findIndex(v => v.id === stato.versione) + d + V.length) % V.length; versione(i); versioni.children[i].focus(); });

  // ---- La spiegazione del risultato ----
  function apriGuida() {
    const tue = { nome: svelato.nome, tinta: svelato.tinta, capitoli: svelato.guida.capitoli }, tutte = [tue, ...(svelato.guida.altri || []).filter(a => a.id !== svelato.id)]; let quale = 0;
    Pannello.apri({
      titolo: () => tutte[quale].nome, tinta: () => tutte[quale].tinta, tipo: 'guida',
      disegna(corpo) {
        if (tutte.length > 1) Pannello.linguette(tutte, quale, i => quale = i);
        corpo.classList.add('prosa'); corpo.append(...tutte[quale].capitoli.map(c => Cartolina.capitolo(c)));
      },
    });
  }
  $('scopri').onclick = apriGuida; $('profilo').onclick = Profilo.apri;
  $('condividi').onclick = () => { const e = svelato, q = Profilo.QUIZ.find(q => q.id === Q.id), v = { sopra: q.mio, nome: e.nome, frase: e.frase, scena: e.scena, tinta: e.tinta, terreno: e.terreno, capitoli: e.guida.capitoli }; Cartolina.condividi({ titolo: PAROLE.condividi, tinta: e.tinta, file: Cartolina.nomeFile(t(e.nome)), testo: () => `${t(q.mio)}: ${t(e.nome)}.`, semplice: () => Cartolina.quadretto(v), dettagli: () => Cartolina.dettagliato(v) }); };
  Profilo.alChiudere(() => { if (svelato) scriviStrumenti(); });
  // Il risultato entra subito nel profilo; la figura lo raggiunge durante il dialogo, prima che si possa cambiare pagina.
  function ricordaRisultato(e) {
    const r = { id: e.id, nome: e.nome, frase: e.frase, tinta: e.tinta, data: new Date().toISOString(), ...(V && { versione: stato.versione }) }; Profilo.salva(Q.id, { ...r, foto: '' });
    return () => Cartolina.miniatura(e.scena, e.tinta).then(foto => { if (Profilo.risultato(Q.id)?.data === r.data) Profilo.salva(Q.id, { ...r, foto }); }, () => { });
  }

  Lingua.selettore($('lingua')); Lingua.alCambio(() => { scrivi(); rimisura(); });

  // ---- Inizio e fine ----
  function inizio() {
    fase = 'intro'; svelato = null; ripresa = ricorda(); mostraQuote(ripresa ? !!ripresa.quote : stato.quote); stato.versione = ripresa ? ripresa.versione : preferita(); proscenio.className = ''; proscenio.hidden = false; esito.hidden = true; esito.classList.remove('svelato'); freccia(false); scheda.style.visibility = 'hidden'; posaTelo(0); ribalta.style.opacity = 0; scrivi();
    // Il sipario si apre sul luogo del quiz, che si compone foglio dopo foglio.
    palco.buio = 0; palco.colori = atmosfera(Q.apertura.tinta || PRIMA); disponi(); palco.monta(Q.apertura); palco.luce({ sole: Q.apertura.sole }, 1); montata = null; base = palco.colori; accendiTitoli(T[ultima()]); $('alza').focus({ preventScroll: true }); palco.entra(); muoviTelo(RACCOLTO, 1700, 0);
  }
  $('alza').onclick = () => apri(riprende() ? ripresa : null); $('dacapo').onclick = () => apri(null); $('mostra').onclick = e => { e.stopPropagation(); mostraQuote(!stato.quote); }; $('esplora').onclick = () => Atlante.apri(Q.atlante); $('alza').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') saluta(); }); proscenio.addEventListener('click', e => { if (!e.target.closest('#biglietteria')) saluta(); });
  // Il luogo risponde a chi lo tocca: il Cappello parla, la bacchetta fa scintille.
  function saluta() { if (fase !== 'intro' || occupato) return; parlaFino = adesso + 1.300; Q.apertura.tocca?.(palco); }
  async function apri(s) {
    if (occupato === 'apro') return; occupato = 'apro'; Suono.avvia(); if (Suono.muto) Suono.muta(true); const accese = stato.quote; if (s) Object.assign(stato, s, { quote: accese }); else { scorda(); Object.assign(stato, { ordine: Q.mescola(stato.versione), scelte: {}, n: 0 }); }
    parlaFino = adesso + 1; Suono.parola(); Q.apertura.tocca?.(palco); umori(); proscenio.classList.add('via'); await aspetta(ridotto.matches ? 60 : 260); await palco.esce(); proscenio.hidden = true; scheda.style.visibility = ''; ribalta.style.opacity = 1;
    const su = presenta(); await muoviTelo(1, 1100); await su;
  }
  async function finale() {
    fase = 'finale'; occupato = true; $('indietro').hidden = $('raccolta').hidden = true; umori(); const e = Q.esito(date(), stato.versione), ritrai = ricordaRisultato(e); await muoviTelo(0, 800);
    // A sipario chiuso si monta l'ultima scena, ferma al suo primo secondo, e si spengono le luci di ribalta.
    const s = e.scena, prima = s.prima, li = [...ribalta.children], centro = (li.length - 1) / 2; scheda.style.visibility = 'hidden'; li.forEach(l => l.classList.remove('accesa', 'ora')); esito.hidden = false; svelato = e; esito.style.setProperty('--terreno', prima.terreno || e.terreno || ''); scriviEsito(); $('casa').ariaHidden = $('frase').ariaHidden = 'true';
    const intera = esito.offsetHeight, bassa = Math.min(intera, Math.max(78, teatro.clientHeight * .15)); esito.style.height = bassa + 'px';
    palco.buio = prima.buio || 0; palco.colori = atmosfera(prima.tinta); disponi(); palco.monta(s); montata = null; palco.inquadra(prima.q || null); palco.mostra(); palco.luce({ sole: prima.sole || s.sole }, 1); palco.folla = .15; aspetta(900).then(ritrai);
    // Primo atto: l'attesa. Le battute accompagnano il film fino alla svolta; un tocco le salta.
    const [prologo, annuncio] = e.battute, via = adesso; palco.gira(0, s.svolta); Suono.buio(); muoviTelo(1, 1300); await pausa(s.battuta || 900); await dice(prologo); const resta = (s.svolta - .7 - (adesso - via)) * 1000; if (resta > 0 && !ridotto.matches) await pausa(resta); dice(annuncio); await aspetta(ridotto.matches ? 900 : 700);
    // La svolta: arriva la luce del risultato, poi il nome.
    fase = 'esito'; accendiTitoli(T[e.tinta]); esito.style.setProperty('--terreno', e.terreno || ''); Suono.rivela(e.suono); palco.folla = 1; palco.gira(s.svolta); palco.luce({ colori: T[s.cielo || e.tinta], sole: s.sole, buio: 0 }, 1000);
    // La striscia si alza per il nome, e la camera va al suo posto.
    const [ritardo, corsa] = ridotto.matches ? [0, 1] : prima.stacco || [0, 1100]; aspetta(ritardo).then(() => palco.inquadra(null, corsa)); aspetta(ritardo).then(() => anima(bassa, intera, Math.max(1, corsa), h => { esito.style.height = h + 'px'; disponi(); }, { curva: E.va })).then(() => { esito.style.height = ''; disponi(); }); li.forEach((l, i) => setTimeout(() => l.classList.add('accesa'), ridotto.matches ? 0 : 500 + Math.abs(i - centro) * 40)); await aspetta(ridotto.matches ? 300 : s.svela || 2200);
    $('casa').ariaHidden = $('frase').ariaHidden = null; esito.classList.add('svelato'); scorda(); freccia(false); $('casa').focus({ preventScroll: true }); occupato = false;
  }
  $('ricomincia').onclick = async () => { if (occupato) return; occupato = true; await muoviTelo(0, 1200); Suono.riposo(); fase = 'intro'; Object.assign(stato, { ordine: null, scelte: {}, n: 0 }); esito.hidden = true; umori(); lampade(); inizio(); occupato = false; };

  // ---- Comandi ----
  const audio = $('audio'), icAudio = () => audio.setAttribute('aria-pressed', String(!Suono.muto)); audio.onclick = () => { Suono.muta(!Suono.muto); icAudio(); }; icAudio(); $('indietro').onclick = indietro;
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input')) return; if (e.key === 'l') { Lingua.altra(); return; } if (e.key === 'm') { audio.click(); return; } if (Pannello.aperto) return;
    if (fase === 'finale') { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !e.target.closest?.('#comandi')) salta?.(); return; } if (fase !== 'gioco') return; if (e.key === 'Backspace') { indietro(); return; }
    const b = [...risposte.querySelectorAll('button:not(:disabled)')], n = +e.key; if (!b.length) return; if (n >= 1 && n <= b.length) { b[n - 1].click(); return; }
    const col = getComputedStyle(risposte).gridTemplateColumns.split(' ').length, d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: col, ArrowUp: -col }[e.key]; if (!d) return; e.preventDefault(); const i = b.indexOf(document.activeElement); b[i < 0 ? 0 : Math.max(0, Math.min(b.length - 1, i + d))].focus();
  });
  addEventListener('pointermove', e => palco.guarda((e.clientX / innerWidth - .5) * 2, (e.clientY / innerHeight - .5) * 2));

  palco.colori = atmosfera(PRIMA); corrente = Q.domande[0]; riempi(corrente.testo, corrente.specie || corrente.risposte, corrente.veste, corrente.muta); inizio(); occupato = false;
  ciclo((ora, dt) => { adesso = ora; palco.parla = +(parlaFino > ora); palco.passo(ora, dt); }); document.fonts?.ready.then(rimisura);
  // L'attesa finisce quando c'è anche il carattere del titolo, ma non si aspetta più di un attimo.
  Promise.race([document.fonts?.ready, aspetta(700)]).then(Offline.aggiorna).then(() => { Attesa.fine(); Offline.prepara(); });

  // Per le prove: salta a una domanda o alla rivelazione senza rifare il giro. Non è usato dalla pagina.
  window.Teatro = {
    stato, get occupato() { return !!occupato; }, get fase() { return fase; }, percentuali: mostraQuote,
    async vai(id, scelte = {}) { Object.assign(stato, { ordine: Q.domande.map(d => d.id), scelte: { ...Object.fromEntries(Q.domande.map(d => [d.id, 0])), ...scelte } }); stato.n = stato.ordine.indexOf(id); svelato = null; montata = null; proscenio.hidden = true; esito.hidden = true; esito.classList.remove('svelato'); scheda.style.visibility = ''; ribalta.style.opacity = 1; posaTelo(1); palco.buio = 0; palco.colori = clima(Q.scena(perId[id])); umori(); await presenta(); },
    finale(scelte) { const ordine = Q.domande.map(d => d.id).filter(id => id in scelte); Object.assign(stato, { ordine, scelte, n: ordine.length }); return finale(); },
  };
})();
