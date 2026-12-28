// Forbici: tutte le sagome del teatro, disegnate a mano o fatte crescere con un caso ripetibile.
// Coordinate di scena: x 0-1000 (i fogli proseguono da -900 a 1900), terra verso y 870.
// Forma = { d tracciato, t trasformazione, v buio 0-1, luce colore acceso, f quanta luce, voce risposta che la accende,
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
  const abete = (x, y, h, seme) => { const r = caso(seme), n = 7; let s = '', q = ''; for (let i = 0; i < n; i++) { const a = h * (1 - i * .125), w = h * (.05 + i * .038) * (1 + r() * .25), w2 = h * (.05 + i * .038) * (1 + r() * .25); s += `L${f1(x - w)} ${f1(y - a + h * .15)}L${f1(x - w * .5)} ${f1(y - a + h * .125)}`; q = `L${f1(x + w2 * .5)} ${f1(y - a + h * .125)}L${f1(x + w2)} ${f1(y - a + h * .15)}` + q; } return `M${x} ${f1(y - h)}${s}L${f1(x - h * .02)} ${y}h${f1(h * .04)}${q}Z`; };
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
  const uccelli = (x, y, seme, n = 7) => { const r = caso(seme); return Array.from({ length: n }, () => ali(x + r() * 210, y + r() * 90, 7 + r() * 9)).join(''); };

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

  // ---- Figure (origine ai piedi) ----
  const G = (x, y, s, verso, d, altro) => ({ t: `translate(${x} ${y}) scale(${s * verso} ${s})`, d, ...altro });
  const CORPO = ['M-15 0C-14-20-13-38-10-52C-16-46-22-38-27-29L-31-32C-26-44-19-56-9-62C-8-65-7-67-6-69C-11-72-12-78-9-83', 'L10-83C11-80 12-78 13-76L10-74C10-70 7-68 4-68C5-66 6-64 8-62C15-57 19-49 22-42L31-46L32-42L19-34C16-40 13-45 11-49C12-34 16-16 19 0Z'];
  const ragazzo = (x, y, s, verso = 1, altro) => G(x, y, s, verso, CORPO[0] + 'L-21-84C-14-88-10-90-8-92C-7-104-2-116 9-124C7-117 9-113 13-111C8-110 6-104 7-92C11-90 17-88 23-86' + CORPO[1], altro);
  const bimbo = (x, y, s, verso = 1, altro) => G(x, y, s, verso, CORPO[0] + 'C-15-87-13-95-6-96C-4-101 4-101 6-98C11-98 14-92 11-87' + CORPO[1], altro);
  const maga = (x, y, s, verso = 1, altro) => G(x, y, s, verso, 'M-15 0C-14-20-13-38-10-52L-31-32C-26-44-19-56-9-62C-8-65-7-67-6-69C-12-66-20-62-24-52C-26-66-20-84-10-92C-2-99 10-97 12-88' + CORPO[1], altro);
  const seduto = (x, y, s, altro) => G(x, y, s, 1, 'M-37 0l7-52h8l-6 52zM37 0h-9l-6-52h8zM-38-58h76v8h-76zM-34-24h68v5h-68zM-7-112C-7-114-8-116-10-118C-19-126-19-142-9-148C-4-152 4-152 9-148C19-142 19-126 10-118C8-116 7-114 7-112C20-109 27-103 29-91C31-80 37-72 35-63C33-57 27-55 21-57C28-48 30-40 27-31H3L0-42L-3-31H-27C-30-40-28-48-21-57C-27-55-33-57-35-63C-37-72-31-80-29-91C-27-103-20-109-7-112ZM-21-33h12v19c3 1 5 4 4 7h-19c-1-4 1-6 3-7zM21-33V-14C23-13 25-11 24-7H5C4-10 6-13 9-14V-33z', altro);
  const professore = (x, y, s, verso = 1, altro, giro = 0) => ({ t: `translate(${x} ${y}) rotate(${giro}) scale(${s * verso} ${s})`, d: 'M-46 0C-38-40-34-86-28-124C-24-146-14-158-4-162C-8-170-9-176-8-182L-26-181C-18-188-10-192-6-194C-5-214 0-240-12-262C6-252 18-222 22-198C30-196 38-194 46-190L25-185C27-180 28-176 33-171L28-168C29-164 28-160 26-157C30-146 27-128 20-112C18-122 14-130 9-134C16-124 24-116 32-108L62-120C66-126 72-128 76-126L72-121L80-121L73-115C70-111 66-110 62-110L34-92C28-92 22-96 18-100C20-66 30-30 38 0Z', ...altro });
  const signore = (x, y, s, verso = 1, altro) => G(x, y, s, verso, 'M-26 0l4-62C-30-90-30-120-20-140C-14-147-6-150 0-150C-6-154-10-160-10-168L-9-176C-18-176-20-181-12-182C-13-196-6-204 5-204S22-196 21-182C28-182 26-176 18-176C19-171 23-167 23-164L18-161C18-155 14-151 9-150C20-144 25-130 26-114L38-92L56-88L55-82L34-82L22-98C22-84 24-72 24-60L30 0H10L3-52L-6 0ZM50-94h5v94h-5zM50 0c0 9-13 9-13 0h3c0 5 7 5 7 0z', altro);
  const troll = (x, y, s, verso = 1) => [
    G(x, y, s, verso, 'M10-390C70-424 118-446 150-474L190-436C176-384 136-336 92-312ZM198-430L46-606C24-622-6-598 4-568L182-414ZM71-584L96-597L84-572ZM108-540L129-549L120-528ZM44-534L34-511L57-522ZM89-497L79-474L101-485Z'),
    G(x, y, s, verso, 'M-96 0C-112-4-112-20-98-24C-94-62-92-92-98-122C-130-152-142-200-134-250C-152-240-176-214-182-176C-176-160-180-146-190-138L-196-150L-202-136L-208-150L-216-140C-222-160-216-178-206-186C-204-236-184-282-150-312C-164-318-176-330-178-346C-184-350-186-356-180-362C-190-364-206-372-206-384C-204-394-192-396-184-394C-184-424-160-446-130-440C-120-456-104-462-96-456C-104-446-106-436-106-428C-94-418-84-410-66-406C4-416 74-382 102-312C126-250 128-190 110-130C114-92 110-58 112-24C128-20 130-4 114 0H36C42-42 34-82 8-102C-18-88-26-50-22 0Z'),
    G(x, y, s, verso, 'M-164-396q12-8 20 2q-12 4-20-2z', { luce: '#ffd98a', vivo: 1 })];
  const centauro = (x, y, s, verso = 1) => [
    G(x, y, s, verso, 'M-128 0l4-12l14-64C-122-100-126-122-118-138C-134-120-142-90-136-50C-160-80-160-130-128-156C-100-170-40-164 4-160C6-190 4-214 14-232C24-244 34-250 42-252C34-262 34-280 44-288C54-296 70-292 74-280C76-272 80-268 82-264L76-261C76-254 72-248 64-248C82-240 92-226 92-210L140-222L142-214L90-196C84-204 80-210 76-212C78-190 78-170 70-150C74-130 70-112 60-98L84-56L70 0H54L64-54L30-94C24-92 20-90 14-90L20-44L10 0H-6L2-46L-10-92C-40-86-66-88-84-96L-92-60L-104-10V0Z'),
    G(x, y, s, verso, 'M118-292Q178-218 118-140', { s: 7 }), G(x, y, s, verso, 'M118-292L70-212L118-140M60-214L176-218', { s: 2.5 })];
  const volante = (x, y, s, giro = 0, altro) => { const t = `translate(${x} ${y}) rotate(${giro}) scale(${s})`; return [{ t, s: 7, d: 'M-84 22L128-16', ...altro }, { t, d: 'M-78 14C-110 4-150 14-196 52C-150 60-104 52-74 30ZM-44 14C-42-16-22-46 8-60C4-66 2-72 4-78L-12-74C-8-82-2-86 2-88C0-104-10-116-28-122C-8-128 14-118 20-94C28-96 34-96 40-94L26-86C30-82 32-78 34-74L30-71C30-65 26-61 20-61C34-54 46-34 60-10L52-2L26-24C22-10 14 2 2 12C14 22 28 30 40 40L56 36L54 44L36 52C18 44-8 30-22 18ZM4-58C-40-60-84-50-126-18C-92-24-56-16-34 8Z', ...altro }]; };

  // ---- Lumi e oggetti ----
  const candela = (x, y, h, c, voce) => [{ d: `M${x - 7} ${y}V${y - h}q7-6 14 0V${y}zM${x - 20} ${y + 5}q20 9 40 0v-7h-40z` }, { d: tondo(x, y - h - 18, 36), luce: c, f: .3, voce }, { d: fiamma(x, y - h, 1.1), luce: c, vivo: 1, voce }];
  const lampione = (x, y, h, c) => [{ d: tondo(x, y - h - 34, 104), luce: c, f: .3 }, { d: tondo(x, y - h - 34, 62), luce: c, f: .55 }, { d: `M${x - 22} ${y}l6-26h7V${y - h}h18V${y - 26}h7l6 26zM${x - 24} ${y - h + 4}h48l-6-9h-36zM${x - 27} ${y - h - 62}h54L${x} ${y - h - 88}zM${x - 4} ${y - h - 84}h8v-16h-8z` }, { d: `M${x - 14} ${y - h - 6}l-9-54h46l-9 54z`, luce: c, vivo: 1 }];
  // Un'icona portata in scena: pieni e tratti scuri (o accesi con luce), intagli accesi con taglio.
  function posa(nome, x, y, s, { taglio, voce, ...altro } = {}) {
    const [p = '', t = '', c = ''] = ICONE[nome].split('|'), T = `translate(${f1(x - 24 * s)} ${f1(y - 24 * s)}) scale(${s})`, v = altro.luce ? { voce } : {}, q = p.split('&').filter(Boolean).map(d => ({ d, t: T, buco: 1, ...altro, ...v }));
    if (t) q.push({ d: t, t: T, s: 3, ...altro, ...v }); if (c && taglio) q.push({ d: c, t: T, s: 2.2, luce: taglio, voce }); return q;
  }
  // Un disco di luce con dentro una sagoma, legato a una risposta.
  const disco = (nome, x, y, r, c, voce, s = r / 34) => [{ d: tondo(x, y, r), luce: c[0], f: .8, voce }, { d: tondo(x, y, r * .8), luce: c[1], voce }, ...posa(nome, x, y, s, { taglio: c[1], voce })];

  // Il Cappello: tesa a y 0, punta a y -190.
  const CAPPELLO = 'M-102 4C-96-14-66-22-52-25C-49-58-43-90-27-121C-15-149 6-172 35-187C53-195 67-187 74-170C62-177 52-174 46-163C36-146 37-126 41-102C47-74 50-48 54-25C70-21 98-14 104 5C74 21 42 25 0 25C-42 25-78 21-102 4Z';
  const OCCHI = 'M-33-70Q-21-85-5-73Q-17-64-33-70ZM11-73Q25-85 37-69Q23-63 11-73Z', BOCCA = 'M-40-36Q-22-30-2-29Q18-29 39-38Q24-14-2-13Q-26-14-40-36Z', PIEGHE = 'M-36-88Q-20-98-4-88M12-88Q26-98 40-86M-30-104Q0-116 30-108M-6-140Q8-150 26-146';

  window.Forbici = { caso, f1, foglia, albero, abete, colle, erba, terra, piano, felci, cespuglio, fiore, foglie, ali, uccelli, guglia, merli, arco, casa, parete, scaffale, tondo, ovale, rett, stella, raggi, fiamma, ricciolo, G, ragazzo, bimbo, maga, seduto, professore, signore, troll, centauro, volante, candela, lampione, posa, disco, CAPPELLO, OCCHI, BOCCA, PIEGHE };
})();
