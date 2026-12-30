// Il bestiario: per ognuno dei 142 patronus la sagoma, il manto e il luogo in cui appare. I contorni stanno in comune/sagome.js, i volti e i disegni del manto in patronus/src/volti.js.
// Riga: nome inglese | sagoma | verso (> destra, < sinistra) | tono | manto | luogo | altro (misure in percento, seme).
(function () {
  const { ARGENTO, ARGENTO_SCURO, ARGENTO_CANDIDO, ARGENTO_GRIGIO, ARGENTO_PEZZATO } = Forbici, TONI = { b: ARGENTO_PEZZATO, a: ARGENTO, s: ARGENTO_SCURO, c: ARGENTO_CANDIDO, g: ARGENTO_GRIGIO };
  // Le sagome guardano a sinistra, tranne queste.
  const A_DESTRA = new Set('gatto-siede tigre-destra leopardo-destra leone leonessa volpe lupo cervo cavallo-passo chow meticcio podenco falco sparviero merlo gazza colibri fagiano avvoltoio passero cornacchia delfino scoiattolo-rosso donnola martora riccio ratto toporagno pitone biscia serpente-esse tasso rinoceronte erumpent visone succiacapre'.split(' '));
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
Lion|leone|<|a||savana
Lioness|leonessa|<|c||savana
Calico Cat|gatto-foresta|<|b|pezze|tetti|seme=8
Sphynx Cat|sphynx|<|c||tetti
Bassett Hound|basset|<|c|sella|bosco
Deerhound|levriero-ispido|<|g||monti
Husky|husky|<|a||neve
Chow Dog|chow|<|a||monti
Newfoundland|terranova|<|s||mare
Borzoi|borzoi|<|c|pezze|neve|seme=17
West Highland Terrier|westie|<|c||monti
Irish Wolfhound|levriero-grande|<|a||monti
Mastiff|mastino|<|a||colline
Bloodhound|bloodhound|<|g|sella|bosco
Ibizan Hound|podenco|>|c|pezze|colline|seme=4
St. Bernard|sanbernardo|<|b|sella|neve
Fox|volpe|<|g||bosco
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
Dun Mare|cavallo-passo|<|a||colline|scure
Dun Stallion|cavallo-trotto|<|a||colline|scure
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
Black Swan|cigno-nero|<|s||lago
Swift|rondone|>|a||cielo
Eagle Owl|gufo|<|a|piume|bosco
Scops Owl|assiolo|<|g|piume|bosco|alto=70
Robin|pettirosso|<|a||neve|alto=74
Brown Owl|allocco|<|a|piume|bosco
Little Owl|civetta|<|g|piume|colline|alto=78
Osprey|pescatore|<|b||mare|su=170
Marsh Harrier|falco-palude|>|g||canne|su=110
Nightjar|succiacapre|<|g|macchie|notte
Falcon|falco|<|a|piume|monti
Blackbird|merlo|<|s||bosco|alto=80
Great Grey Owl|allocco-grigio|>|g|piume|neve
Bat|pipistrello|<|s||notte
Sparrowhawk|sparviero|>|a||bosco|alto=84
White Swan|cigno|<|c||lago
Hummingbird|colibri|>|c||cielo|alto=86
Pheasant|fagiano|<|a|macchie|canne
Goshawk|astore|<|g||bosco|su=90
Eagle|aquila|<|a||monti|su=130
Raven|corvo|<|s||monti
Snowy Owl|civetta-nevi|<|c|macchie|neve
Vulture|avvoltoio|>|g||savana
Albatross|albatro|<|c||mare|alto=84
Buzzard|poiana|<|g||cielo
Kingfisher|martin|<|a||lago
Swallow|rondine|<|b||cielo|alto=92
Dragonfly|libellula|<|c||lago
Sparrow|passero|>|a||tetti|alto=78
Crow|cornacchia|<|s||tetti
Magpie|gazza|<|s||bosco|alto=88
Heron|airone|<|g||lago
Peacock|pavone|<|a||colline|pavone
Dolphin|delfino|>|a||mare
Otter|lontra|<|g||lago
Shark|squalo|<|g||fondale
Seal|foca|<|g|macchie|mare
Salmon|salmone|<|a|macchie|fondale
Orca|orca|<|s||fondale
Red Squirrel|scoiattolo-rosso|>|a||bosco
Weasel|donnola|<|g||colline
Mole|talpa|<|s||tana
Stoat|ermellino|<|c||neve
Pine Marten|martora|<|g||bosco
Wild Rabbit|coniglio|<|a||colline
Rat|ratto|<|g||tetti
Grey Squirrel|scoiattolo-grigio|<|g||bosco
Brown Hare|lepre|<|a||colline
Hedgehog|riccio|>|a||bosco
Shrew|toporagno|<|g||bosco
Capuchin Monkey|cappuccina|<|g||giungla
Field Mouse|topo|<|a||canne
Mink|visone|<|s||lago
Polecat|puzzola|>|g||bosco
Vole|arvicola|<|a||canne
Mountain Hare|lepre-allerta|<|c||neve
Wood Mouse|topino|<|g||bosco
Adder|marasso|<|a||colline
Python|pitone|>|a||giungla
Rattlesnake|sonagli|<|a||colline|sonaglio,alto=86
Grass Snake|biscia|<|c|squame|canne
Black Mamba|serpente-esse|>|s||savana
King Cobra|cobra|<|a||giungla
Wild Boar|cinghiale|<|g||bosco
Badger|tasso|<|c||bosco
Black Bear|orso-nero|<|s||bosco|alto=112
Rhinoceros|rinoceronte|>|g||savana
Elephant|elefante|<|g||savana
Polar Bear|orso-polare|<|c||neve
Brown Bear|orso|<|g||bosco
Aardvark|oritteropo|<|a||savana
Buffalo|bufalo|<|s||savana
Orangutan|orango|<|a||giungla
Thestral|thestral|<|s||bosco|thestral
Hippogriff|ippogrifo|<|g||monti|ippogrifo
Unicorn|cavallo-trotto|<|c||bosco|unicorno,alto=84
Erumpent|erumpent|<|s||savana
Granian Winged Horse|cavallo-trotto|<|g|pomelli|cielo|alato
Abraxan Winged Horse|cavallo-passo|>|c||cielo|alato2,alto=84
Occamy|occamy|<|a|squame|giungla|occamy
Runespoor|runespoor|<|a||savana
Fire-dwelling Salamander|salamandra|<|c|macchie|fuoco
Dragon|drago|<|a|squame|monti|drago`.trim().split('\n').map(r => { const [nome, sagoma, verso, tono, manto, luogo, altro = ''] = r.split('|'); return [nome, { sagoma, verso, tono, manto, luogo, altro: altro.split(',').filter(Boolean) }]; });

  // Due ali attaccate alla spalla: quella lontana sta dietro, un po' più aperta.
  const paio = (s, a, su, k, giro, apri) => [{ s, a, in: [su[0] + 50, su[1] + 6], k: k * .94, giro: giro + apri, dietro: true }, { s, a, in: su, k, giro }];
  const ali = (su, k, giro = 0, apri = 26) => paio('ala-piume', [150, 960], su, k, giro, apri), pelle = (su, k, giro = 0, apri = -24) => paio('ala-pelle', [140, 810], su, k, giro, apri);
  // Zone del corpo: criniera, coda, zampe e muso, dentro la sagoma.
  const ZONE = {
    'cavallo-trotto': 'M900 180L1010 300V620H930Q960 420 880 230ZM150 520H900V720H150Z', 'cavallo-passo': 'M-20 60Q60 40 80 100Q50 280 70 560H-20ZM80 380H900V600H80Z',
    'gatto-passo': 'M-20-20H60L50 60L-20 80ZM130-20H220V60H150ZM78 82Q140 92 146 160Q138 236 78 262Q16 236 8 160Q14 92 78 82ZM90 660H760V860H90ZM780 560H1020V740H760Z', 'gatto-foresta': 'M-20-20H60L50 70L-20 60ZM170 10H250V130H200ZM102 104Q172 116 178 190Q168 270 102 298Q32 270 24 190Q30 116 102 104ZM150 800H800V1000H150ZM800 560H1020V1000H820Z',
  };
  const O = Forbici.ovale;
  // Particolari disegnati sopra (o dietro) la sagoma, nelle sue misure.
  const TOCCHI = {
    scure: { zona: 'ombra' }, chiare: { zona: 'candido' },
    tartaruga: { zone: [{ tono: 'orlo', d: 'M380-10H470L450 120Q400 200 330 180ZM60 420Q200 380 220 520Q200 640 60 620ZM300 300Q420 280 400 420Q330 470 280 400ZM520 40H640V130Q560 130 520 40Z' }, { tono: 'luce', d: 'M200 260Q300 250 280 340Q210 360 200 260ZM400 520Q480 520 470 640Q400 660 400 520Z' }] },
    unicorno: { disegni: [{ tono: 'chiaro', d: 'M42 52L-64-190L84 30Z' }, { tono: 'orlo', s: 7, d: 'M22 6l36-16M2-40l32-16M-18-86l24-12M-38-130l16-8' }] },
    alato: { parti: ali([370, 250], .72, 8) }, alato2: { parti: ali([600, 190], .8, 8).map(p => ({ ...p, in: [1200 - p.in[0], p.in[1]], specchio: -1, giro: -p.giro })) },
    ippogrifo: { parti: ali([370, 260], .8, 8) }, thestral: { parti: pelle([380, 230], .78, -6) }, occamy: { parti: ali([380, 500], .74, 14) }, drago: { parti: pelle([430, 500], .8, 6, -26) },
    sonaglio: { disegni: [{ tono: 'orlo', d: [[14, 236, 17], [-6, 252, 20], [-28, 270, 22], [-51, 289, 20], [-70, 305, 15]].map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`).join('') }, { tono: 'luce', s: 5, d: 'M-6 238q10 10 4 28M-28 254q12 12 6 32M-50 273q12 12 6 32' }] },
    // Collo e petto davanti alla ruota, con il ciuffo.
    pavone: { disegni: [{ tono: 'blu', d: 'M500 112C522 112 534 128 533 150C532 178 526 196 530 232C536 290 566 330 578 392C590 470 560 566 500 566S410 470 422 392C434 330 464 290 470 232C474 196 468 178 467 150C466 128 478 112 500 112Z' }, { tono: 'orlo', s: 6, d: 'M500 114V64M490 116L474 70M510 116L526 70M481 122L450 84M519 122L550 84' }, { tono: 'blu', d: O(500, 58, 9, 11) + O(471, 64, 9, 11) + O(529, 64, 9, 11) + O(445, 80, 9, 11) + O(555, 80, 9, 11) }, { tono: 'luce', d: 'M489 166H511L500 192Z' }, { tono: 'orlo', s: 6, d: 'M450 330q50 34 100 0M438 390q62 40 124 0M440 450q60 40 120 0M452 506q48 34 96 0' }] },
  };

  // La sagoma come serve qui: il contorno liscio, con la testa se è disegnata a parte. Una spezzata diventa curva e tiene gli spigoli veri (orecchie, dita, penne); un tratto che ha già le sue curve resta com'è.
  const { f1 } = Forbici, pronte = {};
  function liscio(P) {
    P = P.filter(([x, y], i) => { const [a, b] = P[(i + 1) % P.length]; return Math.hypot(x - a, y - b) > 1.5; }); const n = P.length, mezzo = i => { const [a, b] = P[i % n], [c, d] = P[(i + 1) % n]; return `${f1((a + c) / 2)} ${f1((b + d) / 2)}`; };
    return P.reduce((d, [x, y], i) => { const [a, b] = P[(i + n - 1) % n], [c, e] = P[(i + 1) % n], g = Math.abs(Math.atan2(e - y, c - x) - Math.atan2(y - b, x - a)) * 180 / Math.PI; return d + (Math.min(g, 360 - g) > 52 ? `L${x} ${y}L` : `Q${x} ${y} `) + mezzo(i); }, 'M' + mezzo(n - 1)) + 'Z';
  }
  const curvo = d => d.match(/M[^M]+/g).map(s => { if (/[cqst]/i.test(s)) return s; let x = 0, y = 0; const P = []; for (const [, c, r] of s.matchAll(/([MLlhv])([^a-zA-Z]+)/g)) { const n = r.match(/-?\d+/g).map(Number); for (let i = 0; i < n.length; i += /[hv]/.test(c) ? 1 : 2) { if (c === 'h') x += n[i]; else if (c === 'v') y += n[i]; else [x, y] = c === 'l' ? [x + n[i], y + n[i + 1]] : [n[i], n[i + 1]]; P.push([x, y]); } } return liscio(P); }).join('');
  const sagomaDi = nome => pronte[nome] ||= (() => { const V = Volti[nome], S = Sagome[V.da || nome]; return { ...V, w: S.w, h: S.h, o: S.o, p: S.p, d: (V.crudo ? S.d : curvo(V.corpo || S.d)) + (V.testa || '') }; })();

  function patronus(nome) {
    const b = Object.fromEntries(RIGHE)[nome]; if (!b) return null; const { sagoma, tono, manto, luogo, altro } = b, num = k => +(altro.find(a => a.startsWith(k + '=')) || '').split('=')[1], destra = A_DESTRA.has(sagoma), verso = (b.verso === '>') === destra ? 1 : -1;
    const S = sagomaDi(sagoma), q = (num('alto') || 100) / 100, tocchi = altro.map(a => TOCCHI[a]).filter(Boolean), grande = tocchi.some(t => t.parti); if (S.lingua) tocchi.push({ disegni: [{ tono: 'orlo', s: 8, d: S.lingua }] });
    const zone = [...tocchi.flatMap(t => t.zone || (t.zona ? [{ tono: t.zona === 'candido' || tono === 'c' ? 'ombra' : 'orlo', d: ZONE[sagoma] }] : [])), ...(S.ali || []).map(([tono, d, s]) => ({ tono, d, s }))];
    const largo = (grande ? 660 : 740) * q, alto = (grande ? (sagoma === 'occamy' ? 500 : 420) : 500) * q, k = Math.min(largo / S.w, alto / S.h), parti = tocchi.flatMap(t => t.parti || []);
    // Quanto sporgono in alto ali e corna aggiunte, e da che parte sta il muso: servono a inquadrare la scena.
    const sopra = Math.max(0, ...parti.flatMap(({ s: z, a: [m, n] = [0, 0], in: [, py], k: j = 1, giro: g = 0, specchio = 1 }) => { const Z = Sagome[z], A = g * Math.PI / 180; return [[0, 0], [Z.w, 0], [0, Z.h], [Z.w, Z.h]].map(([u, v]) => -(py + ((u - m) * specchio * Math.sin(A) + (v - n) * Math.cos(A)) * j)); })) * .9;
    const occhio = S.o?.length ? S.o.reduce((t, o) => t + o[0], 0) / S.o.length / S.w - .5 : 0, muso = Math.abs(occhio) > .08 ? Math.sign(occhio) * verso : b.verso === '>' ? 1 : -1;
    return { luogo, su: num('su') || 0, muso, vola: ['cielo', 'notte'].includes(luogo), misura: { largo: S.w * k, alto: (S.h + sopra) * k }, forma: ({ stringi: z = 1, x = 500, y = 700, piatta, ...altro_ } = {}) => {
      // La figura con dentro il suo mondo; piatta: 1 dà solo la sagoma di carta.
      const pezzi = piana({ stringi: z, x, y, alone: 0, ...altro_ }); if (piatta || !window.Spirito || typeof document === 'undefined') return pezzi;
      return Spirito.figura(pezzi, { q: [x - S.w * k * z / 2, y - S.h * k * z, S.w * k * z, S.h * k * z], luogo, tono, seme: num('seme') || nome.length, volto: S, tocco: [...altro, manto] });
    } };
    function piana({ stringi, ...altro_ }) { return Forbici.bestia(S, { largo: largo * stringi, alto: alto * stringi, verso, toni: TONI[tono], manto: manto !== 'strisce' && manto, seme: num('seme') || 5, parti, zone, disegni: tocchi.flatMap(t => t.disegni || []), ...altro_ }); }
  }
  window.Bestiario = { patronus, NOMI: RIGHE.map(([n]) => n) };
})();
