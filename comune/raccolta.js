// La pagina iniziale: il sipario chiuso e una locandina per ogni quiz.
(function () {
  const { rgb, hex, misto, contrasto, caso } = Motore, { t } = Lingua, F = Forbici, $ = i => document.getElementById(i), OMBRA = '#14060f';
  const traccia = p => `<path d="${p.d}" ${p.t ? `transform="${p.t}"` : ''} ${p.s ? `fill="none" stroke="${p.luce || OMBRA}" stroke-width="${p.s}" stroke-linecap="round"` : `fill="${p.luce || OMBRA}"`}${p.f ? ` opacity="${p.f}"` : ''}/>`;
  const giri = [0, 1, 2].map(i => ({ d: 'M' + F.ricciolo(100, 96, 96, 1, i * 2.094, 70).slice(1), s: 3.5, luce: '#cfe6ff', f: .75 }));
  // Figure in un riquadro 200×200.
  const QUIZ = [
    { id: 'cappello', chiave: 'teatro-del-cappello', tinta: 'oro', nome: { it: 'Il Cappello Parlante', en: 'The Sorting Hat' }, sotto: { it: '28 domande, quattro case', en: '28 questions, four houses' },
      figura: [{ t: 'translate(98 176) scale(.86)', d: F.CAPPELLO }, { t: 'translate(98 176) scale(.86)', d: F.PIEGHE, s: 2.500, luce: '#a5533f' }, { t: 'translate(98 176) scale(.86)', d: F.OCCHI + F.BOCCA, luce: '#ffd68a' }] },
    { id: 'bacchetta', chiave: 'wizard-quiz-bacchetta', tinta: 'petrolio', nome: { it: 'La Bacchetta', en: 'The Wand' }, sotto: { it: '7 domande, 38 legni', en: '7 questions, 38 woods' },
      figura: [...Disegno.forme({ colore: 'chiaro', impugnatura: 'intagliata', lunga: 372 }, 'translate(100 104) rotate(-42) scale(.56) translate(-186 0)'), { d: F.stella(178, 34, 24), luce: '#ffffff' }] },
    { id: 'patronus', chiave: 'wizard-quiz-patronus', tinta: 'patrono', nome: { it: 'Il Patronus', en: 'The Patronus' }, sotto: { it: 'Da 5 a 38 parole, 142 forme', en: '5 to 38 words, 142 shapes' },
      figura: [...giri, ...F.ombraDi('cervo', 104, 190, 172, { luce: '#f1f9ff', occhi: '#24407f' })] },
  ];
  // Un quiz lasciato a metà si riprende dalla sua pagina: qui lo si ricorda soltanto.
  const aMeta = q => { try { const s = JSON.parse(localStorage.getItem(q.chiave)); return s?.n > 0 && s.n < s.ordine.length ? s.n + 1 : 0; } catch { return 0; } };

  $('sipario').innerHTML = Sipario.svg(caso); $('anno').textContent = new Date().getFullYear();
  const carte = QUIZ.map((q, i) => {
    const c = TINTE[q.tinta].map(rgb), notte = q.tinta === 'patrono', scuro = notte ? c[0] : c[5]; let terra = misto(c[0], scuro, .3); const testo = notte ? c[5] : c[2]; while (contrasto(terra, testo) < 6) terra = misto(terra, scuro, .12);
    const a = document.createElement('a'); a.className = 'finestra locandina'; a.href = `${q.id}/index.html`; a._c = c;
    a.style.cssText = `--i:${i};--terra:${hex(terra)};--testo:${hex(testo)};--dosso:${hex(misto(terra, c[3], .55))}`;
    a.innerHTML = `<span class="carta"><canvas></canvas><span class="velo"><svg viewBox="0 0 200 200" class="figura" aria-hidden="true">${q.figura.map(traccia).join('')}</svg></span><span class="terra"><span><strong></strong><small></small></span></span></span>`;
    return a;
  });
  $('locandine').replaceChildren(...carte);

  function dipingi() {
    for (const [i, a] of carte.entries()) {
      const q = a.querySelector('canvas'), v = a.querySelector('.velo'), w = a.offsetWidth, h = a.offsetHeight, d = Math.min(devicePixelRatio || 1, 2), X = v.offsetLeft + v.offsetWidth / 2, Y = v.offsetTop + v.offsetHeight / 2; q.width = w * d; q.height = h * d; q.style.setProperty('--x', X + 'px'); q.style.setProperty('--y', Y + 'px');
      const g = q.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); Palco.anelli(g, w, h, X, Y, .34 * Math.max(v.offsetHeight, 60) / Math.hypot(w, h), k => Palco.sfuma(a._c, k), { n: 9, t: i * 2.1, scala: .6 });
    }
  }
  function scrivi() {
    $('locandine').setAttribute('aria-label', t({ it: 'Scegli un quiz', en: 'Choose a quiz' }));
    $('credito').textContent = t({ it: 'Domande e punteggi dai quiz di WizardMore. Progetto amatoriale, non ufficiale.', en: 'Questions and scoring from WizardMore quizzes. An unofficial fan project.' });
    carte.forEach((a, i) => { const q = QUIZ[i], n = aMeta(q); a.querySelector('strong').textContent = t(q.nome); const r = Profilo.risultato(q.id), p = Profilo.QUIZ.find(x => x.id === q.id); a.querySelector('small').textContent = n ? t({ it: `Riprendi dalla domanda ${n}`, en: `Resume from question ${n}` }) : r ? `${t(p.tuo)}: ${t(r.nome)}` : t(q.sotto); });
    const fatti = Profilo.fatti(), b = $('profilo'); b.firstElementChild.textContent = t({ it: 'Il tuo profilo', en: 'Your profile' }); b.lastElementChild.textContent = t({ it: `${fatti} di 3`, en: `${fatti} of 3` });
    dipingi();
  }
  $('profilo').onclick = Profilo.apri; Profilo.alChiudere(scrivi);
  Lingua.selettore($('lingua')); Lingua.alCambio(scrivi); scrivi(); addEventListener('pageshow', scrivi); document.fonts?.ready.then(dipingi);
  let attesa; addEventListener('resize', () => { clearTimeout(attesa); attesa = setTimeout(dipingi, 60); });
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input')) return; if (e.key === 'l') Lingua.altra(); else if (!Pannello.aperto) carte[+e.key - 1]?.click(); });
  requestAnimationFrame(() => $('locandine').classList.add('viva'));
})();
