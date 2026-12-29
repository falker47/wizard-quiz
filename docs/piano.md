# Piano

Aggiornato il 29/12/2026.

## Cosa vuole Maurizio

- Una raccolta di tre test completi: cappello, bacchetta (uguale a quella di WizardMore) e patronus (versione completa).
- Tutti e tre dentro un'unica web app, con il passaggio tra italiano e inglese. Sui testi darà lui le correzioni.
- Una modalità facoltativa che mostra come si distribuiscono le percentuali mentre si risponde. Vale per case e patronus; per la bacchetta solo se ha senso.
- Immagini di qualità più alta. Lo stile, la tipografia e l'interazione del cappello gli piacciono così come sono.
- Dopo la prova dell'MVP (28/12/2026): animali e dettagli disegnati meglio, l'occhio della bacchetta che cambia colore per intero, il patronus senza domande scritte e con immagini su misura, tutti gli animali visibili, la scelta della lunghezza, testi rivisti nel loro contesto, un'uscita durante il quiz, spiegazioni finali, quadretto da condividere e profilo locale.
- Dopo la terza prova (28/12/2026): niente figure sospese nel vuoto, giardino più solenne, foresta che si illumina di verde e onde dentro il fiume, musi degli animali riconoscibili (la lontra non lo era), coerenza di immagini e colori in tutto il sito.
- Dopo la quarta prova (28/12/2026): nel patronus prima il mago e poi la magia, colori che corrispondono alle parole (nero, bianco, grigio), «codardo» al posto di «vile», luci spente finché non si indica una risposta, gatto poggiato sul muretto, proporzioni tra le persone, bacchette impugnate, voce ridicola riconoscibile, titolo italiano sensato, favicon, sfondo della pagina iniziale.
- Dopo la quinta prova (28/12/2026): pezzi nascosti che si accendevano da soli nella domanda sullo sguardo degli altri, vasca staccata dai funghi, monete senza il segno sul bordo, domanda sulle creature riscritta, creature, rospi e scatole ridisegnati partendo dalla sagoma, immagini da condividere anche con tutta la spiegazione.
- Dopo la seconda prova (28/12/2026): Tassofrasso, lingua con le due scelte in vista, animali del patronus solo alla fine, frase dell'esito coerente con la spiegazione, finale più rapido con battute semplici, oggetti e creature da scegliere disegnati bene ma sempre come ombre, una scena per ogni specie di animale, testi inglesi controllati e poi adattati in italiano, il suo footer.
- Scene meno curate rifatte (28/12/2026): statura, compleanno e incrocio nella bacchetta; sinistra o destra, come vorresti che ti guardassero, il compagno che ha barato, quando non ci sarai più e il troll nello studio nel cappello. Le risposte sono cose vere dentro la scena, non icone in cerchi. Maurizio ha confrontato prima e dopo e ha promosso tutto tranne il troll del ponte, che resta quello alto con la clava alzata.

- Dopo la sesta prova (29/12/2026): candela spenta e accesa per «Sonno» e «Veglia», compleanno con un bambino in corona, icona della scheda con cappello e scintilla, pagina iniziale ripensata come un viaggio con il profilo in alto, cielo sfumato con il colore della casa ottenuta, bacchetta e patronus ottenuti dentro la scena, finali dei tre quiz all'altezza del resto.
- Dopo la settima prova (29/12/2026): nel patronus una scena su misura per ognuna delle 38 domande, come un viaggio per i sensi; i tre test si chiamano Originale, Esteso e Completo; sottotitoli della pagina iniziale uniformi e su una riga sola.
- Dopo l'ottava prova (29/12/2026), nella pagina iniziale: via i due ganci sopra l'insegna della bottega; nel vortice del Patronus si muovono e si intrecciano i tre flussi, non il disegno intero. A riposo ogni movimento è piccolo, quasi impercettibile, come quello delle bandiere; l'animazione vera parte con il cursore sopra.
- Dopo la nona prova (29/12/2026): il credito in fondo si apre e racconta com'è nato il progetto; prima di ogni test una guida da sfogliare (case con i maghi famosi, nuclei e legni, Patronus con la ricerca e le famiglie); icona del sito con i colori veri del teatro. Pagina iniziale sul telefono: titolo più piccolo, schede più in alto, profilo e lingue negli angoli del cielo.
- Dopo la decima prova (29/12/2026): schermata di avvio ripensata per ogni quiz, con un luogo vivo al posto del telo e dell'oggetto sospeso (sala grande, bottega, lago); finali in due atti, con l'attesa e poi la svolta; Patronus ridisegnati come sagome di luce con dentro il paesaggio in cui vivono, con rapaci e cigni nuovi; racconto del progetto con una scena tutta sua (la traversata del lago); icona con la tavolozza della pagina iniziale.

## Decisioni

| Tema | Scelta |
|---|---|
| Direzione grafica | C, teatro d'ombre (`docs/direzioni/`), con le risposte in riquadri grandi, di norma 2×2 |
| Immagini | vettoriali, disegnate e composte nel codice. Animali da sagome libere di PhyloPic, scaricate con il sì di Maurizio (`docs/crediti-sagome.md`) |
| Figure delle risposte | sagome d'ombra dettagliate, con intagli di luce e carta a mezzo tono, le stesse sulla carta e nella scena (`comune/oggetti.js`). La versione a colori è stata scartata da Maurizio: faceva perdere il teatro d'ombre. Nel patronus sono a un tono solo, senza animali |
| Luce delle scene | nel cappello e nella bacchetta ogni scena ha la tavolozza del suo luogo e della sua ora (`tinta`), così la notte è notte. Prima prendeva quella della risposta precedente. La risposta scelta colora la scena solo per un attimo e resta nelle luci di ribalta. Nel patronus la notte cambia ancora con le parole scelte |
| Colori delle figure | la figura resta d'ombra; gli intagli prendono il colore di cui parla la risposta (mele d'oro, calice viola, gatto rosso). Le tavolozze delle risposte corrispondono al loro nome |
| Luci delle risposte | spente finché non se ne indica una, poi se ne accende una sola, nella scena e sulla carta. Dove la scena non ha cose da accendere compare una nuvoletta sopra chi pensa |
| Titoli dei quiz | Il Cappello Parlante, La bottega delle Bacchette, Il tuo Patronus. «Il teatro del Cappello» in italiano non voleva dire niente |
| Pagina iniziale | Un paesaggio solo (29/12/2026), con bottega, castello e lago uniti da una strada, e davanti a ogni luogo una finestra ad arco che è il bottone, con sotto un cartello chiaro. Schermo largo: tre finestre in fila, quella del castello, in mezzo, è più alta. Schermo stretto: il castello sopra, bottega e lago sotto. Profilo e lingue stanno nel cielo, nei due angoli in alto, non sui teli. Sul telefono sono in piedi, perché sdraiati schiacciano il titolo tra i due bottoni; fino al 29/12/2026 stavano ai lati del castello. Su schermo stretto il credito sta su una riga sola. Dentro ognuna la luce è diversa da fuori (tramonto, luna piena, notte) perché si capisca che si clicca. Quando se ne indica una le altre vanno in ombra e il luogo si anima: insegna e scintille, stanze che si accendono, cerchi sull'acqua. Niente Cappello sul castello. Il cielo è sempre notte viola: la casa ottenuta lo sfuma intorno al castello, abbastanza da riconoscerla, e verso i bordi torna il viola. Prima dei test è neutra: nessuna casa, insegna con la sola ombra, vortice d'argento. Ogni risultato la cambia. Scartati: biglietti piccoli accanto ai luoghi, perché confusi e poco visibili; su schermo stretto le tre locandine impilate, perché sembravano un altro menu |
| Guide da sfogliare | un elenco compatto e una scheda per voce, mai tutto insieme. Schermo largo: elenco a sinistra e scheda a destra. Schermo stretto: prima l'elenco, poi la scheda. Case con i capitoli che si aprono uno alla volta; bacchette in quattro linguette; Patronus in 14 famiglie, una aperta alla volta. Testi e figure sono quelli dei finali |
| Icona del sito | il Cappello com'era, su viola notte, sipario e luce calda (29/12/2026). Prima era su blu, verde acqua e giallo, colori che nel sito non ci sono |
| Finali | la casa nella sua sala, con i compagni; la bacchetta nella bottega, con il ramo del suo legno sull'arco e la creatura del nucleo nella luce; il patronus che mette in fuga le ombre. Le 38 bacchette hanno ognuna la sua forma |
| Case in italiano | Grifondoro, Corvonero, Tassofrasso, Serpeverde: Tassofrasso l'ha chiesto Maurizio |
| Frase dell'esito | nel patronus è l'inizio della spiegazione «Che cosa dice di te», così esito, quadretto e dettagli dicono la stessa cosa |
| Finale | circa 8 secondi: due battute brevi, chi lancia, la scia, la figura e infine il nome |
| Nome e sito | Wizard Quiz, repository pubblica con GitHub Pages dal 28/12/2026 |
| Patronus, gruppi 6 e 7 | si chiedono tutte le loro domande (6 e 5) con la stessa regola dei primi cinque gruppi, così escono tutti i 142 patronus |
| Bacchetta, percentuali | nessuna percentuale durante il quiz. A fine quiz la rarità della bacchetta ottenuta, dentro la modalità facoltativa |
| Cappello, percentuali | quattro stendardi con la quota di punti di ogni casa, aggiornati a ogni risposta |
| Patronus, tre test | Originale (la domanda più adatta di ogni gruppo, 5, o 7 per i percorsi rari), Esteso (27, fino a 38: quello di WizardMore), Completo (sempre 38). Nel codice gli id restano `breve`, `completa` e `completissima`, perché stanno nei percorsi salvati. La regola è la stessa: nel Completo gli ultimi due gruppi pesano solo se il percorso è raro |
| Patronus, domande | senza testo in vista: restano solo le parole da scegliere. Il titolo c'è per i lettori di schermo |
| Profilo e quadretti | solo nel browser, senza invii. Il quadretto è un PNG 1080×1350 creato sul dispositivo; la versione con i dettagli aggiunge la spiegazione e si allunga quanto serve (il profilo con più risultati va su due colonne che finiscono alla stessa altezza) |
| Patronus, percentuali | i primi 3, in strisce. La misura è la probabilità esatta di ogni patronus date le risposte già scelte, non le due della pagina estesa: lì a pari merito più patronus arrivano al 100%, qui la somma fa 100 e alla fine resta in testa quello assegnato |
| Lingue | italiano e inglese in ogni testo. Le frasi inglesi sono riscritte vicine al senso, perché le originali sono protette e la repository è pubblica |
| Struttura | pagina iniziale più una cartella per quiz, codice comune in `comune/`, una sola regia |
| Bacchetta, verifica | autorizzati da Maurizio e fatti il 28/12/2026 i 189 invii che provano ogni casella delle tabelle |

## Stato

**Cappello.** Giocabile. 64 percorsi su 64 danno la stessa casa di WizardMore.

**Bacchetta e patronus.** Giocabili, con la stessa regia del cappello. Stessi esiti di WizardMore su 200 percorsi della bacchetta e 38 prove del patronus. Ognuno dei 142 patronus ha la sua figura, e si vede solo alla fine: nelle domande c'è una luce senza forma che cresce di gruppo in gruppo. Dal 29/12/2026 ogni domanda ha la sua scena, che cambia con la parola indicata: prima c'erano sette fondali, uno per gruppo.

**Spiegazioni, quadretto e profilo.** Fatti il 28/12/2026. I fatti sugli animali, sui legni e sulla saga sono scritti a memoria: non sono stati confrontati con una fonte.

**Collaudo da utente nuovo.** Fatto il 28/12/2026 sul computer: partite intere nelle due lingue, anche da tastiera, uscita e ripresa, quadretto e profilo.

**Da provare**, per tutti e tre: un telefono vero, l'ascolto dell'audio e la condivisione dalle app del telefono.

**Analisi della bacchetta.** Fatta il 28/12/2026 (`docs/analisi-bacchetta.md`): 7 domande, nessun punteggio, quattro tabelle fisse per legno, nucleo, lunghezza e flessibilità. Tabelle verificate casella per casella: 200 percorsi su 200 uguali al server.

**Analisi del patronus.** Fatta il 28/12/2026 (`docs/analisi-patronus.md`): la versione completa chiede 27 domande in 5 gruppi, in ogni gruppo vince la categoria più scelta e le cinque vincenti scelgono il patronus. 38 prove su 38 coerenti. Su WizardMore i 14 percorsi rari si bloccano con un errore 404, quindi 44 patronus su 142 oggi non escono.

Il sito rifiuta le richieste automatiche: si legge da Chrome, con poche richieste.

## Prossimi passi

1. **Correzioni di Maurizio** su grafica, testi e spiegazioni, dopo averli provati sul sito.
2. **Figure più deboli** del patronus: «levigato» (un vaso lucido) e «brina» (ghiaccioli); «sopra» e «sotto» si capiscono solo accanto a «intorno».
