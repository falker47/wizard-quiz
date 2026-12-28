// Icone 48×48 a un tono, disegnate per questo progetto: quelle delle parole del patronus (le altre sono in patronus/src/icone.js) e pochi dettagli delle scene.
// Formato: "pieni|tratti|intagli"; i pieni separati da & stanno su fogli diversi. Le figure delle risposte di cappello e bacchetta sono in oggetti.js.
(function () {
  const ICONE = {
    luna: 'M31 4A20.500 20.500 0 1 0 44 33A17 17 0 0 1 31 4Z&M38 8Q38 14 44 14Q38 14 38 20Q38 14 32 14Q38 14 38 8z',
    corona: 'M5 36L2 12l12 10L24 5l10 17 12-10-3 24zM5 39h38v5H5z',
    veliero: 'M23 3v28H6Q20 20 23 3Z&M27 9Q41 18 42 31H27Z&M4 34h40l-7 10H12Z',
    sole: 'M14 24a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z|M38.0 24.0L45.0 24.0M35.3 32.2L41.0 36.3M28.3 37.3L30.5 44.0M19.7 37.3L17.5 44.0M12.7 32.2L7.0 36.3M10.0 24.0L3.0 24.0M12.7 15.8L7.0 11.7M19.7 10.7L17.5 4.0M28.3 10.7L30.5 4.0M35.3 15.8L41.0 11.7',
    neve: '|M24.0 44.0L24.0 4.0M17.5 41.8L24.0 36.0L30.5 41.8M30.5 6.2L24.0 12.0L17.5 6.2M6.7 34.0L41.3 14.0M5.3 27.3L13.6 30.0L11.8 38.6M42.7 20.7L34.4 18.0L36.2 9.4M6.7 14.0L41.3 34.0M11.8 9.4L13.6 18.0L5.3 20.7M36.2 38.6L34.4 30.0L42.7 27.3',
    occhio: 'M1 24Q24 1 47 24Q24 47 1 24zM15 24a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z&M19 24a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z',
    mente: 'M24 2c12 0 19 8 19 19 0 6-3 10-6 13v11H19v-6h-6c-3 0-4-2-4-5v-5H4l5-9C9 9 14 2 24 2z||M27.0 19.0L27.2 19.0L27.3 19.1L27.4 19.3L27.4 19.5L27.3 19.8L27.2 20.0L27.0 20.2L26.6 20.3L26.3 20.3L25.9 20.2L25.5 20.0L25.1 19.7L24.9 19.3L24.7 18.8L24.6 18.2L24.7 17.6L25.0 17.0L25.4 16.5L26.0 16.0L26.7 15.7L27.4 15.5L28.3 15.6L29.1 15.8L29.9 16.3L30.6 16.9L31.1 17.7L31.5 18.7L31.6 19.8L31.5 20.9L31.0 21.9L30.4 22.9L29.5 23.7L28.4 24.3L27.1 24.7L25.8 24.7L24.4 24.4L23.2 23.8L22.0 22.9L21.1 21.8L20.5 20.4L20.2 18.9L20.2 17.3L20.6 15.7L21.4 14.2L22.6 12.9L24.0 11.9L25.7 11.3L27.5 11.0L29.4 11.2L31.2 11.8L32.8 12.8L34.2 14.2L35.3 15.9L35.9 17.9L36.1 20.0L35.8 22.1L35.0 24.1L33.8 25.9L32.1 27.4L30.1 28.5',
    cuore: 'M24 44C8 32 3 25 3 16a10.500 10.500 0 0 1 21-3 10.500 10.500 0 0 1 21 3c0 9-5 16-21 28z',
    arcofreccia: 'M47 24l-10-6v12z|M12 3Q42 24 12 45L12 3M3 24h36M3 24l5-4M3 24l5 4',
    mare: 'M2 36C2 17 14 7 28 7c10 0 16 6 16 13-4-5-11-5-14 0-4 6 2 13 16 13v3zM2 39h44v5H2z||M9 30q3-13 16-16',
  };
  function icona(nome, titolo) {
    const uno = n => { const [p = '', t = '', c = ''] = (ICONE[n] || '').split('|'); return `<svg viewBox="-1 -1 50 50" class="icona" aria-hidden="true">${p.split('&').filter(Boolean).map(d => `<path d="${d}" fill-rule="evenodd"/>`).join('')}${t ? `<path class="tratto" d="${t}"/>` : ''}${c ? `<path class="intaglio" d="${c}"/>` : ''}</svg>`; };
    return nome.split(' ').map(uno).join('');
  }
  window.Icone = { ICONE, icona };
})();
