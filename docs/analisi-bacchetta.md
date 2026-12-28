# Analisi del quiz della bacchetta di WizardMore

Fonti, lette il 28/12/2026: <https://wizardmore.com/wand/> (il quiz) e <https://wizardmore.com/want-that-wand/> (lo strumento inverso, dalla bacchetta alle risposte).
Le etichette in italiano sono riassunti miei, non i testi originali. Legni e flessibilità hanno il nome inglese restituito dal server. I dati per il codice sono in `bacchetta/data/tabelle.json`.

## Algoritmo

Non ci sono punteggi. La bacchetta ha quattro caratteristiche e ognuna si legge da una tabella fissa, usando due o tre risposte come coordinate.

| Caratteristica | Risposte usate | Valori |
|---|---|---|
| Legno | occhi, qualità, strada | 38 legni in 189 caselle |
| Nucleo | oggetto, paura | 3 nuclei in 35 caselle |
| Lunghezza | oggetto, altezza | 21 lunghezze, una per casella |
| Flessibilità | qualità, giorno di nascita | 14 flessibilità, una per casella |

Le domande sono 7, sempre nello stesso ordine: altezza; colore degli occhi; giorno di nascita; la qualità di cui vai più fiero; al bivio, da solo; cosa temi di più; quale oggetto prendi dal baule. I percorsi possibili sono 39.690 e portano a 13.050 bacchette diverse.

Le tabelle vengono dalla pagina «I want that wand». Il quiz calcola l'esito sul server, con codice non pubblico: le prove qui sotto dicono che usa le stesse tabelle.

## Elementi casuali

- Nessuno nel risultato: lo stesso percorso dà sempre la stessa bacchetta.
- Il browser chiede un mazzo con un numero a caso da 1 a 10. In 5 caricamenti (mazzi 1, 9, 7, uno non annotato e di nuovo 9) domande e risposte sono uscite nello stesso ordine. Gli ultimi due, confrontati per intero, erano identici anche negli identificativi.

## Prove sul server

| Prova | Esito |
|---|---|
| 200 percorsi diversi confrontati con le tabelle: 2 giocati nell'interfaccia, 198 inviati all'indirizzo usato dalla pagina | 200 uguali |
| Caselle toccate: legno 189 su 189, nucleo 35 su 35, lunghezza 21 su 21, flessibilità 14 su 14 | tutte uguali |
| Stesso percorso ripetuto: uno 2 volte, uno 4 volte (3 confrontate solo sull'immagine restituita); `0000000` ripetuto un'altra volta nei 189 invii | stesso esito |

Le tabelle sono quindi verificate casella per casella. I percorsi provati sono in `bacchetta/test/vettori-wizardmore.json`.

Il server restituisce anche tre attributi che scelgono l'immagine della bacchetta. Elenco completo, letto dagli stessi invii:

| Attributo | Dipende da | Valori |
|---|---|---|
| Colore | legno | marrone chiaro (Acacia, Alder, Apple, Ash, Beech, Blackthorn, Chestnut, Cypress, Dogwood, English Oak, Hazel, Holly, Laurel, Rowan, Silver Lime, Vine, Yew), giallo (Fir, Hawthorn, Hornbeam, Larch, Maple, Pine, Poplar, Spruce, Willow), marrone rosso (Cedar, Cherry, Pear, Red Oak, Redwood), marrone scuro (Black Walnut, Elm, Walnut), nero (Ebony, Elder), bianco (Aspen, Sycamore) |
| Classe di lunghezza | lunghezza | molto corta (da 9 ½ a 10 ¼), abbastanza corta (da 10 ½ a 11 ¼), media (da 11 ½ a 12 ½), abbastanza lunga (da 12 ¾ a 13 ½), molto lunga (da 13 ¾ a 14 ½) |
| Impugnatura | flessibilità | intagliata (Quite Bendy, Quite Flexible, Reasonably Supple, Slightly Springy, Slightly Yielding), a corda (Pliant, Supple, Surprisingly Swishy), a sfera (Brittle, Hard, Rigid, Solid, Unbending, Unyielding) |

## Le percentuali hanno senso?

Come nel Cappello no. Lì ogni risposta sposta un totale e quattro case si contendono il risultato fino alla fine. Qui non c'è niente che si accumula: ogni caratteristica è una casella di tabella, ignota finché manca una coordinata e certa appena arrivano tutte.

Una percentuale si può calcolare lo stesso, come quota dei completamenti possibili, ma direbbe poco:

| Caratteristica | Cosa si vedrebbe |
|---|---|
| Legno | dopo gli occhi restano da 19 a 21 legni, tutti tra il 5% e il 10%; dopo la qualità ne restano 3 al 33%; con la strada uno va al 100% |
| Flessibilità | 14 valori al 7%, poi 7 al 14% dopo il giorno di nascita, poi 100% con la qualità |
| Lunghezza | 21 valori al 5%, poi 7 al 14%, poi 100% all'ultima domanda |
| Nucleo | l'unico con quote diverse: dopo la paura, per esempio, unicorno 71% e drago 29%; poi 100% all'ultima domanda |

Quello che ha senso mostrare, sempre come modalità facoltativa, è la rarità della bacchetta ottenuta, calcolata su tutti i 39.690 percorsi:

- nucleo: unicorno 48,6%, drago 31,4%, fenice 20,0%
- legno: da 4,76% (Beech, Cedar) a 0,53% (Elder, Willow)
- lunghezza e flessibilità: tutte uguali, 4,76% e 7,14%

## Domande e risposte

| Domanda | Id | Risposte |
|---|---|---|
| Altezza | `height` | Nella media; Bassa; Alta |
| Colore degli occhi | `eyes` | Marrone scuro o neri; Marroni; Nocciola; Azzurri; Grigio-azzurri; Verde-azzurri; Verdi; Grigi; Altro |
| Giorno di nascita | `birth` | Pari; Dispari |
| La qualità di cui vai più fiero | `pride` | Gentilezza; Ottimismo; Determinazione; Resilienza; Immaginazione; Intelligenza; Originalità |
| Al bivio, da solo | `road` | A sinistra, verso il mare; Dritto, verso la foresta; A destra, verso il castello |
| Cosa temi di più | `fear` | Fuoco; Buio; Isolamento; Spazi stretti; Altezze |
| Quale oggetto prendi dal baule | `artefact` | Specchio ornato; Bottiglia polverosa; Chiave d'oro; Pugnale d'argento; Pergamena legata; Gioiello scintillante; Guanto nero |

## Legno

Righe: occhi e qualità. Colonne: strada.

| Occhi | Qualità | Mare | Foresta | Castello |
|---|---|---|---|---|
| Marrone scuro o neri | Gentilezza | Silver Lime | Rowan | Vine |
|  | Ottimismo | Laurel | Spruce | Hornbeam |
|  | Determinazione | Beech | Ebony | Aspen |
|  | Resilienza | Larch | Apple | Pine |
|  | Immaginazione | Sycamore | English Oak | Alder |
|  | Intelligenza | Ash | Hazel | Black Walnut |
|  | Originalità | Acacia | Cedar | Redwood |
| Marroni | Gentilezza | Acacia | Pear | Laurel |
|  | Ottimismo | Vine | Apple | Elm |
|  | Determinazione | Fir | Yew | Sycamore |
|  | Resilienza | Laurel | Rowan | Maple |
|  | Immaginazione | Cypress | Cedar | Spruce |
|  | Intelligenza | Redwood | Dogwood | Chestnut |
|  | Originalità | Pine | Hazel | Beech |
| Nocciola | Gentilezza | Cherry | Red Oak | Maple |
|  | Ottimismo | Redwood | Pear | Beech |
|  | Determinazione | Cedar | English Oak | Hazel |
|  | Resilienza | Vine | Ebony | Laurel |
|  | Immaginazione | Dogwood | Yew | Hawthorn |
|  | Intelligenza | Elm | Blackthorn | Fir |
|  | Originalità | Chestnut | Sycamore | Ash |
| Azzurri | Gentilezza | Willow | English Oak | Hawthorn |
|  | Ottimismo | Maple | Rowan | Pine |
|  | Determinazione | Hazel | Cedar | Beech |
|  | Resilienza | Redwood | Yew | Walnut |
|  | Immaginazione | Larch | Holly | Laurel |
|  | Intelligenza | Cypress | Dogwood | Elder |
|  | Originalità | Elm | Fir | Sycamore |
| Grigio-azzurri | Gentilezza | Pear | Larch | Redwood |
|  | Ottimismo | Hornbeam | Alder | Ash |
|  | Determinazione | Sycamore | Holly | Cedar |
|  | Resilienza | Maple | Cypress | Poplar |
|  | Immaginazione | Rowan | Pear | Ebony |
|  | Intelligenza | Hawthorn | Spruce | Sycamore |
|  | Originalità | Cherry | Beech | Elm |
| Verde-azzurri | Gentilezza | Rowan | Beech | Spruce |
|  | Ottimismo | Dogwood | Cedar | Fir |
|  | Determinazione | Pear | Cypress | Hawthorn |
|  | Resilienza | Hornbeam | English Oak | Redwood |
|  | Immaginazione | Maple | Alder | Hazel |
|  | Intelligenza | Laurel | Ebony | Pine |
|  | Originalità | Larch | Ash | Alder |
| Verdi | Gentilezza | Cypress | Ash | Ebony |
|  | Ottimismo | Elm | Beech | Cedar |
|  | Determinazione | Rowan | Walnut | Fir |
|  | Resilienza | Dogwood | Holly | Black Walnut |
|  | Immaginazione | Hornbeam | Apple | Maple |
|  | Intelligenza | Vine | Larch | Hazel |
|  | Originalità | Beech | Pine | Spruce |
| Grigi | Gentilezza | Red Oak | Alder | Poplar |
|  | Ottimismo | Pine | Dogwood | Black Walnut |
|  | Determinazione | Cypress | Hornbeam | Ash |
|  | Resilienza | Elm | Fir | Spruce |
|  | Immaginazione | Silver Lime | Beech | Cedar |
|  | Intelligenza | Pear | Chestnut | Ebony |
|  | Originalità | Hawthorn | Larch | Maple |
| Altro | Gentilezza | Larch | Cypress | Blackthorn |
|  | Ottimismo | Ash | Elm | Walnut |
|  | Determinazione | Red Oak | Rowan | Black Walnut |
|  | Resilienza | Pine | Dogwood | Ebony |
|  | Immaginazione | Chestnut | Fir | Aspen |
|  | Intelligenza | Maple | Sycamore | Poplar |
|  | Originalità | Silver Lime | Alder | Cedar |

## Nucleo

Righe: oggetto. Colonne: paura.

| Oggetto | Fuoco | Buio | Isolamento | Spazi stretti | Altezze |
|---|---|---|---|---|---|
| Specchio ornato | Unicorno | Unicorno | Drago | Drago | Unicorno |
| Bottiglia polverosa | Unicorno | Drago | Unicorno | Unicorno | Unicorno |
| Chiave d'oro | Unicorno | Fenice | Unicorno | Fenice | Unicorno |
| Pugnale d'argento | Drago | Drago | Fenice | Drago | Drago |
| Pergamena legata | Unicorno | Fenice | Unicorno | Fenice | Unicorno |
| Gioiello scintillante | Unicorno | Fenice | Drago | Fenice | Unicorno |
| Guanto nero | Drago | Drago | Unicorno | Unicorno | Drago |

## Lunghezza

In pollici. Righe: oggetto. Colonne: altezza.

| Oggetto | Nella media | Bassa | Alta |
|---|--:|--:|--:|
| Specchio ornato | 11 ½ | 10 ¼ | 14 ¼ |
| Bottiglia polverosa | 11 ¼ | 10 ½ | 13 ½ |
| Chiave d'oro | 12 ¼ | 11 | 13 ¾ |
| Pugnale d'argento | 12 ½ | 10 ¾ | 13 |
| Pergamena legata | 12 ¾ | 10 | 14 ½ |
| Gioiello scintillante | 11 ¾ | 9 ¾ | 13 ¼ |
| Guanto nero | 12 | 9 ½ | 14 |

## Flessibilità

Righe: qualità. Colonne: giorno di nascita.

| Qualità | Pari | Dispari |
|---|---|---|
| Gentilezza | Slightly Yielding | Quite Flexible |
| Ottimismo | Solid | Pliant |
| Determinazione | Unbending | Reasonably Supple |
| Resilienza | Rigid | Supple |
| Immaginazione | Surprisingly Swishy | Slightly Springy |
| Intelligenza | Unyielding | Hard |
| Originalità | Quite Bendy | Brittle |
