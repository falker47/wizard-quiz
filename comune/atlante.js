// La guida da sfogliare prima di ogni quiz: tutte le case, le bacchette, i Patronus. Un elenco compatto e, per ogni voce, la sua scheda.
// Schermo largo: elenco a sinistra, scheda a destra. Schermo stretto: prima l'elenco, poi la scheda; si torna indietro con la freccia o con il tasto del telefono.
// Il contenuto lo dice ogni quiz (Quiz.atlante): { invito, titolo, tinta, sezioni: [{ nome, tinta, veste, cerca, prologo, gruppi }] }.
//   veste: 'grandi' (riquadri con la luce ad anelli), 'griglia' (riquadri piccoli) o 'famiglie' (gruppi che si aprono sul posto); colonne e forma (larghezza / altezza della figura) dicono come si dispongono i riquadri, affianca mette la scritta accanto alla figura.
//   gruppi: [{ id, nome, parole, figura, voci }]; parole sono i nomi con cui la ricerca trova tutto il gruppo.
//   una voce: { id, nome, nota, tinta, capitoli, chiusi, figura(), grande() }. Una figura è { q: [x, y, largo, alto], pezzi, colori, sole }; grande() se nella scheda è un'altra; chiusi se i capitoli si aprono uno alla volta.
(function () {
  const { t } = Lingua, { el, cartone, capitolo, fascia, figurina, tavola } = Cartolina, largo = matchMedia('(min-width: 800px)'), { ridotto } = Motore;
  const PAROLE = { nessuno: { it: 'Nessuna voce con questo nome.', en: 'Nothing by that name.' }, trovati: n => n === 1 ? { it: '1 risultato', en: '1 result' } : { it: `${n} risultati`, en: `${n} results` }, prima: { it: 'Precedente', en: 'Previous' }, dopo: { it: 'Successivo', en: 'Next' }, svuota: { it: 'Cancella la ricerca', en: 'Clear the search' } };
  const semplice = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), freccia = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

  function apri(A) {
    const stato = { sezione: 0, gruppo: null, cerca: '', voce: null, capitolo: 0, su: 0 }; let lista, scheda, casella;
    const S = () => A.sezioni[stato.sezione], alfabeto = v => S().alfabeto === false ? v : [...v].sort((a, b) => t(a.nome).localeCompare(t(b.nome), Lingua.ora)), diGruppo = g => alfabeto(g.voci), tutte = () => [...(S().prologo ? [S().prologo] : []), ...S().gruppi.flatMap(diGruppo)];
    // Si cerca nelle due lingue, dall'inizio di ogni parola: «gufo» trova i gufi, «cane» tutti i cani. Prima chi comincia così. Un plurale che non trova niente si riprova senza la fine: «volpi», «volp».
    function trova() { const q = semplice(stato.cerca).split(/\s+/).filter(Boolean), v = cerca(q); return v.length ? v : cerca(q.map(k => k.length > 3 ? k.replace(/(es|[aeios])$/, '') : k)); }
    function cerca(q) {
      const sa = v => semplice(`${v.nome.it} ${v.nome.en}`).split(/[\s-]+/), dice = (parole, k) => parole.some(p => p.startsWith(k));
      return S().gruppi.flatMap(g => { const di = (g.parole || '').split(' '); return g.voci.map(v => ({ v, p: q.every(k => dice(sa(v), k)) ? (semplice(t(v.nome)).startsWith(q[0]) ? 0 : 1) : q.every(k => dice(sa(v), k) || dice(di, k)) ? 2 : 3 })); }).filter(x => x.p < 3).sort((a, b) => a.p - b.p || t(a.v.nome).localeCompare(t(b.v.nome), Lingua.ora)).map(x => x.v);
    }
    const fila = () => stato.cerca.trim() ? trova() : tutte(), voce = () => tutte().find(v => v.id === stato.voce) || tutte()[0];

    // Le figure piccole si disegnano solo quando stanno per vedersi: i Patronus sono 142.
    // Una per fotogramma, così l'elenco scorre anche mentre i fili si tessono; quelle già passate di lì saltano il turno.
    const coda = new Set(); let gira = false; const disegna = () => { const q = coda.values().next().value; if (!q) { gira = false; return; } coda.delete(q); if (q.isConnected) { guardia.unobserve(q); q.innerHTML = figurina(q._f(), tavola(q._t)); } requestAnimationFrame(disegna); };
    const guardia = new IntersectionObserver(visti => { for (const { target: q, isIntersecting } of visti) isIntersecting ? coda.add(q) : coda.delete(q); if (coda.size && !gira) { gira = true; disegna(); } }, { rootMargin: '120px' });
    const quadro = (figura, tinta) => { const q = el('span', 'quadro'); q._f = figura; q._t = tinta; guardia.observe(q); return q; };
    const colora = (e, tinta) => { const c = cartone(tinta); e.style.cssText = `--terra:${c.terra};--testo:${c.testo};--dosso:${c.dosso};--velo:${tinta === 'patrono' ? '#1b2f6e' : TINTE[tinta][1]}`; return e; };
    function tessera(v, grande) {
      const b = colora(el('button', 'tessera'), v.tinta), scritta = el('span', 'nome', t(v.nome)); b.type = 'button'; b._v = v.id; if (grande && v.nota) scritta.append(el('small', '', t(v.nota)));
      b.append(grande ? fascia(v.tinta, v.figura()) : quadro(v.figura, v.tinta), scritta); b.onclick = () => entra(v, b); return b;
    }
    const segna = () => { for (const b of lista.querySelectorAll('.tessera')) if (b._v === stato.voce) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); };
    const griglia = (voci, grande) => { const d = el('div', grande ? 'grandi' : 'griglia'), { colonne, forma, affianca } = S(); d.classList.toggle('affianco', !!affianca); if (colonne) d.style.setProperty('--colonne', colonne); if (forma) d.style.setProperty('--forma', forma); d.append(...voci.map(v => tessera(v, grande))); return d; };

    // Una famiglia: un riquadro che si apre sotto di sé. Una alla volta, così l'elenco resta corto.
    function famiglia(g) {
      const b = colora(el('button', 'famiglia'), S().tinta), membri = el('div', 'membri'), scritta = el('span', 'nome', t(g.nome)); b.type = 'button'; b._g = g.id; membri.id = 'famiglia-' + g.id; membri.hidden = true; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', membri.id);
      scritta.append(el('small', '', String(g.voci.length))); b.append(quadro(g.figura, S().tinta), scritta); b._apri = si => { b.setAttribute('aria-expanded', String(si)); membri.hidden = !si; membri.replaceChildren(...(si ? [griglia(diGruppo(g))] : [])); };
      b.onclick = () => { stato.gruppo = stato.gruppo === g.id ? null : g.id; for (const x of lista.querySelectorAll('.famiglia')) x._apri(x._g === stato.gruppo); segna(); if (stato.gruppo) mostra(b); }; return [b, membri];
    }
    // Porta un riquadro in cima all'elenco; «se» solo quando non si vede già.
    function mostra(b, se) { const q = b.getBoundingClientRect(), r = lista.getBoundingClientRect(); if (se && q.top >= r.top && q.bottom <= r.bottom) return; lista.scrollTo({ top: lista.scrollTop + q.top - r.top - 5, behavior: ridotto.matches || se ? 'auto' : 'smooth' }); }

    function riempi() {
      const s = S(), cerca = stato.cerca.trim(); lista.replaceChildren();
      if (cerca) { const v = trova(), conta = el('p', 'conta', t(v.length ? PAROLE.trovati(v.length) : PAROLE.nessuno)); conta.setAttribute('role', 'status'); lista.append(conta, griglia(v)); }
      else {
        if (s.prologo) { const b = colora(el('button', 'tessera prologo'), s.prologo.tinta); b.type = 'button'; b._v = s.prologo.id; b.append(quadro(s.prologo.figura, s.prologo.tinta), el('span', 'nome', t(s.prologo.nome))); b.onclick = () => entra(s.prologo, b); lista.append(b); }
        if (s.veste === 'famiglie') { const d = el('div', 'famiglie'); d.append(...s.gruppi.flatMap(famiglia)); lista.append(d); for (const x of d.querySelectorAll('.famiglia')) if (x._g === stato.gruppo) x._apri(true); }
        else for (const g of s.gruppi) { if (g.nome) lista.append(el('h3', '', t(g.nome))); lista.append(griglia(diGruppo(g), s.veste === 'grandi')); }
      }
      segna();
    }

    function scrivi() {
      const v = voce(), f = fascia(v.tinta, (v.grande || v.figura)()), testa = el('div', 'testa'), nome = el('h3', 'chi', t(v.nome)); nome.tabIndex = -1; scheda.replaceChildren(testa); testa.append(f);
      if (fila().length > 1) testa.append(...[[-1, PAROLE.prima, 'M15 5L8 12L15 19'], [1, PAROLE.dopo, 'M9 5L16 12L9 19']].map(([d, p, segno]) => { const b = el('button', d < 0 ? 'prima' : 'dopo'); b.type = 'button'; b.title = t(p); b.setAttribute('aria-label', t(p)); b.innerHTML = freccia(segno); b.onclick = () => sfoglia(d); return b; }));
      scheda.append(nome); if (v.nota) scheda.append(el('p', 'nota', t(v.nota)));
      if (v.chiusi) v.capitoli.forEach((c, i) => { const d = el('details'); d.name = 'capitoli'; d.open = i === stato.capitolo; d.append(el('summary', '', t(c.titolo))); capitolo(c, d, true); d.firstChild.onclick = () => requestAnimationFrame(() => { if (!d.open) return; stato.capitolo = i; scorre(); const q = d.getBoundingClientRect(), r = scheda.getBoundingClientRect(); if (q.bottom > r.bottom || q.top < r.top) scheda.scrollTo({ top: scheda.scrollTop + Math.min(q.top - r.top - 4, q.bottom - r.bottom + 16), behavior: ridotto.matches ? 'auto' : 'smooth' }); }); scheda.append(d); });
      else scheda.append(...v.capitoli.map(c => capitolo(c)));
      scheda.scrollTop = 0; scorre();
    }
    function scorre() { if (scheda.scrollHeight > scheda.clientHeight + 1) scheda.tabIndex = 0; else scheda.removeAttribute('tabindex'); }
    function sfoglia(d) { const f = fila(), i = f.findIndex(v => v.id === voce().id); stato.voce = f[(i + d + f.length) % f.length].id; scrivi(); segna(); scheda.querySelector(d < 0 ? '.prima' : '.dopo').focus({ preventScroll: true }); if (largo.matches) svela(); }
    // Riporta in vista nell'elenco la voce aperta, aprendo la sua famiglia se serve.
    function svela() {
      const g = !stato.cerca.trim() && S().veste === 'famiglie' && S().gruppi.find(g => g.voci.some(v => v.id === stato.voce)); if (g && stato.gruppo !== g.id) { stato.gruppo = g.id; for (const x of lista.querySelectorAll('.famiglia')) x._apri(x._g === g.id); segna(); }
      const b = [...lista.querySelectorAll('.tessera')].find(b => b._v === stato.voce); if (b) mostra(b, true); return b;
    }
    function entra(v) { stato.voce = v.id; scrivi(); segna(); if (largo.matches) return; Pannello.entra(() => svela()?.focus({ preventScroll: true })); scheda.querySelector('.chi').focus({ preventScroll: true }); }

    Pannello.apri({
      titolo: A.titolo, tinta: A.tinta, tipo: 'atlante', chiuso: () => guardia.disconnect(),
      disegna(corpo) {
        const s = S(), elenco = el('div', 'elenco'); lista = el('div', 'lista'); scheda = el('article', 'voce prosa');
        if (A.sezioni.length > 1) Pannello.linguette(A.sezioni, stato.sezione, i => Object.assign(stato, { sezione: i, gruppo: null, cerca: '', voce: null, su: 0 }));
        if (s.cerca) {
          const barra = el('label', 'cerca'), togli = el('button', 'togli'); casella = el('input'); casella.type = 'search'; casella.placeholder = t(s.cerca); casella.setAttribute('aria-label', t(s.cerca)); casella.autocomplete = 'off'; casella.spellcheck = false; casella.enterKeyHint = 'search'; casella.value = stato.cerca;
          togli.type = 'button'; togli.title = t(PAROLE.svuota); togli.setAttribute('aria-label', t(PAROLE.svuota)); togli.innerHTML = freccia('M6 6L18 18M18 6L6 18'); togli.hidden = !stato.cerca; const cambia = q => { stato.cerca = q; togli.hidden = !q; riempi(); lista.scrollTop = 0; };
          casella.oninput = () => cambia(casella.value); casella.onkeydown = e => { if (e.key === 'Escape' && casella.value) { e.preventDefault(); e.stopPropagation(); casella.value = ''; cambia(''); } else if (e.key === 'Enter') casella.blur(); }; togli.onclick = e => { e.preventDefault(); casella.value = ''; cambia(''); casella.focus(); };
          barra.innerHTML = freccia('M10.500 4a6.500 6.500 0 1 0 .1 0M15.500 15.500L20.500 20.500'); barra.append(casella, togli); elenco.append(barra);
        }
        elenco.append(lista); corpo.append(elenco, scheda); riempi(); lista.scrollTop = stato.su; lista.onscroll = () => stato.su = lista.scrollTop; scrivi();
      },
    });
  }
  window.Atlante = { apri };
})();
