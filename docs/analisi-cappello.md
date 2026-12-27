# Analisi del quiz di WizardMore

Fonti, lette il 27/12/2026: <https://wizardmore.com/sorting-hat-x/> (esteso) e <https://wizardmore.com/sorting-hat-full/> (completo).
Le etichette in italiano sono riassunti miei, non i testi originali. I dati per il codice sono in `cappello/data/weights.json`.

## Algoritmo

1. Ogni risposta aggiunge punti fissi a G, R, H, S. Si sommano i punti delle 28 risposte.
2. Vince la casa con il totale più alto.
3. A pari merito vale un ordine fisso: G, poi H, poi R, poi S.

Il punto 1 è scritto nella pagina estesa. I punti 2 e 3 sono ricavati dalle risposte del server della versione completa, perché quel codice non è pubblico.

## Elementi casuali (solo versione completa)

- Il browser chiede un mazzo con un numero a caso da 1 a 10, ma lo stesso numero dà ogni volta un ordine diverso.
- Cambia solo l'ordine delle domande: apertura sempre all'inizio, chiusura sempre alla fine, blocchi centrali e domande interne mescolati.
- L'ordine delle risposte dentro una domanda è fisso.

## Prove sul server della versione completa

| Prova | Esito |
|---|---|
| 106 percorsi diversi senza pareggio, confrontati con i pesi dell'estesa | 106 uguali |
| 17 percorsi in pareggio (tutte le 11 combinazioni di case), 5 invii ciascuno | sempre lo stesso esito, coerente con G, H, R, S |
| Stesso percorso inviato 10 volte | stesso esito |
| Stesse risposte in ordine diverso (5 volte senza pareggio, 28 in pareggio) | stesso esito |

I percorsi sono stati inviati all'indirizzo usato dalla pagina, non cliccati uno a uno nell'interfaccia.

Su 300.000 percorsi casuali simulati in locale: pareggio nel 6,3% dei casi; vittorie G 23,3%, H 27,2%, R 24,0%, S 25,4%.

## Domande, risposte e pesi

### Alba o tramonto

`dawn-dusk`, blocco apertura

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Alba | 100 | 100 | · | · |
| Tramonto | · | · | 100 | 100 |

### Foresta o fiume

`forest-river`, blocco apertura

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Foresta | 100 | 100 | · | · |
| Fiume | · | · | 100 | 100 |

### Luna o stelle

`moon-stars`, blocco apertura

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Luna | · | 100 | · | 100 |
| Stelle | 100 | · | 100 | · |

### L'aggettivo che ti ferirebbe di più

`label`, blocco identita

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Ordinario | · | · | · | 100 |
| Ignorante | · | 100 | · | · |
| Codardo | 100 | · | · | · |
| Egoista | · | · | 100 | · |

### Cosa resta di te dopo la morte

`legacy`, blocco identita

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Nostalgia e un sorriso | · | · | 100 | · |
| Racconti delle tue avventure | 100 | · | · | · |
| Ammirazione per i risultati | · | 100 | · | · |
| Conta solo cosa pensano di me da vivo | · | · | · | 100 |

### Come passare alla storia

`legacy-2`, blocco identita

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Saggio | · | 100 | · | · |
| Buono | · | · | 100 | · |
| Grande | · | · | · | 100 |
| Audace | 100 | · | · | · |

### Cosa garantisce la tua pozione

`potion`, blocco identita

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Amore | · | · | 100 | · |
| Gloria | 100 | · | · | · |
| Saggezza | · | 100 | · | · |
| Potere | · | · | · | 100 |

### Il profumo che ti attira

`bush`, blocco identita

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Fuoco di legna | 100 | · | · | · |
| Mare | · | · | · | 100 |
| Pergamena nuova | · | 100 | · | · |
| Casa | · | · | 100 | · |

### Quale calice bere

`goblets`, blocco oggetti

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Argento spumeggiante | · | 100 | · | · |
| Viola denso, cioccolato e prugne | · | · | 100 | · |
| Oro accecante | 100 | · | · | · |
| Nero inchiostro, fumi e visioni | · | · | · | 100 |

### Lo strumento preferito

`instrument`, blocco oggetti

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Violino | · | · | · | 100 |
| Tromba | · | · | 100 | · |
| Pianoforte | · | 100 | · | · |
| Tamburo | 100 | · | · | · |

### Cosa esaminare nel giardino incantato

`garden`, blocco oggetti

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Albero d'argento con mele d'oro | · | 100 | · | · |
| Funghi rossi che parlottano | · | · | 100 | · |
| Pozza con una luce sul fondo | · | · | · | 100 |
| Statua del vecchio mago | 100 | · | · | · |

### Quale scatola aprire

`boxes`, blocco oggetti

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Tartaruga e oro, qualcosa squittisce | · | · | 100 | · |
| Nera lucida con runa | · | · | · | 100 |
| Scrigno d'oro con avvertimento | · | 100 | · | · |
| Peltro semplice, per chi è degno | 100 | · | · | · |

### In che ordine salvare cura, registri e libro di rune

`troll`, blocco indole

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Cura, registri, libro | 100 | · | 100 | · |
| Registri, libro, cura | · | · | · | 100 |
| Libro, cura, registri | · | 100 | · | · |
| Cura, libro, registri | 100 | · | · | · |
| Registri, cura, libro | · | · | 100 | · |
| Libro, registri, cura | · | 100 | · | 100 |

### Cosa sopporti peggio

`difficulty`, blocco indole

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Fame | · | 100 | 100 | · |
| Freddo | · | · | 100 | 100 |
| Solitudine | 100 | · | 100 | · |
| Noia | 100 | · | · | 100 |
| Essere ignorato | · | 100 | · | 100 |

### Come preferisci essere visto

`vanity`, blocco indole

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Invidiato | · | 100 | · | 100 |
| Imitato | · | 100 | · | · |
| Degno di fiducia | 100 | · | 100 | · |
| Lodato | 100 | · | · | 50 |
| Benvoluto | · | · | 100 | · |
| Temuto | · | · | · | 100 |

### Quale potere scegli

`power`, blocco magia

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Leggere nel pensiero | · | 100 | · | 100 |
| Invisibilità | 100 | · | 50 | · |
| Forza sovrumana | · | · | 100 | 50 |
| Parlare agli animali | · | 100 | 100 | · |
| Cambiare il passato | 50 | · | · | 100 |
| Cambiare aspetto | 50 | 100 | · | · |

### Cosa non vedi l'ora di imparare

`study`, blocco magia

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Materializzazione | 100 | · | · | 100 |
| Trasfigurazione | · | 100 | · | · |
| Volo sulla scopa | 100 | · | 100 | · |
| Fatture e malefici | · | · | · | 100 |
| Creature magiche | · | · | 100 | · |
| Segreti del castello | 100 | · | · | · |
| Tutto il possibile | · | 100 | · | · |

### Quali creature studiare

`study-2`, blocco magia

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Centauri | 100 | 100 | · | · |
| Goblin | · | 100 | · | 50 |
| Sirene e tritoni | · | · | 100 | 100 |
| Fantasmi | 100 | 100 | · | · |
| Vampiri | · | · | · | 100 |
| Lupi mannari | 100 | · | 100 | · |
| Troll | · | · | 100 | 100 |

### Il troll sul ponte vuole un duello

`bridge`, blocco dilemmi

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Confonderlo | · | 100 | · | · |
| Tirare a sorte | · | · | 100 | · |
| Combattere in tre senza avvisarlo | · | · | · | 100 |
| Offrirsi volontari | 100 | · | · | · |

### Un compagno ha copiato e il professore chiede

`cheat`, blocco dilemmi

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Dire di non sapere | · | · | 100 | · |
| Rimandare al compagno | 100 | · | · | · |
| Dire la verità | · | 100 | · | · |
| Averlo denunciato prima dell'esame | · | · | · | 100 |

### Un Babbano sospetta che tu faccia magie

`muggle`, blocco dilemmi

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Chiedere perché lo pensa | · | 100 | · | · |
| Ammettere e offrire una fattura | · | · | · | 100 |
| Ammettere e andarsene | 100 | · | · | · |
| Dirsi preoccupati per lui | · | · | 100 | · |

### L'incubo peggiore

`nightmare`, blocco dilemmi

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| In alto, senza appigli | · | 100 | · | · |
| Un occhio alla serratura | 100 | · | · | · |
| Nessuno ti riconosce | · | · | 100 | · |
| Una voce ridicola, tutti ridono | · | · | · | 100 |

### La strada che ti tenta

`road`, blocco dilemmi

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Viale erboso e assolato | · | · | 100 | · |
| Vicolo stretto con lanterne | · | · | · | 100 |
| Sentiero nel bosco | 100 | · | · | · |
| Acciottolato fra palazzi antichi | · | 100 | · | · |

### Un grido strano nella notte

`street`, blocco dilemmi

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Avanzare con prudenza | · | · | 100 | · |
| Bacchetta in mano, cercare la fonte | 100 | · | · | · |
| Bacchetta in mano, restare fermi | · | · | · | 100 |
| Nascondersi e ripassare gli incantesimi | · | 100 | · | · |

### L'animale da portare a scuola

`pet`, blocco animale

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Gatto tigrato | 50 | · | · | 50 |
| Gatto siamese | 25 | · | · | 100 |
| Gatto rosso | 25 | · | · | 100 |
| Gatto nero | 25 | · | · | 100 |
| Gatto bianco | 25 | · | · | 100 |
| Allocco | 25 | 100 | · | · |
| Assiolo | 25 | 100 | · | · |
| Gufo bruno | 25 | 100 | · | · |
| Civetta delle nevi | 25 | 50 | 50 | · |
| Barbagianni | 25 | 100 | · | · |
| Rospo comune | 25 | · | 100 | · |
| Rospo calamita | 25 | · | 100 | · |
| Rospo drago | 50 | · | 50 | · |
| Rospo arlecchino | 25 | · | 100 | · |
| Raganella a tre dita | 25 | 50 | 50 | · |

### Nero o bianco

`black-white`, blocco chiusura

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Nero | 100 | · | · | 100 |
| Bianco | · | 100 | 100 | · |

### Testa o croce

`heads-tails`, blocco chiusura

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Testa | · | 100 | 100 | · |
| Croce | 100 | · | · | 100 |

### Sinistra o destra

`left-right`, blocco chiusura

| Risposta | G | R | H | S |
|---|--:|--:|--:|--:|
| Sinistra | · | 100 | · | 100 |
| Destra | 100 | · | 100 | · |
