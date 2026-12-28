# Analisi del quiz del patronus di WizardMore

Fonti, lette il 28/12/2026: <https://wizardmore.com/patronus-full/> (completo), <https://wizardmore.com/patronus-x/> (esteso, con le percentuali) e <https://wizardmore.com/patronus-guide/> (guida).
Le parole in italiano sono traduzioni mie. I patronus hanno il nome inglese restituito dal server. I dati per il codice sono in `patronus/data/percorsi.json`.

## Algoritmo della versione completa

1. Le domande sono 38, in 7 gruppi. Ogni risposta è una parola e appartiene a una categoria: verde (V), blu (B) o rosso (R). I gruppi 1, 3 e 5 hanno tre risposte e tre categorie; i gruppi 2, 4, 6 e 7 ne hanno due, verde e blu.
2. Il quiz chiede tutte le 27 domande dei gruppi da 1 a 5, senza tempo, e invia le risposte tutte insieme alla fine.
3. In ogni gruppo vince la categoria scelta più volte. A pari merito vince verde, poi blu, poi rosso. L'ordine in cui si risponde non conta.
4. Le cinque categorie vincenti formano un percorso. I percorsi sono 108: 94 portano subito a un patronus.
5. Gli altri 14 chiedono un sesto gruppo e 5 di questi un settimo. Lì stanno i 44 patronus rari.
6. Se al percorso corrispondono più patronus (15 casi, per esempio giumenta e stallone), ne esce uno a caso.

I punti 1, 4 e 5 sono scritti nella guida e nella pagina estesa. I punti 2, 3 e 6 sono ricavati dalle risposte del server.

## Difetto della versione completa

Sui 14 percorsi rari il server risponde che servono altre domande e indica l'indirizzo della prossima. Quell'indirizzo dà errore 404 e la pagina resta ferma sull'ultima domanda. Visto due volte: con una richiesta diretta e giocando un quiz intero nell'interfaccia.

Oggi dalla versione completa escono quindi 98 patronus su 142. Con risposte date a caso il blocco capita nel 5,3% dei quiz.

Per i gruppi 6 e 7 non esiste un comportamento da copiare. La scelta più coerente è chiedere tutte le loro domande (6 e 5) e applicare la stessa regola dei primi cinque gruppi: è anche il modo in cui la pagina estesa li conta. È una decisione da confermare.

## Percentuali della versione estesa

La pagina estesa mostra una percentuale per ognuno dei 142 patronus e la calcola nel browser:

1. Per ogni gruppo del percorso di un patronus si guarda la categoria che quel patronus richiede.
2. Misura «pesata»: il gruppo vale la quota di risposte date in quella categoria (2 su 3 vale 0,67).
3. Misura «maggioranza»: il gruppo vale 1 se quella categoria è la più scelta, anche a pari merito; altrimenti vale la quota del punto 2.
4. Un gruppo senza risposte vale 0. La somma si divide per la lunghezza del percorso: 5, 6 o 7.

La formula è ricavata dal comportamento della pagina: 12 combinazioni di risposte, tutte coerenti. Con la misura «maggioranza» il patronus che il server assegnerebbe arriva sempre al 100%, ma a pari merito ci arrivano anche altri.

Nei dati della pagina estesa tre nomi compaiono due volte (Weasel, Fox, Hedgehog) e la pagina tiene solo il secondo percorso. Il server li assegna su tutti e due. La guida aggiunge un secondo percorso per Lynx, che non si può provare sul server per il difetto qui sopra.

## Elementi casuali

- L'ordine delle domande: i gruppi vanno sempre da 1 a 5, le domande sono mescolate dentro il gruppo (2 caricamenti, 2 ordini diversi).
- L'ordine delle risposte dentro una domanda è fisso.
- Il patronus, quando il percorso ne ha più di uno: stesso invio ripetuto 3 volte, uscite Stallion, Mare, Mare.
- Le frasi tra una domanda e l'altra sono di contorno: «molto raro» è comparso anche in un quiz finito con un patronus comune.

## Prove sul server della versione completa

| Prova | Esito |
|---|---|
| 20 percorsi diversi a 5 passi confrontati con la tabella, compresi i due percorsi di Weasel, Fox e Hedgehog | 20 uguali |
| 13 pareggi dentro un gruppo: tutti i gruppi da 1 a 5, tutte le coppie di categorie nel gruppo 1, risposte in ordine diverso | vince sempre verde su blu e rosso, blu su rosso |
| 2 quiz con maggioranze non unanimi in tutti i gruppi (uno giocato nell'interfaccia) | esito previsto |
| Stesso invio ripetuto 3 volte su un percorso con due patronus | 2 patronus diversi |
| 3 percorsi rari (uno giocato nell'interfaccia) | «incompleto», poi 404 sulla domanda successiva |

In tutto 38 invii, tutti coerenti con la regola e con la tabella. Sono in `patronus/test/vettori-wizardmore.json`.

Non provati: 74 dei 94 percorsi a 5 passi e tutti i 33 percorsi rari, che il difetto rende irraggiungibili.

## Con risposte date a caso

Calcolo esatto, senza simulazione.

| Gruppo | Verde | Blu | Rosso | Pareggi |
|---|--:|--:|--:|--:|
| 1, 3 e 5 (5 domande, 3 categorie) | 45,7% | 33,3% | 21,0% | 37,0% |
| 2, 4 e 6 (6 domande, 2 categorie) | 65,6% | 34,4% | · | 31,3% |
| 7 (5 domande, 2 categorie) | 50,0% | 50,0% | · | 0% |

La regola dei pareggi favorisce il verde. Il patronus più probabile è Dolphin (4,10%), i meno probabili tra i comuni sono Heron e Black Mamba (0,17%).

## Domande e categorie

Le risposte sono nell'ordine in cui il sito le mostra.

| Gruppo | Risposte |
|---|---|
| 1 | Splendore (B), Scintillio (V), Bagliore (R) |
|  | Sognare (V), Scoprire (B), Danzare (R) |
|  | Foglia (V), Lama (R), Spina (B) |
|  | Cercare (B), Proteggere (V), Servire (R) |
|  | Sole (V), Vento (R), Pioggia (B) |
| 2 | Dolce (V), Salato (B) |
|  | Fare (V), Migliorare (B) |
|  | Ruvido (B), Liscio (V) |
|  | Caldo (V), Freddo (B) |
|  | Luminoso (V), Ombra (B) |
|  | Sangue (B), Osso (V) |
| 3 | Pietra (B), Legno (V), Terra (R) |
|  | Guidare (B), Salvare (V), Fuggire (R) |
|  | Pensare (B), Sentire (V), Percepire (R) |
|  | Sopra (V), Sotto (B), Intorno (R) |
|  | Giocare (V), Aggirarsi (B), Pavoneggiarsi (R) |
| 4 | Perduto (B), Ritrovato (V) |
|  | Parlare (V), Tacere (B) |
|  | Insieme (V), Da solo (B) |
|  | Per sempre (V), A volte (B) |
|  | Chi (V), Perché (B) |
|  | Libero (B), Al sicuro (V) |
| 5 | Speranza (B), Fiducia (R), Amore (V) |
|  | Guardare (V), Ascoltare (B), Toccare (R) |
|  | Nero (B), Bianco (V), Grigio (R) |
|  | Confortare (V), Consigliare (B), Stupire (R) |
|  | Mente (B), Cuore (V), Spirito (R) |
| 6 | Addormentato (B), Sveglio (V) |
|  | Cacciare (V), Creare (B) |
|  | In alto (B), In profondità (V) |
|  | Increspatura (V), Onda (B) |
|  | Affilato (V), Elegante (B) |
|  | Brina (V), Rugiada (B) |
| 7 | Incantesimo (V), Fattura (B) |
|  | Serenità (V), Gloria (B) |
|  | Mito (V), Leggenda (B) |
|  | Incantare (V), Stregare (B) |
|  | Eterno (V), Impossibile (B) |

## Percorsi

94 percorsi a 5 passi, 23 a 6 e 10 a 7: 127 in tutto, per 142 patronus.

| Percorso | Patronus |
|---|---|
| V V V V V | Dolphin |
| V V V V B | Dapple Grey Mare, Dapple Grey Stallion |
| V V V V R | Nebelung Cat |
| V V V B V | White Mare, White Stallion |
| V V V B B | Bassett Hound |
| V V V B R | Deerhound |
| V V B V V | Black and White Cat |
| V V B V B | Red Squirrel |
| V V B V R | Husky |
| V V B B V | Chow Dog |
| V V B B B | Wild Boar |
| V V B B R | Newfoundland |
| V V R V V | Tonkinese Cat |
| V V R V B | Badger |
| V V R V R | Otter |
| V V R B V | Siberian Cat |
| V V R B B V | Doe, Stag |
| V V R B B B | Lynx |
| V V R B R | Weasel |
| V B V V V | Manx Cat |
| V B V V B | Tortoiseshell Cat |
| V B V V R | Borzoi |
| V B V B V | West Highland Terrier |
| V B V B B | Dun Mare, Dun Stallion |
| V B V B R | Irish Wolfhound |
| V B B V V | Piebald Mare, Piebald Stallion |
| V B B V B | Black Swan |
| V B B V R | Ocicat |
| V B B B V | Ginger Cat |
| V B B B B | Mole |
| V B B B R | Mastiff |
| V B R V V | Bloodhound |
| V B R V B | Swift |
| V B R V R V | Eagle Owl |
| V B R V R B | Scops Owl |
| V B R B V | Ibizan Hound |
| V B R B B | Robin |
| V B R B R V | Brown Owl |
| V B R B R B | Little Owl |
| B V V V V | St. Bernard |
| B V V V B | Osprey |
| B V V V R | Stoat |
| B V V B V | Bay Mare, Bay Stallion |
| B V V B B | Marsh Harrier |
| B V V B R | Pine Marten |
| B V B V V | Fox |
| B V B V B | Rottweiler |
| B V B V R | Nightjar |
| B V B B V | Falcon |
| B V B B B | Wolf |
| B V B B R | Adder |
| B V R V V | Wildcat |
| B V R V B | Blackbird |
| B V R V R V | Cheetah, Python |
| B V R V R B | Lynx, Tiger, Tigress |
| B V R B V | Mongrel Dog |
| B V R B B V | Great Grey Owl |
| B V R B B B | Bat |
| B V R B R V | Black Bear, Rhinoceros |
| B V R B R B | Elephant, Polar Bear |
| B B V V V | Ragdoll Cat |
| B B V V B | Sparrowhawk |
| B B V V R | Fox |
| B B V B V | Beagle |
| B B V B B | White Swan |
| B B V B R | Wild Rabbit |
| B B B V V | Hummingbird |
| B B B V B | Rat |
| B B B V R | Pheasant |
| B B B B V | Goshawk |
| B B B B B V V | Thestral |
| B B B B B V B | Hippogriff |
| B B B B B B | Hyena |
| B B B B R | Eagle |
| B B R V V | Chestnut Mare, Chestnut Stallion |
| B B R V B V | Raven |
| B B R V B B | Snowy Owl |
| B B R V R V | Oryx |
| B B R V R B | Impala, Vulture, Albatross |
| B B R B V | Russian Blue Cat |
| B B R B B | Buzzard |
| B B R B R V | Leopard, Leopardess, Shark |
| B B R B R B | Lion, Lioness, Seal |
| R V V V V | Black Mare, Black Stallion |
| R V V V B | Grey Squirrel |
| R V V V R | Brown Hare |
| R V V B V | Calico Cat |
| R V V B B | Hedgehog |
| R V V B R | Salmon |
| R V B V V | Kingfisher |
| R V B V B | Shrew |
| R V B V R | Capuchin Monkey |
| R V B B V | Swallow |
| R V B B B | Field Mouse |
| R V B B R | Brown Bear |
| R V R V V | Mink |
| R V R V B | Aardvark |
| R V R V R V V | Unicorn |
| R V R V R V B | Erumpent |
| R V R V R B | Orca |
| R V R B V | Hedgehog |
| R V R B B | Rattlesnake |
| R V R B R V V | Granian Winged Horse |
| R V R B R V B | Abraxan Winged Horse |
| R V R B R B | Buffalo |
| R B V V V | Fox Terrier |
| R B V V B | Polecat |
| R B V V R | Grass Snake |
| R B V B V | Greyhound |
| R B V B B | Weasel |
| R B V B R | Dragonfly |
| R B B V V | Sparrow |
| R B B V B | Vole |
| R B B V R | Sphynx Cat |
| R B B B V | Crow |
| R B B B B | Magpie |
| R B B B R | Heron |
| R B R V V | Mountain Hare |
| R B R V B | Orangutan |
| R B R V R V V | Occamy |
| R B R V R V B | Runespoor |
| R B R V R B | Peacock |
| R B R B V | Wood Mouse |
| R B R B B | Black Mamba |
| R B R B R V V | Fire-dwelling Salamander |
| R B R B R V B | Dragon |
| R B R B R B | King Cobra |
