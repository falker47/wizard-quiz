# Wizard Quiz

Una raccolta di quiz sul mondo magico, disegnati come un teatro d'ombre di carta. Si gioca una domanda alla volta, a schermo intero, e a ogni risposta cambiano la luce, i colori e l'aria della scena.

| Quiz | Cosa rivela | Stato |
|---|---|---|
| **Cappello** (`cappello/`) | la casa, con 28 domande | giocabile, immagini da rifare |
| **Bacchetta** | la bacchetta | da fare |
| **Patronus** | il patronus, con tutte le domande | da fare |

Si gioca qui: **<https://falker47.github.io/wizard-quiz/>**. È un progetto amatoriale e gratuito, senza pubblicità né raccolta di dati. Il piano di lavoro è in `docs/piano.md`.

## Crediti

Domande, pesi e regole del punteggio del Cappello vengono dai quiz di **WizardMore**:

- versione completa: <https://wizardmore.com/sorting-hat-full/>
- versione estesa, che mostra i pesi di ogni risposta: <https://wizardmore.com/sorting-hat-x/>

I testi in italiano sono riscritti con parole nuove, con lo stesso senso e gli stessi pesi. Il progetto non è legato a WizardMore e non è approvato da loro.

Non è un prodotto ufficiale e non è collegato a chi detiene i diritti di Harry Potter. I nomi delle case e del mondo magico appartengono ai rispettivi titolari. Non ci sono stemmi, loghi, immagini, musiche o font ufficiali:

- scene, icone e animali sono disegnati da zero in SVG e canvas
- musica ed effetti sono generati dal browser mentre si gioca, senza file audio
- il font è [Federo](https://fonts.google.com/specimen/Federo), con licenza SIL Open Font License 1.1 (testo in `cappello/src/fonts/OFL-federo.txt`)

## Come si apre

Online all'indirizzo qui sopra, oppure sul proprio computer con un doppio clic su `cappello/index.html`. Non serve installare niente, né avere un server o la connessione.

| Tasto | Cosa fa |
|---|---|
| da `1` a `7` | sceglie la risposta |
| frecce e `Invio` | si sposta tra le risposte e conferma |
| `Backspace` | torna alla domanda precedente |
| `M` | accende e spegne il suono |

Se si chiude la pagina a metà, alla riapertura si può riprendere dalla stessa domanda. Le risposte e la scelta sul suono restano solo nel browser (`localStorage`).

Se nel sistema è attiva la riduzione delle animazioni, i movimenti diventano semplici dissolvenze.

## Punteggio del Cappello

Ogni risposta aggiunge punti fissi a una o più case e vince il totale più alto. A pari merito vale l'ordine Grifondoro, Tassorosso, Corvonero, Serpeverde, ricavato dalle risposte del server di WizardMore. Di casuale c'è solo l'ordine delle domande, che non cambia il risultato.

L'analisi completa è in `docs/analisi-cappello.md`.

## Controlli

Servono Node 22 o successivo e, per i due controlli nella pagina, Chrome.

| Comando | Cosa verifica |
|---|---|
| `npm test` | pesi, ordine delle domande e 64 percorsi con la casa restituita da WizardMore il 27/12/2026 |
| `npm run test:percorsi` | 10 quiz interi giocati nella pagina, con la stessa casa di WizardMore (circa 5 minuti) |
| `npm run test:layout` | ogni schermata intera nella prima vista, su 9 formati (circa 6 minuti) |

## Cartelle

| Percorso | Contenuto |
|---|---|
| `cappello/src/domande.js` | domande, risposte, pesi e colori |
| `cappello/src/punteggio.js` | somma dei punti e pareggi |
| `cappello/src/scene.js`, `ombre.js` | le 28 scene e le 4 rivelazioni |
| `cappello/src/forbici.js`, `icone.js` | figure ritagliate e icone |
| `cappello/src/palco.js`, `motore.js` | luce, piani di carta, particelle e animazioni |
| `cappello/src/suono.js` | musica ed effetti |
| `cappello/src/teatro.js`, `stile.css` | svolgimento del quiz e impaginazione |
| `docs/` | piano, analisi e le tre proposte grafiche iniziali (è stata scelta la C) |
| `strumenti/` | controlli automatici in Chrome |
