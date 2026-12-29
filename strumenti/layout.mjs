// Controlla che ogni schermata stia nella prima vista, in italiano e in inglese, con le percentuali accese:
// niente scroll, niente testi tagliati, niente controlli fuori o coperti. Guarda anche il pannello: guida da sfogliare, racconto del progetto, spiegazione, quadretto e profilo.
// Uso: node strumenti/layout.mjs                        tutto (circa 15 minuti)
//      node strumenti/layout.mjs patronus 390x664       solo le pagine e i formati indicati
import os from 'node:os';
import { createRequire } from 'node:module';
import { pilota } from './pilota.mjs';

const req = createRequire(import.meta.url), PAGINE = ['raccolta', 'cappello', 'bacchetta', 'patronus'];
const FORMATI = ['360x640', '390x664', '430x932', '768x1024', '1024x768', '1280x720', '1440x900', '1920x1080', '844x390'];
const chiesti = process.argv.slice(2), ignoti = chiesti.filter(a => !PAGINE.includes(a) && !/^\d+x\d+$/.test(a));
if (ignoti.length) { console.error('Non capisco: ' + ignoti.join(' ')); process.exit(2); }
const oppure = (a, b) => a.length ? a : b, pagine = oppure(chiesti.filter(a => PAGINE.includes(a)), PAGINE), formati = oppure(chiesti.filter(a => !PAGINE.includes(a)), FORMATI);

// Gira dentro la pagina: guarda la schermata nelle due lingue e restituisce i difetti trovati, oppure niente.
function controlla(nome) {
  const W = innerWidth, H = innerHeight, difetti = [], box = e => e.getBoundingClientRect(), $ = id => document.getElementById(id);
  const visibile = e => e && !e.closest('[hidden]') && box(e).width && getComputedStyle(e).visibility !== 'hidden';
  const tocca = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  // Il rettangolo delle sole parole, senza i margini degli elementi che le contengono.
  const testo = e => { const g = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), q = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity }; while (g.nextNode()) { const r = document.createRange(); r.selectNodeContents(g.currentNode); const b = r.getBoundingClientRect(); if (!b.width) continue; q.left = Math.min(q.left, b.left); q.top = Math.min(q.top, b.top); q.right = Math.max(q.right, b.right); q.bottom = Math.max(q.bottom, b.bottom); } return q; };
  function guarda() {
    const no = d => difetti.push(Lingua.ora + ' ' + d), comandi = [...document.querySelectorAll('#comandi button, #comandi a')].filter(visibile).map(box), scheda = $('scheda'), largo = W / H >= 1.2, muta = scheda?.classList.contains('muta');
    if (document.documentElement.scrollHeight > H || document.documentElement.scrollWidth > W) no('la pagina scorre');
    for (const c of comandi) if (c.top < 0 || c.left < 0 || c.right > W || c.width < 44 || c.height < 44) no('comando fuori o piccolo');
    if (visibile(scheda) && Teatro.fase === 'gioco') {
      const h = box($('domanda')); if (muta && (h.width > 2 || h.height > 2)) no('la domanda muta si vede'); if (!$('domanda').textContent.trim()) no('domanda senza testo per i lettori di schermo');
      if (!largo && (H - scheda.offsetHeight) / H < .27) no('scena troppo bassa');
      if (h.top < 0 || h.bottom > H) no('domanda fuori');
      if (box(scheda).top < -1 || scheda.scrollHeight > scheda.clientHeight + 1) no('scheda trabocca');
      if (!muta && largo && comandi.some(c => tocca(c, testo($('domanda'))))) no('domanda sotto i comandi');
    }
    for (const b of [...document.querySelectorAll('.finestra')].filter(visibile)) {
      if (Teatro.fase !== 'gioco') break;
      const q = box(b), t = testo(b.querySelector('.terra > span')), icona = b.querySelector('.icona'), carta = b.querySelector('.carta'), n = b.textContent.slice(0, 18);
      if (q.bottom > H + .5 || q.right > W + .5 || q.left < -.5 || q.top < 0) no(n + ': fuori');
      if (q.height < 44) no(n + ': bersaglio basso');
      if (t.bottom > q.bottom - 2 || t.right > q.right - 3 || t.left < q.left + 3 || carta.scrollHeight > carta.clientHeight + 1) no(n + ': testo tagliato');
      if (muta && !icona) no(n + ': senza icona');
      if (icona) { const i = box(icona); if (i.height < (muta ? 64 : 26)) no(n + ': icona piccola'); if (i.left < q.left - 1 || i.right > q.right + 1) no(n + ': icona fuori'); }
      if (comandi.some(c => tocca(c, q))) no(n + ': sotto i comandi');
    }
    // La pagina iniziale: tre bottoni grandi con la figura in vista. Il castello sta in mezzo su schermo largo, sopra gli altri due su schermo stretto. Comandi e credito stanno nella scena, non sui teli: i comandi nei due angoli in alto.
    const tappe = [...document.querySelectorAll('.tappa')];
    tappe.forEach((a, i) => {
      const q = box(a), t = testo(a.querySelector('.terra > span')), v = box(a.querySelector('.vetro')), e = box(a.querySelector('.terra')), n = a.querySelector('strong').textContent, titolo = testo($('titolo'));
      if (q.top < 0 || q.left < W * .02 || q.right > W * .98 || q.bottom > box($('piede')).top + .5) no(n + ': fuori'); if (tappe.some((b, k) => k !== i && tocca(box(b), q)) || comandi.some(c => tocca(c, q)) || tocca(titolo, q)) no(n + ': coperto');
      if (t.left < e.left + 5 || t.right > e.right - 5 || t.top < e.top + 2 || t.bottom > e.bottom - 2) no(n + ': testo fuori dal cartello'); if (v.width < 120 || v.height < H * (largo ? .4 : .2)) no(n + ': riquadro piccolo'); const sotto = a.querySelector('small'); if (box(sotto).height > parseFloat(getComputedStyle(sotto).fontSize) * 1.6) no(n + ': sottotitolo su più righe');
      if (!a.querySelector('.davanti').children.length || !a.querySelector('.fondo').children.length) no(n + ': senza figura'); if (i === (largo ? 1 : 0) && !a.href.includes('cappello')) no('il castello non è al suo posto');
    });
    if (tappe.length) { const cielo = { left: box(document.querySelector('#sipario .sx')).right, right: box(document.querySelector('#sipario .dx')).left, top: box(document.querySelector('#sipario .mantovana')).bottom }, dentro = q => q.left >= cielo.left && q.right <= cielo.right && q.top >= cielo.top; if (!comandi.every(dentro)) no('comandi fuori dal cielo'); const v = box(tappe[0].querySelector('.vetro')); if (comandi.some(c => c.bottom > v.top + v.height * .6)) no('comandi non negli angoli in alto'); if (!largo && v.top > H * .12) no('schede troppo in basso'); const q = testo($('credito')); if (!dentro(q)) no('credito sui teli'); if (q.bottom - q.top > 24) no('credito su più righe'); }
    for (const id of ['casa', 'frase', 'nota', 'scopri', 'condividi', 'profilo', 'ricomincia', 'menu', 'prossimo', 'titolo', 'alza', 'dacapo', 'versioni', 'esplora', 'mostra', 'credito']) {
      const e = $(id); if (!visibile(e)) continue; const q = testo(e);
      if (q.top < 0 || q.bottom > H + .5 || q.left < -.5 || q.right > W + .5) no(id + ' fuori');
      if (!e.closest('#comandi') && comandi.some(c => tocca(c, q))) no(id + ' sotto i comandi');
    }
    if (visibile($('esplora'))) { const a = box($('esplora')), b = box($('mostra')); if (Math.abs(a.top + a.height / 2 - b.top - b.height / 2) > 4) no('guida e casella su due righe'); if (box($('biglietteria')).top - testo($('insegna')).bottom < H * (H < 520 ? .3 : visibile($('dacapo')) ? .28 : .34)) no('luogo di apertura piccolo: ' + Math.round((box($('biglietteria')).top - testo($('insegna')).bottom) / H * 100) + '%'); }
    for (const b of [...document.querySelectorAll('#azioni button, #azioni a, #versioni button, #esplora, #mostra, .raccolta #profilo')].filter(visibile)) { const q = box(b), t = testo(b), n = b.textContent.slice(0, 18); if (q.height < 44 || q.width < 44) no(n + ': bersaglio basso'); if (q.left < 0 || q.right > W || q.bottom > H + .5) no(n + ': fuori'); if (t.left < q.left + 1 || t.right > q.right - 1 || t.bottom > q.bottom) no(n + ': testo tagliato'); }
    if (visibile($('casa')) && $('esito').offsetHeight > H * .66) no('rivelazione troppo bassa'); if (visibile($('casa')) && !visibile($('menu'))) no('manca il menu');
    if (visibile($('quote'))) for (const li of [...$('quote').children].filter(visibile)) { const q = box(li), b = box(li.querySelector('b')); if (q.left < 0 || q.right > W || comandi.some(c => tocca(c, q))) no('percentuali coperte'); if (b.bottom > q.bottom + 1 || b.right > q.right + 1) no('percentuale tagliata'); }
  }
  guarda(); Lingua.altra(); guarda();
  return difetti.length ? 'DIFETTO ' + nome + ': ' + [...new Set(difetti)].join('; ') : undefined;
}
// Il pannello aperto: testata, linguette e tasti sempre in vista; la pagina non scorre mai, il corpo solo in verticale e solo se serve.
async function controllaPannello(nome, tipo) {
  const W = innerWidth, H = innerHeight, difetti = [], box = e => e.getBoundingClientRect(), $ = id => document.getElementById(id), corpo = $('pannello-corpo');
  const largoTesto = e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); };
  async function guarda() {
    const no = d => difetti.push(Lingua.ora + ' ' + d); if (!Pannello.aperto || $('pannello').dataset.tipo !== (tipo === 'dettagli' ? 'condividi' : tipo)) return no('pannello chiuso');
    if (tipo === 'condividi' || tipo === 'dettagli') for (let i = 0; i < 80 && !corpo.querySelector('img')?.naturalWidth; i++) await new Promise(r => setTimeout(r, 100));
    if (document.documentElement.scrollHeight > H || document.documentElement.scrollWidth > W) no('la pagina scorre'); if (corpo.scrollWidth > corpo.clientWidth + 1) no('il corpo scorre di lato');
    if (!$('teatro').inert || !$('pannello').contains(document.activeElement)) no('fuoco fuori dal pannello');
    for (const b of [...$('pannello').querySelectorAll('header button, #pannello-linguette button, #pannello-piede button, #pannello-piede a')].filter(b => box(b).width)) { const q = box(b), t = largoTesto(b), n = b.textContent.trim().slice(0, 18) || b.id; if (q.height < 44 && !b.classList.contains('filo') || q.height < 30) no(n + ': bersaglio basso'); if (q.top < 0 || q.left < 0 || q.right > W || q.bottom > H) no(n + ': fuori'); if (b.textContent.trim() && (t.left < q.left || t.right > q.right || t.bottom > q.bottom + 1)) no(n + ': testo tagliato'); }
    const ti = largoTesto($('pannello-titolo')), li = box($('pannello-lingua')); if (ti.right > li.left || ti.bottom > box($('pannello-titolo').parentElement).bottom) no('titolo tagliato');
    if (tipo === 'progetto') {
      const i = corpo.querySelector('.veduta img'), testo = corpo.querySelector('.racconto'); for (let k = 0; k < 40 && !i.naturalWidth; k++) await new Promise(r => setTimeout(r, 50)); if (testo.querySelectorAll('p').length < 6 || !i.naturalWidth || !i.alt) no('racconto incompleto');
      if (corpo.scrollHeight > corpo.clientHeight + 1 || box(testo).bottom > box(corpo).bottom + 1 || box(testo).height < 100) no('racconto tagliato'); if (testo.scrollHeight > testo.clientHeight + 1 && testo.tabIndex !== 0) no('non scorre da tastiera'); if (box(testo).top < box(i.parentElement).bottom - 1 && box(testo).left < box(i.parentElement).right - 1) no('testo sulla veduta');
    }
    // La guida da sfogliare: in ogni sezione l'elenco, tutte le famiglie aperte una per volta e tutte le schede, con la freccia. Su schermo stretto si vede l'elenco oppure la scheda.
    if (tipo === 'atlante') {
      const dentro = () => $('pannello').classList.contains('dentro'), largo = matchMedia('(min-width: 800px)').matches, linguette = () => [...document.querySelectorAll('#pannello-linguette button')], quante = Math.max(1, linguette().length);
      const riquadri = dove => { for (const b of corpo.querySelectorAll('.tessera, .famiglia')) { const q = box(b), e = b.querySelector('.nome'), n = box(e), x = largoTesto(e), chi = dove + ', ' + e.textContent.slice(0, 22); if (!q.width) continue; if (q.height < 44) no(chi + ': bersaglio basso'); if (x.left < q.left + 1 || x.right > q.right - 1 || x.bottom > q.bottom || n.bottom > q.bottom + 1) no(chi + ': testo tagliato'); const c = e.querySelector('small'), r = document.createRange(); if (b.matches('.famiglia')) { r.selectNodeContents(e.firstChild); for (const y of r.getClientRects()) { const k = box(c); if (y.right > k.left && y.left < k.right && y.top < k.bottom - 2 && y.bottom > k.top + 2) no(chi + ': numero sul nome'); } } } };
      for (let i = 0; i < quante; i++) {
        linguette()[i]?.click(); const nome = linguette()[i]?.textContent || 'elenco', lista = corpo.querySelector('.lista'), scheda = corpo.querySelector('.voce'), visti = new Set();
        const vede = e => box(e).width > 0 && getComputedStyle(e).visibility === 'visible'; if (!vede(lista) || vede(scheda) !== largo) no(nome + ': colonne sbagliate'); if (lista.scrollWidth > lista.clientWidth + 1) no(nome + ': scorre di lato'); riquadri(nome);
        for (let k = 0; k < corpo.querySelectorAll('.famiglia').length; k++) { corpo.querySelectorAll('.famiglia')[k].click(); riquadri(nome); } corpo.querySelector('.famiglia[aria-expanded="true"]')?.click();
        (corpo.querySelector('.prologo') || corpo.querySelector('.tessera')).click(); if (dentro() === largo || !vede(scheda) || vede(lista) !== largo) no(nome + ': la scheda non si apre');
        for (let k = 0; k < 160; k++) {
          const chi = scheda.querySelector('.chi'), x = largoTesto(chi), q = box(scheda), f = box(scheda.querySelector('.fascia')); if (visti.has(chi.textContent)) break; visti.add(chi.textContent);
          if (scheda.scrollWidth > scheda.clientWidth + 1 || x.right > q.right || x.bottom > q.bottom) no(chi.textContent + ': scheda tagliata'); if (f.height < 90 || !scheda.querySelector('.fascia svg').innerHTML.includes('<path')) no(chi.textContent + ': senza figura');
          if (/undefined|\[object|NaN/.test(scheda.innerHTML)) no(chi.textContent + ': scheda rotta'); if (scheda.scrollHeight > scheda.clientHeight + 1 && scheda.tabIndex !== 0) no(chi.textContent + ': non scorre da tastiera');
          for (const b of scheda.querySelectorAll('.testa button, summary')) if (box(b).height < 44) no(chi.textContent + ': bersaglio basso'); scheda.querySelector('.dopo').click();
        }
        const attese = { cappello: [4], bacchetta: [3, 38, 4, 14], patronus: [143] }[location.pathname.split('/').at(-2)][i]; if (visti.size !== attese) no(`${nome}: ${visti.size} schede invece di ${attese}`);
        if (!largo) { const b = $('pannello-indietro'); if (box(b).width < 44 || box(b).height < 44) no('manca la freccia per tornare all’elenco'); b.click(); await new Promise(r => setTimeout(r, 150)); if (dentro()) no(nome + ': non si torna all’elenco'); }
      }
    }
    if (tipo === 'guida') { if (corpo.clientHeight < H * .4) no('spiegazione troppo stretta'); if (!corpo.querySelector('h3') || corpo.textContent.length < 300) no('spiegazione vuota'); if (/undefined|\[object/.test(corpo.textContent)) no('spiegazione rotta'); if (corpo.scrollHeight > corpo.clientHeight + 1 && corpo.tabIndex !== 0) no('non scorre da tastiera'); }
    if (tipo === 'condividi') { const i = corpo.querySelector('img'), q = i && box(i); if (!i?.naturalWidth) return no('immagine mancante'); if (i.naturalWidth !== 1080 || i.naturalHeight !== 1350) no('immagine di misura sbagliata'); if (q.height < H * .4 || Math.abs(q.width / q.height - .8) > .01) no('anteprima piccola o deformata'); if (q.bottom > box($('pannello-piede')).top || q.top < box(corpo).top) no('anteprima tagliata'); }
    // Con i dettagli l'immagine è lunga: riempie la larghezza e si scorre, anche da tastiera.
    if (tipo === 'dettagli') { const i = corpo.querySelector('img'), q = i && box(i); if (!i?.naturalWidth) return no('immagine mancante'); if (i.naturalWidth < 1080 || i.naturalHeight < 1800) no('dettagli assenti: ' + i.naturalWidth + 'x' + i.naturalHeight); if (Math.abs(q.width / q.height - i.naturalWidth / i.naturalHeight) > .01 || q.width < corpo.clientWidth * .8) no('anteprima piccola o deformata'); if (corpo.scrollHeight > corpo.clientHeight + 1 && corpo.tabIndex !== 0) no('non scorre da tastiera'); }
    if (tipo === 'profilo') { if (corpo.scrollHeight > corpo.clientHeight + 1) no('il profilo scorre'); for (const a of corpo.querySelectorAll('.ritratto')) { const q = box(a), t = box(a.querySelector('.didascalia')), s = largoTesto(a.querySelector('strong')); if (a.scrollWidth > a.clientWidth + 1 || s.left < q.left || s.right > q.right || t.bottom > q.bottom + 1 || q.bottom > box(corpo).bottom + .5) no(a.textContent.slice(0, 22) + ': tagliato'); } }
  }
  await guarda(); Lingua.altra(); await guarda();
  return difetti.length ? 'DIFETTO ' + nome + ': ' + [...new Set(difetti)].join('; ') : undefined;
}
const esame = nome => ({ js: `(${controlla})(${JSON.stringify(nome)})` }), pannello = (nome, tipo) => ({ js: `(${controllaPannello})(${JSON.stringify(nome)}, '${tipo}')` }), fai = (js, ms = 120) => [{ js: js + '; 0', zitto: true }, { attendi: ms }], tocco = q => fai(`document.querySelector('${q}').click()`), chiudi = fai('Pannello.chiudi()', 200), ricarica = [...fai('location.reload()', 1000)];
const DETTAGLI = tocco('#pannello-linguette button:nth-child(2)');
const apri = js => [{ js: `${js}.then(() => 0)`, zitto: true }, { attendi: 90 }];
const finale = (nome, trucco, tutto) => [{ js: `${trucco}; Teatro.finale(Object.fromEntries(Dati.DOMANDE.filter(d => !(d.gruppo > 4)).map(d => [d.id, 0]))).then(() => 0)`, zitto: true }, { attendi: 200 }, esame('rivelazione ' + nome), ...tocco('#scopri'), pannello('spiegazione ' + nome, 'guida'), ...chiudi, ...(tutto ? [...tocco('#condividi'), pannello('quadretto ' + nome, 'condividi'), ...DETTAGLI, pannello('dettagli ' + nome, 'dettagli'), ...chiudi, ...tocco('#profilo'), pannello('profilo dopo ' + nome, 'profilo'), ...chiudi] : []), { js: "document.getElementById('proscenio').hidden = true; 0", zitto: true }];

// Le rivelazioni da provare: tutte le case, e per gli altri due i nomi e le frasi più lunghi e più corti.
const FINALI = {
  cappello: () => [...'GRHS'].map(c => [c, `Punteggio.esito = () => ({ casa: '${c}', pari: true })`]),
  bacchetta: () => [['Silver Lime', 'Dragon heartstring', '14 ½', 'Surprisingly Swishy'], ['English Oak', 'Dragon heartstring', '10', 'Slightly Springy'], ['Fir', 'Unicorn hair', '9 ½', 'Hard']].map(([legno, nucleo, lunghezza, flessibilita]) => [legno, `Punteggio.esito = () => (${JSON.stringify({ legno, nucleo, lunghezza, flessibilita })})`]),
  patronus: () => ['Tortoiseshell Cat', 'Dapple Grey Stallion', 'Granian Winged Horse', 'West Highland Terrier', 'Fire-dwelling Salamander', 'Goshawk', 'Field Mouse', 'Bat'].map(n => [n, `Punteggio.esito = () => ${JSON.stringify(n)}`]),
};
// Un profilo pieno con i nomi più lunghi, senza rifare i tre test. La figura è un rettangolo colorato.
const PIENO = `(() => { const c = document.createElement('canvas'); c.width = 480; c.height = 600; const g = c.getContext('2d'); g.fillStyle = '#24407f'; g.fillRect(0, 0, 480, 600); const foto = c.toDataURL('image/jpeg'), r = (id, it, en, tinta, f) => ({ id, nome: { it, en }, frase: { it: f, en: f }, tinta, data: '2026-01-01T00:00:00.000Z', foto }), F = 'Una frase di prova lunga quanto quelle vere, che nel manifesto deve andare a capo senza uscire dal cartoncino.';
  Profilo.salva('cappello', r('H', 'Tassofrasso', 'Hufflepuff', 'H', F)); Profilo.salva('bacchetta', r({ legno: 'Silver Lime', nucleo: 'Dragon heartstring', lunghezza: '14 ½', flessibilita: 'Surprisingly Swishy' }, 'Tiglio argentato', 'Silver Lime', 'argento', F)); Profilo.salva('patronus', r('Fire-dwelling Salamander', 'Salamandra del fuoco', 'Fire-dwelling Salamander', 'patrono', F)); const p = Profilo.leggi(); p.nome = 'Wilhelmina Wilhelmsdotter'.slice(0, 24); localStorage.setItem('wizard-quiz-profilo', JSON.stringify(p)); })()`;
// Un percorso lasciato alla seconda domanda: l'apertura mostra anche «Ricomincia da capo».
const META = "(() => { const o = Quiz.mescola(Teatro.stato.versione); localStorage.setItem(Quiz.chiave, JSON.stringify({ ordine: o, scelte: { [o[0]]: 0 }, n: 1, versione: Teatro.stato.versione })); })()";
function passi(pagina) {
  if (pagina === 'raccolta') return [esame('raccolta'), ...tocco('#credito'), pannello('racconto', 'progetto'), ...chiudi, ...tocco('#profilo'), pannello('profilo vuoto', 'profilo'), ...chiudi, ...fai(PIENO), ...ricarica, esame('raccolta con i risultati'), ...tocco('#profilo'), pannello('profilo pieno', 'profilo'),
    ...tocco('#pannello-piede .filo'), pannello('conferma di cancellazione', 'profilo'), ...tocco('#pannello-piede .filo'), ...tocco('#pannello-piede .biglietto'), pannello('manifesto', 'condividi'), ...DETTAGLI, pannello('manifesto con i dettagli', 'dettagli'), ...chiudi, { js: "'controllato'" }];
  const p = [esame('apertura'), ...tocco('#esplora'), pannello('guida da sfogliare', 'atlante'), ...chiudi, ...tocco('#credito'), pannello('racconto', 'progetto'), ...chiudi, ...fai(META), ...ricarica, esame('apertura con ripresa'), ...fai('localStorage.clear()'), ...ricarica, { js: 'Teatro.percentuali(true); 0', zitto: true }];
  for (const d of req(`../${pagina}/src/domande.js`).DOMANDE) {
    p.push(...apri(`Teatro.vai('${d.id}')`), esame(d.id));
    d.specie?.forEach((_, i) => p.push({ js: `Teatro.vai('${d.id}').then(() => document.querySelectorAll('.finestra')[${i}].click())`, zitto: true }, { attendi: 1100 }, esame(`${d.id}, specie ${i}`)));
  }
  FINALI[pagina]().forEach((f, i) => p.push(...finale(...f, !i)));
  return [...p, { js: "'controllato'" }];
}

// Fino a quattro finestre di Chrome alla volta, meno se la memoria libera è poca. Se Chrome si chiude, quel formato si ritenta.
const lavori = pagine.flatMap(pagina => formati.map(f => ({ pagina, f }))); let difetti = 0, finiti = 0, rotti = 0; const quanti = lavori.length;
await Promise.all(Array.from({ length: Math.max(1, Math.min(4, Math.floor(os.freemem() / 1e9))) }, async (_, k) => {
  await new Promise(r => setTimeout(r, k * 700));
  for (let l; (l = lavori.shift());) {
    const [w, h] = l.f.split('x').map(Number), url = new URL(`../${l.pagina === 'raccolta' ? '' : l.pagina + '/'}index.html?lang=it`, import.meta.url).href;
    let esito;
    try { esito = await pilota({ url, avvio: 900, viste: [{ w, h, ridotto: true, mobile: w < 800 }], passi: passi(l.pagina) }, () => { }); }
    catch (e) { l.prove = (l.prove || 0) + 1; console.error(`${l.pagina} ${l.f}: ${e.message}${l.prove < 4 ? ', ritento' : ''}`); if (l.prove < 4) lavori.push(l); else rotti++; continue; }
    const { righe, errori } = esito;
    const male = righe.filter(r => r.includes('DIFETTO')); male.forEach(r => console.log(l.pagina + ' ' + r)); difetti += male.length; finiti += righe.some(r => r.endsWith('controllato'));
    if (errori.length) { rotti++; console.error(`ERRORI ${l.pagina} ${l.f}\n` + [...new Set(errori)].join('\n')); }
  }
}));
console.log(`${finiti} combinazioni di pagina e formato su ${quanti} controllate nelle due lingue, ${difetti} schermate con difetti`);
process.exit(difetti || rotti || finiti !== quanti ? 1 : 0);
