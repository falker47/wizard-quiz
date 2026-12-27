# Wizard Quiz: istruzioni per gli agenti

Raccolta di tre quiz (cappello, bacchetta, patronus) in stile teatro d'ombre di carta. Il cappello è giocabile, gli altri due sono da fare. Prima di lavorare leggi `docs/piano.md`: contiene richieste, decisioni e prossimi passi. Se c'è, leggi anche `NOTE-LOCALI.md`: sono appunti di lavoro che restano sul PC. Il proprietario è Maurizio: rispondigli in italiano, in breve.

## Vincoli

- La grafica è la priorità. Tipografia, composizione e interazione del cappello sono approvate: non cambiarle senza una richiesta. Le immagini invece sono da rifare.
- Nessun asset ufficiale: niente stemmi, loghi, immagini, musiche o font di Harry Potter. Solo materiale originale o con licenza libera. Nelle richieste di immagini descrivi il soggetto, senza nominare film, marchi o personaggi.
- I testi dei quiz sono riscritti in italiano con parole nuove. Non copiare nel progetto i testi originali.
- WizardMore resta accreditato nel README, anche per i quiz nuovi.
- Repository pubblica: ogni push su `main` aggiorna anche il sito (GitHub Pages). Commit e push solo quando Maurizio li chiede, e niente dati personali nei file.
- Mai punteggi visibili di base. Le percentuali saranno una modalità facoltativa, spenta all'inizio.

## Tecnica

- HTML, CSS e JavaScript statici, senza dipendenze. Script classici, niente moduli né `fetch`: ogni quiz si deve aprire con un doppio clic su `index.html`.
- Un quiz per cartella (`cappello/`, poi `bacchetta/` e `patronus/`), ognuno con `src/`, `data/` e `test/`. Il codice comune si estrae quando nasce il secondo quiz, non prima.
- `cappello/data/weights.json` e `cappello/test/vettori-wizardmore.json` sono dati rilevati da WizardMore: non modificarli a mano.
- `window.Teatro` esiste per le prove: `vai(id)` apre una domanda, `finale(scelte)` la rivelazione.
- In `forbici.js` i sottotracciati di una stessa figura devono avere lo stesso verso, altrimenti dove si sovrappongono si bucano.

## Controlli

- Sempre: `npm test`.
- Se tocchi lo svolgimento o le risposte: `npm run test:percorsi`.
- Se tocchi testi, stile o impaginazione: `node strumenti/cappello-layout.mjs 390x664 844x390 1280x720`, e tutti i formati (`npm run test:layout`) prima di consegnare.
- Se tocchi le immagini: guarda le schermate a 390×664 e 1440×900. `strumenti/pilota.mjs` apre la pagina e salva le foto; mettile in `.prove/`, che Git ignora.
- Ogni schermata sta nella prima vista, senza scorrere. Tutto si usa da tastiera e al tocco, anche con le animazioni ridotte.
