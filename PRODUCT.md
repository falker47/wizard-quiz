# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: HTML, CSS e JavaScript statici, senza framework. Ogni pagina si apre in locale e non ha bisogno di un server.

## Users

Il proprietario del progetto e le persone a cui lo mostra di persona. Lo usano soprattutto dal telefono. (Dedotto dal brief: mobile-first.)

## Product Purpose

Una raccolta di quiz immersivi: smistamento nelle quattro case di Hogwarts, bacchetta e patronus. Deve essere molto più bella da vedere di quella di WizardMore. La grafica è la priorità. I tre quiz si giocano da una sola pagina iniziale, in italiano e in inglese.

## Positioning

A parità di risposte dà lo stesso esito di WizardMore, ma ogni risposta cambia l'atmosfera invece di mostrare un punteggio. Il patronus arriva anche ai 44 esiti rari che su WizardMore oggi si bloccano.

## Capabilities and Constraints

- Cappello: 28 domande e 124 risposte, con i pesi in `cappello/data/weights.json`. Somma dei punti, vince il totale più alto. Pareggi: G, H, R, S.
- Bacchetta: 7 domande e quattro tabelle fisse, in `bacchetta/data/tabelle.json`.
- Patronus: 142 esiti, in `patronus/data/percorsi.json`, e tre versioni a scelta: breve (5 domande, 7 per i percorsi rari), completa (27, fino a 38), completissima (sempre 38).
- Alla fine: spiegazione del risultato, quadretto da condividere e profilo locale con i tre risultati, anche questo condivisibile.
- Uscita verso la pagina iniziale sempre disponibile durante il quiz.
- Una domanda alla volta, a schermo intero. Ordine delle domande mescolato dove lo mescola WizardMore.
- Testi in italiano e in inglese riscritti con parole nuove, con lo stesso senso e lo stesso effetto.
- Audio disattivabile.
- Nessun punteggio visibile durante il percorso. Il finale è una vera rivelazione. Le percentuali sono una modalità facoltativa, spenta di base.
- Repository pubblica `falker47/wizard-quiz`, sito su GitHub Pages. Commit solo quando il proprietario li chiede.
- WizardMore va accreditato nel README.

## Brand Commitments

Nessun asset ufficiale: niente stemmi, loghi, immagini, musiche o font ufficiali. Solo materiale originale o con licenza libera.

## Evidence on Hand

- `docs/analisi-cappello.md`, `docs/analisi-bacchetta.md` e `docs/analisi-patronus.md`: analisi complete e prove sul risultato.
- Nessuna testimonianza, statistica d'uso o recensione: non inventarne.

## Accessibility & Inclusion

Non stabilito dal proprietario. Minimo adottato: uso da tastiera e tocco, contrasto leggibile, versione calma con movimento ridotto.
