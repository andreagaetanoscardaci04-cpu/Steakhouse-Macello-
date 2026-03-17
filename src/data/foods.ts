export type FoodStep = {
  number: string;
  title: string;
  desc: string;
};

export type Food = {
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  heroImage: string;
  galleryImages: string[];
  accent: string;
  accentDark: string;
  price: string;
  priceLabel: string;
  origin: string;
  weight: string;
  internalTemp: string;
  cookingTime: string;
  icon: string;
  badges: string[];
  intro: string;
  deepDive: string;
  steps: FoodStep[];
  details: { label: string; value: string }[];
  pairings: { wine: string[]; sides: string[] };
  chefNote: string;
  layout: 'A' | 'B' | 'C';
};

export const FOODS: Food[] = [
  {
    slug: 'fiorentina',
    name: 'Fiorentina',
    subtitle: 'Il Re della Brace',
    tagline: 'Non è solo una bistecca. È un rito toscano.',
    heroImage: '/Fiorentina 5.jpg',
    galleryImages: [
      '/Fiorentina 2.jpg',
      '/Fiorentina 4.jpg',
      '/Fiorentina 3.jpg',
    ],
    accent: '#E63946',
    accentDark: '#b02030',
    price: '€€€',
    priceLabel: 'al kg — min. 800g',
    origin: 'Val di Chiana, Toscana',
    weight: '800g – 1,4kg',
    internalTemp: '50–52°C (al sangue)',
    cookingTime: '5 min per lato + 5 min in piedi sul filetto',
    icon: '🥩',
    badges: ['Frollatura 40gg', 'Razza Chianina', 'Solo al sangue'],
    intro: `La Fiorentina è la bistecca per eccellenza della tradizione italiana: un taglio a T-bone che comprende sia il controfiletto sia il filetto, separati dall'osso dorsale. Per meritare il nome "Fiorentina", il pezzo deve pesare almeno 800 grammi, essere tagliato non meno di 4 centimetri di spessore e provenire esclusivamente dal vitellone o dal manzo adulto — preferibilmente di razza Chianina, Maremmana o Podolica.`,
    deepDive: `La vera differenza, però, la fa la frollatura. Al Macello lavoriamo esclusivamente con carni frollate a secco per un minimo di 40 giorni in celle frigorifere a temperatura e umidità controllate. Durante questo processo, gli enzimi naturali della carne scompongono le fibre muscolari, producendo una tenerezza e una concentrazione di sapore impossibili da ottenere con carne fresca. La perdita di peso è significativa — fino al 20% — ma ciò che rimane è pura essenza bovina. Noi consideriamo questo costo un investimento nella vostra esperienza.`,
    steps: [
      {
        number: '01',
        title: 'La scelta al bancone',
        desc: 'Ogni Fiorentina esposta ha il suo cartellino con razza, provenienza e giorni di frollatura. Potete toccarla, osservare il grasso intramuscolare e scegliere il peso esatto. Il nostro macellaio ve la taglia al momento.',
      },
      {
        number: '02',
        title: 'Ritorno a temperatura ambiente',
        desc: 'Prima di finire sulla brace, la carne riposa 30–40 minuti fuori dal frigo. Una bistecca fredda cuoce in modo irregolare: l\'esterno brucia prima che il cuore raggiunga la temperatura corretta.',
      },
      {
        number: '03',
        title: 'La brace viva',
        desc: 'Utilizziamo esclusivamente carbonella di legna di quercia e faggio, a temperature superiori ai 700°C. Prima posizioniamo la Fiorentina verticalmente sull\'osso per 3–4 minuti: il midollo si scalda e protegge il filetto. Poi 5 minuti esatti per lato, senza mai toccarla o spostarla.',
      },
      {
        number: '04',
        title: 'Il riposo è sacro',
        desc: 'Dopo la cottura, la bistecca riposa su una griglia rialzata per almeno 5 minuti, coperta con un foglio d\'alluminio. I succhi, contratti dal calore, si redistribuiscono uniformemente. Saltare questo passaggio significa perdere metà del sapore sul tagliere.',
      },
      {
        number: '05',
        title: 'Il sale, e solo il sale',
        desc: 'Sale marino grosso, macinato al momento, dopo la cottura. Mai prima — il sale estratce l\'umidità e rovina la crosta. Niente pepe, niente oli aromatizzati, niente salse. La Fiorentina non ha bisogno di maschere.',
      },
    ],
    details: [
      { label: 'Razza', value: 'Chianina / Maremmana' },
      { label: 'Provenienza', value: 'Val di Chiana, Toscana' },
      { label: 'Frollatura', value: 'Dry-aged minimo 40 giorni' },
      { label: 'Spessore taglio', value: 'Minimo 4 cm' },
      { label: 'Peso', value: '800g – 1,4kg' },
      { label: 'Cottura', value: 'Solo al sangue (50–52°C)' },
    ],
    pairings: {
      wine: ['Brunello di Montalcino', 'Chianti Classico Riserva', 'Morellino di Scansano'],
      sides: ['Fagioli all\'uccelletto', 'Spinaci al burro', 'Patate al rosmarino', 'Pane sciocco toscano'],
    },
    chefNote: `«Non accettiamo richieste di cottura oltre il medium-rare. Non è arroganza — è rispetto per la materia prima. Una Fiorentina ben cotta è uno spreco di 40 giorni di lavoro. Se non siete sicuri, fidatevi di noi: ve la portiamo al sangue e vi conquisteremo per sempre.»`,
    layout: 'A',
  },

  {
    slug: 'tomahawk',
    name: 'Tomahawk',
    subtitle: "L'Ascia del Guerriero",
    tagline: 'Per chi non ha paura di fare una scena.',
    heroImage: '/tomahawk 1.jpg',
    galleryImages: [
      '/tomahawk 4.jpg',
      '/Tomahawk 3.webp',
      '/Tomahawk 2.jpg',
    ],
    accent: '#D4550F',
    accentDark: '#a03d08',
    price: '€€€',
    priceLabel: 'al kg — min. 1,2kg',
    origin: 'Allevamenti selezionati, Nord Italia',
    weight: '1,2kg – 1,8kg',
    internalTemp: '52–55°C (medium-rare)',
    cookingTime: 'Reverse sear: 45 min + 4 min per lato',
    icon: '🍖',
    badges: ['Dry-aged 30–45gg', 'Osso da 40cm', 'Impatto visivo totale'],
    intro: `Il Tomahawk è la versione più spettacolare della ribeye: un taglio di costata che mantiene l'intera costola dorsale, lunga tra i 32 e i 45 centimetri, ripulita e lustrata fino a sembrare un'ascia da guerra preistorica. Il peso parte da 1,2 chilogrammi e può arrivare a 1,8kg per i pezzi più grandi. Non è un taglio per i timidi — quando arriva al vostro tavolo, la sala intera si gira.`,
    deepDive: `La ribeye è il taglio più marmorizzato del bovino: il muscolo Longissimus dorsi, poco utilizzato dall'animale, accumula grasso intramuscolare in modo eccezionale. Questa marmorizzazione — le venature bianche che attraversano la carne rosso scuro — si scioglie durante la cottura, bagnando continuamente le fibre muscolari dall'interno. Il risultato è una succosità e una complessità aromatica che nessun altro taglio può eguagliare. Al Macello lavoriamo i Tomahawk con una frollatura a secco di 30–45 giorni, sviluppando note quasi di nocciola tostata e burro noisette.`,
    steps: [
      {
        number: '01',
        title: 'La selezione e il taglio',
        desc: 'Ogni Tomahawk viene tagliato su ordinazione dal nostro banco. L\'osso viene raschiato e pulito a mano fino al bianco. Il pezzo è pesato davanti a voi — pagate esattamente quello che mangiate.',
      },
      {
        number: '02',
        title: 'Reverse sear: la fase lenta',
        desc: 'La tecnica che usiamo è il "reverse sear": prima portiamo la carne lentamente a 50°C di temperatura interna usando calore indiretto a 120°C per circa 40–50 minuti. Questo garantisce una cottura perfettamente uniforme da bordo a bordo, senza il fastidioso "anello grigio" del metodo tradizionale.',
      },
      {
        number: '03',
        title: 'La scottatura finale sulla brace',
        desc: 'Quando il cuore è a 50°C, il Tomahawk finisce sulla brace viva a temperature esplosive — oltre 700°C. Quattro minuti per lato: la crosta si forma in pochi secondi, caramellandosi in una Maillard reaction perfetta che crea uno strato croccante, affumicato e profondissimo.',
      },
      {
        number: '04',
        title: "L'osso come strumento",
        desc: "L'osso non è un'aggiunta scenografica — è un conduttore di calore e un serbatoio di sapore. Il midollo osseo si scalda durante la cottura e irraggia calore verso il centro del taglio, contribuendo alla cottura uniforme. Arrivato a tavola, l'osso funge da impugnatura naturale.",
      },
      {
        number: '05',
        title: 'Il servizio al tavolo',
        desc: 'Il Tomahawk arriva intero sul tagliere, viene presentato al tavolo e poi affettato davanti a voi. Le fette vengono disposte a ventaglio sull\'osso, con sale Maldon in scaglie e un filo d\'olio extra vergine a crudo — il solo condimento che merita.',
      },
    ],
    details: [
      { label: 'Taglio', value: 'Ribeye con costola intera' },
      { label: 'Lunghezza osso', value: '32–45 cm' },
      { label: 'Frollatura', value: 'Dry-aged 30–45 giorni' },
      { label: 'Marmorizzazione', value: 'Alta (grado 6–8/12)' },
      { label: 'Peso', value: '1,2kg – 1,8kg' },
      { label: 'Tecnica', value: 'Reverse sear + brace viva' },
    ],
    pairings: {
      wine: ['Barolo Riserva', 'Amarone della Valpolicella', 'Sagrantino di Montefalco'],
      sides: ['Cipolla rossa in agrodolce', 'Patate duchessa', 'Funghi porcini trifolati', 'Salsa al pepe verde'],
    },
    chefNote: `«Il Tomahawk è il pezzo più fotografato del Macello — e lo capiamo. Ma vi chiediamo: mettete giù il telefono almeno per il primo morso. Quel momento non si può fotografare.»`,
    layout: 'B',
  },

  {
    slug: 'bombette-pugliesi',
    name: 'Bombette Pugliesi',
    subtitle: 'La Tradizione della Valle d\'Itria',
    tagline: 'Piccole. Esplosive. Irresistibili.',
    heroImage: '/bombette 4.webp',
    galleryImages: [
      '/bombette 3.webp',
      '/bombette 1.jpg',
      '/bombette 2.jpg',
    ],
    accent: '#F59E0B',
    accentDark: '#b45309',
    price: '€',
    priceLabel: 'a porzione (6 pezzi)',
    origin: 'Valle d\'Itria, Puglia',
    weight: '40–50g a pezzo',
    internalTemp: '70–72°C (al cuore)',
    cookingTime: '10–12 minuti, rotazione continua',
    icon: '💣',
    badges: ['Ricetta Pugliese DOC', 'Capocollo di maiale', 'Formaggio fuso al cuore'],
    intro: `Le Bombette Pugliesi sono il segreto meglio custodito della Valle d'Itria, nella Puglia centrale. Nate nelle macellerie-trattorie di Cisternino, Locorotondo e Martina Franca — dove il macellaio è anche cuoco — sono involtini di capocollo di maiale farciti di formaggio fresco, arrotolati stretti e infilzati in spiedini da cuocere sulla brace. Una bomba di sapore, appunto.`,
    deepDive: `Il segreto di una buona bombetta è la qualità del capocollo: deve essere tagliato sottile, circa 3–4 mm, in modo che si arrotoli senza rompersi e trasmetta il calore al ripieno senza seccarsi. Al Macello utilizziamo capocollo di maiale nero casertano, una razza autoctona allevata semi-brado, con un grasso morbido e profumato di ghianda. Il formaggio del ripieno varia: d'estate usiamo il Canestrato Pugliese DOP, stagionato 30 giorni, dal sapore pieno e leggermente piccante. D'inverno preferiamo la Scamorza affumicata di Andria, che regala al ripieno una nota di fumo stratificata.`,
    steps: [
      {
        number: '01',
        title: 'La preparazione del capocollo',
        desc: 'Le fettine vengono battute leggermente con un pestacarne per renderle uniformi e malleabili. Ogni fettina è condita con un pizzico di sale, pepe nero macinato grosso e un accenno di peperoncino di Senise — il "crusco" pugliese, dolce e affumicato.',
      },
      {
        number: '02',
        title: 'Il ripieno',
        desc: 'Al centro di ogni fettina va un cubo di Canestrato Pugliese DOP (circa 8–10g) e un ciuffetto di prezzemolo fresco. In alcune varianti aggiungiamo un frammento di pancetta tesa o un filetto di acciuga sotto sale — per profondità umami.',
      },
      {
        number: '03',
        title: 'L\'arrotolatura e lo spiedino',
        desc: 'Ogni involtino viene arrotolato stretto, partendo dal lato corto, e infilzato trasversalmente su uno spiedino di legno di ulivo insieme ad altri 5. La tensione dell\'arrotolatura è fondamentale: troppo lassa e il formaggio cola via; troppo stretta e la carne non si cuoce al centro.',
      },
      {
        number: '04',
        title: 'La brace e la rotazione',
        desc: 'Gli spiedini vanno su brace media — non troppo violenta, altrimenti l\'esterno brucia prima che il formaggio si fonda. Rotazione ogni 2 minuti per 10–12 minuti totali. La pelle esterna del capocollo deve diventare croccante, quasi laccata, con delle bolle brunite. Il formaggio dentro deve essere completamente fuso ma non evaporato.',
      },
    ],
    details: [
      { label: 'Carne', value: 'Capocollo di maiale nero casertano' },
      { label: 'Ripieno', value: 'Canestrato Pugliese DOP / Scamorza affumicata' },
      { label: 'Spezie', value: 'Pepe nero, peperoncino di Senise, prezzemolo' },
      { label: 'Porzione', value: '6 pezzi (circa 250g totali)' },
      { label: 'Spiedino', value: 'Legno di ulivo' },
      { label: 'Cottura', value: 'Brace media, 10–12 min con rotazione' },
    ],
    pairings: {
      wine: ['Primitivo di Manduria', 'Negroamaro Rosato', 'Locorotondo Bianco DOC'],
      sides: ['Focaccia barese', 'Verdure crude (sedano, finocchio, cipolla di Tropea)', 'Friselle con pomodoro'],
    },
    chefNote: `«Le bombette non si mangiano con le posate. Si prende lo spiedino, si tira via la prima con i denti e il formaggio colante è il pagamento per tutta la fatica della giornata. È cibo felice.»`,
    layout: 'C',
  },

  {
    slug: 'tagliata',
    name: 'Tagliata di Manzo',
    subtitle: 'Eleganza nel Piatto',
    tagline: 'Quando la semplicità diventa perfezione.',
    heroImage: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=800',
    galleryImages: [
      '/manzo 5.jpg',
      '/manzo 2.jpg',
      '/manzo 4.png',
    ],
    accent: '#2A9D8F',
    accentDark: '#1a6b62',
    price: '€€',
    priceLabel: 'a porzione (200–250g)',
    origin: 'Tradizione italiana, taglio internazionale',
    weight: '200–250g a porzione',
    internalTemp: '52–54°C (rare–medium rare)',
    cookingTime: '2,5–3 minuti per lato',
    icon: '🍽️',
    badges: ['Scottona italiana', 'Finitura a freddo', 'Rucola + Grana 24 mesi'],
    intro: `La Tagliata è la dimostrazione che la grande cucina non richiede complessità tecnica, ma qualità assoluta della materia prima e un rispetto totale per i suoi tempi. Un pezzo di controfiletto o diaframma di scottona italiana, cotto ad altissima temperatura fino al cuore, poi affettato in diagonale e servito su un letto di rucola selvaggia con scaglie di Grana Padano stagionato 24 mesi e un filo di aceto balsamico di Modena.`,
    deepDive: `La scelta del taglio è cruciale. Al Macello utilizziamo il controfiletto di scottona — la femmina bovina tra i 18 e i 24 mesi che non ha ancora partorito — per la sua carne rosata, tenera, con una grassezza contenuta ma presente. In alternativa, per chi vuole un sapore più intenso, proponiamo il diaframma (o "bavette"), un taglio meno nobile ma dalle fibre più pronunciate e dal gusto ferroso e profondo, ideale per la tagliata perché si taglia facilmente contro la grana muscolare.`,
    steps: [
      {
        number: '01',
        title: 'La carne scelta al bancone',
        desc: 'Mostrate la preferenza: controfiletto per eleganza e delicatezza, diaframma per carattere e intensità. Il nostro macellaio seleziona il pezzo, lo spunta e lo porta a temperatura ambiente per 20 minuti.',
      },
      {
        number: '02',
        title: 'Padella di ghisa a temperatura massima',
        desc: 'La tagliata non va sulla brace, va in padella di ghisa scaldata a vuoto per almeno 5 minuti — deve essere quasi incandescente. Niente olio nella padella: il grasso naturale della carne è sufficiente e aggiungerne altro brucerebbe. La carne va posata con decisione e non spostata per 2,5–3 minuti esatti.',
      },
      {
        number: '03',
        title: 'Il giro e la crosta',
        desc: 'Al giro, la crosta deve essere marrone scura, quasi nera ai bordi, con un profumo di caramello e umami che invade tutta la sala. Altri 2,5 minuti dall\'altro lato. Il cuore deve rimanere rosso vivo a 52°C: usare il termometro è un atto d\'amore verso la carne.',
      },
      {
        number: '04',
        title: 'Il taglio in diagonale',
        desc: 'Dopo 3 minuti di riposo, la carne viene affettata a 45° rispetto alla fibra muscolare, con fette di circa 8–10 mm. Tagliare in diagonale accorcia le fibre, rendendo ogni boccone più tenero al morso. Le fette vengono disposte a cascata sul piatto già preparato con la rucola.',
      },
      {
        number: '05',
        title: 'Il condimento finale',
        desc: 'Scaglie di Grana Padano DOP 24 mesi — non grattugiato, ma rotto irregolarmente con la punta di un coltello. Qualche pomodorino di Pachino tagliato a metà. Sale Maldon in scaglie. Un filo di aceto balsamico tradizionale di Modena invecchiato (non la crema, la versione liquida autentica). Olio EVO del Garda a crudo. Pronto.',
      },
    ],
    details: [
      { label: 'Taglio', value: 'Controfiletto o diaframma di scottona' },
      { label: 'Provenienza carne', value: 'Allevamenti italiani certificati' },
      { label: 'Finitura', value: 'Rucola, Grana Padano 24 mesi, balsamico' },
      { label: 'Cottura', value: 'Ghisa a fuoco massimo, rare–medium rare' },
      { label: 'Servizio', value: 'Taglio diagonale, a cascata sul piatto' },
      { label: 'Porzione', value: '200–250g (netto)' },
    ],
    pairings: {
      wine: ['Barbera d\'Asti Superiore', 'Rosso di Montepulciano', 'Pinot Nero dell\'Alto Adige'],
      sides: ['Patatine fritte sottili', 'Pomodori confit', 'Broccoletti ripassati', 'Bruschetta al pomodoro'],
    },
    chefNote: `«La tagliata è il piatto che ordino quando voglio mangiare carne ma non voglio pensare. È già tutto lì — carne, verde, acido, sapido. L'equilibrio perfetto in cinque ingredienti. La cucina italiana al suo meglio.»`,
    layout: 'A',
  },

  {
    slug: 'burger',
    name: 'Gourmet Burger',
    subtitle: 'Il Classico, Reinventato',
    tagline: 'Duecento grammi di pura scottona. Zero compromessi.',
    heroImage: '/hamburger 3.avif',
    galleryImages: [
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
      '/hamburger 2.jpg',
    ],
    accent: '#F4A261',
    accentDark: '#c27a3a',
    price: '€',
    priceLabel: 'a porzione con patatine',
    origin: 'Concept italiano su ispirazione americana',
    weight: '200g patty (pre-cottura)',
    internalTemp: '58–62°C (juicy medium)',
    cookingTime: '3–4 minuti per lato su ghisa rovente',
    icon: '🍔',
    badges: ['Scottona 100% italiana', 'Pane brioche artigianale', 'Salse segrete della casa'],
    intro: `Il nostro Gourmet Burger non ha nulla a che fare con i burger industriali. Ogni patty è composto al 100% da scottona italiana macinata al momento: una miscela di punta di petto (60%) e collo (40%), scelta per l'equilibrio tra sapore intenso e grasso sufficiente a mantenere la carne umida durante la cottura. Il pane brioche è sfornato ogni mattina dal nostro fornaio di fiducia. Le salse sono segrete, e lo resteranno.`,
    deepDive: `La scelta del blend di carne è il cuore di tutto. Molti usano tagli troppo magri — il risultato è un patty stopposo. Altri esagerano con il grasso — diventa untuoso e pesante. Noi ci siamo fermati al 20% di grasso totale: abbastanza da sciogliersi sulla ghisa rovente, insufficiente per appesantire il morso. La macinatura è grossa, a 8mm, per mantenere la texture eterogena — non una pasta, ma un aggregato di fibre che si sente sotto i denti. Il patty viene formato a mano, pressato leggermente al centro (il trucco anti-rigonfiamento), e non viene mai schiacciato in cottura — quel gesto crime costa il 30% della succosità.`,
    steps: [
      {
        number: '01',
        title: 'La macinatura al momento',
        desc: 'La carne viene macinata ogni mattina, mai il giorno prima. La carne macinata ossida rapidamente: fresche le fibre, fresco il sapore. Il blend punta-petto/collo viene pesato a 220g (perderà circa 20g in cottura) e formato a mano.',
      },
      {
        number: '02',
        title: 'La padella di ghisa incandescente',
        desc: 'La ghisa scalda a vuoto per 6–7 minuti. Niente olio: il grasso della carne è tutto ciò che serve. Il patty va giù con un gesto secco e non viene mai toccato per i primi 3 minuti — si forma la crosta. Mai, mai, mai schiacciarlo con la spatola.',
      },
      {
        number: '03',
        title: 'Il formaggio al momento giusto',
        desc: 'Al giro, il formaggio viene posizionato subito. Usiamo tre opzioni: Asiago DOP stagionato (saporito, leggermente piccante), Taleggio DOP (cremoso, quasi fonduta), o Caciocavallo silano (filante, con nota affumicata). Una coppola d\'acciaio rovesciata sopra e un cucchiaio d\'acqua sul bordo della padella: il vapore fonde il formaggio in 40 secondi perfetti.',
      },
      {
        number: '04',
        title: 'Il pane',
        desc: 'Il brioche viene tagliato e tostato sulla stessa ghisa, 90 secondi sul lato tagliato fino a doratura. Un velo di burro aromatizzato all\'aglio sulla base — la differenza tra un buon burger e un burger memorabile. Il bun deve essere caldo quando il patty ci va sopra.',
      },
      {
        number: '05',
        title: 'Le salse e l\'assemblaggio',
        desc: 'Base: salsa della casa (maionese al limone + senape antica + paprika affumicata + un ingrediente segreto). Top: cipolla rossa caramellata cotta 40 minuti con aceto di mele. Lattuga iceberg croccante, pomodoro cuore di bue. L\'ordine di assemblaggio non è casuale: protegge il pane dall\'umidità e distribuisce i sapori correttamente.',
      },
    ],
    details: [
      { label: 'Blend carne', value: 'Punta di petto 60% + collo 40% scottona' },
      { label: 'Grasso', value: '20% (macinatura grossa 8mm)' },
      { label: 'Pane', value: 'Brioche artigianale, sfornato ogni mattina' },
      { label: 'Formaggio', value: 'Asiago / Taleggio / Caciocavallo (a scelta)' },
      { label: 'Salsa', value: 'Ricetta della casa (segreta)' },
      { label: 'Contorno', value: 'Patatine fritte al rosmarino e sale rosa' },
    ],
    pairings: {
      wine: ['Cerasuolo d\'Abruzzo Rosato', 'Lambrusco di Sorbara', 'Vermentino di Sardegna (insolito ma perfetto)'],
      sides: ['Patatine fritte al rosmarino', 'Coleslaw alla senape', 'Anelli di cipolla in pastella', 'Sottaceti artigianali'],
    },
    chefNote: `«Sappiamo che il burger non è la nostra proposta più "alta". Ma è la più onesta. Non c'è posto dove nascondersi con 200g di carne macinata: o è buona o non lo è. La nostra lo è. Provare per credere.»`,
    layout: 'B',
  },

  {
    slug: 'salsiccia',
    name: 'Salsiccia Artigianale',
    subtitle: 'L\'Arte del Norcino',
    tagline: 'Tagliata a coltello. Insaccata a mano. Grigliata a perfezione.',
    heroImage: '/salsiccia 1.jpg',
    galleryImages: [
      '/salsiccia 2.jpg',
      '/salsiccia 3.webp',
      '/salsiccia 4.jpg',
    ],
    accent: '#92400E',
    accentDark: '#6b2d08',
    price: '€',
    priceLabel: 'a porzione (2 salsicce)',
    origin: 'Tradizione norcina italiana',
    weight: '120–140g a salsiccia',
    internalTemp: '72°C (al cuore)',
    cookingTime: '12–15 minuti, fuoco medio-basso',
    icon: '🌭',
    badges: ['Punta di coltello', 'Budello naturale', 'Zero additivi'],
    intro: `La Salsiccia Artigianale del Macello è la negazione di tutto ciò che il supermercato vi ha fatto credere sulla salsiccia. Niente macinato industriale, niente polifosfati, niente coloranti. Solo carne di maiale tagliata a punta di coltello — a mano, con pazienza — insaccata in budello naturale di suino, aromatizzata con finocchietto selvatico, sale marino e un pizzico generoso di peperoncino calabrese. Questo è tutto.`,
    deepDive: `La tecnica della "punta di coltello" è il dettaglio che fa la differenza. La carne macinata con il tritacarne perde struttura: le fibre vengono compresse, l'aria espulsa, la texture diventa pastosa. Tagliata a mano in cubetti irregolari di 8–12mm, invece, la carne mantiene la sua architettura muscolare: ogni boccone ha una consistenza eterogena, con pezzi più magri e pezzi più grassi che si bilanciano nel morso. Utilizziamo spalla di maiale (70%) per la parte magra, guanciale (20%) per il grasso morbido e aromatico, e pancetta tesa (10%) per l'equilibrio. Tutto da maiali neri locali allevati allo stato semibrado.`,
    steps: [
      {
        number: '01',
        title: 'La selezione e il taglio della carne',
        desc: 'Spalla, guanciale e pancetta vengono refrigerati a -4°C per facilitare il taglio netto. A punta di coltello, il nostro norcino riduce ogni pezzo in cubetti di 8–12mm. Questa operazione per un chilo di carne richiede circa 20 minuti: non è un lavoro per chi ha fretta.',
      },
      {
        number: '02',
        title: 'L\'impasto e gli aromi',
        desc: 'La carne tagliata va in una ciotola fredda con: sale marino integrale (18g/kg), pepe nero macinato al momento, finocchietto selvatico essiccato (raccolto in estate sull\'Appennino laziale), peperoncino di Calabria secco sbriciolato, e un cucchiaio di vino bianco secco. L\'impasto viene lavorato a mano per 5 minuti, poi riposa 12 ore in frigorifero per l\'assorbimento degli aromi.',
      },
      {
        number: '03',
        title: "L'insaccatura nel budello naturale",
        desc: 'Il budello naturale di suino viene ammollato in acqua e aceto per 30 minuti, poi insaccato con il budello conservato umido. La carne viene spinta dentro con forza costante, senza bolle d\'aria — ogni bolla è un difetto che porterebbe a una cottura irregolare. Le salsicce vengono legate a mano ogni 12–14 cm e punzecchiate con uno spiedino per permettere la fuoriuscita del vapore in cottura.',
      },
      {
        number: '04',
        title: 'La cottura sulla brace',
        desc: 'La salsiccia vuole fuoco medio-basso — non la violenza della brace alta. A temperatura troppo alta il budello scoppia e il grasso cola via tutto insieme. A 180–200°C di temperatura di griglia, la salsiccia cuoce lentamente: il grasso si fonde gradualmente, bagnando la parte magra dall\'interno. 12–15 minuti girandola ogni 3, fino a doratura uniforme e croccantezza del budello.',
      },
    ],
    details: [
      { label: 'Carne', value: 'Spalla (70%) + guanciale (20%) + pancetta (10%)' },
      { label: 'Tecnica', value: 'Punta di coltello (cubetti 8–12mm)' },
      { label: 'Budello', value: 'Naturale di suino, ammollato in acqua e aceto' },
      { label: 'Aromi', value: 'Finocchietto selvatico, peperoncino calabrese, pepe nero' },
      { label: 'Additivi', value: 'Nessuno — zero polifosfati, zero coloranti' },
      { label: 'Cottura', value: 'Brace media 180–200°C, 12–15 minuti' },
    ],
    pairings: {
      wine: ['Aglianico del Vulture', 'Cirò Rosso Classico', 'Montepulciano d\'Abruzzo'],
      sides: ['Broccoletti ripassati in aglio e olio', 'Fagioli al fiasco', 'Peperoni arrostiti', 'Pane di Altamura'],
    },
    chefNote: `«Facciamo la salsiccia ogni due giorni, non tutti i giorni. Quando è finita, è finita. Non abbiamo un surplus in congelatore perché non usiamo il congelatore per la salsiccia fresca. Venite prima che finisca — o prenotatela.»`,
    layout: 'C',
  },
];
