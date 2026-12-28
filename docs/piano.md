# Piano

Aggiornato il 28/12/2026.

## Cosa vuole Maurizio

- Una raccolta di tre test completi: cappello, bacchetta (uguale a quella di WizardMore) e patronus (versione completa).
- Tutti e tre dentro un'unica web app, con il passaggio tra italiano e inglese. Sui testi darà lui le correzioni.
- Una modalità facoltativa che mostra come si distribuiscono le percentuali mentre si risponde. Vale per case e patronus; per la bacchetta solo se ha senso.
- Immagini di qualità più alta. Lo stile, la tipografia e l'interazione del cappello gli piacciono così come sono.

## Decisioni

| Tema | Scelta |
|---|---|
| Direzione grafica | C, teatro d'ombre (`docs/direzioni/`), con le risposte in riquadri grandi, di norma 2×2 |
| Immagini | generate con ChatGPT. Scartati Recraft, le API a consumo e Midjourney |
| Nome e sito | Wizard Quiz, repository pubblica con GitHub Pages dal 28/12/2026 |
| Chi fa cosa | Claude Code fa codice, analisi, quiz nuovi e percentuali. ChatGPT o Codex fanno solo le immagini |
| Patronus, gruppi 6 e 7 | si chiedono tutte le loro domande (6 e 5) con la stessa regola dei primi cinque gruppi, così escono tutti i 142 patronus |
| Bacchetta, percentuali | nessuna percentuale durante il quiz. A fine quiz la rarità della bacchetta ottenuta, dentro la modalità facoltativa |
| Cappello, percentuali | quattro stendardi con la quota di punti di ogni casa, aggiornati a ogni risposta |
| Patronus, percentuali | i primi 3, in strisce. La misura è la probabilità esatta di ogni patronus date le risposte già scelte, non le due della pagina estesa: lì a pari merito più patronus arrivano al 100%, qui la somma fa 100 e alla fine resta in testa quello assegnato |
| Lingue | italiano e inglese in ogni testo. Le frasi inglesi sono riscritte vicine al senso, perché le originali sono protette e la repository è pubblica |
| Struttura | pagina iniziale più una cartella per quiz, codice comune in `comune/`, una sola regia |
| Bacchetta, verifica | autorizzati da Maurizio e fatti il 28/12/2026 i 189 invii che provano ogni casella delle tabelle |

## Stato

**Cappello.** Giocabile. 64 percorsi su 64 danno la stessa casa di WizardMore. 
**Bacchetta e patronus.** Giocabili, con la stessa regia del cappello. Stessi esiti di WizardMore su 200 percorsi della bacchetta e 38 prove del patronus. Le scene sono composte con le figure già disegnate per il cappello. Solo i patronus che hanno già una sagoma la mostrano (gatto, gufo, lupo, pipistrello, rapaci, serpenti, leone); per gli altri c'è una spirale di luce, segnaposto.

Tutti e tre giocati per intero sul sito il 28/12/2026, con le animazioni normali e senza errori.

**Da provare**, per tutti e tre: un telefono vero e l'ascolto dell'audio.

**Difetti visti da Maurizio nella scena foresta/fiume**
- le onde escono dal bordo del fiume
- il terreno in primo piano finisce con un taglio netto accanto al fiume
- il tronco è bucato dove si sovrappone all'abete
- le lucciole della foresta sembrano puntini

Le altre scene hanno lo stesso limite: sono forme posizionate a coordinate. Conviene rifare le immagini invece di correggerle una a una.

**Analisi della bacchetta.** Fatta il 28/12/2026 (`docs/analisi-bacchetta.md`): 7 domande, nessun punteggio, quattro tabelle fisse per legno, nucleo, lunghezza e flessibilità. Tabelle verificate casella per casella: 200 percorsi su 200 uguali al server.

**Analisi del patronus.** Fatta il 28/12/2026 (`docs/analisi-patronus.md`): la versione completa chiede 27 domande in 5 gruppi, in ogni gruppo vince la categoria più scelta e le cinque vincenti scelgono il patronus. 38 prove su 38 coerenti. Su WizardMore i 14 percorsi rari si bloccano con un errore 404, quindi 44 patronus su 142 oggi non escono.

Il sito rifiuta le richieste automatiche: si legge da Chrome, con poche richieste.

## Prossimi passi

1. **Correzioni di Maurizio** sui testi nelle due lingue e sui due quiz nuovi, dopo averli provati sul sito.
2. **Prova delle immagini.** Rifare la scena foresta/fiume e confrontarla con quella attuale. Da decidere con questa prova:
   - pezzi separati con lo sfondo trasparente (sfondo, alberi, fiume, personaggio), così la scena resta a più piani e si illumina solo la parte scelta
   - come cambiare i colori con le risposte: oggi le figure sono vettoriali e le colora il codice, con le immagini servono livelli in grigio da tingere oppure un'altra soluzione
3. **Immagini definitive** per tutti e tre, comprese le sagome dei patronus che mancano.
