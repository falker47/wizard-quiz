// Il profilo: i tre risultati ricordati solo in questo browser, il loro pannello e il manifesto da condividere.
(function () {
  const { t } = Lingua, { el, cartone } = Cartolina, CHIAVE = 'wizard-quiz-profilo', RADICE = new URL('..', document.currentScript.src).href;
  const QUIZ = [
    { id: 'cappello', nome: { it: 'Il Cappello Parlante', en: 'The Sorting Hat' }, corto: { it: 'Cappello', en: 'Hat' }, mio: { it: 'La mia casa', en: 'My house' }, tuo: { it: 'La tua casa', en: 'Your house' }, manca: { it: 'Casa ancora da scoprire', en: 'House yet to be found' }, invito: { it: 'Scopri la tua casa', en: 'Find your house' } },
    { id: 'bacchetta', nome: { it: 'La Bacchetta', en: 'The Wand' }, corto: { it: 'Bacchetta', en: 'Wand' }, mio: { it: 'La mia bacchetta', en: 'My wand' }, tuo: { it: 'La tua bacchetta', en: 'Your wand' }, manca: { it: 'Bacchetta ancora da trovare', en: 'Wand yet to be found' }, invito: { it: 'Trova la tua bacchetta', en: 'Find your wand' } },
    { id: 'patronus', nome: { it: 'Il Patronus', en: 'The Patronus' }, corto: { it: 'Patronus', en: 'Patronus' }, mio: { it: 'Il mio Patronus', en: 'My Patronus' }, tuo: { it: 'Il tuo Patronus', en: 'Your Patronus' }, manca: { it: 'Patronus ancora da evocare', en: 'Patronus yet to be conjured' }, invito: { it: 'Evoca il tuo Patronus', en: 'Conjure your Patronus' } },
  ].map(q => ({ ...q, pagina: `${RADICE}${q.id}/index.html` }));

  const leggi = () => { try { const p = JSON.parse(localStorage.getItem(CHIAVE)); return p && typeof p === 'object' ? p : {}; } catch { return {}; } };
  const scrivi = p => { try { localStorage.setItem(CHIAVE, JSON.stringify(p)); return true; } catch { return false; } };
  const risultato = id => { const r = leggi()[id]; return r?.nome ? r : null; };
  // Se la memoria del browser è piena si rinuncia alla figura, non al risultato.
  function salva(id, r) { const p = leggi(); p[id] = r; if (!scrivi(p) && r.foto) { p[id] = { ...r, foto: '' }; scrivi(p); } }
  const rinomina = nome => { const p = leggi(); p.nome = nome; scrivi(p); }, cancella = () => { try { localStorage.removeItem(CHIAVE); } catch { } };
  const fatti = () => QUIZ.filter(q => risultato(q.id)).length;
  // Il primo test non ancora fatto, partendo da quello dopo.
  const prossimo = id => { const i = QUIZ.findIndex(q => q.id === id); return [...QUIZ.slice(i + 1), ...QUIZ.slice(0, Math.max(0, i))].find(q => !risultato(q.id)); };

  // La spiegazione di un risultato salvato. I testi di quel quiz si caricano solo adesso, in un riquadro nascosto: così non toccano quelli della pagina aperta.
  // Senza rete i file li dà sw.js, che serve solo i riquadri con un indirizzo vero; con il doppio clic, invece, si può scrivere solo in uno senza indirizzo.
  const TESTI = { cappello: ['domande', 'guida'], bacchetta: ['domande', 'guida'], patronus: ['guida'] };
  function capitoli(id, chi) {
    const f = document.createElement('iframe'), aperto = Offline.attivo ? new Promise(si => { f.onload = si; f.src = `${RADICE}comune/vuota.html`; }) : Promise.resolve(); f.hidden = true; document.body.append(f);
    const carica = nome => new Promise((si, no) => { const d = f.contentDocument, s = d.createElement('script'); s.src = `${RADICE}${id}/src/${nome}.js`; s.onload = si; s.onerror = () => no(new Error('testi non trovati')); d.head.append(s); });
    return TESTI[id].reduce((p, nome) => p.then(() => carica(nome)), aperto).then(() => f.contentWindow.Guida.di(chi).capitoli).finally(() => f.remove());
  }

  function condividi() {
    const p = leggi(), nome = (p.nome || '').trim(), titolo = () => nome ? t({ it: `Il profilo di ${nome}`, en: `${nome}’s profile` }) : t({ it: 'Il mio profilo magico', en: 'My wizarding profile' });
    const voci = () => QUIZ.map(q => { const r = risultato(q.id); return r ? { sopra: q.mio, nome: r.nome, frase: r.frase, tinta: r.tinta, foto: r.foto } : { sopra: q.nome, manca: q.manca }; });
    // Se una spiegazione non si carica, resta la sua locandina.
    const complete = () => Promise.all(voci().map((v, i) => v.manca ? v : capitoli(QUIZ[i].id, risultato(QUIZ[i].id).id).then(capitoli => ({ ...v, capitoli }), () => v)));
    Cartolina.condividi({
      titolo: { it: 'Condividi il profilo', en: 'Share your profile' }, tinta: 'viola', file: Cartolina.nomeFile(nome || t({ it: 'profilo', en: 'profile' })),
      testo: () => { const v = QUIZ.map(q => risultato(q.id)).filter(Boolean).map(r => t(r.nome)).join(', '); return t({ it: `Il mio profilo magico: ${v}.`, en: `My wizarding profile: ${v}.` }); },
      semplice: () => Cartolina.manifesto(titolo(), voci()), dettagli: async () => Cartolina.manifestone(titolo(), await complete()),
    });
  }

  function apri() {
    let chiedo = false;
    Pannello.apri({
      titolo: { it: 'Il tuo profilo', en: 'Your profile' }, tinta: 'viola', tipo: 'profilo', chiuso: () => ascolti.forEach(f => f()),
      disegna(corpo, piede) {
        const p = leggi(), n = fatti(), riga = el('label', 'firma'), campo = el('input');
        riga.append(el('span', '', t({ it: 'Il tuo nome', en: 'Your name' })), campo); campo.type = 'text'; campo.maxLength = 24; campo.autocomplete = 'off'; campo.value = p.nome || ''; campo.placeholder = t({ it: 'facoltativo', en: 'optional' }); campo.oninput = () => rinomina(campo.value);
        const carte = el('ul', 'ritratti'); carte.append(...QUIZ.map(q => {
          const r = risultato(q.id), li = el('li'), a = el('a', r ? 'ritratto' : 'ritratto vuoto'), c = r ? cartone(r.tinta) : { terra: '#2c0a1b', testo: '#ffe6bd', dosso: '#4d1229' }; a.href = q.pagina; for (const k in c) a.style.setProperty('--' + k, c[k]);
          const foto = el('span', 'foto'); if (r?.foto) { const i = el('img'); i.src = r.foto; i.alt = ''; foto.append(i); } else foto.textContent = r ? '' : '?';
          const testo = el('span', 'didascalia'); testo.append(el('small', '', t(r ? q.tuo : q.nome)), el('strong', '', t(r ? r.nome : q.invito))); a.append(foto, testo); if (r) a.title = t({ it: 'Rifai il quiz', en: 'Take the quiz again' }); li.append(a); return li;
        }));
        const nota = el('p', 'avviso', t({ it: 'Il profilo resta in questo browser: nessuno lo vede, se non lo condividi tu.', en: 'Your profile stays in this browser: nobody sees it unless you share it.' })); corpo.append(riga, carte, nota);
        const tasto = (classe, testo, fai) => { const b = el('button', classe, t(testo)); b.type = 'button'; b.onclick = fai; return b; };
        if (chiedo) {
          const d = el('p', 'domandina', t({ it: 'Cancello nome e risultati? Non si torna indietro.', en: 'Delete your name and results? This can’t be undone.' })); d.setAttribute('role', 'alert');
          const no = tasto('filo', { it: 'No, tienili', en: 'No, keep them' }, () => { chiedo = false; Pannello.ridisegna(); }); piede.append(d, tasto('biglietto', { it: 'Sì, cancella', en: 'Yes, delete' }, () => { cancella(); chiedo = false; Pannello.ridisegna(); document.getElementById('pannello-titolo').focus(); }), no); requestAnimationFrame(() => no.focus());
        } else if (n || p.nome) { if (n) piede.append(tasto('biglietto', { it: 'Condividi', en: 'Share' }, condividi)); piede.append(tasto('filo', { it: 'Cancella profilo', en: 'Delete profile' }, () => { chiedo = true; Pannello.ridisegna(); })); }
      },
    });
  }
  const ascolti = [];
  window.Profilo = { QUIZ, RADICE, leggi, risultato, salva, fatti, prossimo, apri, condividi, alChiudere: f => ascolti.push(f) };
})();
