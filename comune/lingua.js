// Lingua dell'app: italiano o inglese. Ogni testo è un oggetto { it, en }.
// Si sceglie dalle due caselle, vale per tutta la raccolta e resta solo in questo browser. ?lang=en la forza dall'indirizzo.
(function () {
  const CHIAVE = 'wizard-quiz-lingua', VALIDE = ['it', 'en'], ascolti = [];
  const chiesta = new URLSearchParams(location.search).get('lang');
  const salvata = (() => { try { return localStorage.getItem(CHIAVE); } catch { return null; } })();
  let ora = [chiesta, salvata].find(l => VALIDE.includes(l)) || ((navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en');
  document.documentElement.lang = ora;
  const t = v => v == null ? '' : typeof v === 'string' ? v : v[ora] ?? v.it;
  function cambia(l) {
    if (!VALIDE.includes(l) || l === ora) return;
    ora = l; document.documentElement.lang = l;
    try { localStorage.setItem(CHIAVE, l); } catch { }
    ascolti.forEach(f => f());
  }
  // Le due lingue una accanto all'altra: quella in uso è accesa.
  function selettore(el) {
    const caselle = VALIDE.map(l => { const b = document.createElement('button'); b.type = 'button'; b.lang = l; b.textContent = l.toUpperCase(); b.title = { it: 'Italiano', en: 'English' }[l]; b.setAttribute('aria-label', b.title); b.onclick = e => { e.stopPropagation(); cambia(l); }; return b; });
    const scrivi = () => { el.setAttribute('aria-label', t({ it: 'Lingua', en: 'Language' })); caselle.forEach(b => b.setAttribute('aria-pressed', String(b.lang === ora))); };
    el.classList.add('lingue'); el.setAttribute('role', 'group'); el.replaceChildren(...caselle); ascolti.push(scrivi); scrivi();
  }
  const altra = () => cambia(ora === 'it' ? 'en' : 'it');
  window.Lingua = { get ora() { return ora; }, t, cambia, altra, selettore, alCambio: f => ascolti.push(f) };
})();
