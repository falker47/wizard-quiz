// Le tavolozze di tutti i quiz.
(function (radice) {
  // Tavolozze: [fondo, luce, centro, medio, contrasto, scuro].
  const TINTE = {
    alba: ['#f0876b', '#ffd27a', '#fff3e6', '#c23a5b', '#35507a', '#2e0f22'], tramonto: ['#46246b', '#ff9b54', '#ffe2c4', '#e2497a', '#1d5b86', '#180b30'], argento: ['#9fb9ca', '#f2f7fa', '#ffffff', '#5d86ab', '#7a4fae', '#122436'], viola: ['#6a2360', '#f0c27b', '#fbeedd', '#d4699b', '#8a4522', '#27091f'],
    oro: ['#f0a81c', '#ffe48a', '#fffbe0', '#d9481c', '#1f6a6b', '#3b1607'], nero: ['#1b1b22', '#a3a7b5', '#eceef4', '#565a69', '#7a6fc0', '#060609'], pozione: ['#17302a', '#4fbf9c', '#d5ecdf', '#5b3585', '#a9b52f', '#070d0b'], viale: ['#5fa045', '#f1e45c', '#fbf9dc', '#2d6b3c', '#f0a63a', '#123019'], vicolo: ['#2b3658', '#f2a93b', '#ffe9bd', '#66779c', '#c8452e', '#0b0e17'],
    bosco: ['#1f553a', '#b7cf5c', '#f4f3cf', '#e0752f', '#7b3420', '#0b1f16'], foresta: ['#1f6a3a', '#b9dc6e', '#f6fbd8', '#5aa64a', '#e0752f', '#0a1f14'], pietra: ['#6b7686', '#dcdfdc', '#fbfaf4', '#98a2ad', '#c25a34', '#161b24'], tacere: ['#d98a3d', '#ffe3a8', '#fff8ea', '#7a3f1d', '#4f7f6a', '#36180a'], chiedere: ['#b8283a', '#ffb347', '#fff0d8', '#6b1230', '#22506b', '#2e0714'],
    verita: ['#2b62ad', '#ffd98f', '#fff8e6', '#8fc3e6', '#e39a3b', '#0a1838'], prima: ['#125a50', '#d9c65a', '#f7f4cf', '#3f8f78', '#3f2a5e', '#061a18'], rosa: ['#d9577e', '#ffc9b8', '#fff1e6', '#8f2c5e', '#3f6f8f', '#2a0c1f'], menta: ['#4fae95', '#e4f2a4', '#fbfff0', '#1f6f74', '#e0964a', '#0a2526'],
    indaco: ['#34408f', '#b9c6ff', '#f2f0ff', '#7a4fae', '#e8a04c', '#0c0f2e'], terra: ['#9a5a34', '#f3cf93', '#fff4dc', '#5c2c1c', '#5f8a6b', '#24100a'], cielo: ['#3f8cb8', '#d3ecf2', '#fbfeff', '#84c0da', '#e79a6a', '#0b2233'], prugna: ['#7b3a6b', '#ffb98a', '#fff0dc', '#c25a78', '#c9a13c', '#1d0b22'],
    oliva: ['#8a8f35', '#fbe79a', '#fffbe2', '#4f5a1e', '#b5522c', '#1a1d08'], corallo: ['#e8694f', '#ffd9a0', '#fff5e2', '#a32f3f', '#2e6f7a', '#33100f'], notte: ['#1f2f66', '#8fb4e8', '#e6f0ff', '#5a3c8a', '#d8a24a', '#080c20'], neve: ['#b9d3dc', '#ffffff', '#ffffff', '#7fa6b8', '#c0637a', '#14262f'],
    // Due notti: con la luna, e fredda d'inverno.
    luna: ['#141c4c', '#6f8fdc', '#b9ccf6', '#33388c', '#e0b050', '#060919'], gelo: ['#24426a', '#a9c8e6', '#e9f3fd', '#5b83b0', '#d8a24a', '#0a1626'],
    sabbia: ['#d9b36a', '#fff3cf', '#fffbee', '#b07a3a', '#3f6f72', '#2b1c0a'], petrolio: ['#1f6674', '#f0c67a', '#fff2d4', '#3f97a0', '#c2573e', '#07191f'],
    ebano: ['#4a2f22', '#c69a6c', '#f6e6cf', '#7a4f36', '#8a5a3a', '#170d08'],
    // Una luce al contrario: fondo buio e figure d'argento.
    patrono: ['#0b1233', '#4f86cc', '#9fd0f5', '#24407f', '#7a6fc0', '#f1f9ff'],
    inizio: ['#1f6f8a', '#ffd68a', '#fff6df', '#e8776a', '#2b3f78', '#0b0a14'], buio: ['#0f0c1c', '#2a2140', '#3a2f55', '#1a1530', '#2a2140', '#07060d'],
    // Finale: colori scelti per questo teatro.
    G: ['#b3261e', '#ffc247', '#fff1c9', '#ec6a2c', '#7a1420', '#2a0708'], R: ['#1c3f94', '#a9d0ff', '#fff3dc', '#4f7fd0', '#b9814a', '#070f2c'], H: ['#e2a512', '#fff0a6', '#fffdf0', '#c9761a', '#5a3a14', '#241503'], S: ['#0f6b46', '#cfeeda', '#fbfff8', '#3fa878', '#8c9aa0', '#04190f'],
  };
  if (typeof module === 'object' && module.exports) module.exports = TINTE; else radice.TINTE = TINTE;
})(typeof window === 'object' ? window : globalThis);
