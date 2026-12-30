// Forbici: tutte le sagome del teatro, disegnate a mano o fatte crescere con un caso ripetibile.
// Coordinate di scena: x 0-1000 (i fogli proseguono da -900 a 1900), terra verso y 870.
// Forma = { d tracciato, t trasformazione, v buio 0-1, luce colore acceso, f quanta luce, voce risposta che la accende, riposo quanto è accesa prima di scegliere,
//           quando [-1, 0, 2] si vede solo con quelle risposte indicate (-1 = nessuna): per cambiare posa a una figura,
//           s spessore se è un tratto, vivo tremola, buco i vuoti lasciano passare la luce }.
(function () {
  const { caso } = Motore, { ICONE } = Icone;
  const f1 = v => +v.toFixed(1);

  // ---- Natura ----
  function foglia(x, y, s, b) { return `M${f1(x)} ${f1(y)}q${f1(Math.cos(b - .6) * s * 1.2)} ${f1(Math.sin(b - .6) * s * 1.2)} ${f1(Math.cos(b) * s * 2)} ${f1(Math.sin(b) * s * 2)}q${f1(-Math.cos(b - .6) * s * 1.2)} ${f1(-Math.sin(b - .6) * s * 1.2)} ${f1(-Math.cos(b) * s * 2)} ${f1(-Math.sin(b) * s * 2)}z`; }
  function albero(x, y, h, seme, { chioma = .55, foglie = true, piega = 0 } = {}) {
    const r = caso(seme); let d = '';
    const ramo = (x, y, a, l, w, k) => {
      const c = (r() - .5) * .5 + piega * .1, xm = x + Math.cos(a) * l * .5 + Math.cos(a + 1.57) * l * c * .3, ym = y + Math.sin(a) * l * .5 + Math.sin(a + 1.57) * l * c * .3, xe = x + Math.cos(a + c * .5) * l, ye = y + Math.sin(a + c * .5) * l, nx = Math.cos(a + 1.57), ny = Math.sin(a + 1.57), w2 = w * .64;
      d += `M${f1(x - nx * w)} ${f1(y - ny * w)}Q${f1(xm - nx * w * .8)} ${f1(ym - ny * w * .8)} ${f1(xe - nx * w2)} ${f1(ye - ny * w2)}L${f1(xe + nx * w2)} ${f1(ye + ny * w2)}Q${f1(xm + nx * w * .8)} ${f1(ym + ny * w * .8)} ${f1(x + nx * w)} ${f1(y + ny * w)}Z`;
      if (k <= 0) { if (foglie) for (let i = 0; i < 4; i++) d += foglia(xe + (r() - .5) * h * .05, ye + (r() - .5) * h * .05, h * (.016 + r() * .014), a + (r() - .5) * 2.6); return; }
      const n = k > 3 ? 2 : 2 + (r() > .55); for (let i = 0; i < n; i++) ramo(xe, ye, a + c * .5 + (i - (n - 1) / 2) * (chioma + r() * .35) + (r() - .5) * .25, l * (.7 + r() * .16), w2, k - 1);
    };
    ramo(x, y, -Math.PI / 2 + piega * .25, h * .27, h * .026, 6);
    return d + `M${f1(x - h * .07)} ${y + 6}Q${f1(x - h * .02)} ${f1(y - h * .02)} ${f1(x - h * .022)} ${f1(y - h * .08)}H${f1(x + h * .022)}Q${f1(x + h * .02)} ${f1(y - h * .02)} ${f1(x + h * .08)} ${y + 6}Z`;
  }
  const abete = (x, y, h, seme) => { const r = caso(seme), n = 7; let s = '', q = ''; for (let i = 0; i < n; i++) { const a = h * (1 - i * .125), w = h * (.05 + i * .038) * (1 + r() * .25), w2 = h * (.05 + i * .038) * (1 + r() * .25); s += `L${f1(x + w)} ${f1(y - a + h * .15)}L${f1(x + w * .5)} ${f1(y - a + h * .125)}`; q = `L${f1(x - w2 * .5)} ${f1(y - a + h * .125)}L${f1(x - w2)} ${f1(y - a + h * .15)}` + q; } return `M${x} ${f1(y - h)}${s}L${f1(x + h * .02)} ${y}h${f1(-h * .04)}${q}Z`; };
  const colle = (y, a, seme, passo = 100) => { const r = caso(seme); let d = `M-3400 2600V${y}H-900`, px = -900, py = y; for (let x = -900 + passo; x <= 1900; x += passo) { const ny = y + (r() - .5) * a; d += `Q${px + passo / 2} ${f1(py + (r() - .5) * a * .5)} ${x} ${f1(ny)}`; px = x; py = ny; } return d + 'H4400V2600Z'; };
  const erba = (y, seme, h = 26, da = -900, a = 1900) => { const r = caso(seme); let d = ''; for (let x = da; x < a; x += 6 + r() * 11) { const l = h * (.4 + r()), k = (r() - .5) * l * .9; d += `M${f1(x - 2)} ${y + 8}Q${f1(x + k * .2)} ${f1(y - l * .5)} ${f1(x + k)} ${f1(y - l)}Q${f1(x + k * .2 + 3)} ${f1(y - l * .4)} ${f1(x + 3)} ${y + 8}Z`; } return d; };
  const terra = (y, seme, h = 22) => ({ d: colle(y, 8, seme) + erba(y - 2, seme + 1, h) }), piano = y => ({ d: `M-3400 ${y}H4400V2600H-3400Z` });
  const felci = (x, y, l, a, n = 11) => { let d = ''; for (let i = 0; i < n; i++) { const t = i / n, cx = x + Math.cos(a) * l * t, cy = y + Math.sin(a) * l * t + t * t * l * .28, s = l * .24 * (1 - t) + 4; for (const q of [-1, 1]) d += foglia(cx, cy, s * .5, a + q * 1.05 + t * .5); } return d; };
  const cespuglio = (x, y, w, h, seme) => { // una massa di gobbe, ognuna orlata di foglie
    const r = caso(seme), u = Math.min(w, h), n = 7; let d = `M${f1(x - w)} ${y}C${f1(x - w)} ${f1(y - h * .6)} ${f1(x - w * .5)} ${f1(y - h * .86)} ${x} ${f1(y - h * .86)}C${f1(x + w * .5)} ${f1(y - h * .86)} ${f1(x + w)} ${f1(y - h * .6)} ${f1(x + w)} ${y}Z`;
    for (let i = 0; i < n; i++) { const a = -Math.PI * (.05 + .9 * i / (n - 1)), cx = x + Math.cos(a) * w * .8, cy = y + Math.sin(a) * h * .74, q = u * (.2 + r() * .1); d += `M${f1(cx - q)} ${f1(cy)}a${f1(q)} ${f1(q)} 0 1 1 ${f1(2 * q)} 0a${f1(q)} ${f1(q)} 0 1 1 ${f1(-2 * q)} 0z`; for (let k = 0; k < 20; k++) { const b = a + (r() - .5) * 4; d += foglia(cx + Math.cos(b) * q * .92, cy + Math.sin(b) * q * .92, u * (.035 + r() * .035) + 3, b + (r() - .5) * 1.1); } }
    return d; };
  const fiore = (x, y, r, n, giro = 0) => Array.from({ length: n }, (_, i) => { const a = giro + i * 6.283 / n, b = 3.4 / n; return `M${f1(x)} ${f1(y)}Q${f1(x + Math.cos(a - b) * r)} ${f1(y + Math.sin(a - b) * r)} ${f1(x + Math.cos(a) * r)} ${f1(y + Math.sin(a) * r)}Q${f1(x + Math.cos(a + b) * r)} ${f1(y + Math.sin(a + b) * r)} ${f1(x)} ${f1(y)}Z`; }).join('');
  const foglie = (seme, n, x0, x1, y0, y1) => { const r = caso(seme); return Array.from({ length: n }, () => foglia(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 6 + r() * 8, r() * 6.3)).join(''); };
  const ali = (a, b, s) => `M${f1(a - s)} ${f1(b - s * .35)}Q${f1(a - s * .4)} ${f1(b - s * .5)} ${f1(a)} ${f1(b)}Q${f1(a + s * .4)} ${f1(b - s * .5)} ${f1(a + s)} ${f1(b - s * .35)}Q${f1(a + s * .4)} ${f1(b - s * .25)} ${f1(a)} ${f1(b + s * .28)}Q${f1(a - s * .4)} ${f1(b - s * .25)} ${f1(a - s)} ${f1(b - s * .35)}Z`;
  // Uno stormo a cuneo: il capofila in (x, y), gli altri dietro su due file, sempre più piccoli; verso è la direzione in cui volano.
  const stormo = (x, y, n = 7, a = 15, verso = 1) => Array.from({ length: n }, (_, i) => { const k = Math.ceil(i / 2), q = i % 2 ? 1 : -1; return ali(x - verso * k * a * 2.3, y + (q > 0 ? k * a * .95 : -k * a * .42), a * (1 - k * .11)); }).join('');
  const uccelli = (x, y, seme, n = 7) => stormo(x + (seme % 2 ? 30 : 170), y + 30, n, 13, seme % 2 ? -1 : 1);

  const nuvola = (x, y, s) => `M${f1(x - 120 * s)} ${y}a${f1(34 * s)} ${f1(34 * s)} 0 0 1 ${f1(30 * s)} ${f1(-48 * s)}a${f1(52 * s)} ${f1(52 * s)} 0 0 1 ${f1(92 * s)} ${f1(-26 * s)}a${f1(42 * s)} ${f1(42 * s)} 0 0 1 ${f1(76 * s)} ${f1(24 * s)}a${f1(28 * s)} ${f1(28 * s)} 0 0 1 ${f1(24 * s)} ${f1(50 * s)}Z`;
  const canne = (seme, n, x0, x1, y, h) => { const r = caso(seme); return Array.from({ length: n }, () => { const x = x0 + r() * (x1 - x0), l = h * (.55 + r() * .5), k = (r() - .5) * 34; return `M${f1(x - 3)} ${y}Q${f1(x + k * .2 - 2)} ${f1(y - l * .5)} ${f1(x + k)} ${f1(y - l)}Q${f1(x + k * .2 + 3)} ${f1(y - l * .5)} ${f1(x + 3)} ${y}Z` + (r() > .5 ? `M${f1(x + k - 5)} ${f1(y - l)}q5-34 10 0q-5 8-10 0z` : foglia(x + k * .4, y - l * .55, 22 + r() * 18, -1.2 + (r() - .5) * 1.8)); }).join(''); };

  // ---- Case e geometrie ----
  const guglia = (x, y, w, h) => `M${x - w / 2} 2600V${y}h${-w * .1}l${w * .6} ${-h}l${w * .6} ${h}h${-w * .1}V2600ZM${x - 1.5} ${y - h + 4}v-22h3v22zM${x} ${y - h - 17}l15 5l-15 5z`;
  const merli = (x, y, w, n) => { const p = w / (2 * n - 1); let d = `M${x} 2600V${y}`; for (let i = 0; i < 2 * n - 1; i++) d += `v${i % 2 ? 12 : i ? -12 : 0}h${f1(p)}`; return d + 'V2600Z'; };
  const arco = (x, y, w, h) => `M${x - w / 2} ${y}V${y - h * .58}Q${x - w / 2} ${y - h * .84} ${x} ${y - h}Q${x + w / 2} ${y - h * .84} ${x + w / 2} ${y - h * .58}V${y}Z`;
  const casa = (x, y, w, h, t) => `M${x - w / 2} ${y}V${y - h}h${-w * .08}L${x} ${y - h - t}l${w * .58} ${t}h${-w * .08}V${y}ZM${x + w * .18} ${y - h - t * .4}v${-t * .5}h${w * .13}v${t * .7}z`;
  const parete = archi => `M-900 -300H1900V2600H-900Z${archi}`; // una parete con aperture (usare buco: 1)
  const scaffale = (x, w, righe, n, seme) => righe.map((y, j) => `M${x} ${y}h${w}v11h${-w}z` + Array.from({ length: n }, (_, i) => { const r = caso(i + j * 11 + seme), h = 60 + r() * 46; return rett(f1(x + 6 + i * (w - 10) / n), f1(y - h), f1(12 + r() * 11), f1(h)); }).join('')).join('');
  const tondo = (x, y, r) => `M${f1(x - r)} ${f1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, ovale = (x, y, a, b) => `M${f1(x - a)} ${f1(y)}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0z`, rett = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const stella = (x, y, s) => `M${x} ${f1(y - s)}Q${x} ${y} ${f1(x + s)} ${y}Q${x} ${y} ${x} ${f1(y + s)}Q${x} ${y} ${f1(x - s)} ${y}Q${x} ${y} ${x} ${f1(y - s)}Z`;
  const raggi = (x, y, a, b, n, da = -Math.PI, giro = Math.PI, l = .03) => Array.from({ length: n }, (_, k) => { const t = da + (k + .5) * giro / n, X = (r, o) => `${f1(x + Math.cos(t + o) * r)} ${f1(y + Math.sin(t + o) * r)}`; return `M${X(a, -l)}L${X(k % 2 ? b : b * .86, 0)}L${X(a, l)}Z`; }).join('');
  const fiamma = (x, y, s) => `M${x} ${f1(y - 34 * s)}q${13 * s} ${17 * s} ${5 * s} ${28 * s}q${-5 * s} ${5 * s} ${-10 * s} 0q${-8 * s} ${-10 * s} ${5 * s} ${-28 * s}z`;
  const ricciolo = (x, y, r, verso = 1, da = 0, punti = 26) => { let d = ''; for (let i = 0; i <= punti; i++) { const t = i / punti, a = da + verso * t * 8, q = r * (1 - t * .86); d += `L${f1(x + Math.cos(a) * q)} ${f1(y + Math.sin(a) * q)}`; } return d; };
  const acacia = (x, y, h) => `M${x - h * .03} ${y}Q${x - h * .01} ${y - h * .4} ${x - h * .16} ${y - h * .74}L${x - h * .12} ${y - h * .75}Q${x} ${y - h * .5} ${x + h * .02} ${y - h * .5}Q${x + h * .06} ${y - h * .6} ${x + h * .2} ${y - h * .76}L${x + h * .23} ${y - h * .74}Q${x + h * .06} ${y - h * .4} ${x + h * .04} ${y}Z` + ovale(x - h * .14, y - h * .8, h * .3, h * .07) + ovale(x + h * .18, y - h * .84, h * .32, h * .08) + ovale(x, y - h * .92, h * .26, h * .06);

  // ---- Figure (origine ai piedi) ----
  const G = (x, y, s, verso, d, altro) => ({ t: `translate(${x} ${y}) scale(${s * verso} ${s})`, d, ...altro });
  // Una persona: tunica, testa di profilo, capelli o cappello, un braccio disteso e uno in posa ('giu', 'avanti' con la mano aperta, 'bacchetta' col pugno chiuso).
  // I pezzi girano tutti nello stesso verso, così si fondono in una sagoma sola.
  const TUNICA = 'M-18 0C-16-20-14-38-12-52C-11-60-7-65-3-67H5C9-65 12-60 12-54C13-38 17-18 21 0Z', TESTA = 'M-4-63C-4-68-5-70-6-72C-11-76-12-86-7-92C-2-97 6-97 10-92C11-89 11.5-86 11-84L14.5-78.500C14.5-77.500 13-77 11.5-77C12.2-75.500 12-74.500 11-73.500C11.5-71 10-69 6-69C5-67 5-65 6-63Z', DIETRO = 'M-4-64L-7-48C-9-42-12-36-15-29L-24-33L-18-48C-15-56-11-63-4-64ZM-22.5-32L-16.5-30C-16.5-27-17.5-24.5-20-24.5C-23-24.5-24.5-28-22.5-32Z';
  const BRACCIO = {
    giu: 'M5-64C12-63 16-56 18-48L23-34L14-30C12-36 9-42 7-48ZM15.5-31L21.5-33C23.5-29 22.5-25 19.5-25C17-25 15.5-27.5 15.5-31Z',
    avanti: 'M5-64C11-63 15-59 18-53L29-57L32-49C29-42 24-37 17-36C11-40 7-45 5-50ZM29-56C32-59 36-60 39.500-59.500C41-59.200 41-57.500 39.500-57C37.500-56.500 38-54 36-52C34.500-50 32-49.500 30.500-50Z',
    bacchetta: 'M5-64C11-63 15-59 18-53L27-60L32-52C31-44 26-37 18-36C11-40 7-45 5-50ZM26.500-59C27-63 31-65 34-63.500C37.500-62 38-57 35.500-54.500C33-52 29-53 28-55.500Z',
  };
  const persona = capo => (x, y, s, verso = 1, { posa = 'giu', ...altro } = {}) => G(x, y, s, verso, DIETRO + TUNICA + TESTA + BRACCIO[posa] + capo, altro);
  const ragazzo = persona('M-21-86C-14-90-9-92-8-93C-7-106-3-118 10-126C7-118 9-114 14-112C9-111 7-104 8-93C12-91 18-89 25-87C14-82-8-81-21-86Z');
  const bimbo = persona('M-8-75C-14-83-13-94-6-97C-4-102 4-102 6-98C12-98 15-92 12-87C8-90 4-89 2-86C0-82-3-77-8-75Z');
  const maga = persona('M12-88C9-89 6-89 3-86C1-79-2-72-6-66C-10-59-17-54-25-53C-15-70-17-86-8-94C0-100 11-98 12-88Z');
  // La bacchetta nel pugno: il manico sporge un poco dietro la mano. PUNTA è dove nasce la luce, nelle misure della figura.
  const PUNTA = [51, -80], VERGA = 'M26.800-54.200L29.200-52.200L51.500-79.600L50.600-80.300Z';
  const punta = (x, y, s, verso = 1) => [f1(x + PUNTA[0] * s * verso), f1(y + PUNTA[1] * s)];
  const conBacchetta = (chi, x, y, s, verso = 1, altro = {}) => [chi(x, y, s, verso, { ...altro, posa: 'bacchetta' }), G(x, y, s, verso, VERGA, altro), { ...G(x, y, s, verso, VERGA, altro), s: 1.4 }];
  // Un attore: una persona da mettere in posa, con due braccia e basta. Le misure sono quelle di ragazzo, bimbo e maga (verso 1 guarda a destra).
  //   capo 'cappello' | 'corti' | 'lunghi' · corpo 'sta' | 'cammina' | 'siede' (piedi a terra, sedile alto 21) | 'rannicchia' (a terra, ginocchia al petto) | 'ginocchio'
  //   mano, altra: dove arrivano la mano davanti e quella dietro, in coordinate di scena; senza, il braccio pende. Oltre la misura del braccio la mano si ferma prima.
  //   gesto, gesto2: 'aperta' | 'pugno' | 'indica' | 'piatta' (palmo in su, regge qualcosa) · gomito, gomito2: 1 in giù, -1 in su
  //   testa: gradi (positivi = guarda in giù) · testone: .82 per un adulto · guarda: -1 gira il volto dall'altra parte · occhio: { luce, voce, guarda: [x, y] }
  //   tagli: colore delle pieghe della veste · indosso: [{ su: 'testa' | 'corpo', d, luce, v, s… }] cose che si muovono con lui, nelle misure della figura (corona, barba, zaino)
  // Restituisce i pezzi, con .mano, .altra e .occhio: i punti veri dove appoggiare gli oggetti.
  const CAPI = { cappello: 'M-21-86C-14-90-9-92-8-93C-7-106-3-118 10-126C7-118 9-114 14-112C9-111 7-104 8-93C12-91 18-89 25-87C14-82-8-81-21-86Z', corti: 'M-8-75C-14-83-13-94-6-97C-4-102 4-102 6-98C12-98 15-92 12-87C8-90 4-89 2-86C0-82-3-77-8-75Z', lunghi: 'M12-88C9-89 6-89 3-86C1-79-2-72-6-66C-10-59-17-54-25-53C-15-70-17-86-8-94C0-100 11-98 12-88Z' };
  const CORPI = {
    sta: { d: TUNICA, collo: [0, 0], davanti: [6, -59], dietro: [-5, -59], pieghe: 'M4-50C6-34 10-18 12-3M-5-48C-6-32-9-16-11-3' },
    cammina: { d: 'M-3-67H5C9-65 12-60 12-54C13-42 18-28 25-15C16-10 8-9 0-10C-9-9-19-11-27-17C-19-29-14-41-12-52C-11-60-7-65-3-67ZM5-13L15-14L20-5C24-5 28-3 29 0H15C13-1 13-3 13-4ZM-19-15L-8-12L-14-4C-13-1-16 1-18 1L-28-6C-28-8-26-9-24-8Z', collo: [0, 0], davanti: [6, -59], dietro: [-5, -59], pieghe: 'M4-50C6-38 11-26 16-16M-5-48C-7-36-12-25-18-17' },
    siede: { d: 'M-4-60H4C9-58 11-53 11-47C11-41 10-35 10-30C17-30 24-29 27-25C29-20 28-12 27-5C31-5 35-3 36 0H20C19-6 18-12 16-15C8-14-4-14-15-16C-18-22-14-36-13-45C-12-53-9-58-4-60Z', collo: [-1, 7], davanti: [5, -52], dietro: [-5, -52], pieghe: 'M8-27C14-27 20-25 23-21M-6-42C-8-33-9-26-8-20' },
    rannicchia: { d: 'M-8-41H1C6-39 8-35 8-30L10-25C13-30 19-30 21-26C23-18 22-10 21-5C26-5 30-3 30 0H-18C-25-4-24-14-21-22C-19-31-15-39-8-41Z', collo: [-4, 26], davanti: [1, -33], dietro: [-8, -33], pieghe: 'M-11-28C-14-20-15-12-13-5M12-20C14-14 14-9 13-4' },
    ginocchio: { d: 'M-3-55H5C10-53 12-48 12-42C12-36 13-31 15-27C21-28 26-26 27-21L27-5C31-5 34-3 35 0H18L16-14C12-13 8-13 5-12C3-7 0-2-6 0H-30C-30-4-25-7-19-8C-17-18-13-30-12-40C-11-48-8-53-3-55Z', collo: [0, 12], davanti: [6, -47], dietro: [-5, -47], pieghe: 'M4-38C5-28 7-20 6-14M-5-36C-7-26-10-17-13-10' },
  };
  // Un arto: più largo a un capo, con le estremità tonde; gira nello stesso verso delle altre sagome.
  const arto = (x, y, r, X, Y, q) => { const a = Math.atan2(Y - y, X - x), g = (n, x, y, r, da) => Array.from({ length: n + 1 }, (_, i) => { const t = da + i * Math.PI / n; return `${f1(x + Math.cos(t) * r)} ${f1(y + Math.sin(t) * r)}`; }); return 'M' + [...g(6, x, y, r, a + Math.PI / 2), ...g(6, X, Y, q, a - Math.PI / 2)].join('L') + 'Z'; };
  // La manica si allarga verso il polso e finisce con un taglio netto; il lembo di sotto pende un poco.
  const manica = (x, y, r, X, Y, q) => { const a = Math.atan2(Y - y, X - x), c = Math.cos(a), z = Math.sin(a), g = Array.from({ length: 7 }, (_, i) => { const t = a + Math.PI / 2 + i * Math.PI / 6; return `${f1(x + Math.cos(t) * r)} ${f1(y + Math.sin(t) * r)}`; }), p = (u, v) => `${f1(X + u * c - v * z)} ${f1(Y + u * z + v * c)}`, k = c < 0 ? -1 : 1; return `M${g.join('L')}Q${p(-7, -r)} ${p(k > 0 ? -.5 : 1.5, -q * (k > 0 ? .86 : 1.12))}Q${p(1.6, 0)} ${p(k > 0 ? 1.5 : -.5, q * (k > 0 ? 1.12 : .86))}Q${p(-7, r)} ${g[0]}Z`; };
  const MANI = {
    pugno: (P, A) => A(0, 0, 4.4, 2.6, 0, 4.2) + A(-.5, -2.5, 1.8, 3.6, -3.6, 1.7),
    aperta: (P, A) => A(-1, 0, 3.6, 2.4, 0, 3.9) + A(3, -2.6, 1.5, 9, -6.4, 1.2) + A(4, -1, 1.5, 11.6, -2.4, 1.2) + A(4, 1, 1.5, 11.4, 1.8, 1.2) + A(3, 2.8, 1.5, 9, 5.4, 1.2) + A(-.5, -2.6, 1.5, 3.2, -7.8, 1.3),
    indica: (P, A) => A(0, 0, 4.2, 2.6, .4, 4) + A(3, -2.2, 1.7, 13.2, -2.8, 1.2) + A(-.5, -2.4, 1.6, 3, -5, 1.4),
    piatta: (P, A) => A(-1.5, .4, 3.2, 3, .2, 2.7) + A(3, 0, 2.4, 11.5, -1.8, 1.4) + A(0, -1, 1.7, 5, -5, 1.3),
  };
  function attore(x, y, s, { verso = 1, capo = 'corti', corpo = 'sta', mano, altra, gesto = 'aperta', gesto2 = 'aperta', gomito = 1, gomito2 = 1, testa = 0, testone = 1, guarda = 1, occhio, tagli, indosso = [], giro = 0, ...altro } = {}) {
    const C = CORPI[corpo], T = `translate(${f1(x)} ${f1(y)}) rotate(${giro}) scale(${s * verso} ${s})`, cg = Math.cos(giro * Math.PI / 180), sg = Math.sin(giro * Math.PI / 180);
    const fuori = ([a, b]) => { const u = a * s * verso, v = b * s; return [+f1(x + u * cg - v * sg), +f1(y + u * sg + v * cg)]; }, dentro = ([X, Y]) => { const u = X - x, v = Y - y; return [(u * cg + v * sg) / (s * verso), (-u * sg + v * cg) / s]; };
    const L = 21.5, braccio = ([a, b], meta, tipo, piega) => {
      let [X, Y] = meta ? dentro(meta) : [a + (a > 0 ? 10 : -10), b + 39], d = Math.hypot(X - a, Y - b) || 1; const m = Math.min(d, L * 1.97); X = a + (X - a) * m / d; Y = b + (Y - b) * m / d; d = m;
      const h = Math.sqrt(Math.max(0, L * L - d * d / 4)), nx = -(Y - b) / d, ny = (X - a) / d, k = meta ? piega * (X >= a ? 1 : -1) : a > 0 ? -1 : 1, ex = (a + X) / 2 + nx * h * k, ey = (b + Y) / 2 + ny * h * k, t = Math.atan2(Y - ey, X - ex), c = Math.cos(t), z = Math.sin(t), px = ex + (X - ex) * .72, py = ey + (Y - ey) * .72;
      // Nelle misure della mano: x va verso le dita, y è il sotto; col braccio girato all'indietro la mano si specchia, così il pollice resta sopra.
      const q = c < 0 ? -1 : 1, A = (u, v, r, U, V, R) => arto(X + u * c - v * q * z, Y + u * z + v * q * c, r, X + U * c - V * q * z, Y + U * z + V * q * c, R);
      return { d: arto(a, b, 6.6, ex, ey, 6) + manica(ex, ey, 6, px, py, 8.4) + arto(px, py, 3.2, X, Y, 3) + (meta ? MANI[tipo](0, A) : A(0, 0, 3.4, 3, 0, 3.2)), mano: fuori([X, Y]), piega: `M${f1(a + 1)} ${f1(b + 3)}Q${f1(ex)} ${f1(ey)} ${f1(px - c * 3)} ${f1(py - z * 3)}` };
    };
    const B = braccio(C.davanti, mano, gesto, gomito), D = braccio(C.dietro, altra, gesto2, gomito2), [u, v] = C.collo, TT = `${T} translate(${u} ${v}) rotate(${testa} 1 -66) translate(0 -66) scale(${f1(guarda * testone * 100) / 100} ${testone}) translate(0 66)`;
    const giraTesta = ([a, b]) => { const r = testa * Math.PI / 180, X = a * guarda * testone - 1, Y = (b + 66) * testone; return fuori([u + 1 + X * Math.cos(r) - Y * Math.sin(r), v - 66 + X * Math.sin(r) + Y * Math.cos(r)]); }, O = giraTesta([6.6, -84.5]);
    const pezzi = [{ d: D.d + C.d + B.d, t: T, ...altro }, { d: TESTA + CAPI[capo], t: TT, ...altro }], { quando, voce, solo } = altro, con = { ...(quando && { quando }), ...(voce !== undefined && { voce }), ...(solo && { solo }) };
    if (tagli) pezzi.push({ d: C.pieghe, t: T, s: 1.3, luce: tagli, f: .55, ...con }, { d: B.piega, t: T, s: 1.1, luce: tagli, f: .5, ...con });
    for (const { su, ...p } of indosso) pezzi.push({ ...altro, ...p, t: su === 'corpo' ? T : TT });
    if (occhio) { const o = { ...con, ...(occhio.voce !== undefined && { voce: occhio.voce }) }, [a, b] = occhio.guarda || [O[0] + verso * guarda * 9, O[1]], r = Math.hypot(a - O[0], b - O[1]) || 1; pezzi.push({ d: ovale(O[0], O[1], f1(2.5 * s), f1(3.2 * s)), luce: occhio.luce || '#fff6e0', ...o }, { d: tondo(O[0] + (a - O[0]) / r * s * .9, O[1] + (b - O[1]) / r * s, +f1(1.5 * s)), ...o }); }
    return Object.assign(pezzi, { mano: B.mano, altra: D.mano, occhio: O });
  }
  const seduto = (x, y, s, altro) => G(x, y, s, 1, 'M-37 0l7-52h8l-6 52zM37 0h-9l-6-52h8zM-38-58h76v8h-76zM-34-24h68v5h-68zM-7-112C-7-114-8-116-10-118C-19-126-19-142-9-148C-4-152 4-152 9-148C19-142 19-126 10-118C8-116 7-114 7-112C20-109 27-103 29-91C31-80 37-72 35-63C33-57 27-55 21-57C28-48 30-40 27-31H3L0-42L-3-31H-27C-30-40-28-48-21-57C-27-55-33-57-35-63C-37-72-31-80-29-91C-27-103-20-109-7-112ZM-21-33h12v19c3 1 5 4 4 7h-19c-1-4 1-6 3-7zM21-33V-14C23-13 25-11 24-7H5C4-10 6-13 9-14V-33z', altro);
  const professore = (x, y, s, verso = 1, altro, giro = 0) => ({ t: `translate(${x} ${y}) rotate(${giro}) scale(${s * verso} ${s})`, d: 'M-46 0C-38-40-34-86-28-124C-24-146-14-158-4-162C-8-170-9-176-8-182L-26-181C-18-188-10-192-6-194C-5-214 0-240-12-262C6-252 18-222 22-198C30-196 38-194 46-190L25-185C27-180 28-176 33-171L28-168C29-164 28-160 26-157C30-146 27-128 20-112C18-122 14-130 9-134C16-124 24-116 32-108L62-120C66-126 72-128 76-126L72-121L80-121L73-115C70-111 66-110 62-110L34-92C28-92 22-96 18-100C20-66 30-30 38 0Z', ...altro });
  const signore = (x, y, s, verso = 1, altro) => G(x, y, s, verso, 'M-22 0C-22-3-20-5-17-5L-15-72H22L24-5C30-5 35-3 36 0H11L5-52L-1-5C3-4 5-2 5 0ZM-6-153L7-153C17-151 23-138 24-116C25-98 26-76 28-56L-30-56C-27-76-27-98-26-120C-25-140-18-151-6-153ZM-6-149C-6-156-9-160-10-166C-12-173-11-181-10-186H20C20.500-181 20.500-179 20-176L25.500-168C25.500-166 23.500-165.500 21-165.500C22-163 21.500-160 19.500-157.500C17-155 13-155 10-155L10-149ZM-18-181C-14-184-12-185-11-187C-13-201-6-209 5-209C16-209 23-201 21-187C23-185 25-184 29-181C18-176-8-176-18-181ZM4-146C15-144 23-133 27-117L45-108L41-95C31-97 21-101 14-108C8-118 3-130 2-138ZM41-107C44-111 50-111 52.500-107C55-103 54-97 50-95C46-93 41-95 40-98ZM44.5-100L50.5-100L53-3C53-1 48-1 48-3L44.5-100ZM42-109C42-115 53-115 53-109C53-106 42-106 42-109Z', altro);
  // Il troll guarda in platea: 0,0 tra i piedi, alto 560 (784 con la clava), clava dalla parte del verso.
  const troll = (x, y, s, verso = 1) => [
    G(x, y, s, verso, 'M206 -476l4 4 5 2 6 1 7-2 6-3 6-4 4-6 2-7 1-9 0-35 1-13 2-12 10-25 19-40 11-25 10-32 4-20 0-18-1-9-6-17-9-15-10-11-6-4-7-3-15-4-16-2-16 2-15 5-15 8-12 10-4 6-7 15-4 17-1 18 2 17 36 103 6 24 1 26-1 41 0 10zM170 -728L145 -759L183 -747ZM197 -764L191 -803L218 -774ZM248 -777L272 -808L271 -768ZM283 -748L322 -757L295 -728ZM293 -693L330 -677L291 -669ZM175 -673L136 -681L173 -697ZM279 -646L310 -622L270 -623Z', { v: .8 }), G(x, y, s, verso, 'M-52 -430l-36 3-19 5-23 9-14 8-6 5-5 6-9 13-8 15-9 24-9 52-14 60-8 44-4 11-14 21-5 13-2 10 0 9 4 12 5 6 10 8 7 3 13 2 8-1 11-5 6-5 5-6 3-8 2-9 1-20 1-25 2-12 22-76 5-12-4 50 0 29 3 27 8 22 3 12 1 14-3 36-1 31-3 9-3 3-5 3-20 8-4 2-5 7-7 17 132 0 2-40 4-30 4-14 5-11 8-8 8-5 9-2 9 2 8 5 8 8 5 11 4 14 4 30 2 40 132 0-7-17-5-7-4-2-20-8-5-3-3-3-3-9-1-31-3-35 1-15 3-14 9-28 3-16 1-18 0-34-5-32 0-13 1-5 3-3 4-2 21-3 6-2 25-15 17-15 13-20 7-14 6-16 4-17 6-43 9-26 1-18-4-13-5-6-7-5-8-3-8-1-8 1-8 3-10 8-3 7-3 13 0 15 4 29-3 18-4 13-6 11-10 10-8 2-10 0-11-6-37-32-7-4-12-4-12-2-51-1z'),
    G(x, y, s, verso, 'M-92-300Q-30-268 0-300Q30-268 92-300M-26-226q26 20 52 0', { s: 7, v: .74 }), G(x, y, s, verso, 'M0 -560l-16 1-11 3-9 4-8 6-6 8-8 12-2 10-1 15-1 3-2 2-3 0-5-3-15-12-9-5-6 0-6 3-3 4-1 6 2 13 6 12 8 5 21 9 5 5 4 19 8 17 6 8 9 6 13 5 15 3 15 1 15-1 15-3 13-5 9-6 6-8 8-17 4-19 5-5 21-9 8-5 6-12 2-13-1-6-3-4-6-3-6 0-9 5-15 12-5 3-3 0-2-2-1-3-1-15-2-10-8-12-6-8-8-6-9-4-11-3z', { v: .84 }), G(x, y, s, verso, 'M-10 -492l-8 11-7 15-1 7 1 8 7 6 12 4 12 0 12-4 7-6 1-8-1-7-7-15-8-11-6-3-8 0z', { v: .62 }),
    G(x, y, s, verso, 'M-44-506L-14-492L-18-484Q-36-484-44-506ZM44-506L14-492L18-484Q36-484 44-506Z', { luce: '#ffd98a', vivo: 1 }), G(x, y, s, verso, 'M-38-428Q0-444 38-428L34-420Q0-432-34-420Z'), G(x, y, s, verso, 'M-30-426l7-20l7 18zM30-426l-7-20l-7 18z', { luce: '#ffe9c0' }),
    G(x, y, s, verso, 'M-136 -196l6-1 9 1 34 12 13 4 14 2 32 2 37 0 36-1 29-3 49-16 9-1 6 1 4 4 1 7 0 8-11 46-6 19-7 18-7 10-3 0-3-4-8-19-3-4-3-1-3 3-4 7-11 27-4 6-4 3-4-1-4-5-13-22-5-5-4-1-4 3-5 7-12 29-5 6-4 3-4-2-5-7-14-27-5-7-4-3-4 2-5 5-13 22-4 5-4 2-4-3-4-6-12-27-4-7-4-3-4 1-4 5-13 20-3 4-4 0-3-4-7-16-17-70-2-18 1-6z', { luce: '#a8703c' }), G(x, y, s, verso, 'M-90-168l10 46M-40-160l4 50M30-160l-2 52M84-166l-8 50', { s: 5, v: .8 })];
  const volante = (x, y, s, giro = 0, altro) => { const t = `translate(${x} ${y}) rotate(${giro}) scale(${s})`; return [{ t, s: 7, d: 'M-84 22L128-16', ...altro }, { t, d: 'M-78 14C-110 4-150 14-196 52C-150 60-104 52-74 30ZM-44 14C-42-16-22-46 8-60C4-66 2-72 4-78L-12-74C-8-82-2-86 2-88C0-104-10-116-28-122C-8-128 14-118 20-94C28-96 34-96 40-94L26-86C30-82 32-78 34-74L30-71C30-65 26-61 20-61C34-54 46-34 60-10L52-2L26-24C22-10 14 2 2 12C14 22 28 30 40 40L56 36L54 44L36 52C18 44-8 30-22 18ZM4-58C-40-60-84-50-126-18C-92-24-56-16-34 8Z', ...altro }]; };

  // ---- Lumi e oggetti ----
  const candela = (x, y, h, c, voce) => [{ d: `M${x - 7} ${y}V${y - h}q7-6 14 0V${y}zM${x - 20} ${y + 5}q20 9 40 0v-7h-40z` }, { d: tondo(x, y - h - 18, 36), luce: c, f: .3, voce }, { d: fiamma(x, y - h, 1.1), luce: c, vivo: 1, voce }];
  const lampione = (x, y, h, c) => [{ d: tondo(x, y - h - 34, 104), luce: c, f: .3 }, { d: tondo(x, y - h - 34, 62), luce: c, f: .55 }, { d: `M${x - 22} ${y}l6-26h7V${y - h}h18V${y - 26}h7l6 26zM${x - 24} ${y - h + 4}h48l-6-9h-36zM${x - 27} ${y - h - 62}h54L${x} ${y - h - 88}zM${x - 4} ${y - h - 84}h8v-16h-8z` }, { d: `M${x - 14} ${y - h - 6}l-9-54h46l-9 54z`, luce: c, vivo: 1 }];
  // Un'icona portata in scena: pieni e tratti scuri (o accesi con luce), intagli accesi con taglio.
  function posa(nome, x, y, s, { taglio, voce, ...altro } = {}) {
    const [p = '', t = '', c = ''] = ICONE[nome].split('|'), T = `translate(${f1(x - 24 * s)} ${f1(y - 24 * s)}) scale(${s})`, v = altro.luce ? { voce } : {}, q = p.split('&').filter(Boolean).map(d => ({ d, t: T, buco: 1, ...altro, ...v }));
    if (t) q.push({ d: t, t: T, s: 3, ...altro, ...v }); if (c && taglio) q.push({ d: c, t: T, s: 2.2, luce: taglio, voce }); return q;
  }
  // Una nuvoletta che compare sopra chi pensa solo quando si indica la risposta: per le scene dove le risposte non sono già cose da illuminare.
  const nuvoletta = (x, y, r) => tondo(x, y, f1(r * .84)) + Array.from({ length: 9 }, (_, i) => tondo(x + Math.cos(i * .698) * r * .66, y + Math.sin(i * .698) * r * .6, f1(r * (.38 + (i % 3) * .05)))).join('');
  const pensiero = (risposte, colori, x, y, r, [a, b]) => risposte.flatMap(({ k }, i) => { const code = q => [.42, .78].map((t, j) => tondo(a + (x - a) * t * .62, b + (y + r - b) * t, f1(r * (.1 + j * .07) + q))).join(''); return [{ d: nuvoletta(x, y, r + 9) + code(6) }, { d: nuvoletta(x, y, r) + code(0), luce: colori(i)[1] }, ...Oggetti.posa(k, x, y + r * .68, r * 1.34, i)].map(p => ({ ...p, voce: i, solo: 1 })); });
  // Un disco di luce con dentro una sagoma, legato a una risposta.
  const disco = (nome, x, y, r, c, voce, s = r / 34) => [{ d: tondo(x, y, r), luce: c[0], f: .8, voce }, { d: tondo(x, y, r * .8), luce: c[1], voce }, ...(window.Oggetti?.esiste(nome) ? Oggetti.posa(nome, x, y + r * .8, r * 1.62, voce) : posa(nome, x, y, s, { taglio: c[1], voce }))];

  // ---- Animali: una sagoma in rilievo, come tre fogli di carta sovrapposti ----
  // toni: [orlo, medio, chiaro, segno, occhio], colori accesi oppure numeri (quanto buio). Le misure dei manti sono quelle della sagoma.
  const ARGENTO = ['#5d98d8', '#9dcaf5', '#def0ff', '#6ea6e2', '#0d2152'], ARGENTO_SCURO = ['#cfe8ff', '#5b8ccb', '#2e5a9e', '#bcdcfa', '#f4fbff'], ARGENTO_CANDIDO = ['#8fbfee', '#d3e9ff', '#ffffff', '#93c1ee', '#0d2152'], ARGENTO_PEZZATO = ['#8fbfee', '#d3e9ff', '#ffffff', '#3d70b4', '#0d2152'], ARGENTO_GRIGIO = ['#4a80c2', '#7fb0e4', '#a9cff4', '#dff0ff', '#0d2152'];
  const chiazza = (r, x, y, a, b = a, n = 9) => { const P = Array.from({ length: n }, (_, i) => { const t = i * 6.283 / n, k = .72 + r() * .5; return [x + Math.cos(t) * a * k, y + Math.sin(t) * b * k]; }); return P.map(([u, v], i) => { const [p, q] = P[(i + 1) % n]; return (i ? 'Q' : `M${f1((P[n - 1][0] + u) / 2)} ${f1((P[n - 1][1] + v) / 2)}Q`) + `${f1(u)} ${f1(v)} ${f1((u + p) / 2)} ${f1((v + q) / 2)}`; }).join('') + 'Z'; };
  const MANTI = {
    macchie: (w, h, r) => { let d = ''; const p = 58; for (let y = 24; y < h; y += p * .8) for (let x = (y / p | 0) % 2 * p * .5; x < w; x += p) d += chiazza(r, x + (r() - .5) * 26, y + (r() - .5) * 22, 9 + r() * 6, 7 + r() * 5, 6); return d; },
    rosette: (w, h, r) => { let d = ''; const p = 76; for (let y = 24; y < h; y += p * .78) for (let x = (y / p | 0) % 2 * p * .5; x < w; x += p) { const cx = x + (r() - .5) * 26, cy = y + (r() - .5) * 20, a = r() * 6; for (let k = 0; k < 3; k++) d += chiazza(r, cx + Math.cos(a + k * 2.1) * 17, cy + Math.sin(a + k * 2.1) * 14, 10, 8, 6); } return d; },
    pezze: (w, h, r) => [[.16, .1, .2, .3], [.46, .16, .2, .26], [.8, .32, .2, .3], [.62, .62, .13, .16], [.28, .62, .1, .14]].map(([x, y, a, b]) => chiazza(r, w * (x + (r() - .5) * .08), h * (y + (r() - .5) * .08), w * a, h * b, 11)).join(''),
    pomelli: (w, h, r) => { let d = ''; const p = 58; for (let y = 16; y < h * .66; y += p * .82) for (let x = (y / p | 0) % 2 * p * .5; x < w; x += p) if (r() > .16) d += chiazza(r, x + (r() - .5) * 26, y + (r() - .5) * 22, 10 + r() * 9, 9 + r() * 7, 8); return d; },
    sella: (w, h, r) => chiazza(r, w * .6, h * .16, w * .34, h * .3, 13),
    squame: (w, h) => { let d = ''; for (let y = 0; y < h; y += 46) for (let x = (y / 46 % 2) * 30; x < w; x += 60) d += `M${x - 20} ${y}q20 26 40 0q-20 12-40 0z`; return d; },
    piume: (w, h) => { let d = ''; for (let y = h * .3, j = 0; y < h * .92; y += 46, j++) for (let x = (j % 2) * 28 - 10; x < w; x += 56) d += `M${f1(x - 17)} ${f1(y)}q17 26 34 0q-17 12-34 0z`; return d; },
  };
  function bestia(S, { x = 500, y = 700, largo = 760, alto = 480, verso = 1, giro = 0, toni = ARGENTO, manto, seme = 5, alone = .2, parti = [], disegni = [], zone = [], ...altro } = {}) {
    const k = Math.min(largo / S.w, alto / S.h), T = `translate(${f1(x)} ${f1(y)}) rotate(${giro}) scale(${(k * verso).toFixed(4)} ${k.toFixed(4)}) translate(${f1(-S.w / 2)} ${-S.h})`, tono = i => typeof toni[i] === 'number' ? { v: toni[i], ...altro } : { luce: toni[i], ...altro };
    const N = { orlo: 0, medio: 1, luce: 2, ombra: 3, buio: 4 }, strati = (d, t, w, h, m, scala = k) => { const r = { d, t }, q = o => `${t} translate(${-o * .7} ${-o})`; return [{ d, t, corpo: 1, scala, ...tono(0) }, { d, t: q(13), ritaglio: r, ...tono(1) }, { d, t: q(34), ritaglio: r, ...tono(2) }, ...(m ? [{ d: MANTI[m](w, h, caso(seme)), t, ritaglio: r, ...(/macchie|rosette|pomelli|squame|piume/.test(m) ? { chiazze: m } : {}), ...tono(m === 'squame' ? 1 : 3) }] : []), ...zone.map(z => ({ d: z.d, t, zona: 1, ritaglio: r, ...(z.s ? { s: z.s } : {}), ...tono(N[z.tono] ?? 3) }))]; };
    const pezzo = ({ s, a = [0, 0], in: [px, py], k: q = 1, giro: g = 0, specchio = 1, manto: m }) => { const Z = Sagome[s], t = `${T} translate(${px} ${py}) rotate(${g}) scale(${q * specchio} ${q}) translate(${-a[0]} ${-a[1]})`; return [{ d: Z.d, t, s: f1(16 / k / q), luce: '#cfe8ff', f: alone * .7 }, ...strati(Z.d, t, Z.w, Z.h, m, k * q).filter(p => !p.zona), ...(Z.p || []).map(([n, d]) => ({ d, t, segna: n, ...tono(N[n]) }))]; };
    const aura = d => alone ? [{ d, t: T, s: f1(46 / k), luce: '#9fd0ff', f: alone * .5 }, { d, t: T, s: f1(20 / k), luce: '#cfe8ff', f: alone }] : [];
    return [...aura(S.d), ...parti.filter(p => p.dietro).flatMap(pezzo), ...strati(S.d, T, S.w, S.h, manto).map(p => p.corpo ? { ...p, corpo: 2 } : p), ...(S.p || []).map(([n, d]) => ({ d, t: T, segna: n, ...tono(N[n]) })), ...parti.filter(p => !p.dietro).flatMap(pezzo),
      ...disegni.map(p => ({ d: p.d, t: T, segna: p.tono, ...(p.s ? { s: p.s } : {}), ...tono(N[p.tono] ?? 2) }))];
  }
  // Solo l'ombra di una sagoma, con gli occhi accesi: per gli animali piccoli o lontani.
  const ombraDi = (nome, x, y, alto, { verso = 1, occhi, voce, ...altro } = {}) => { const S = Sagome[nome], k = alto / S.h, t = `translate(${x} ${y}) scale(${(k * verso).toFixed(4)} ${k.toFixed(4)}) translate(${f1(-S.w / 2)} ${-S.h})`; return [{ d: S.d, t, ...altro }, ...(occhi && S.o ? [{ d: S.o.map(([a, b, r = 15]) => tondo(a, b, f1(r * 1.25))).join(''), t, luce: occhi, voce, vivo: 1 }] : [])]; };

  // Il Cappello: tesa a y 0, punta a y -190.
  const CAPPELLO = 'M-102 4C-96-14-66-22-52-25C-49-58-43-90-27-121C-15-149 6-172 35-187C53-195 67-187 74-170C62-177 52-174 46-163C36-146 37-126 41-102C47-74 50-48 54-25C70-21 98-14 104 5C74 21 42 25 0 25C-42 25-78 21-102 4Z';
  const OCCHI = 'M-33-70Q-21-85-5-73Q-17-64-33-70ZM11-73Q25-85 37-69Q23-63 11-73Z', BOCCA = 'M-40-36Q-22-30-2-29Q18-29 39-38Q24-14-2-13Q-26-14-40-36Z', PIEGHE = 'M-36-88Q-20-98-4-88M12-88Q26-98 40-86M-30-104Q0-116 30-108M-6-140Q8-150 26-146';

  window.Forbici = { caso, f1, nuvola, canne, acacia, foglia, albero, abete, colle, erba, terra, piano, felci, cespuglio, fiore, foglie, ali, stormo, uccelli, guglia, merli, arco, casa, parete, scaffale, tondo, ovale, rett, stella, raggi, fiamma, ricciolo, G, persona, ragazzo, bimbo, maga, attore, arto, conBacchetta, punta, seduto, professore, signore, troll, volante, candela, lampione, posa, pensiero, disco, bestia, ombraDi, ARGENTO, ARGENTO_SCURO, ARGENTO_CANDIDO, ARGENTO_PEZZATO, ARGENTO_GRIGIO, CAPPELLO, OCCHI, BOCCA, PIEGHE };
})();
