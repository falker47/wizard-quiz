// Percentuali facoltative, spente di base. Due forme: stendardi (poche voci fisse) e strisce (le prime di una classifica).
(function (radice) {
  // Resti maggiori: le cifre intere mostrate sommano sempre 100.
  function percento(valori) {
    const s = valori.reduce((a, b) => a + b, 0); if (!s) return null;
    const x = valori.map(v => v / s * 100), g = x.map(Math.floor), resto = 100 - g.reduce((a, b) => a + b, 0);
    x.map((_, i) => i).sort((a, b) => (x[b] - g[b]) - (x[a] - g[a])).slice(0, resto).forEach(i => g[i]++);
    return g;
  }
  // Una quota da 0 a 1 come percentuale: sotto il 10% serve un decimale, che segue la lingua.
  function cifra(q, lingua = Lingua.ora) {
    const p = q * 100; if (p > 0 && p < .1) return lingua === 'it' ? '<0,1%' : '<0.1%';
    return p.toLocaleString(lingua, { maximumFractionDigits: p < 10 ? 1 : 0 }) + '%';
  }
  // Preposizione italiana davanti alla cifra: nello 0,8%, nell’1,6%, nel 4,1%.
  const nel = c => /^0/.test(c) ? `nello ${c}` : /^(1|8|11)([,%])/.test(c) ? `nell’${c}` : `nel ${c}`;
  // voci: [{ nome, fondo, testo }]. La funzione restituita allunga ogni stendardo in proporzione e rende la descrizione a parole.
  function stendardi(el, voci) {
    el.className = 'stendardi';
    const li = voci.map(v => { const e = document.createElement('li'); e.style.setProperty('--fondo', v.fondo); e.style.setProperty('--testo', v.testo); e.innerHTML = '<span class="telo"><span class="nome"></span><b></b></span>'; return e; });
    el.replaceChildren(...li);
    return valori => {
      const p = percento(valori); el.classList.toggle('vuote', !p);
      li.forEach((e, i) => { e.style.setProperty('--q', p ? p[i] / 100 : 0); e.querySelector('.nome').textContent = Lingua.t(voci[i].nome); e.querySelector('b').textContent = p ? p[i] + '%' : ''; });
      return p ? voci.map((v, i) => `${Lingua.t(v.nome)} ${p[i]}%`).join(', ') : '';
    };
  }
  // La funzione restituita vuole la classifica già in ordine: [{ nome, quota }].
  function strisce(el, quante) {
    el.className = 'strisce';
    const li = Array.from({ length: quante }, () => { const e = document.createElement('li'); e.innerHTML = '<span class="nome"></span><b></b>'; return e; });
    el.replaceChildren(...li);
    return classifica => {
      li.forEach((e, i) => { const v = classifica[i]; e.hidden = !v; if (!v) return; e.style.setProperty('--q', v.quota); e.querySelector('.nome').textContent = Lingua.t(v.nome); e.querySelector('b').textContent = cifra(v.quota); });
      return classifica.slice(0, quante).map(v => `${Lingua.t(v.nome)} ${cifra(v.quota)}`).join(', ');
    };
  }
  const pub = { percento, cifra, nel, stendardi, strisce }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Quote = pub;
})(typeof window === 'object' ? window : globalThis);
