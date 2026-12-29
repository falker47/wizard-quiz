// Il bestiario: per ognuno dei 142 patronus la sagoma, il manto e il luogo in cui appare. Le sagome stanno in comune/sagome.js.
// Riga: nome inglese | sagoma | verso (> destra, < sinistra) | tono | manto | luogo | altro (misure in percento, seme).
(function () {
  const { ARGENTO, ARGENTO_SCURO, ARGENTO_CANDIDO, ARGENTO_GRIGIO, ARGENTO_PEZZATO } = Forbici, TONI = { b: ARGENTO_PEZZATO, a: ARGENTO, s: ARGENTO_SCURO, c: ARGENTO_CANDIDO, g: ARGENTO_GRIGIO };
  // Le sagome guardano a sinistra, tranne queste.
  const A_DESTRA = new Set('gatto-siede tigre-destra leopardo-destra leone leonessa volpe lupo cervo cavallo-passo chow pastore-lungo meticcio podenco cigno-volo barbagianni falco merlo colibri fagiano avvoltoio passero cornacchia delfino scoiattolo-rosso donnola martora riccio ratto toporagno pitone biscia serpente-esse tasso rinoceronte visone succiacapre'.split(' '));
  const RIGHE = `
Nebelung Cat|gatto-foresta|<|g||bosco
Black and White Cat|gatto-siede|>|b|sella|tetti|seme=11,muso
Tonkinese Cat|gatto-passo|<|c||tetti|scure
Siberian Cat|gatto-foresta|<|a|strisce|neve
Lynx|lince|<|a|macchie|neve
Manx Cat|gatto-manx|<|a|strisce|mare
Tortoiseshell Cat|gatto-siede|<|g|macchie|tetti|seme=3,tartaruga
Ocicat|gatto-passo|<|a|macchie|tetti
Ginger Cat|gatto-siede|>|c|strisce|tetti
Wildcat|gatto-lungo|<|a|strisce|bosco
Cheetah|ghepardo-corsa|>|c|macchie|savana
Tiger|tigre|<|a|strisce|canne
Tigress|tigre-destra|>|c|strisce|canne
Ragdoll Cat|gatto-foresta|<|c||tetti|scure
Russian Blue Cat|gatto-passo|<|g||tetti
Leopard|leopardo|<|a|rosette|savana
Leopardess|leopardo-destra|<|c|rosette|savana
Lion|leone|<|a||savana|criniera
Lioness|leonessa|<|c||savana
Calico Cat|gatto-foresta|<|b|pezze|tetti|seme=8
Sphynx Cat|sphynx|<|c||tetti
Bassett Hound|basset|<|c|sella|bosco
Deerhound|levriero-ispido|<|g||monti
Husky|husky|<|a||neve|maschera
Chow Dog|chow|<|a||monti
Newfoundland|terranova|<|s||mare
Borzoi|borzoi|<|c|pezze|neve|seme=17
West Highland Terrier|westie|<|c||monti
Irish Wolfhound|levriero-grande|<|a||monti
Mastiff|mastino|<|a||colline
Bloodhound|bloodhound|<|g|sella|bosco
Ibizan Hound|podenco|>|c|pezze|colline|seme=4
St. Bernard|sanbernardo|<|b|sella|neve|botticella
Fox|volpe|<|g||bosco|coda
Rottweiler|rottweiler|<|s||colline
Wolf|lupo|>|g||bosco
Mongrel Dog|meticcio|>|a|pezze|colline|seme=6
Beagle|beagle|<|b|sella|colline
Hyena|iena|<|g|macchie|savana
Fox Terrier|foxterrier|<|b|pezze|colline|seme=9
Greyhound|greyhound|<|a||monti
Dapple Grey Mare|cavallo-passo|<|g|pomelli|colline
Dapple Grey Stallion|cavallo-trotto|<|g|pomelli|colline
White Mare|cavallo-passo|<|c||colline
White Stallion|cavallo-trotto|<|c||monti
Doe|cerva|>|c||bosco
Stag|cervo|>|a||bosco
Dun Mare|cavallo-passo|<|a||colline|scure,riga
Dun Stallion|cavallo-trotto|<|a||colline|scure,riga
Piebald Mare|cavallo-passo|<|b|pezze|colline|seme=14
Piebald Stallion|cavallo-trotto|<|b|pezze|colline|seme=5
Bay Mare|cavallo-passo|<|g||bosco|scure
Bay Stallion|cavallo-trotto|<|g||bosco|scure
Chestnut Mare|cavallo-passo|<|g||bosco|chiare
Chestnut Stallion|cavallo-trotto|<|g||bosco|chiare
Oryx|orice|<|c||savana
Impala|impala|<|a||savana
Black Mare|cavallo-passo|<|s||monti
Black Stallion|cavallo-trotto|<|s||monti
Black Swan|cigno|<|s||lago
Swift|rondone|>|a||cielo
Eagle Owl|gufo|<|a|piume|bosco|becco
Scops Owl|assiolo|<|g|piume|bosco|alto=70,becco
Robin|pettirosso|<|a||neve|petto,alto=74
Brown Owl|allocco|<|a|piume|bosco|becco
Little Owl|civetta|<|g|piume|colline|alto=78,becco
Osprey|pescatore|<|b||mare|su=170
Marsh Harrier|falco-palude|>|g||canne|su=110
Nightjar|succiacapre|<|g|macchie|notte
Falcon|falco|<|a|piume|monti
Blackbird|merlo|<|s||bosco|alto=80
Great Grey Owl|allocco|>|g|piume|neve|dischi,becco
Bat|pipistrello|<|s||notte
Sparrowhawk|falco|>|a|strisce|bosco|alto=84
White Swan|cigno|<|c||lago
Hummingbird|colibri|>|c||cielo|alto=86
Pheasant|fagiano|<|a|macchie|canne
Goshawk|astore|<|g||bosco|su=90
Eagle|aquila|<|a||monti|su=130
Raven|corvo|<|s||monti
Snowy Owl|civetta-nevi|<|c|macchie|neve|becco
Vulture|avvoltoio|>|g||savana
Albatross|albatro|<|c||mare|alto=84
Buzzard|poiana|<|g||cielo
Kingfisher|martin|<|a||lago
Swallow|rondone|<|b||cielo|rondine,alto=92
Dragonfly|libellula|<|c||lago
Sparrow|passero|>|a||tetti|alto=78
Crow|cornacchia|<|s||tetti
Magpie|merlo|<|s||bosco|gazza,alto=88
Heron|airone|<|g||lago
Peacock|pavone|<|a||colline|pavone
Dolphin|delfino|>|a||mare
Otter|lontra|<|g||lago
Shark|squalo|<|g||fondale
Seal|foca|<|g|macchie|mare
Salmon|salmone|<|a|macchie|fondale
Orca|orca|<|s||fondale|orca
Red Squirrel|scoiattolo-rosso|>|a||bosco
Weasel|donnola|<|g||colline
Mole|talpa|<|s||tana|scava
Stoat|ermellino|<|c||neve
Pine Marten|martora|<|g||bosco
Wild Rabbit|coniglio|<|a||colline
Rat|ratto|<|g||tetti
Grey Squirrel|scoiattolo-grigio|<|g||bosco
Brown Hare|lepre|<|a||colline
Hedgehog|riccio|>|a||bosco|spine
Shrew|toporagno|<|g||bosco
Capuchin Monkey|cappuccina|<|g||giungla
Field Mouse|topo|<|a||canne
Mink|visone|<|s||lago
Polecat|puzzola|>|g||bosco
Vole|arvicola|<|a||canne
Mountain Hare|lepre-allerta|<|c||neve
Wood Mouse|topino|<|g||bosco
Adder|marasso|<|a||colline
Python|pitone|>|a|rosette|giungla
Rattlesnake|sonagli|<|a|macchie|colline|sonaglio,alto=86
Grass Snake|biscia|<|c|squame|canne
Black Mamba|serpente-esse|>|s||savana
King Cobra|cobra|<|a|squame|giungla|cappuccio
Wild Boar|cinghiale|<|g||bosco
Badger|tasso|<|c||bosco|tasso
Black Bear|orso-saluta|<|s||bosco|alto=112
Rhinoceros|rinoceronte|>|g||savana
Elephant|elefante|<|g||savana|orecchio
Polar Bear|orso-polare|<|c||neve
Brown Bear|orso|<|g||bosco
Aardvark|oritteropo|<|a||savana
Buffalo|bufalo|<|s||savana
Orangutan|orango|<|a||giungla
Thestral|cavallo-trotto|<|s||bosco|thestral
Hippogriff|cavallo-trotto|<|g||monti|ippogrifo
Unicorn|cavallo-trotto|<|c||bosco|unicorno,alto=84
Erumpent|rinoceronte|<|s||savana|erumpent
Granian Winged Horse|cavallo-trotto|<|g|pomelli|cielo|alato
Abraxan Winged Horse|cavallo-passo|>|c||cielo|alato2,alto=84
Occamy|occamy|<|a|squame|giungla|occamy
Runespoor|runespoor|<|a|strisce|savana|lingue
Fire-dwelling Salamander|salamandra|<|c|macchie|fuoco
Dragon|drago|<|a|squame|monti|drago`.trim().split('\n').map(r => { const [nome, sagoma, verso, tono, manto, luogo, altro = ''] = r.split('|'); return [nome, { sagoma, verso, tono, manto, luogo, altro: altro.split(',').filter(Boolean) }]; });

  // Due ali attaccate alla spalla: quella lontana sta dietro, un po' più aperta.
  const paio = (s, a, su, k, giro, apri) => [{ s, a, in: [su[0] + 50, su[1] + 6], k: k * .94, giro: giro + apri, dietro: true }, { s, a, in: su, k, giro }];
  const ali = (su, k, giro = 0, apri = 26) => paio('ala-piume', [150, 960], su, k, giro, apri), pelle = (su, k, giro = 0, apri = -24) => paio('ala-pelle', [140, 810], su, k, giro, apri);
  // Zone del corpo: criniera, coda, zampe e muso, dentro la sagoma.
  const ZONE = {
    'cavallo-trotto': 'M-20-20H120L460 90L440 130Q300 70 210 90Q150 60 90 60L30 90ZM900 180L1010 300V620H930Q960 420 880 230ZM150 520H900V720H150Z', 'cavallo-passo': 'M560-20H960L930 70L880 50Q760 60 580 40ZM-20 60Q60 40 80 100Q50 280 70 560H-20ZM80 380H900V600H80ZM880 330Q910 262 1010 214H1040V360H880Z',
    'gatto-passo': 'M-20-20H60L50 60L-20 80ZM130-20H220V60H150ZM78 82Q140 92 146 160Q138 236 78 262Q16 236 8 160Q14 92 78 82ZM90 660H760V860H90ZM780 560H1020V740H760Z', 'gatto-foresta': 'M-20-20H60L50 70L-20 60ZM170 10H250V130H200ZM102 104Q172 116 178 190Q168 270 102 298Q32 270 24 190Q30 116 102 104ZM150 800H800V1000H150ZM800 560H1020V1000H820Z',
  };
  const O = Forbici.ovale;
  // Particolari disegnati sopra (o dietro) la sagoma, nelle sue misure.
  const TOCCHI = {
    scure: { zona: 'ombra' }, chiare: { zona: 'candido' }, riga: { disegni: [] },
    muso: { zone: [{ tono: 'ombra', d: 'M340-20H650V170L590 240L440 250L340 200Z' }, { tono: 'luce', d: 'M517 58Q534 90 542 122Q566 150 600 170Q606 230 560 270H470Q440 220 444 172Q480 150 494 122Q502 90 517 58Z' }] }, tartaruga: { zone: [{ tono: 'orlo', d: 'M380-10H470L450 120Q400 200 330 180ZM60 420Q200 380 220 520Q200 640 60 620ZM300 300Q420 280 400 420Q330 470 280 400ZM520 40H640V130Q560 130 520 40Z' }, { tono: 'luce', d: 'M200 260Q300 250 280 340Q210 360 200 260ZM400 520Q480 520 470 640Q400 660 400 520Z' }] },
    gazza: { zone: [{ tono: 'orlo', d: 'M60 90Q260 110 330 210Q200 260 70 220ZM940 90Q740 110 670 210Q800 260 930 220ZM430 300Q500 270 570 300Q580 400 500 420Q420 400 430 300Z' }] }, orecchio: { disegni: [{ tono: 'orlo', s: 13, d: 'M330 110Q470 90 500 200Q500 330 410 380Q330 330 320 230' }, { tono: 'buio', d: 'M268 176a15 15 0 1 0 30 0a15 15 0 1 0-30 0z' }] }, becco: { becco: true },
    botticella: { disegni: [{ tono: 'buio', d: 'M60 330l150-20l10 26l-150 22z' }, { tono: 'orlo', d: 'M78 330q-14 44 0 88q60 16 116 0q14-44 0-88q-58-16-116 0z' }, { tono: 'luce', d: 'M88 336q-12 38 0 76q48 12 96 0q12-38 0-76q-48-12-96 0z' }, { tono: 'orlo', d: 'M104 334q-9 40 0 80l12 2q-8-42 0-84zM156 332q9 42 0 84l12-2q8-40 0-80z' }] },
    petto: { zone: [{ tono: 'orlo', d: 'M96 120Q190 100 230 190Q290 330 250 470Q230 560 150 520Q76 430 78 300Q74 200 96 120Z' }] },
    dischi: { disegni: [{ tono: 'luce', s: 12, d: 'M20 135a55 58 0 1 0 110 0a55 58 0 1 0-110 0M170 125a55 58 0 1 0 110 0a55 58 0 1 0-110 0M44 135a31 34 0 1 0 62 0a31 34 0 1 0-62 0M194 125a31 34 0 1 0 62 0a31 34 0 1 0-62 0' }, ] },
    orca: { disegni: [{ tono: 'orlo', d: 'M70 366q46-26 84 0q-30 26-84 0zM20 452Q130 500 300 494Q440 488 520 470Q560 440 470 452Q330 470 220 440Q110 430 20 452ZM560 420q60-20 120-4q-50 30-120 4z' }] },
    tasso: { disegni: [{ tono: 'buio', dietro: true, d: 'M869 29l-3 5 30 17 18 29 6 17 9 69 14 34 0 19-10 13-23 7-5 5-4-2-1-3 8-17-4-18-12-29-28-50-12-15-34-27-24-13-12-5-17 0-9 2-12 6-18 14-15 16-5 10 3 11 19 23 31-3 51 12 28 28 50 61 36 29 14-3 6-13 16-11 14 0 23 6 0-12-15-42 3-42-7-39-6-15-10-13-50-44-18-12-15-4z' }, { tono: 'luce', d: O(950, 146, 10, 11) + O(876, 188, 11, 12) }] }, spine: { zone: [{ tono: 'orlo', s: 7, d: Array.from({ length: 46 }, (_, i) => { const x = 110 + (i * 137) % 640, y = 60 + (i * 89) % 260; return `M${x} ${y + 40}l${-22 - i % 3 * 5}-34`; }).join('') }] },
    cappuccio: { disegni: [{ tono: 'luce', s: 9, d: 'M452 92q18 60 40 118M470 86q22 60 46 128M436 120q14 50 34 92' }] },
    criniera: { disegni: [{ tono: 'medio', s: 9, d: 'M824 60Q784 60 748 84M826 116Q776 128 742 160M830 172Q790 196 768 236M842 226Q812 258 802 304M872 262Q856 300 856 350M912 270Q910 306 904 340M868 44Q850 28 826 26M906 52Q904 34 900 22' }] },
    maschera: { zone: [{ tono: 'orlo', d: 'M10 60L60 20L110 80L170 60L214 20L250 90L270 200L226 250L200 160L150 120L104 150L70 130L40 170L8 200Z' }] },
    unicorno: { disegni: [{ tono: 'chiaro', d: 'M42 52L-64-190L84 30Z' }, { tono: 'orlo', s: 7, d: 'M22 6l36-16M2-40l32-16M-18-86l24-12M-38-130l16-8' }] },
    rondine: { disegni: [{ tono: 'chiaro', dietro: true, d: 'M600 440Q700 510 860 700Q720 600 620 520ZM540 500Q620 620 690 830Q580 700 530 560Z' }] },
    scava: { disegni: [{ tono: 'luce', d: 'M186 236C172 272 160 300 118 318L142 324L130 346L158 336L156 362L184 342L192 366L212 340L232 356L238 324C264 300 278 272 280 236Z' }] },
    alato: { parti: ali([370, 250], .72, 8) }, alato2: { parti: ali([600, 190], .8, 8).map(p => ({ ...p, in: [1200 - p.in[0], p.in[1]], specchio: -1, giro: -p.giro })) },
    ippogrifo: { parti: ali([370, 260], .8, 8), disegni: [{ tono: 'chiaro', d: 'M150-30C80-60 10-30-12 40C-60 60-100 110-92 190C-70 160-40 150-10 156C10 190 50 210 90 200C120 260 130 330 190 380C260 420 380 330 420 220C420 120 330 60 270 20C240-10 200-24 150-30Z' }, { tono: 'ombra', d: 'M22 10C-60 20-132 84-122 204C-98 168-52 158 8 160C24 116 30 60 22 10Z' }, { tono: 'orlo', s: 8, d: 'M-104 150Q-50 118 8 116M22 38L96 44' }, { tono: 'chiaro', d: 'M150-28L262-88L222-12L330-40L262 40Z' }, { tono: 'orlo', s: 9, d: 'M150 120q14 26 34 0M200 150q14 26 34 0M170 200q14 26 34 0M230 90q14 26 34 0M250 210q14 26 34 0M210 270q14 26 34 0M290 150q14 26 34 0M130 60q12 22 30 0' }, { tono: 'buio', d: 'M40 62a17 17 0 1 0 34 0a17 17 0 1 0-34 0z' }], occhi: false, naso: false },
    sonaglio: { disegni: [{ tono: 'orlo', d: [[14, 236, 17], [-6, 252, 20], [-28, 270, 22], [-51, 289, 20], [-70, 305, 15]].map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`).join('') }, { tono: 'luce', s: 5, d: 'M-6 238q10 10 4 28M-28 254q12 12 6 32M-50 273q12 12 6 32' }] },
    thestral: { parti: pelle([380, 230], .78, -6), disegni: [{ tono: 'orlo', s: 9, d: 'M430 200q-26 70 6 150M480 190q-26 80 4 170M530 190q-24 80 4 166M580 190q-20 70 4 150M300 110q60 40 120 60q180 20 330-20' }, { tono: 'occhio', d: 'M60 140a19 19 0 1 0 38 0a19 19 0 1 0-38 0z' }], occhi: false },
    erumpent: { disegni: [{ tono: 'orlo', d: 'M872 452Q1000 330 1000 20Q1060 340 968 540Z' }, { tono: 'orlo', s: 12, d: 'M40 220q-90 60-60 200M-20 420q-40 40-20 90M-20 420q20 50 10 100' }] },
    occamy: { parti: ali([380, 500], .74, 14) }, drago: { parti: pelle([430, 500], .8, 6, -26) },
    // Collo e petto davanti alla ruota, con il ciuffo.
    pavone: { disegni: [{ tono: 'blu', d: 'M500 112C522 112 534 128 533 150C532 178 526 196 530 232C536 290 566 330 578 392C590 470 560 566 500 566S410 470 422 392C434 330 464 290 470 232C474 196 468 178 467 150C466 128 478 112 500 112Z' }, { tono: 'orlo', s: 6, d: 'M500 114V64M490 116L474 70M510 116L526 70M481 122L450 84M519 122L550 84' }, { tono: 'blu', d: O(500, 58, 9, 11) + O(471, 64, 9, 11) + O(529, 64, 9, 11) + O(445, 80, 9, 11) + O(555, 80, 9, 11) }, { tono: 'luce', d: 'M489 166H511L500 192Z' }, { tono: 'orlo', s: 6, d: 'M450 330q50 34 100 0M438 390q62 40 124 0M440 450q60 40 120 0M452 506q48 34 96 0' }] },
    lingue: { disegni: [{ tono: 'orlo', s: 9, d: 'M18 128h-54l-22-14M-36 128l-20 16M300 66h-50l-20-14M250 66l-20 16M905 152h50l22-14M955 152l20 16' }] },
  };

  // ---- Musi: per ogni sagoma i tratti che la fanno riconoscere, ritagliati dentro il contorno e nelle sue misure ----
  // Voce: [tono, tracciato, spessore]. Toni: buio = naso e punte scure (chiaro sui manti scuri), orlo = linee e orecchie, medio = mezze ombre, ombra = secondo colore del manto (chiaro sui grigi e sugli scuri), luce = colore di base, sotto = luce sotto il manto, faccia = lo stesso, ma solo coi manti a strisce o a macchie.
  const f = v => +v.toFixed(1);
  const baffi = (x, y, v, k = 1) => `M${f(x)} ${f(y)}l${f(v * 46 * k)} ${f(-8 * k)}M${f(x)} ${f(y + 10 * k)}l${f(v * 46 * k)} ${f(4 * k)}`;
  const gatto = (x, y, k = 1) => { const p = (a, b) => `${f(x + a * k)} ${f(y + b * k)}`; return [['faccia', O(x, f(y - 13 * k), f(77 * k), f(68 * k))], ['sotto', O(x, f(y + 10 * k), f(40 * k), f(32 * k))], ['buio', `M${p(-13, -7)}Q${p(0, -13)} ${p(13, -7)}Q${p(9, 5)} ${p(0, 9)}Q${p(-9, 5)} ${p(-13, -7)}Z`], ['buio', `M${p(0, 9)}V${f(y + 20 * k)}M${p(-24, 21)}Q${p(-11, 35)} ${p(0, 20)}Q${p(11, 35)} ${p(24, 21)}`, f(4.4 * k)], ['orlo', baffi(x - 26 * k, y + 6 * k, -1, k) + baffi(x + 26 * k, y + 6 * k, 1, k), f(3.6 * k)]]; };
  const MUSI = {
    // Gatti e grandi felini
    'gatto-passo': [['orlo', 'M12 16L46 36L36 64L24 48ZM162 30Q174 18 184 30L198 72L160 58Z'], ...gatto(76, 172)],
    'gatto-siede': [['orlo', 'M394 22L444 58L400 88ZM584 12L600 62L550 46Z'], ...gatto(520, 162, 1.05)],
    'gatto-foresta': [['orlo', 'M14 26L68 66L22 88ZM182 60Q202 32 218 42L230 98L178 92Z'], ...gatto(100, 206, 1.1)],
    'gatto-lungo': [['orlo', 'M22 126L64 142L48 170ZM134 130L170 100L186 152Z'], ...gatto(98, 274, 1.05)],
    'gatto-manx': [['orlo', 'M12 24L52 46L38 76ZM180 46Q200 24 212 34L226 86L182 76Z'], ...gatto(94, 208, 1.05)],
    sphynx: [['orlo', 'M18 38L92 106L44 150ZM236 34L166 124L234 156Z'], ...gatto(110, 246)],
    lince: [['orlo', 'M34 26L72 82L28 96ZM204 22L166 86L208 100Z'], ['buio', 'M-10-20H90V26L40 40L10 26ZM170-20H250V24L204 40L176 24ZM930 80H1020V152L930 142Z'], ...gatto(108, 206, 1.05), ['orlo', 'M18 206L58 246L46 250L70 280L56 284L84 316Q40 284 18 206ZM200 206L160 246L172 250L148 280L162 284L134 316Q178 284 200 206Z']],
    'ghepardo-corsa': [['orlo', 'M160 48q10-14 26-6l-2 18h-20z'], ['buio', O(104, 126, 8, 7)], ['buio', 'M138 102Q120 116 120 140', 5]],
    tigre: [['orlo', O(106, 38, 11, 15)], ['sotto', 'M-10 124Q30 116 70 140L80 210H-10Z'], ['buio', O(6, 150, 12, 9)], ['orlo', 'M14 170Q42 184 66 164M44 142l40-4M44 152l38 10', 5]],
    'tigre-destra': [['orlo', O(868, 54, 12, 11)], ['buio', O(992, 158, 12, 10)]],
    leopardo: [['orlo', O(24, 26, 12, 13) + O(152, 22, 9, 14)], ...gatto(74, 132, .86)],
    'leopardo-destra': [['orlo', O(924, 88, 15, 13)], ['sotto', 'M940 176Q980 176 1010 200V290H930Z'], ['buio', O(988, 199, 14, 11)], ['orlo', 'M992 226Q962 250 930 232', 6], ['orlo', baffi(968, 206, -1, .9), 4]],
    leone: [['ombra', 'M560-40H1020V340L930 470L846 476Q800 446 808 402L768 424Q756 384 766 348L714 368Q714 330 714 298L652 312Q668 276 656 248L592 254Q612 226 520 196Z'], ['luce', O(854, 88, 21, 21) + O(964, 86, 19, 21)], ['orlo', O(854, 90, 11, 11) + O(963, 88, 9, 11)], ['luce', O(910, 160, 66, 86)], ['buio', 'M891 176Q910 168 929 176Q924 194 910 200Q896 194 891 176Z'], ['orlo', 'M910 200V214M882 216Q896 232 910 214Q924 232 938 216', 6]],
    leonessa: [['orlo', 'M842 26Q862 10 880 26L868 56H848Z'], ['buio', O(992, 168, 16, 12)], ['orlo', 'M980 200Q950 216 920 200', 6], ['orlo', baffi(954, 178, -1), 4.5]],
    // Volpe, lupo, iena
    volpe: [['orlo', 'M768 18L832 88L760 100ZM978 20L932 88L980 104Z'], ['ombra', 'M744 188L838 202Q882 212 906 250Q930 212 964 200L1010 184V280L936 330L918 480L850 500Q800 380 740 300Z'], ['buio', 'M888 246Q906 236 924 246Q920 262 906 270Q892 262 888 246Z'], ['orlo', 'M906 270V284M884 286Q896 298 906 284Q916 298 928 286', 6], ['ombra', 'M-10 560L96 566L150 730H-10Z'], ['orlo', 'M680 670L900 650V880H680ZM200 660L540 630V810H200Z']],
    lupo: [['orlo', 'M802 20L826 52L806 72ZM898 20L872 48L886 68Z'], ['ombra', 'M900 186Q950 190 1000 210V250L900 214L840 220L740 300L700 330Q740 240 800 204Q850 180 900 186Z'], ['buio', O(990, 194, 14, 12)]],
    iena: [['orlo', 'M-10 110H50Q74 140 70 190H-10ZM156 18Q186 10 196 46Q180 66 160 52Z'], ['buio', O(8, 146, 11, 10)], ['orlo', 'M36 176Q70 186 104 172', 5]],
    // Cani
    husky: [['buio', O(104, 224, 21, 15)], ['orlo', 'M104 238V254M70 254Q88 274 104 254Q120 274 138 254', 6]],
    chow: [['orlo', 'M846 22Q866 4 884 24L872 52H850ZM938 44Q954 38 966 52L954 74Z'], ['medio', O(918, 190, 56, 44)], ['buio', O(918, 168, 20, 14)], ['orlo', 'M918 180V198M884 200Q902 220 918 198Q934 220 952 200', 6], ['buio', O(918, 218, 10, 11)]],
    terranova: [['medio', 'M156 62Q206 50 224 112Q228 176 196 204Q160 176 156 62Z'], ['buio', O(10, 152, 15, 10)]],
    mastino: [['ombra', 'M-10 30H60Q74 80 70 124L104 196L60 230H-10Z'], ['orlo', 'M152 46Q206 40 236 92Q240 150 208 176Q164 140 152 46Z'], ['buio', O(8, 72, 16, 13)], ['buio', 'M16 140Q50 152 84 130', 5]],
    rottweiler: [['medio', 'M-10 44Q30 34 40 60Q46 110 26 152H-10ZM224 20H300V176H252Q222 110 224 20Z'], ['ombra', O(132, 176, 52, 40) + O(92, 82, 13, 8) + O(172, 82, 13, 8) + 'M66 306Q104 292 126 312Q124 346 96 356Q66 346 58 322ZM142 312Q164 292 202 306L210 322Q202 346 172 356Q144 346 142 312ZM80 780L290 760V1010H60ZM600 800L920 770V1010H600Z'], ['luce', O(132, 154, 19, 13)], ['luce', 'M132 166V182M98 184Q116 204 132 182Q148 204 166 184', 6]],
    sanbernardo: [['ombra', 'M158 42Q214 34 232 104Q234 180 200 214Q152 170 158 42Z'], ['buio', O(12, 158, 17, 14)], ['orlo', 'M20 204Q58 228 92 208', 7]],
    foxterrier: [['orlo', 'M172 36L252 34L212 94Z'], ['buio', O(8, 98, 14, 14)], ['luce', 'M16 152Q60 176 104 160', 5]],
    beagle: [['buio', O(8, 72, 16, 13)], ['orlo', 'M16 136Q50 150 88 130', 6]], bloodhound: [['buio', O(8, 72, 16, 13)], ['orlo', 'M16 138Q50 152 88 132M112 60Q124 76 118 96', 6]], basset: [['buio', O(8, 58, 16, 13)], ['orlo', 'M14 114Q48 128 84 108', 6]],
    meticcio: [['orlo', 'M592 110Q640 84 662 140Q670 240 632 300Q580 270 592 110Z'], ['buio', O(824, 138, 15, 14)], ['buio', 'M816 202Q776 226 732 212', 5]],
    podenco: [['orlo', 'M788 16L814 64L772 72ZM914 12L898 62L868 70Z'], ['buio', O(990, 250, 15, 13)], ['luce', 'M898 262Q930 280 960 278', 5]],
    greyhound: [['orlo', 'M180 10Q222 14 240 40L270 50Q236 66 208 48Z'], ['buio', O(5, 113, 12, 11)], ['orlo', 'M18 130Q64 134 108 122', 5]], borzoi: [['orlo', 'M196 12Q246 14 262 34L292 44Q250 64 216 48Z'], ['buio', O(5, 138, 13, 12)], ['luce', 'M20 150Q70 150 116 138', 4]],
    'levriero-ispido': [['orlo', 'M214 24Q246 30 252 48L284 54Q250 78 224 62Z'], ['buio', O(8, 114, 14, 11)], ['orlo', 'M22 134Q56 142 96 130', 5]], 'levriero-grande': [['orlo', 'M216 40Q250 46 262 62L292 60Q262 94 232 80Z'], ['buio', O(10, 146, 15, 12)], ['orlo', 'M26 168Q64 178 108 164', 5]],
    westie: [['orlo', 'M212 14L238 46L206 50ZM300 18L330 28L314 54Z'], ['buio', O(22, 122, 22, 18)], ['orlo', 'M34 166Q66 186 100 168', 7]],
    // Mustelidi e tasso
    lontra: [['ombra', 'M-10 148Q40 156 84 150Q128 150 150 210Q190 300 196 380L160 400L90 300L-10 220Z'], ['medio', 'M224 92Q216 50 250 50Q280 54 272 96Q248 106 224 92Z'], ['orlo', 'M224 92Q216 50 250 50Q280 54 272 96', 7], ['buio', 'M6 78Q30 60 48 74Q54 96 34 106Q12 108 2 102Z'], ['orlo', 'M34 106Q38 126 28 140M28 140Q62 162 104 142', 6], ['orlo', 'M62 106l76 -16M62 115l80 -1M62 124l74 13', 4.5]],
    donnola: [['orlo', O(796, 32, 14, 15) + O(966, 34, 12, 15)], ['ombra', 'M838 130Q894 104 950 130L1010 150V600H840Q900 420 852 260Q824 190 838 130Z'], ['buio', 'M880 122Q894 114 908 122Q904 136 894 142Q884 136 880 122Z'], ['orlo', 'M894 142V152M874 154Q884 166 894 152Q904 166 914 154', 5], ['orlo', baffi(866, 134, -1, .9) + baffi(922, 134, 1, .7), 3.5]],
    ermellino: [['orlo', O(26, 38, 12, 11) + O(152, 26, 10, 14)], ['buio', 'M62 98Q76 90 90 98Q86 112 76 118Q66 112 62 98Z'], ['orlo', 'M76 118V127M58 128Q68 140 76 127Q84 140 94 128', 5], ['orlo', baffi(48, 110, -1, .7) + baffi(104, 110, 1, .8), 3.5], ['buio', 'M880 220H1010V330H880Q904 276 880 220Z']],
    martora: [['ombra', 'M690-10H760L782 52L700 92Q680 40 690-10ZM930 10H1010V110L916 52Z'], ['orlo', O(734, 42, 17, 22) + O(958, 48, 15, 20)], ['ombra', 'M780 240Q844 270 908 240L940 330Q930 460 852 500Q770 450 756 330Z'], ['ombra', O(845, 196, 46, 34)], ['buio', 'M826 178Q845 168 864 178Q860 196 845 204Q830 196 826 178Z'], ['orlo', 'M845 204V216M820 218Q834 234 845 216Q856 234 870 218', 6], ['orlo', baffi(800, 196, -1) + baffi(890, 196, 1), 4]],
    visone: [['ombra', 'M1010 128L978 150L930 158L900 190L870 260L920 300H1010Z'], ['medio', O(886, 54, 19, 18)], ['buio', O(996, 134, 13, 13)], ['orlo', baffi(966, 128, -1, .9), 4]],
    puzzola: [['ombra', 'M710 60H806Q826 110 800 160H710ZM846 28Q900 6 930 44Q926 92 902 122Q896 60 846 28Z'], ['orlo', 'M806 44Q850 26 882 44Q900 84 868 124Q826 130 796 100Q790 70 806 44Z'], ['orlo', O(946, 56, 17, 22)], ['buio', O(728, 98, 13, 11)], ['orlo', 'M742 116Q764 122 786 114', 5]],
    // Orsi
    orso: [['orlo', O(38, 28, 16, 18) + O(262, 26, 20, 20)], ['ombra', O(86, 200, 58, 46)], ['buio', O(82, 176, 23, 16)], ['orlo', 'M82 192V212M52 216Q68 232 82 212Q98 232 114 214', 7]],
    'orso-polare': [['buio', 'M-10 88H20Q32 104 22 120Q10 128-10 126Z'], ['orlo', 'M24 134Q70 156 112 148M218 62a19 19 0 1 1 34 8', 7]],
    'orso-saluta': [['ombra', O(246, 214, 52, 42)], ['luce', O(246, 194, 23, 16)], ['luce', 'M246 208V226M218 228Q232 244 246 226Q260 244 274 228', 6], ['medio', O(174, 90, 15, 15) + O(318, 92, 15, 15)]],
    // Cervi, antilopi, cavalli
    cerva: [['orlo', 'M334 16Q380 40 400 80Q360 86 344 60ZM572 14Q530 38 510 80Q552 88 570 56Z'], ['medio', O(457, 214, 40, 34)], ['buio', O(457, 200, 20, 14)], ['orlo', 'M457 213V228M438 230Q450 240 457 228Q464 240 476 230', 5], ['orlo', 'M400 160Q406 256 457 262Q506 256 514 170', 5]],
    cervo: [['buio', O(972, 368, 17, 14)], ['orlo', 'M958 400Q928 410 900 402M700 306Q742 304 776 330Q742 344 712 330Z', 6], ['orlo', 'M800 420l-10 60M770 440l-14 66M822 440l-4 56', 7]],
    orice: [['ombra', 'M30 296L82 248L100 262L66 322L46 336ZM100 296L128 300L112 372H64Z'], ['buio', O(8, 336, 14, 14)], ['orlo', 'M14 356Q44 364 70 356', 5], ['ombra', 'M170 540Q280 640 380 670H480Q640 660 790 610L880 560L900 640L800 660L640 700H360L160 600ZM340 700H520V800H340ZM820 700H1010V790H840Z']],
    impala: [['buio', O(8, 214, 13, 11)], ['orlo', 'M250 170Q236 190 214 190', 6], ['medio', 'M60 196Q90 180 130 180L150 200L120 214Z'], ['orlo', 'M860 250Q820 320 830 420M930 290Q900 300 880 290', 9]],
    'cavallo-passo': [['orlo', 'M868 14L880 30L884 60L866 50Z'], ['buio', O(974, 262, 9, 14)], ['orlo', 'M990 296Q958 304 930 286M842 128Q800 186 852 236', 6]],
    'cavallo-trotto': [['orlo', 'M62 14L78 28L82 56L60 54Z'], ['buio', O(42, 272, 9, 14)], ['orlo', 'M28 300Q56 296 80 304M126 122Q156 186 112 232', 6]],
    // Pachidermi, cinghiale, bufalo, oritteropo
    cinghiale: [['ombra', 'M54 326Q32 300 40 256Q52 290 80 314Z'], ['orlo', 'M170 100Q220 60 244 76Q250 130 206 164Q176 140 170 100Z'], ['buio', 'M-10 276Q14 276 22 292Q22 312-10 316Z'], ['orlo', 'M74 326Q110 330 146 316', 6]],
    rinoceronte: [['orlo', 'M800 224Q822 214 830 224Q824 286 806 312Q792 270 800 224Z'], ['buio', O(880, 528, 10, 14)], ['orlo', 'M884 586Q838 566 800 584M640 130Q590 290 660 440M260 60Q320 220 250 420', 8]],
    elefante: [['orlo', 'M160 40Q180 50 190 66M130 84Q152 88 164 98M130 130Q152 126 166 132', 7]],
    oritteropo: [['orlo', 'M70 42L108 104L96 128ZM170 24Q198 76 190 140L160 100Z'], ['buio', O(10, 412, 13, 13)], ['orlo', 'M36 426Q70 420 98 392', 6]],
    bufalo: [['ombra', 'M10 180Q30 60 140 64V90Q88 98 74 154Q130 112 196 134Q260 112 318 146Q336 100 280 88V60Q400 40 380 190Q300 150 200 176Q100 150 10 180Z'], ['medio', O(194, 312, 66, 42)], ['buio', O(168, 304, 9, 11) + O(220, 304, 9, 11)], ['orlo', 'M160 336Q194 350 228 336', 6]],
    // Lepri, roditori, insettivori
    coniglio: [['orlo', 'M160 20Q184 6 196 40L206 200L176 196Q152 100 160 20ZM230 50Q262 52 260 120L236 200L218 190Z'], ['buio', O(8, 414, 12, 11)], ['orlo', 'M16 432Q36 446 58 436', 6], ['orlo', baffi(56, 408, 1, 1.4), 4.5]],
    lepre: [['orlo', 'M96 60Q112 20 126 60L130 210L112 206ZM190 60Q214 20 224 70L190 210L172 200Z'], ['buio', 'M60-10H260V30Q216 56 200 40Q160 60 140 34Q100 56 60 34Z'], ['buio', O(8, 356, 12, 11)], ['orlo', 'M14 376Q34 390 54 380', 6], ['orlo', baffi(48, 350, 1, 1.2), 4.5]],
    'lepre-allerta': [['orlo', 'M146 60Q160 20 172 70L180 170L160 180ZM232 60Q262 40 262 90L222 190L204 170Z'], ['buio', 'M120-10H300V60Q250 78 226 58Q190 70 170 40Q140 56 120 40Z'], ['buio', O(8, 326, 13, 12)], ['orlo', 'M16 348Q36 362 58 354', 6], ['orlo', baffi(54, 322, 1, 1.2), 4.5]],
    'scoiattolo-grigio': [['ombra', 'M30 190H110Q140 230 160 330Q250 480 262 620Q250 720 300 780L180 760Q130 600 190 500L90 420V230Z'], ['orlo', O(132, 26, 10, 18) + O(196, 34, 13, 16)], ['buio', O(6, 166, 12, 10)], ['orlo', 'M14 184Q36 196 58 186', 5], ['orlo', baffi(48, 164, 1, 1), 4]],
    'scoiattolo-rosso': [['ombra', 'M800 470Q900 480 990 450L1010 500L870 520L850 560L680 620L660 760L540 790Q560 640 660 560Q760 520 800 470Z'], ['orlo', 'M786 272Q802 234 822 244Q836 262 832 290L800 300ZM896 268Q910 244 924 252L926 288L904 284Z'], ['buio', O(990, 452, 13, 12)], ['orlo', baffi(946, 430, -1, 1.1), 4.5]],
    ratto: [['orlo', 'M640 92Q660 74 690 82Q712 104 700 132Q668 142 648 124Z'], ['buio', O(930, 102, 12, 13)], ['orlo', 'M912 142Q890 158 868 152', 5], ['orlo', 'M902 116l-40 2M900 126l-36 12', 4.5]],
    topo: [['orlo', O(140, 48, 14, 28) + O(254, 48, 34, 32)], ['buio', O(7, 212, 12, 11)], ['orlo', 'M20 230Q50 238 80 228', 5], ['orlo', baffi(52, 196, 1, 1.2), 4.5]],
    topino: [['orlo', O(164, 34, 11, 20) + O(252, 48, 34, 26)], ['buio', O(7, 154, 12, 10)], ['orlo', 'M20 170Q44 180 70 174', 5], ['orlo', baffi(46, 146, 1, 1), 4.5]],
    arvicola: [['orlo', 'M184 70Q210 34 240 60Q250 96 218 112Q188 104 184 70Z'], ['buio', O(6, 284, 12, 12)], ['orlo', 'M18 306Q50 322 84 316', 6], ['orlo', baffi(48, 262, 1, 1.3), 5]],
    toporagno: [['orlo', O(778, 158, 17, 14)], ['buio', O(946, 72, 14, 14)], ['orlo', 'M912 104l-40-2M910 114l-28 12M914 122l-14 34', 4]],
    talpa: [['ombra', 'M-10 130L44 146Q58 170 44 196L-10 196Z'], ['orlo', 'M58 156l44 -10M58 168l46 4', 4.5], ['ombra', 'M196 240H300V340H196ZM520 290H640V350H520Z']],
    riccio: [['medio', 'M790 150Q838 180 860 250Q850 310 770 340L760 380L1010 350V200L880 140Z'], ['orlo', O(806, 252, 20, 25)], ['buio', O(990, 314, 16, 12)], ['orlo', 'M962 330Q930 330 900 316', 5]],
    // Scimmie
    cappuccina: [['ombra', 'M20 84Q60 50 110 60Q176 56 206 110Q214 180 180 230Q300 260 330 340Q200 330 90 300L20 230Z'], ['orlo', 'M40 60Q90-20 170-4L300 50L320 120Q250 150 212 110Q170 60 112 62Q76 58 44 86Z'], ['buio', O(76, 146, 5, 4) + O(96, 146, 5, 4)], ['orlo', 'M58 180Q88 198 124 176', 6], ['orlo', 'M182 110a20 24 0 1 1 6 44', 7]],
    orango: [['ombra', O(172, 352, 50, 60)], ['orlo', O(154, 330, 6, 6) + O(190, 330, 6, 6)], ['buio', O(154, 332, 7, 7) + O(190, 332, 7, 7)], ['luce', O(172, 380, 30, 22)], ['buio', O(166, 368, 3.5, 4) + O(178, 368, 3.5, 4)], ['buio', 'M152 384Q172 396 192 384', 5]],
    // Mare
    delfino: [['orlo', 'M982 552Q930 536 884 496', 6]], squalo: [['orlo', 'M214 226Q198 262 214 300M242 222Q226 262 242 306M270 222Q254 264 270 310M30 304Q80 304 126 280', 7], ['ombra', 'M36 306L46 322L56 306L68 320L78 302L92 314L102 294Z']], salmone: [['orlo', 'M112 126Q136 170 112 222', 7]],
    // Uccelli
    corvo: [['orlo', 'M8 92Q80 74 150 88', 6]], cornacchia: [['orlo', 'M990 122Q950 104 910 104', 6]], merlo: [['ombra', 'M924-10H1010V50L944 40Q926 20 924-10Z']], passero: [['orlo', 'M862 72L950 122L858 132Q872 104 862 72Z'], ['ombra', 'M600-10Q790-20 840 60Q800 72 770 56Q700 40 600 60ZM860 132L842 210L790 190Q800 140 858 128Z']], pettirosso: [['orlo', 'M-10 80H66L80 100L64 120H-10Z']],
    falco: [['ombra', 'M770 40Q860-30 960 0L980 50L950 62Q944 90 930 150Q906 130 906 86Q840 96 760 130Z'], ['orlo', 'M966 60L1010 90V150H980L962 104Z']], 
    avvoltoio: [['orlo', 'M856 78Q900 90 900 180H862Q870 130 850 112Z'], ['ombra', 'M640 200Q720 220 800 190L790 260Q700 290 620 262Z']], martin: [['orlo', 'M-20 440V300L220 190L262 236L250 262L-20 440Z'], ['ombra', 'M300 60Q380 0 500 10Q600 60 660 200Q560 190 500 120Q400 60 300 60ZM420 150Q500 170 520 240Q440 230 420 150Z']],
    colibri: [['orlo', 'M556 450H760V500H560Z', 0]], fagiano: [['orlo', O(958, 50, 24, 20)], ['luce', 'M880 100L970 130V160L870 134Z'], ['buio', O(962, 50, 11, 11)]], airone: [['orlo', 'M-10 34L170 34L214 64L160 92L-10 90ZM214 54Q262 30 304 72L336 128Q288 84 238 80Z']],
    // Rapaci in volo: le penne davanti dell'ala, più scure, e le remiganti.
    aquila: [['medio', 'M549 235Q651 169 712 146L853 128Q724 193 643 253Q583 277 558 292ZM478 247Q360 215 296 212L155 238Q299 260 394 292Q459 297 487 303Z'], ['orlo', 'M812 321Q811 296 813 271M775 336Q774 311 775 286M738 347Q736 322 736 297M700 354Q697 329 697 304M661 357Q658 332 657 307M622 356Q619 331 616 306M895 101L859 136M895 145L859 161M888 189L855 187M872 231L845 211M851 265L833 231M254 410Q248 386 238 362M294 412Q288 388 279 364M333 411Q327 387 319 363M371 406Q366 382 359 357M409 397Q404 372 398 348M446 384Q442 359 436 335M108 226L153 247M121 267L160 272M141 308L172 295M170 342L189 315M200 369L206 330M621 496L590 461M490 517L509 474M602 508L578 468M512 523L522 477M581 518L565 473M535 525L537 478M560 532L546 444', 6]],
    pescatore: [['medio', 'M531 142Q622 86 677 64L831 146Q674 112 595 169Q552 191 524 199ZM460 133Q385 57 338 22L168 64Q329 70 392 144Q428 176 453 190Z'], ['orlo', 'M756 271Q762 246 770 222M724 265Q730 241 738 216M693 259Q698 235 705 210M661 252Q666 228 673 203M630 244Q635 220 641 195M599 235Q603 210 608 186M568 225Q572 200 576 175M880 165L844 166M860 198L833 185M834 225L818 201M807 243L802 211M211 204Q212 178 209 153M243 206Q244 181 242 156M275 208Q276 183 275 158M307 209Q309 184 308 158M340 209Q341 184 341 158M372 207Q374 182 375 157M405 205Q407 180 408 155M117 71L151 80M127 108L157 102M146 141L168 121M168 165L181 135M510 393L496 361M421 382L441 354M495 397L487 363M434 389L450 358M479 398L478 363M449 394L459 361M463 406L471 342', 6]],
    'falco-palude': [['medio', 'M584 393Q660 293 708 242L846 172Q725 294 664 392Q626 437 599 456ZM506 413Q391 359 325 338L170 341Q334 391 434 449Q489 471 521 476Z'], ['orlo', 'M858 331Q854 303 853 274M825 355Q820 326 819 298M791 376Q787 348 785 320M757 397Q752 369 750 340M723 415Q718 388 714 359M688 433Q683 405 678 377M653 449Q647 421 642 393M883 130L854 167M892 175L859 193M889 224L857 222M875 271L849 248M235 487Q225 460 212 434M275 492Q265 465 253 439M315 495Q305 468 294 442M354 497Q345 470 334 444M393 498Q385 471 375 444M432 496Q424 469 414 443M470 494Q463 467 454 440M117 321L161 339M131 365L169 365M157 407L184 390M191 441L204 409M682 738L646 674M581 763L583 689M666 746L636 678M598 763L594 689M650 752L625 682M616 761L604 687M635 767L601 628', 6]],
    astore: [['medio', 'M526 310Q625 258 686 255L809 286Q675 325 580 372Q550 385 508 393ZM422 288Q353 200 298 172L173 151Q280 241 347 323Q369 347 405 371Z'], ['orlo', 'M664 500Q674 465 686 429M623 506Q633 471 644 435M585 502Q594 466 605 431M549 488Q558 452 568 416M866 278L809 300M844 330L796 331M812 379L778 359M773 419L754 382M732 449L731 400M219 406Q224 369 228 332M253 428Q259 391 263 354M290 440Q296 403 301 366M329 441Q336 405 341 368M125 120L168 164M123 177L167 197M133 234L173 230M153 287L184 261M178 331L199 286M453 802L444 691M289 767L342 669M425 802L427 690M314 779L358 676M397 800L409 689M341 788L375 681M366 808L411 596', 6]],
    cigno: [['orlo', 'M10 172L84 92L114 152L28 200Z'], ['buio', 'M82 98Q104 110 112 140L92 152Q82 128 70 112Z'], ['orlo', 'M330 500Q420 360 600 330Q760 310 900 324M360 540Q470 430 640 408Q780 396 890 396M420 570Q540 490 680 470Q780 456 860 460', 8]],
    poiana: [['orlo', 'M330 640L430 560M370 690L460 600M410 720L490 620', 10]], succiacapre: [['orlo', 'M1010 74L966 76L940 88L990 100ZM700 250Q640 330 420 330Q560 300 640 230ZM300 210Q240 250 90 262L96 286Q240 290 330 250Z']], libellula: [['orlo', O(480, 92, 17, 20) + O(524, 92, 17, 20)], ['orlo', 'M470 200Q300 160 60 60M530 200Q700 160 940 60M470 250Q300 270 60 260M530 250Q700 270 940 260', 6]],
    pipistrello: [['orlo', 'M470 60L462 96L480 104ZM534 50L548 100L528 104Z'], ['orlo', 'M430 200Q340 100 262 10M430 210Q300 220 150 380M440 220Q370 280 312 420M570 200Q660 100 738 10M570 210Q700 220 850 380M560 220Q630 280 688 420', 6], ['orlo', 'M486 156Q500 168 514 156', 5]],
    // Rettili
    biscia: [['ombra', 'M846 380L894 386L880 480L836 480Z']],
  };
  // Il marasso ha una riga a zig zag lungo la schiena.
  const zigzag = (P, passo, largo) => { let d = '', lato = 1; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], l = Math.hypot(c - a, e - b), n = Math.max(1, Math.round(l / passo)), u = -(e - b) / l * largo, v = (c - a) / l * largo; for (let k = 0; k < n; k++, lato = -lato) { const q = (k + .5) / n; d += `${d ? 'L' : 'M'}${f(a + (c - a) * q + u * lato)} ${f(b + (e - b) * q + v * lato)}`; } } return d; };
  MUSI.marasso = [['orlo', zigzag([[362, 70], [400, 150], [430, 240], [420, 320], [330, 356], [190, 370], [90, 420], [40, 520], [60, 640], [150, 692], [250, 660], [330, 560], [410, 455], [500, 470], [560, 570], [640, 690], [760, 732], [880, 690], [955, 590], [955, 430], [900, 320], [790, 306], [680, 340], [580, 410]], 34, 14), 13]];

  function patronus(nome) {
    const b = Object.fromEntries(RIGHE)[nome]; if (!b) return null; const { sagoma, tono, manto, luogo, altro } = b, num = k => +(altro.find(a => a.startsWith(k + '=')) || '').split('=')[1], destra = A_DESTRA.has(sagoma), verso = (b.verso === '>') === destra ? 1 : -1;
    const S = Sagome[sagoma], q = (num('alto') || 100) / 100, tocchi = altro.map(a => TOCCHI[a]).filter(Boolean), grande = tocchi.some(t => t.parti);
    const musi = (MUSI[sagoma] || []).filter(m => m[0] !== 'buio' || !tocchi.some(t => t.naso === false)), fondo = ['sotto', ...(/strisce|macchie|rosette/.test(manto) ? ['faccia'] : [])], voce = ([tono, d, s]) => ({ tono: fondo.includes(tono) ? 'luce' : tono, d, ...(s ? { s } : {}) });
    const zone = [...musi.filter(m => fondo.includes(m[0])).map(voce), ...tocchi.flatMap(t => t.zone || (t.zona ? [{ tono: t.zona === 'candido' ? 'ombra' : tono === 'c' ? 'ombra' : 'orlo', d: ZONE[sagoma] }] : [])), ...musi.filter(m => !['sotto', 'faccia'].includes(m[0])).map(voce)];
    if (tocchi.some(t => t.becco)) { const [[x1, y1, r = 13], [x2, y2]] = S.o, m = (x1 + x2) / 2, y = (y1 + y2) / 2; tocchi.push({ disegni: [{ tono: 'ombra', d: `M${m - r * .5} ${y + r * .4}Q${m} ${y - r * .3} ${m + r * .5} ${y + r * .4}L${m} ${y + r * 1.9}Z` }] }); }
    const largo = (grande ? 660 : 740) * q, alto = (grande ? (sagoma === 'occamy' ? 500 : 420) : 500) * q, k = Math.min(largo / S.w, alto / S.h), parti = tocchi.flatMap(t => t.parti || []);
    // Quanto sporgono in alto ali e corna aggiunte, e da che parte sta il muso: servono a inquadrare la scena.
    const sopra = Math.max(0, ...parti.flatMap(({ s: z, a: [m, n] = [0, 0], in: [, py], k: j = 1, giro: g = 0, specchio = 1 }) => { const Z = Sagome[z], A = g * Math.PI / 180; return [[0, 0], [Z.w, 0], [0, Z.h], [Z.w, Z.h]].map(([u, v]) => -(py + ((u - m) * specchio * Math.sin(A) + (v - n) * Math.cos(A)) * j)); })) * .9;
    const occhio = S.o?.length ? S.o.reduce((t, o) => t + o[0], 0) / S.o.length / S.w - .5 : 0, muso = Math.abs(occhio) > .08 ? Math.sign(occhio) * verso : b.verso === '>' ? 1 : -1;
    return { luogo, su: num('su') || 0, muso, vola: ['cielo', 'notte'].includes(luogo), misura: { largo: S.w * k, alto: (S.h + sopra) * k }, forma: ({ stringi: z = 1, x = 500, y = 700, piatta, ...altro_ } = {}) => {
      // La figura con dentro il suo mondo; piatta: 1 dà solo la sagoma di carta.
      const pezzi = piana({ stringi: z, x, y, alone: 0, ...altro_ }); if (piatta || !window.Spirito || typeof document === 'undefined') return pezzi;
      return Spirito.figura(pezzi, { q: [x - S.w * k * z / 2, y - S.h * k * z, S.w * k * z, S.h * k * z], luogo, tono, seme: num('seme') || nome.length });
    } };
    function piana({ stringi, ...altro_ }) { return Forbici.bestia(sagoma, { largo: largo * stringi, alto: alto * stringi, verso, toni: TONI[tono], manto: manto || undefined, seme: num('seme') || 5, parti, zone, disegni: tocchi.flatMap(t => t.disegni || []), occhi: !tocchi.some(t => t.occhi === false), ...altro_ }); }
  }
  window.Bestiario = { patronus, NOMI: RIGHE.map(([n]) => n) };
})();
