# Wizard Quiz: istruzioni per gli agenti

Raccolta di tre quiz (cappello, bacchetta, patronus) in stile teatro d'ombre di carta. Sono tutti e tre giocabili, in italiano e in inglese. Prima di lavorare leggi `docs/piano.md`: contiene richieste, decisioni e prossimi passi. Se c'è, leggi anche `NOTE-LOCALI.md`: sono appunti di lavoro che restano sul PC. Il proprietario è Maurizio: rispondigli in italiano, in breve.

## Vincoli

- La grafica è la priorità. Tipografia, composizione e interazione del cappello sono approvate e valgono per tutti i quiz: non cambiarle senza una richiesta.
- Nessun asset ufficiale: niente stemmi, loghi, immagini, musiche o font di Harry Potter. Solo materiale originale o con licenza libera. Nelle richieste di immagini descrivi il soggetto, senza nominare film, marchi o personaggi.
- I testi dei quiz sono riscritti con parole nuove, in italiano e in inglese. Non copiare nel progetto le frasi originali; le parole singole e le opzioni brevi restano quelle.
- WizardMore resta accreditato nel README, anche per i quiz nuovi.
- Repository pubblica: ogni push su `main` aggiorna anche il sito (GitHub Pages). Commit e push solo quando Maurizio li chiede, e niente dati personali nei file.
- Ogni sagoma di terzi va in `docs/crediti-sagome.md` con autore, licenza e modifiche. Si scarica solo con il sì di Maurizio e solo se la licenza permette modifiche e uso libero.
- Risultati, nome e preferenze restano nel browser: niente invii in rete.
- Mai punteggi visibili di base. Le percentuali sono una modalità facoltativa, spenta all'inizio.

## Tecnica

- HTML, CSS e JavaScript statici, senza dipendenze. Script classici, niente moduli né `fetch`: ogni pagina si deve aprire con un doppio clic.
- Un quiz per cartella (`cappello/`, `bacchetta/`, `patronus/`), ognuno con `src/`, `data/` e `test/`. Il codice comune sta in `comune/`; `index.html` alla radice è la pagina iniziale (`comune/raccolta.js`).
- Lo svolgimento è uno solo, `comune/teatro.js`: legge `window.Quiz`, definito in `<quiz>/src/quiz.js`. Quello che vale per un quiz solo va lì, non nella regia.
- La pagina iniziale ha tre bottoni grandi (`.tappa`) che dispone il CSS; i disegni (`comune/viaggio.js`) si adattano alle loro posizioni, mai il contrario. Sono tre finestre sullo stesso paesaggio, ognuna con la sua luce: in fila su schermo largo, il castello sopra e le altre due sotto su schermo stretto. Il quiz indicato si anima (classi `.moto-…` in `stile.css`). Profilo e lingue stanno nel cielo, mai sui teli: nei due angoli su schermo largo, ai lati del castello su schermo stretto. Legge i risultati dal profilo: la casa dà la sfumatura del cielo intorno al castello (`cielo`, con la forza di ogni casa in `CASE`) e gli stendardi, la bacchetta va sull'insegna, il patronus sul lago. Senza risultati resta neutra. Un `id` salvato che non si sa più disegnare vale come nessun risultato.
- Ogni `index.html` ha i metadati per l'anteprima del link (titolo, descrizione, immagine con indirizzo completo). Le immagini, `comune/anteprime/*.jpg`, sono foto delle pagine a 1200×630 senza bottoni e credito: se cambia una pagina si rifanno, sotto i 300 KB.
- Ogni esito ha la sua figura, e la stessa figura serve a finale, quadretto, profilo e pagina iniziale: le case in `comune/ombre.js` (`vessillo` per gli stendardi), le 38 bacchette in `bacchetta/src/disegno.js` (`Disegno.forme`) con il finale in `bacchetta/src/finale.js`, i patronus in `patronus/src/bestiario.js` (`muso` dice da che parte guarda, `misura` comprende ali e corna) con il finale in `Scene.rivela`.
- Ogni testo è `{ it, en }`. `npm test` controlla che ci siano tutte e due le lingue, comprese le spiegazioni in `<quiz>/src/guida.js`.
- Le figure delle risposte di cappello e bacchetta stanno in un registro unico, `Oggetti` (`comune/oggetti.js`): riquadro 200×200, appoggiate in basso, in ombra. I toni sono quattro: `O` carta spessa, `M` carta sottile, `L` intaglio da cui passa la luce, `S` scintilla fuori dalla figura. Niente colori: li danno le carte e la luce della scena. Fanno eccezione le iridi e le mele d'oro, dove il colore è la risposta: al posto del tono hanno il colore vero, uguale sulla carta e nella scena. `Oggetti.icona(nome)` le mette sulla carta, `Oggetti.posa(nome, x, y, alto, voce, gel)` nella scena, dove `gel` dà agli intagli il colore di cui parla la risposta (per esempio `{ L: '#ffc93f' }`) e la figura resta d'ombra. Una figura nuova si aggiunge lì. Nella scena una figura scura vuole dietro una luce o un foglio più chiaro (`v` sotto 0,6), altrimenti si perde.
- Ogni scena di cappello e bacchetta dichiara la sua luce con `tinta`, una tavolozza di `comune/tinte.js` adatta al luogo e all'ora: di notte `luna`, mai un cielo giallo. La tavolozza di una risposta deve corrispondere al suo nome (nero, argento, foresta): `inchiostro`, `latte` e `cenere` per nero, bianco e grigio quando la domanda è il colore, `nero` per gli oggetti neri, che da spenti devono restare leggibili. Niente figure sospese: ognuna poggia su qualcosa che si distingue dallo sfondo. Per gli animali seduti contano le zampe, non il punto più basso della sagoma.
- Le luci delle risposte sono spente finché non se ne indica una: un pezzo con `voce: i` resta al livello `riposo` (0,5 se non è scritto) e si accende da solo. A riposo ogni scena si deve capire comunque: se la luce delle risposte è quasi tutta la scena, il riposo sale (0,6; 0,93 per il bianco di «nero o bianco»). Dove le risposte non sono cose da illuminare, un pezzo `solo: 1` compare soltanto quando la si indica: `Forbici.pensiero` fa la nuvoletta. Tremolii e comparse esistono solo con le animazioni accese: una scena si guarda anche così, non solo con le animazioni ridotte. Anche le carte sono in penombra finché non si indicano.
- Una persona si disegna con `ragazzo`, `bimbo` o `maga` (`posa`: `giu`, `avanti`, `bacchetta`). La bacchetta non si disegna mai a parte: `conBacchetta` la mette nel pugno e `punta` dice dove nasce la luce. Accanto a un adulto un ragazzo è alto l'80–90%. Per una posa particolare c'è `attore` (`forbici.js`): due braccia e basta, e restituisce i punti veri delle mani dove appoggiare gli oggetti. Se una persona cambia posa con la risposta indicata si usa `quando: [-1, 0, 2]` (-1 = nessuna), non una seconda figura sovrapposta.
- Un piano della scena può avere il suo momento: `dopo` e `dura` in millisecondi, `cresce: [x, y]` se si allarga da un punto, `traccia: 1` se i suoi tratti si disegnano dall'inizio alla fine. L'ordine è sempre chi lancia, poi la scia, poi ciò che ne nasce; `svela` dice quando arriva il nome nel finale.
- Una scena può avere `specie: [scena, …]`: quando si sceglie una specie, la regia monta la sua (l'animale del cappello).
- Gli animali del patronus sono sagome vettoriali in `comune/sagome.js`; `patronus/src/bestiario.js` dice quale usa ogni patronus, con che misura e in quale luogo appare.
- `comune/cartolina.js` ridipinge la scena fuori dallo schermo per le immagini da condividere: una scena nuova deve reggere anche a 1080×1350 e, con i dettagli, a 1080×800. Il profilo carica le spiegazioni dei tre quiz in un riquadro nascosto, partendo dall'`id` salvato: `Guida.di(id)` deve restare valida per i risultati vecchi.
- Due palchi possono stare nella stessa pagina: gli identificativi dei ritagli si prendono dal contatore di `palco.js`, mai scritti a mano.
- I file in `*/data/` e i `vettori-wizardmore.json` in `*/test/` sono dati rilevati da WizardMore: non modificarli a mano. `bacchetta/src/tabelle.js` e `patronus/src/percorsi.js` si generano da lì con `node strumenti/dati.mjs`.
- `window.Teatro` esiste per le prove: `vai(id)` apre una domanda, `finale(scelte)` la rivelazione.
- In `forbici.js` i sottotracciati di una stessa figura devono avere lo stesso verso, altrimenti dove si sovrappongono si bucano.

## Controlli

- Sempre: `npm test`.
- Se tocchi lo svolgimento o le risposte: `npm run test:percorsi`.
- Se tocchi testi, stile o impaginazione: `node strumenti/layout.mjs 390x664 844x390 1280x720`, aggiungendo `raccolta`, `cappello`, `bacchetta` o `patronus` per una pagina sola, e tutti i formati (`npm run test:layout`) prima di consegnare.
- Se tocchi le immagini: guarda le schermate a 390×664 e 1440×900. `strumenti/pilota.mjs` apre la pagina e salva le foto; mettile in `.prove/`, che Git ignora.
- Ogni schermata sta nella prima vista, senza scorrere. Tutto si usa da tastiera e al tocco, anche con le animazioni ridotte.
