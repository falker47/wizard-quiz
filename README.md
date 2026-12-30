# Wizard Quiz

Una raccolta di quiz sul mondo magico, disegnati come un teatro d'ombre di carta. Si gioca una domanda alla volta, a schermo intero, e a ogni risposta cambiano la luce, i colori e l'aria della scena.

| Quiz | Cosa rivela | Domande |
|---|---|---|
| **Cappello** (`cappello/`) | la casa | 28 |
| **Bacchetta** (`bacchetta/`) | legno, nucleo, lunghezza e flessibilità | 7 |
| **Patronus** (`patronus/`) | uno di 142 patronus | originale 5, esteso 27 o completo 38 |

Si gioca qui, in italiano e in inglese: **<https://falker47.github.io/wizard-quiz/>**. È un progetto amatoriale e gratuito, senza pubblicità né raccolta di dati. Il piano di lavoro è in `docs/piano.md`.

## Crediti

Domande, pesi, tabelle e regole vengono dai quiz di **WizardMore**:

- cappello: [versione completa](https://wizardmore.com/sorting-hat-full/) e [versione estesa](https://wizardmore.com/sorting-hat-x/), che mostra i pesi di ogni risposta
- bacchetta: [quiz della bacchetta](https://wizardmore.com/wand/)
- patronus: [versione completa](https://wizardmore.com/patronus-full/), [versione estesa](https://wizardmore.com/patronus-x/) e [guida](https://wizardmore.com/patronus-guide/)

Le frasi sono riscritte con parole nuove in tutte e due le lingue, con lo stesso senso e lo stesso effetto sul risultato. Il progetto non è legato a WizardMore e non è approvato da loro.

Non è un prodotto ufficiale e non è collegato a chi detiene i diritti di Harry Potter. I nomi delle case e del mondo magico appartengono ai rispettivi titolari. Non ci sono stemmi, loghi, immagini, musiche o font ufficiali:

- scene, oggetti e creature sono disegnati in SVG e canvas per questo progetto; la copertina che si vede condividendo il link è fatta con ChatGPT
- le sagome degli animali, e il corpo del centauro, vengono in gran parte da [PhyloPic](https://www.phylopic.org/), con licenze libere: autori, licenze e modifiche sono in `docs/crediti-sagome.md`. Le creature fantastiche sono composte o disegnate per questo progetto
- musica ed effetti sono generati dal browser mentre si gioca, senza file audio
- il font è [Federo](https://fonts.google.com/specimen/Federo), con licenza SIL Open Font License 1.1 (testo in `comune/fonts/OFL-federo.txt`)

## Come si apre

Online all'indirizzo qui sopra, oppure sul proprio computer con un doppio clic su `index.html`. Non serve installare niente, né avere un server o la connessione. Anche online, dopo la prima visita, la pagina iniziale e i tre quiz si aprono senza rete.

| Tasto | Cosa fa |
|---|---|
| da `1` a `9` | sceglie la risposta; nella pagina iniziale, il quiz |
| frecce e `Invio` | si sposta tra le risposte e conferma |
| `Backspace` | torna alla domanda precedente |
| `Esc` | chiude il pannello aperto |
| `L` | passa dall'italiano all'inglese e viceversa |
| `M` | accende e spegne il suono |

La lingua di partenza è quella del browser. Aggiungendo `?lang=en` o `?lang=it` all'indirizzo si sceglie a mano.

Dal pulsante con la casa si torna alla pagina iniziale in qualunque momento, e a fine quiz c'è anche il tasto Menu. Se si esce a metà, si può riprendere dalla stessa domanda.

Se nel sistema è attiva la riduzione delle animazioni, i movimenti diventano semplici dissolvenze.

## Prima del test

Nella schermata di apertura di ogni quiz un pulsante apre una guida da sfogliare.

- **Case.** Le quattro case, ognuna con carattere, fondatore, simbolo, sala comune e maghi famosi.
- **Bacchette.** I 3 nuclei, i 38 legni con la ricerca, le lunghezze e le flessibilità.
- **Patronus.** I 142 animali divisi in 14 famiglie che si aprono sul posto, con la ricerca nelle due lingue.

Toccando la riga in fondo a ogni pagina si legge com'è nato il progetto.

## Dopo il risultato

- **Spiegazione.** Il carattere della casa e i suoi maghi famosi, con le altre tre case da sfogliare; legno, nucleo, lunghezza e flessibilità della bacchetta; l'animale del patronus e chi lo evoca nella saga.
- **Quadretto.** Un'immagine del risultato pronta da condividere, scaricare o copiare, in due versioni: semplice oppure con tutta la spiegazione.
- **Profilo.** Raccoglie i tre risultati, con un nome facoltativo, e si condivide in un'immagine sola, anche questa semplice o con i dettagli. Si apre dalla pagina iniziale e si cancella da lì. Anche la pagina iniziale ne tiene conto: cielo e stendardi della tua casa, la tua bacchetta sull'insegna, il tuo Patronus sul lago.

Risposte, preferenze e profilo restano solo nel browser (`localStorage`). Le immagini nascono sul dispositivo e non vengono inviate a nessuno se non le condividi tu.

## Come si decide il risultato

- **Cappello.** Ogni risposta aggiunge punti fissi a una o più case e vince il totale più alto. A pari merito vale l'ordine Grifondoro, Tassofrasso, Corvonero, Serpeverde. Di casuale c'è solo l'ordine delle domande, che non cambia il risultato.
- **Bacchetta.** Nessun punteggio: quattro tabelle fisse danno legno, nucleo, lunghezza e flessibilità.
- **Patronus.** Le domande sono divise in gruppi e in ogni gruppo vince il tipo di risposta più scelto. I tipi vincenti, in fila, portano al patronus. Quando il percorso ne ha più di uno, si sceglie a caso. Il test originale fa una domanda per gruppo; l'esteso è quello di WizardMore e aggiunge gli ultimi due gruppi solo per i patronus rari; il completo li chiede sempre.

Le analisi complete sono in `docs/analisi-cappello.md`, `docs/analisi-bacchetta.md` e `docs/analisi-patronus.md`.

### Percentuali

Sono facoltative e spente all'inizio: si accendono con la casella nella schermata di apertura di ogni quiz.

- **Cappello:** la quota di punti di ogni casa, aggiornata a ogni risposta.
- **Patronus:** i tre patronus più probabili, date le risposte già scelte.
- **Bacchetta:** niente durante il quiz; alla fine, quanto è rara la bacchetta ottenuta.

## Controlli

Servono Node 22 o successivo e, per i controlli nella pagina, Chrome.

| Comando | Cosa verifica |
|---|---|
| `npm test` | pesi, tabelle, percorsi e testi nelle due lingue, con gli esiti restituiti da WizardMore |
| `npm run test:percorsi` | 10 percorsi interi per quiz giocati nella pagina, con lo stesso esito di WizardMore |
| `npm run test:rete` | con la rete lenta si vede l'attesa; se manca un file compare «Riprova» e la pagina riparte |
| `npm run test:senzarete` | dopo una visita sola tutto funziona senza rete; una versione nuova entra intera e mai durante una partita. Con `node strumenti/senzarete.mjs 1`, `2` o `3` si fa una parte sola |
| `npm run test:layout` | ogni schermata intera nella prima vista, su 9 formati e nelle due lingue |

Prima di ogni push si lancia `node strumenti/versione.mjs`, che aggiorna in `sw.js` l'elenco dei file e la versione. Se manca, `npm test` fallisce.

## Cartelle

| Percorso | Contenuto |
|---|---|
| `index.html`, `comune/raccolta.js`, `viaggio.js` | pagina iniziale della raccolta e la sua scena |
| `<quiz>/src/domande.js` | domande e risposte nelle due lingue |
| `<quiz>/src/punteggio.js` | regole del risultato |
| `<quiz>/src/scene.js` | le scene; nel patronus gli attrezzi, con le 38 scene in `scene1.js` … `scene7.js` |
| `<quiz>/src/guida.js` | le spiegazioni, per il finale e per la guida da sfogliare |
| `patronus/src/icone.js` | immagini delle parole del patronus |
| `bacchetta/src/disegno.js`, `finale.js` | le 38 bacchette e la scena finale |
| `patronus/src/bestiario.js`, `volti.js`, `finale.js` | la figura di ognuno dei 142 patronus, i loro volti e la scena finale |
| `<quiz>/src/quiz.js` | titolo, apertura, guida da sfogliare, percentuali e rivelazione |
| `<quiz>/data/`, `<quiz>/test/` | dati rilevati da WizardMore e prove |
| `comune/teatro.js`, `telaio.js`, `stile.css` | svolgimento dei quiz e impaginazione |
| `comune/profilo.js`, `cartolina.js` | profilo, pannelli e immagini da condividere |
| `comune/atlante.js`, `progetto.js`, `crediti/` | guida da sfogliare, racconto del progetto e le sue immagini |
| `<quiz>/src/luogo.js` | il luogo di ogni quiz: la schermata di avvio e, per il cappello, il finale |
| `comune/forbici.js`, `icone.js`, `ombre.js`, `stemmi.js`, `sagome.js` | figure ritagliate, icone e animali |
| `comune/spirito.js` | le figure dei Patronus: una sagoma di luce con dentro il paesaggio in cui vive |
| `comune/palco.js`, `motore.js`, `tinte.js`, `suono.js` | luce, animazioni, colori, musica ed effetti |
| `comune/oggetti.js` | figure d'ombra delle risposte, per le carte e per le scene |
| `comune/lingua.js`, `quote.js` | lingua e percentuali |
| `sw.js`, `comune/offline.js`, `vuota.html` | uso senza rete: la memoria dei file, una per versione, e la sua registrazione |
| `docs/` | piano, analisi, crediti delle sagome e le tre proposte grafiche iniziali (è stata scelta la C) |
| `strumenti/` | controlli automatici in Chrome, generatori delle tabelle, delle immagini del racconto e della versione in `sw.js` |
