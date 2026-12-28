// Lingua dell'app: italiano o inglese. Ogni testo è un oggetto { it, en }.
// Si sceglie con il pulsante, vale per tutta la raccolta e resta solo in questo browser. ?lang=en la forza dall'indirizzo.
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
  // Il pulsante mostra la lingua a cui si passa.
  function pulsante(b) {
    const scrivi = () => { const a = ora === 'it' ? 'en' : 'it'; b.textContent = a.toUpperCase(); b.lang = a; b.title = a === 'en' ? 'Switch to English' : 'Passa all’italiano'; b.setAttribute('aria-label', b.title); };
    b.onclick = e => { e.stopPropagation(); cambia(ora === 'it' ? 'en' : 'it'); };
    ascolti.push(scrivi); scrivi();
  }
  window.Lingua = { get ora() { return ora; }, t, cambia, pulsante, alCambio: f => ascolti.push(f) };
})();
