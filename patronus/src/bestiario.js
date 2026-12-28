// Il bestiario: per ognuno dei 142 patronus la sagoma, il manto e il luogo in cui appare. Le sagome stanno in comune/sagome.js.
// Riga: nome inglese | sagoma | verso (> destra, < sinistra) | tono | manto | luogo | altro (misure in percento, seme).
(function () {
  const { ARGENTO, ARGENTO_SCURO, ARGENTO_CANDIDO, ARGENTO_GRIGIO, ARGENTO_PEZZATO } = Forbici, TONI = { b: ARGENTO_PEZZATO, a: ARGENTO, s: ARGENTO_SCURO, c: ARGENTO_CANDIDO, g: ARGENTO_GRIGIO };
  // Le sagome guardano a sinistra, tranne queste.
  const A_DESTRA = new Set('gatto-siede tigre-destra leopardo-destra leone leonessa volpe lupo cervo cavallo-passo chow pastore-lungo meticcio podenco cigno-volo cigno-nuota barbagianni falco merlo colibri fagiano avvoltoio passero cornacchia delfino scoiattolo-rosso donnola martora riccio ratto toporagno pitone biscia serpente-esse tasso rinoceronte visone'.split(' '));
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
Irish Wolfhound|levriero-grande|>|a||monti
Mastiff|mastino|<|a||colline
Bloodhound|bloodhound|<|g|sella|bosco
Ibizan Hound|podenco|>|c|pezze|colline|seme=4
St. Bernard|sanbernardo|<|b|sella|neve|botticella
Fox|volpe|<|a||bosco|coda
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
Black Swan|cigno-nuota|<|s||lago
Swift|rondone|>|a||cielo
Eagle Owl|gufo|<|a|piume|bosco|becco
Scops Owl|assiolo|<|g|piume|bosco|alto=70,becco
Robin|pettirosso|<|a||neve|petto,alto=74
Brown Owl|allocco|<|a|piume|bosco|becco
Little Owl|civetta|<|g|piume|colline|alto=78,becco
Osprey|pescatore|<|a||mare
Marsh Harrier|falco-palude|<|g||canne
Nightjar|succiacapre|>|g|macchie|notte
Falcon|falco|<|a|piume|monti
Blackbird|merlo|<|s||bosco|alto=80
Great Grey Owl|allocco|>|g|piume|neve|dischi,becco
Bat|pipistrello|<|s||notte
Sparrowhawk|sparviere|>|a||bosco
White Swan|cigno-nuota|<|c||lago
Hummingbird|colibri|>|c||cielo|alto=86
Pheasant|fagiano|<|a|macchie|canne
Goshawk|astore|<|a||bosco
Eagle|aquila|<|a||monti
Raven|corvo|<|s||monti
Snowy Owl|civetta-nevi|<|c|macchie|neve|becco
Vulture|avvoltoio|>|g||savana
Albatross|albatro|<|c||mare|alto=84
Buzzard|poiana|<|g||cielo
Kingfisher|martin|<|a||lago
Swallow|rondine|<|a||cielo
Dragonfly|libellula|<|c||lago
Sparrow|passero|>|a||tetti|alto=78
Crow|cornacchia|<|s||tetti
Magpie|gazza|<|s||bosco|gazza
Heron|airone|<|g||lago
Peacock|pavone|<|a||colline
Dolphin|delfino|>|a||mare
Otter|lontra|<|a||lago
Shark|squalo|<|g||fondale
Seal|foca|<|g|macchie|mare
Salmon|salmone|<|a|macchie|fondale
Orca|orca|<|s||fondale|orca
Red Squirrel|scoiattolo-rosso|>|a||bosco
Weasel|donnola|<|a||colline
Mole|talpa|<|s||tana
Stoat|ermellino|<|c||neve
Pine Marten|martora|>|a||bosco
Wild Rabbit|coniglio|<|a||colline
Rat|ratto|<|g||tetti
Grey Squirrel|scoiattolo-grigio|<|g||bosco
Brown Hare|lepre|<|a||colline
Hedgehog|riccio|>|a||bosco|spine
Shrew|toporagno|<|g||bosco
Capuchin Monkey|cappuccina|<|a||giungla
Field Mouse|topo|<|a||canne
Mink|visone|<|s||lago
Polecat|puzzola|>|g||bosco
Vole|arvicola|<|a||canne
Mountain Hare|lepre-allerta|<|c||neve
Wood Mouse|topino|<|g||bosco
Adder|marasso|<|a|squame|colline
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
Brown Bear|orso|<|a||bosco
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
    'gatto-passo': 'M-20-20H60L50 60L-20 80ZM130-20H220V60H150ZM-20 110Q70 90 90 170Q90 250 20 250H-20ZM90 660H760V860H90ZM780 560H1020V740H760Z', 'gatto-foresta': 'M-20-20H60L50 70L-20 60ZM170 10H250V130H200ZM10 150Q70 140 90 200Q90 290 60 290H10ZM150 800H800V1000H150ZM800 560H1020V1000H820Z',
  };
  // Particolari disegnati sopra (o dietro) la sagoma, nelle sue misure.
  const TOCCHI = {
    scure: { zona: 'ombra' }, chiare: { zona: 'candido' }, riga: { disegni: [] },
    muso: { zone: [{ tono: 'luce', d: 'M500 90q50-60 70 40l60 40l-20 70h-140q-10-70 30-150z' }] }, tartaruga: { zone: [{ tono: 'orlo', d: 'M380-10H470L450 120Q400 200 330 180ZM60 420Q200 380 220 520Q200 640 60 620ZM300 300Q420 280 400 420Q330 470 280 400ZM520 40H640V130Q560 130 520 40Z' }, { tono: 'luce', d: 'M200 260Q300 250 280 340Q210 360 200 260ZM400 520Q480 520 470 640Q400 660 400 520Z' }] },
    gazza: { zone: [{ tono: 'orlo', d: 'M60 90Q260 110 330 210Q200 260 70 220ZM940 90Q740 110 670 210Q800 260 930 220ZM430 300Q500 270 570 300Q580 400 500 420Q420 400 430 300Z' }] }, orecchio: { disegni: [{ tono: 'orlo', s: 13, d: 'M330 110Q470 90 500 200Q500 330 410 380Q330 330 320 230' }, { tono: 'buio', d: 'M268 176a15 15 0 1 0 30 0a15 15 0 1 0-30 0z' }] }, becco: { becco: true },
    botticella: { disegni: [{ tono: 'buio', d: 'M60 330l150-20l10 26l-150 22z' }, { tono: 'orlo', d: 'M78 330q-14 44 0 88q60 16 116 0q14-44 0-88q-58-16-116 0z' }, { tono: 'luce', d: 'M88 336q-12 38 0 76q48 12 96 0q12-38 0-76q-48-12-96 0z' }, { tono: 'orlo', d: 'M104 334q-9 40 0 80l12 2q-8-42 0-84zM156 332q9 42 0 84l12-2q8-40 0-80z' }] },
    petto: { disegni: [{ tono: 'orlo', d: 'M96 120Q190 100 230 190Q290 330 250 470Q230 560 150 520Q76 430 78 300Q74 200 96 120Z' }] },
    dischi: { disegni: [{ tono: 'luce', s: 12, d: 'M20 135a55 58 0 1 0 110 0a55 58 0 1 0-110 0M170 125a55 58 0 1 0 110 0a55 58 0 1 0-110 0M44 135a31 34 0 1 0 62 0a31 34 0 1 0-62 0M194 125a31 34 0 1 0 62 0a31 34 0 1 0-62 0' }, ] },
    orca: { disegni: [{ tono: 'orlo', d: 'M70 366q46-26 84 0q-30 26-84 0zM20 452Q130 500 300 494Q440 488 520 470Q560 440 470 452Q330 470 220 440Q110 430 20 452ZM560 420q60-20 120-4q-50 30-120 4z' }] },
    tasso: { disegni: [{ tono: 'buio', dietro: true, d: 'M869 29l-3 5 30 17 18 29 6 17 9 69 14 34 0 19-10 13-23 7-5 5-4-2-1-3 8-17-4-18-12-29-28-50-12-15-34-27-24-13-12-5-17 0-9 2-12 6-18 14-15 16-5 10 3 11 19 23 31-3 51 12 28 28 50 61 36 29 14-3 6-13 16-11 14 0 23 6 0-12-15-42 3-42-7-39-6-15-10-13-50-44-18-12-15-4z' }, { tono: 'luce', d: 'M903 118a9 9 0 1 0 18 0a9 9 0 1 0-18 0z' }] }, spine: { disegni: [{ tono: 'orlo', s: 7, d: Array.from({ length: 46 }, (_, i) => { const x = 110 + (i * 137) % 640, y = 60 + (i * 89) % 260; return `M${x} ${y + 40}l${-22 - i % 3 * 5}-34`; }).join('') }] },
    cappuccio: { disegni: [{ tono: 'luce', s: 9, d: 'M452 92q18 60 40 118M470 86q22 60 46 128M436 120q14 50 34 92' }] },
    criniera: { disegni: [{ tono: 'orlo', s: 10, d: 'M820 60q-60 60-70 150M870 50q-50 80-50 190M910 120q-40 90-60 200M780 90q-70 60-90 130M940 230q-30 90-60 180' }] },
    maschera: { disegni: [{ tono: 'orlo', d: 'M10 60L60 20L110 80L170 60L214 20L250 90L270 200L226 250L200 160L150 120L104 150L70 130L40 170L8 200Z' }] },
    unicorno: { disegni: [{ tono: 'chiaro', d: 'M42 52L-64-190L84 30Z' }, { tono: 'orlo', s: 7, d: 'M22 6l36-16M2-40l32-16M-18-86l24-12M-38-130l16-8' }] },
    alato: { parti: ali([370, 250], .72, 8) }, alato2: { parti: ali([600, 190], .8, 8).map(p => ({ ...p, in: [1200 - p.in[0], p.in[1]], specchio: -1, giro: -p.giro })) },
    ippogrifo: { parti: ali([370, 260], .8, 8), disegni: [{ tono: 'chiaro', d: 'M150-30C80-60 10-30-12 40C-60 60-100 110-92 190C-70 160-40 150-10 156C10 190 50 210 90 200C120 260 130 330 190 380C260 420 380 330 420 220C420 120 330 60 270 20C240-10 200-24 150-30Z' }, { tono: 'ombra', d: 'M22 10C-60 20-132 84-122 204C-98 168-52 158 8 160C24 116 30 60 22 10Z' }, { tono: 'orlo', s: 8, d: 'M-104 150Q-50 118 8 116M22 38L96 44' }, { tono: 'chiaro', d: 'M150-28L262-88L222-12L330-40L262 40Z' }, { tono: 'orlo', s: 9, d: 'M150 120q14 26 34 0M200 150q14 26 34 0M170 200q14 26 34 0M230 90q14 26 34 0M250 210q14 26 34 0M210 270q14 26 34 0M290 150q14 26 34 0M130 60q12 22 30 0' }, { tono: 'buio', d: 'M40 62a17 17 0 1 0 34 0a17 17 0 1 0-34 0z' }], occhi: false },
    sonaglio: { disegni: [{ tono: 'orlo', d: [[14, 236, 17], [-6, 252, 20], [-28, 270, 22], [-51, 289, 20], [-70, 305, 15]].map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`).join('') }, { tono: 'luce', s: 5, d: 'M-6 238q10 10 4 28M-28 254q12 12 6 32M-50 273q12 12 6 32' }] },
    thestral: { parti: pelle([380, 230], .78, -6), disegni: [{ tono: 'orlo', s: 9, d: 'M430 200q-26 70 6 150M480 190q-26 80 4 170M530 190q-24 80 4 166M580 190q-20 70 4 150M300 110q60 40 120 60q180 20 330-20' }, { tono: 'occhio', d: 'M60 140a19 19 0 1 0 38 0a19 19 0 1 0-38 0z' }], occhi: false },
    erumpent: { disegni: [{ tono: 'orlo', d: 'M872 452Q1000 330 1000 20Q1060 340 968 540Z' }, { tono: 'orlo', s: 12, d: 'M40 220q-90 60-60 200M-20 420q-40 40-20 90M-20 420q20 50 10 100' }] },
    occamy: { parti: ali([380, 500], .74, 14) }, drago: { parti: pelle([430, 500], .8, 6, -26) },
    lingue: { disegni: [{ tono: 'orlo', s: 9, d: 'M18 128h-54l-22-14M-36 128l-20 16M300 66h-50l-20-14M250 66l-20 16M905 152h50l22-14M955 152l20 16' }] },
  };

  function patronus(nome) {
    const b = Object.fromEntries(RIGHE)[nome]; if (!b) return null; const { sagoma, tono, manto, luogo, altro } = b, num = k => +(altro.find(a => a.startsWith(k + '=')) || '').split('=')[1], destra = A_DESTRA.has(sagoma), verso = (b.verso === '>') === destra ? 1 : -1;
    const S = Sagome[sagoma], q = (num('alto') || 100) / 100, tocchi = altro.map(a => TOCCHI[a]).filter(Boolean), grande = tocchi.some(t => t.parti);
    const zone = tocchi.flatMap(t => t.zone || (t.zona ? [{ tono: t.zona === 'candido' ? 'ombra' : tono === 'c' ? 'ombra' : 'orlo', d: ZONE[sagoma] }] : []));
    if (tocchi.some(t => t.becco)) { const [[x1, y1, r = 13], [x2, y2]] = S.o, m = (x1 + x2) / 2, y = (y1 + y2) / 2; tocchi.push({ disegni: [{ tono: 'ombra', d: `M${m - r * .5} ${y + r * .4}Q${m} ${y - r * .3} ${m + r * .5} ${y + r * .4}L${m} ${y + r * 1.9}Z` }] }); }
    return { luogo, vola: ['cielo', 'notte'].includes(luogo), forma: (altro_ = {}) => Forbici.bestia(sagoma, { largo: (grande ? 660 : 740) * q, alto: (grande ? (sagoma === 'occamy' ? 500 : 420) : 500) * q, verso, toni: TONI[tono], manto: manto || undefined, seme: num('seme') || 5, parti: tocchi.flatMap(t => t.parti || []), zone, disegni: tocchi.flatMap(t => t.disegni || []), occhi: !tocchi.some(t => t.occhi === false), ...altro_ }), misura: S };
  }
  window.Bestiario = { patronus, NOMI: RIGHE.map(([n]) => n) };
})();
