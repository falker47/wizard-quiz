// La bacchetta: 7 domande in ordine fisso, quattro tabelle. La regia è in comune/teatro.js.
(function () {
  const { DOMANDE, LEGNI, NUCLEI, FLESSIBILITA } = Dati, F = Forbici, { anima, ridotto, E, hex, rgb } = Motore, OMBRA = '#14060f', LUNGA = 372;
  const scelte = date => Object.fromEntries(date.map(([d, i]) => [d.id, i])), minuscolo = s => s.toLowerCase(), unita = (n, u) => `${n} ${u}`.replaceAll(' ', '\u00a0');
  const pollici = s => { const [n, mezzi] = s.split(' '); return +n + ({ '¼': .25, '½': .5, '¾': .75 }[mezzi] || 0); };

  // In bottega: una bacchetta sospesa sopra la sua scatola; alla fine scende verso chi gioca.
  const traccia = p => `<path d="${p.d}" ${p.s ? `fill="none" stroke="${p.luce || OMBRA}" stroke-width="${p.s}" stroke-linecap="round"` : `fill="${p.luce || OMBRA}"`}${p.f ? ` opacity="${p.f}"` : ''}/>`;
  const svg = `<path id="scatola" fill="${OMBRA}" d="M128 540H472V598H128ZM112 520H488V544H112ZM150 508H450V524H150Z"/><path id="allievo" fill="${OMBRA}" transform="translate(300 598) scale(1.9)" d="${F.ragazzo(0, 0, 1).d}"/>
    <g id="bacchetta"><g transform="scale(1.3) translate(${-LUNGA / 2} 0)">${Disegno.forme({ colore: 'chiaro', impugnatura: 'intagliata', lunga: LUNGA }).map(traccia).join('')}<g transform="translate(${LUNGA} 0)"><g id="scintilla"><path fill="#fff" d="${F.stella(0, 0, 34)}"/><path fill="#a5533f" d="${F.stella(0, 0, 13)}"/></g></g></g></g>`;
  function prepara($) {
    const b = $('bacchetta'), scintilla = $('scintilla'), c = { y: 330, giro: -38, luce: 1 };
    return {
      inizio() { $('allievo').style.display = 'none'; $('scatola').style.display = ''; c.y = 330; c.giro = -38; },
      attesa() { $('allievo').style.display = ''; $('scatola').style.display = 'none'; c.y = -260; c.giro = -18; },
      arriva: () => anima(-260, 268, 1100, y => c.y = y, { curva: E.va }),
      passo(ora, parla) {
        const bersaglio = parla ? 1 + .8 * Math.abs(Math.sin(ora * 9.5) * Math.sin(ora * 4.3 + 1)) : .85; c.luce += (bersaglio - c.luce) * .3; const k = ridotto.matches ? 0 : 1;
        b.setAttribute('transform', `translate(300 ${(c.y + k * Math.sin(ora * 1.1) * 7).toFixed(1)}) rotate(${(c.giro + k * Math.sin(ora * .8) * 2).toFixed(2)})`); scintilla.setAttribute('transform', `rotate(${(k * ora * 14 % 360).toFixed(1)}) scale(${c.luce.toFixed(3)})`);
      },
    };
  }

  window.Quiz = {
    id: 'bacchetta', chiave: 'wizard-quiz-bacchetta', lampade: 7,
    titolo: { it: ['La bottega', 'delle Bacchette'], en: ['The Wand', 'Shop'] },
    credito: { it: 'Domande e tabelle da un quiz di WizardMore, con testi nuovi. Progetto amatoriale, non ufficiale.', en: 'Questions and result tables from a WizardMore quiz, with new wording. An unofficial fan project.' },
    domande: DOMANDE, mescola: () => DOMANDE.map(d => d.id), scena: d => Scene.SCENE[d.id],
    aria: date => ({ umori: [date.length, 0, 7 - date.length, 0], folla: .2 + .8 * date.length / 7 }),
    // Durante il quiz le percentuali non avrebbero senso: ogni risposta sceglie una casella, non accumula punti.
    percentuali: { etichetta: { it: 'Mostra la rarità alla fine', en: 'Show rarity at the end' }, posto: 0 },
    figura: { svg, prepara },
    esito(date) {
      const e = Punteggio.esito(scelte(date)), [legno, colore] = LEGNI[e.legno], [nucleo, tinta] = NUCLEI[e.nucleo], [flessibile, impugnatura] = FLESSIBILITA[e.flessibilita], r = Punteggio.rarita(e);
      const volte = l => Math.round(r.totale / r.uguali).toLocaleString(l, { useGrouping: 'always' }), parte = l => Quote.cifra(r.stessoLegno / r.totale, l);
      return {
        id: e, nome: { it: legno, en: e.legno },
        frase: { it: `Con ${nucleo}, ${unita(e.lunghezza, 'pollici')}, ${flessibile}.`, en: `${e.nucleo} core, ${unita(e.lunghezza, 'inches')}, ${minuscolo(e.flessibilita)}.` },
        nota: { it: `Rispondendo a caso, una bacchetta identica esce una volta su ${volte('it')}, e questo legno ${Quote.nel(parte('it'))} dei casi.`, en: `With random answers, this exact wand comes up once in ${volte('en')} tries, and this wood ${parte('en')} of the time.` },
        scena: Disegno.scena({ colore, impugnatura, pollici: pollici(e.lunghezza), tinta }), tinta, suono: 'bacchetta', guida: Guida.di(e), invito: { it: 'Tutto sulla tua bacchetta', en: 'Read about your wand' },
        battute: [
          { it: 'Vediamo quale bacchetta\nsceglie te…', en: 'Let’s see which wand\nchooses you…' },
          { it: 'Eccola!', en: 'Here it is!' },
        ],
      };
    },
  };
})();
