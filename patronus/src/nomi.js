// I 142 patronus: nome inglese dei dati, nome italiano, indole (la frase che li accompagna) e, dove esiste già, la sagoma.
(function (radice) {
  const ELENCO = {
    gatto: 'Nebelung Cat=Gatto Nebelung=gatto|Black and White Cat=Gatto bianco e nero=gatto|Tonkinese Cat=Gatto Tonkinese=gatto|Siberian Cat=Gatto siberiano=gatto|Lynx=Lince|Manx Cat=Gatto dell’isola di Man=gatto|Tortoiseshell Cat=Gatto squama di tartaruga=gatto|Ocicat=Gatto Ocicat=gatto|Ginger Cat=Gatto rosso=gatto|Wildcat=Gatto selvatico=gatto|Cheetah=Ghepardo|Tiger=Tigre|Tigress=Tigre femmina|Ragdoll Cat=Gatto Ragdoll=gatto|Russian Blue Cat=Gatto blu di Russia=gatto|Leopard=Leopardo|Leopardess=Leopardo femmina|Lion=Leone=leone|Lioness=Leonessa|Calico Cat=Gatto calico=gatto|Sphynx Cat=Gatto Sphynx=gatto',
    cane: 'Bassett Hound=Basset hound|Deerhound=Levriero scozzese|Husky=Husky|Chow Dog=Chow chow|Newfoundland=Terranova|Borzoi=Borzoi|West Highland Terrier=West Highland terrier|Irish Wolfhound=Levriero irlandese|Mastiff=Mastino|Bloodhound=Bloodhound|Ibizan Hound=Podenco di Ibiza|St. Bernard=San Bernardo|Fox=Volpe|Rottweiler=Rottweiler|Wolf=Lupo=lupo|Mongrel Dog=Cane meticcio|Beagle=Beagle|Hyena=Iena|Fox Terrier=Fox terrier|Greyhound=Greyhound',
    zoccoli: 'Dapple Grey Mare=Cavalla grigia pomellata|Dapple Grey Stallion=Stallone grigio pomellato|White Mare=Cavalla bianca|White Stallion=Stallone bianco|Doe=Cerva|Stag=Cervo|Dun Mare=Cavalla falba|Dun Stallion=Stallone falbo|Piebald Mare=Cavalla pezzata|Piebald Stallion=Stallone pezzato|Bay Mare=Cavalla baia|Bay Stallion=Stallone baio|Chestnut Mare=Cavalla saura|Chestnut Stallion=Stallone sauro|Oryx=Orice|Impala=Impala|Black Mare=Cavalla nera|Black Stallion=Stallone nero',
    ali: 'Black Swan=Cigno nero|Swift=Rondone|Eagle Owl=Gufo reale=gufo|Scops Owl=Assiolo=gufo|Robin=Pettirosso|Brown Owl=Allocco=gufo|Little Owl=Civetta=gufo|Osprey=Falco pescatore=aquila|Marsh Harrier=Falco di palude=aquila|Nightjar=Succiacapre|Falcon=Falco=aquila|Blackbird=Merlo|Great Grey Owl=Allocco di Lapponia=gufo|Bat=Pipistrello=pipistrello|Sparrowhawk=Sparviere=aquila|White Swan=Cigno bianco|Hummingbird=Colibrì|Pheasant=Fagiano|Goshawk=Astore=aquila|Eagle=Aquila=aquila|Raven=Corvo imperiale|Snowy Owl=Civetta delle nevi=gufo|Vulture=Avvoltoio=aquila|Albatross=Albatro|Buzzard=Poiana=aquila|Kingfisher=Martin pescatore|Swallow=Rondine|Dragonfly=Libellula|Sparrow=Passero|Crow=Cornacchia|Magpie=Gazza|Heron=Airone|Peacock=Pavone',
    acqua: 'Dolphin=Delfino|Otter=Lontra|Shark=Squalo|Seal=Foca|Salmon=Salmone|Orca=Orca',
    piccolo: 'Red Squirrel=Scoiattolo rosso|Weasel=Donnola|Mole=Talpa|Stoat=Ermellino|Pine Marten=Martora|Wild Rabbit=Coniglio selvatico|Rat=Ratto|Grey Squirrel=Scoiattolo grigio|Brown Hare=Lepre bruna|Hedgehog=Riccio|Shrew=Toporagno|Capuchin Monkey=Scimmia cappuccina|Field Mouse=Topo campagnolo|Mink=Visone|Polecat=Puzzola|Vole=Arvicola|Mountain Hare=Lepre variabile|Wood Mouse=Topo selvatico',
    spire: 'Adder=Marasso=serpe|Python=Pitone=serpe|Rattlesnake=Serpente a sonagli=serpe|Grass Snake=Biscia dal collare=serpe|Black Mamba=Mamba nero=serpe|King Cobra=Cobra reale=serpe',
    forza: 'Wild Boar=Cinghiale|Badger=Tasso|Black Bear=Orso nero|Rhinoceros=Rinoceronte|Elephant=Elefante|Polar Bear=Orso polare|Brown Bear=Orso bruno|Aardvark=Oritteropo|Buffalo=Bufalo|Orangutan=Orango',
    magia: 'Thestral=Thestral|Hippogriff=Ippogrifo|Unicorn=Unicorno|Erumpent=Erumpent|Granian Winged Horse=Cavallo alato Granian|Abraxan Winged Horse=Cavallo alato Abraxan|Occamy=Occamy|Runespoor=Runespoor|Fire-dwelling Salamander=Salamandra di fuoco|Dragon=Drago',
  };
  const FRASI = {
    gatto: { it: 'Arriva in silenzio e ti si siede accanto. Quando serve, è già in piedi.', en: 'It comes without a sound and sits beside you. When it matters, it is already on its feet.' },
    cane: { it: 'Conosce già la tua strada. Cammina un passo avanti, e si volta a controllare che tu ci sia.', en: 'It already knows your way. It walks one step ahead, and looks back to check you are there.' },
    zoccoli: { it: 'Attraversa la radura al galoppo, e il buio si sposta per farlo passare.', en: 'It gallops across the clearing, and the dark moves aside to let it pass.' },
    ali: { it: 'Un solo battito d’ali, e il buio resta lontano, sotto di te.', en: 'One beat of its wings, and the dark is far below you.' },
    acqua: { it: 'Nuota nell’aria come se fosse mare, e si lascia dietro una scia chiara.', en: 'It swims through the air as if it were sea, and leaves a bright wake behind.' },
    piccolo: { it: 'È piccolo, e il buio fa l’errore di non prenderlo sul serio.', en: 'It is small, and the dark makes the mistake of not taking it seriously.' },
    spire: { it: 'Disegna un cerchio di luce intorno a te. Da lì non passa niente.', en: 'It draws a ring of light around you. Nothing gets past it.' },
    forza: { it: 'Si mette tra te e il buio, e da lì non si sposta più.', en: 'It stands between you and the dark, and will not be moved.' },
    magia: { it: 'Quasi nessuno ne ha mai visto uno. Ha scelto di farsi vedere da te.', en: 'Hardly anyone has ever seen one. It chose to be seen by you.' },
  };
  // I dati di WizardMore scrivono «Bassett»: a schermo il nome è corretto.
  const CORRETTI = { 'Bassett Hound': 'Basset Hound', 'Chow Dog': 'Chow Chow' };
  const PATRONUS = Object.fromEntries(Object.entries(ELENCO).flatMap(([indole, righe]) => righe.split('|').map(r => { const [en, it, sagoma] = r.split('='); return [en, { nome: { it, en: CORRETTI[en] || en }, frase: FRASI[indole], sagoma }]; })));
  const pub = { PATRONUS }; if (typeof module === 'object' && module.exports) module.exports = pub; else radice.Nomi = pub;
})(typeof window === 'object' ? window : globalThis);
