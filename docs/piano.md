# Piano

Aggiornato il 27/12/2026.

## Cosa vuole Maurizio

- Una raccolta di tre test completi: cappello, bacchetta (uguale a quella di WizardMore) e patronus (versione completa).
- Una modalità facoltativa che mostra come si distribuiscono le percentuali mentre si risponde. Vale per case e patronus; per la bacchetta solo se ha senso.
- Immagini di qualità più alta. Lo stile, la tipografia e l'interazione del cappello gli piacciono così come sono.

## Decisioni

| Tema | Scelta |
|---|---|
| Direzione grafica | C, teatro d'ombre (`docs/direzioni/`), con le risposte in riquadri grandi, di norma 2×2 |
| Immagini | generate con ChatGPT Plus tramite Codex. Scartati Recraft, le API a consumo e Midjourney |
| Repository | GitHub, privata |

## Stato

**Cappello.** Giocabile. 64 percorsi su 64 danno la stessa casa di WizardMore. Mancano la prova su un telefono vero, l'ascolto dell'audio e un giro completo con le animazioni normali.

**Difetti visti da Maurizio nella scena foresta/fiume**
- le onde escono dal bordo del fiume
- il terreno in primo piano finisce con un taglio netto accanto al fiume
- il tronco è bucato dove si sovrappone all'abete
- le lucciole della foresta sembrano puntini

Le altre scene hanno lo stesso limite: sono forme posizionate a coordinate. Conviene rifare le immagini invece di correggerle una a una.

**Bacchetta e patronus.** Solo una prima lettura delle pagine il 27/12/2026, nessuna analisi dell'algoritmo:

| Pagina | Cosa c'è |
|---|---|
| <https://wizardmore.com/patronus-x/> | versione estesa: 38 domande in 7 gruppi, 142 patronus con la percentuale di ognuno, due misure (maggioranza e pesata) |
| <https://wizardmore.com/patronus-full/> | versione completa, non ancora letta |
| <https://wizardmore.com/patronus-guide/> | gruppi di domande seguiti da ogni patronus |
| <https://wizardmore.com/wand/> | quiz della bacchetta, non ancora letto. Non esiste una versione estesa |
| <https://wizardmore.com/want-that-wand/> | «I want that wand», non ancora letto |

Il sito rifiuta le richieste automatiche: si legge da Chrome, con poche richieste.

## Prossimi passi

1. **Prova delle immagini.** Con Plus attivo, rifare la scena foresta/fiume e confrontarla con quella attuale. Da decidere con questa prova:
   - pezzi separati con lo sfondo trasparente (sfondo, alberi, fiume, personaggio), così la scena resta a più piani e si illumina solo la parte scelta
   - come cambiare i colori con le risposte: oggi le figure sono vettoriali e le colora il codice, con le immagini servono livelli in grigio da tingere oppure un'altra soluzione
   - quante immagini si riescono a fare con i limiti di Plus
2. **Analisi di bacchetta e patronus**, come `docs/analisi-cappello.md`: domande, risposte, regole, casualità, confronto con le risposte del server.
3. **Migrazione a Codex.** `AGENTS.md` viene letto da Codex e, tramite `CLAUDE.md`, da Claude Code. Le skill stanno nelle loro repository e il resto nel personal context.
4. **Percentuali facoltative** nel cappello, poi nel patronus mostrando solo i primi 3-5.
5. **Quiz nuovi e pagina iniziale** della raccolta, estraendo il codice comune.
6. **Immagini definitive** per tutti e tre.
