# Wizard Quiz

Una raccolta di quiz sul mondo magico, disegnati come un teatro d'ombre di carta. Si gioca una domanda alla volta, a schermo intero, e a ogni risposta cambiano la luce, i colori e l'aria della scena.

| Quiz | Cosa rivela | Domande |
|---|---|---|
| **Cappello** (`cappello/`) | la casa | 28 |
| **Bacchetta** (`bacchetta/`) | legno, nucleo, lunghezza e flessibilità | 7 |
| **Patronus** (`patronus/`) | uno di 142 patronus | 27, fino a 38 per i più rari |

Si gioca qui, in italiano e in inglese: **<https://falker47.github.io/wizard-quiz/>**. È un progetto amatoriale e gratuito, senza pubblicità né raccolta di dati. Le immagini sono provvisorie. Il piano di lavoro è in `docs/piano.md`.

## Crediti

Domande, pesi, tabelle e regole vengono dai quiz di **WizardMore**:

- cappello: [versione completa](https://wizardmore.com/sorting-hat-full/) e [versione estesa](https://wizardmore.com/sorting-hat-x/), che mostra i pesi di ogni risposta
- bacchetta: [quiz della bacchetta](https://wizardmore.com/wand/)
- patronus: [versione completa](https://wizardmore.com/patronus-full/), [versione estesa](https://wizardmore.com/patronus-x/) e [guida](https://wizardmore.com/patronus-guide/)

Le frasi sono riscritte con parole nuove in tutte e due le lingue, con lo stesso senso e lo stesso effetto sul risultato. Il progetto non è legato a WizardMore e non è approvato da loro.

Non è un prodotto ufficiale e non è collegato a chi detiene i diritti di Harry Potter. I nomi delle case e del mondo magico appartengono ai rispettivi titolari. Non ci sono stemmi, loghi, immagini, musiche o font ufficiali:

- scene, icone e animali sono disegnati da zero in SVG e canvas
- musica ed effetti sono generati dal browser mentre si gioca, senza file audio
- il font è [Federo](https://fonts.google.com/specimen/Federo), con licenza SIL Open Font License 1.1 (testo in `comune/fonts/OFL-federo.txt`)

## Come si apre

Online all'indirizzo qui sopra, oppure sul proprio computer con un doppio clic su `index.html`. Non serve installare niente, né avere un server o la connessione.

| Tasto | Cosa fa |
|---|---|
| da `1` a `9` | sceglie la risposta; nella pagina iniziale, il quiz |
| frecce e `Invio` | si sposta tra le risposte e conferma |
| `Backspace` | torna alla domanda precedente |
| `L` | passa dall'italiano all'inglese e viceversa |
| `M` | accende e spegne il suono |

La lingua di partenza è quella del browser. Aggiungendo `?lang=en` o `?lang=it` all'indirizzo si sceglie a mano.

Se si chiude la pagina a metà, alla riapertura si può riprendere dalla stessa domanda. Le risposte e le preferenze restano solo nel browser (`localStorage`).

Se nel sistema è attiva la riduzione delle animazioni, i movimenti diventano semplici dissolvenze.

## Come si decide il risultato

- **Cappello.** Ogni risposta aggiunge punti fissi a una o più case e vince il totale più alto. A pari merito vale l'ordine Grifondoro, Tassorosso, Corvonero, Serpeverde. Di casuale c'è solo l'ordine delle domande, che non cambia il risultato.
- **Bacchetta.** Nessun punteggio: quattro tabelle fisse danno legno, nucleo, lunghezza e flessibilità.
- **Patronus.** Le domande sono divise in gruppi e in ogni gruppo vince il tipo di risposta più scelto. I tipi vincenti, in fila, portano al patronus. Quando il percorso ne ha più di uno, si sceglie a caso.

Le analisi complete sono in `docs/analisi-cappello.md`, `docs/analisi-bacchetta.md` e `docs/analisi-patronus.md`.

### Percentuali

Sono facoltative e spente all'inizio: si accendono con la casella nella schermata di apertura di ogni quiz.

- **Cappello:** la quota di punti di ogni casa, aggiornata a ogni risposta.
- **Patronus:** i tre patronus più probabili, date le risposte già scelte.
- **Bacchetta:** niente durante il quiz; alla fine, quanto è rara la bacchetta ottenuta.

## Controlli

Servono Node 22 o successivo e, per i due controlli nella pagina, Chrome.

| Comando | Cosa verifica |
|---|---|
| `npm test` | pesi, tabelle, percorsi e testi nelle due lingue, con gli esiti restituiti da WizardMore |
| `npm run test:percorsi` | 10 percorsi interi per quiz giocati nella pagina, con lo stesso esito di WizardMore |
| `npm run test:layout` | ogni schermata intera nella prima vista, su 9 formati e nelle due lingue |

## Cartelle

| Percorso | Contenuto |
|---|---|
| `index.html` | pagina iniziale della raccolta |
| `<quiz>/src/domande.js` | domande e risposte nelle due lingue |
| `<quiz>/src/punteggio.js` | regole del risultato |
| `<quiz>/src/scene.js` | le scene |
| `<quiz>/src/quiz.js` | titolo, apertura, percentuali e rivelazione |
| `<quiz>/data/`, `<quiz>/test/` | dati rilevati da WizardMore e prove |
| `comune/teatro.js`, `telaio.js`, `stile.css` | svolgimento dei quiz e impaginazione |
| `comune/forbici.js`, `icone.js`, `ombre.js` | figure ritagliate, icone e animali |
| `comune/palco.js`, `motore.js`, `tinte.js`, `suono.js` | luce, animazioni, colori, musica ed effetti |
| `comune/lingua.js`, `quote.js` | lingua e percentuali |
| `docs/` | piano, analisi e le tre proposte grafiche iniziali (è stata scelta la C) |
| `strumenti/` | controlli automatici in Chrome e generatore delle tabelle |
