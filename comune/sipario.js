// Il sipario dipinto: due teli e la mantovana. Lo usano i quiz e la pagina iniziale.
(function () {
  const PIEGHE = ['#2c0a1b', '#4d1229', '#6d1b35', '#8b2a40'];
  function telo(lato, caso) {
    const r = caso(lato === 'sx' ? 4 : 11), n = 8; let d = `<rect width="520" height="1000" fill="${PIEGHE[1]}"/>`;
    for (let i = 0; i < n; i++) { const x = i * 65 + r() * 10, w = 52 + r() * 16; [[0, w, PIEGHE[0]], [9, w - 12, PIEGHE[2]], [19, w - 34, PIEGHE[3]]].forEach(([o, l, c], k) => { const a = x + o, b = a + l, q = 6 + r() * 9; d += `<path fill="${c}" d="M${a} 0C${a + q} 260 ${a - q} 520 ${a - q * .4} 1000H${b + q * .7}C${b + q} 640 ${b - q} 300 ${b - k * 3} 0Z"/>`; }); }
    return `<svg class="${lato}" viewBox="0 0 520 1000" preserveAspectRatio="none">${d}</svg>`;
  }
  const mantovana = `<svg class="mantovana" viewBox="0 0 1000 100" preserveAspectRatio="none">${[[PIEGHE[0], 100, 9], [PIEGHE[2], 84, 9], [PIEGHE[3], 62, 9]].map(([c, h, n]) => `<path fill="${c}" d="M0 0H1000V${h * .5}${Array.from({ length: n }, () => `q${-500 / n} ${h * .95} ${-1000 / n} 0`).join('')}Z"/>`).join('')}</svg>`;
  window.Sipario = { svg: caso => telo('sx', caso) + telo('dx', caso) + mantovana };
})();
