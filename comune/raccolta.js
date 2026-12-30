// La pagina iniziale: tre bottoni grandi, uno per quiz. Sono tre finestre accese sullo stesso paesaggio: in fila su schermo largo, il castello sopra e le altre due sotto su schermo stretto.
// Bottoni e scritte li dispone il CSS; i disegni (viaggio.js) si adattano a loro.
(function () {
  if (!Attesa.libera()) return; // manca un file: resta il messaggio con «Riprova»
  const { rgb, hex, misto, contrasto, caso, ciclo, ridotto } = Motore, { t } = Lingua, $ = i => document.getElementById(i);
  // Sotto ogni titolo una riga sola, con lo stesso corpo nelle tre finestre: quello che sta nello span si vede solo su schermo largo.
  const QUIZ = [
    { id: 'cappello', chiave: 'teatro-del-cappello', sotto: { it: 'Cappello Parlante, 28 domande', en: 'Sorting Hat, 28 questions' } },
    { id: 'bacchetta', chiave: 'wizard-quiz-bacchetta', sotto: { it: 'Bottega<span> delle bacchette</span>, 7 domande', en: 'Wand shop, 7 questions' } },
    { id: 'patronus', chiave: 'wizard-quiz-patronus', sotto: { it: '5–38 domande, 142 Patronus', en: '5–38 questions<span>, 142 Patronuses</span>' } },
  ];
  // Un quiz lasciato a metà si riprende dalla sua pagina: qui lo si ricorda soltanto.
  const aMeta = q => { try { const s = JSON.parse(localStorage.getItem(q.chiave)); return s?.n > 0 && s.n < s.ordine.length ? s.n + 1 : 0; } catch { return 0; } };

  const palco = Palco.Palco({ cielo: $('cielo'), svg: $('fondali'), aria: $('aria') }); palco.umori = [1, 0, 3, 0]; palco.folla = .7;
  $('sipario').innerHTML = Sipario.svg(caso); $('anno').textContent = new Date().getFullYear();
  const tappe = QUIZ.map((q, i) => {
    const a = document.createElement('a'); a.className = 'tappa'; a.href = `${q.id}/index.html`;
    a.innerHTML = '<span class="carta"><span class="vetro"><canvas></canvas><svg class="fondo" aria-hidden="true"></svg></span><svg class="davanti" aria-hidden="true"></svg><span class="terra"><span><strong></strong><small></small></span></span></span>';
    a.onpointerenter = a.onfocus = () => indica(i); a.onpointerleave = a.onblur = () => indica(-1); return a;
  });
  $('tappe').replaceChildren(...tappe);

  let ora = '', pronta = false, largo, indicata = -1, vortice = null, giro = 0, passo = 0;
  // Indicare un quiz abbassa le luci intorno: resta accesa la sua finestra, e il luogo dentro si muove (stile.css).
  function indica(i) { if (indicata === i) return; indicata = i; tappe.forEach((a, k) => a.classList.toggle('accesa', k === i)); $('tappe').classList.toggle('scelta', i >= 0); if (pronta) palco.luce({ buio: i >= 0 ? .42 : 0 }, 320); }
  // I tre flussi del lago: a riposo ondeggiano appena sul posto, come le bandiere del castello; quando si indica il quiz girano e si intrecciano davvero.
  function avvolgi(ora, dt) { if (!vortice || ridotto.matches) return; passo += ((QUIZ[indicata]?.id === 'patronus' ? 2.6 : 0) - passo) * Math.min(1, dt * 3); giro += dt * passo; vortice.flussi([0, 1, 2].map(i => giro + .045 * Math.sin(ora * 1.3 + i * 2.1))).forEach((d, i) => vortice.pezzi[i].setAttribute('d', d)); }
  // Un risultato salvato che oggi non si sa più disegnare vale come nessun risultato: il menu si apre lo stesso.
  const VALIDO = { cappello: e => 'GRHS'.includes(e), bacchetta: e => e.legno in Disegno.LEGNI, patronus: e => Bestiario.NOMI.includes(e) }, esito = id => { const e = Profilo.risultato(id)?.id; return e && VALIDO[id](e) ? e : null; };
  // La luce ad anelli dentro una finestra, con il centro in (x, y) e grande in proporzione ad alta.
  function illumina(a, colori, x, y, alta, giro) {
    const tela = a.querySelector('canvas'), w = tela.offsetWidth, h = tela.offsetHeight, d = Math.min(devicePixelRatio || 1, 2), g = tela.getContext('2d'); tela.width = w * d; tela.height = h * d; tela.style.setProperty('--x', x + 'px'); tela.style.setProperty('--y', y + 'px');
    g.setTransform(d, 0, 0, d, 0, 0); Palco.anelli(g, w, h, x, y, .34 * alta / Math.hypot(w, h), k => Palco.sfuma(colori, k), { n: 9, t: giro * 2.1, scala: .6 });
  }
  function monta() {
    if (!pronta) return;
    const w = $('teatro').clientWidth, h = $('teatro').clientHeight, u = 1000 / h, X = x => 500 + (x - w / 2) * u, box = e => e.getBoundingClientRect(), casa = esito('cappello'), prima = largo; largo = w / h >= 1.2;
    // Su schermo largo il castello sta in mezzo: cambia anche l'ordine nella pagina, così la tastiera segue quello che si vede.
    if (largo !== prima) $('tappe').append(...(largo ? [1, 0, 2] : [0, 1, 2]).map(i => tappe[i]));
    // Le finestre nell'ordine del paesaggio: bottega, castello, lago.
    const fila = [1, 0, 2].map(i => tappe[i]), R = fila.map(a => { const q = box(a.querySelector('.vetro')); return { x0: X(q.left), x1: X(q.right), y0: q.top * u, y1: q.bottom * u }; }), { luoghi, scena } = Viaggio.paesaggio({ larga: w * u, finestre: R, casa, bacchetta: esito('bacchetta'), patronus: esito('patronus') }), su = 90;
    fila.forEach((a, i) => {
      const { luce, fuoco, fondo, davanti, flussi } = luoghi[i], r = R[i], vista = q => `${r.x0} ${r.y0 - q} ${r.x1 - r.x0} ${r.y1 - r.y0 + q}`, f = a.querySelector('.fondo'), d = a.querySelector('.davanti');
      f.setAttribute('viewBox', vista(0)); f.innerHTML = fondo; d.setAttribute('viewBox', vista(su)); d.innerHTML = davanti; if (i === 2) vortice = flussi && { flussi, pezzi: d.querySelectorAll('.flusso') }; Object.assign(d.style, { top: -su / u + 'px', height: (r.y1 - r.y0 + su) / u + 'px' });
      illumina(a, luce, (fuoco[0] - r.x0) / u, (fuoco[1] - r.y0) / u, (r.y1 - r.y0) / u * .8, i);
    });
    palco.colori = Viaggio.cielo(casa, largo); palco.misura(w, h, { x: 0, y: 0, w, h }); palco.monta(scena); palco.luce({ sole: scena.sole }, 1); $('teatro').classList.add('pronta');
    // Il paesaggio sale dal palco solo la prima volta e quando è arrivato un risultato nuovo.
    const segno = largo + JSON.stringify(QUIZ.map(q => esito(q.id))); if (segno !== ora) { ora = segno; palco.entra(); } else palco.mostra();
  }
  function scrivi() {
    $('tappe').setAttribute('aria-label', t({ it: 'Scegli un quiz', en: 'Choose a quiz' }));
    // Su schermo stretto le parole nello span si tolgono, così resta una riga sola.
    Progetto.firma($('credito'), { it: 'Domande <span>e punteggi dai quiz </span>di WizardMore. Progetto amatoriale, non ufficiale.', en: 'Questions <span>and scoring </span>from WizardMore<span> quizzes</span>. An unofficial fan project.' });
    tappe.forEach((a, i) => { const q = QUIZ[i], n = aMeta(q), r = Profilo.risultato(q.id), p = Profilo.QUIZ.find(x => x.id === q.id); a.querySelector('strong').textContent = t(p.tuo); const s = a.querySelector('small'); if (n || r) s.textContent = n ? t({ it: `Riprendi dalla domanda ${n}`, en: `Resume from question ${n}` }) : t(r.nome).replace(/-/g, '-\u2060'); else s.innerHTML = t(q.sotto); a.classList.toggle('fatta', !!r && !n); });
    const fatti = Profilo.fatti(), b = $('profilo'); b.querySelector('span').textContent = t({ it: 'Profilo', en: 'Profile' }); b.setAttribute('aria-label', t({ it: `Il tuo profilo, ${fatti} di 3`, en: `Your profile, ${fatti} of 3` })); b.querySelectorAll('i').forEach((e, i) => e.classList.toggle('acceso', !!Profilo.risultato(QUIZ[i].id)));
    monta();
  }
  $('profilo').onclick = Profilo.apri; Profilo.alChiudere(scrivi);
  Lingua.selettore($('lingua')); Lingua.alCambio(scrivi); scrivi(); addEventListener('pageshow', e => { if (e.persisted) scrivi(); });
  // I disegni prendono le misure dai bottoni: aspetta il carattere giusto, ma non più di un attimo.
  Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 700))]).then(Offline.aggiorna).then(() => { pronta = true; monta(); ciclo((ora, dt) => { palco.passo(ora, dt); avvolgi(ora, dt); }); Attesa.fine(); Offline.prepara(); });
  addEventListener('pointermove', e => palco.guarda((e.clientX / innerWidth - .5) * 2, (e.clientY / innerHeight - .5) * 2));
  let attesa; addEventListener('resize', () => { clearTimeout(attesa); attesa = setTimeout(monta, 60); });
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input')) return; if (e.key === 'l') Lingua.altra(); else if (!Pannello.aperto) $('tappe').children[+e.key - 1]?.click(); });
})();
