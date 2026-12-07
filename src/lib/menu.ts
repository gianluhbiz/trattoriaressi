import type { L } from './i18n'

export type Diet = 'veg' | 'vegan'
export type Dish = { name: string; desc?: L; price?: number; diet?: Diet; allergens?: number[] }
export type Course = { id: string; title: L; note?: L; dishes: Dish[] }

/**
 * Carta di dicembre, dal menu "Post-trattoria sostenibile".
 * I numeri in `allergens` rimandano alla tabella ALLERGENS (Reg. UE 1169/2011).
 */
export const COURSES: Course[] = [
  {
    id: 'antipasti',
    title: { it: 'Antipasti', en: 'Starters' },
    dishes: [
      {
        name: 'Antipasti Caldi e Freddi del Territorio',
        desc: {
          it: 'Salame/Cacciatore DOP di Varzi, pancetta al pepe, cotechino in crosta e mondeghili.',
          en: 'Varzi PDO salami and cacciatore, peppered pancetta, cotechino in pastry and mondeghili meatballs.',
        },
        price: 20,
        allergens: [1, 3, 7],
      },
      {
        name: 'Selezione di Formaggi',
        desc: {
          it: 'Tre affinamenti del territorio, tre selezioni di caprini artigianali, serviti con miele biologico e confetture solidali.',
          en: 'Three local aged cheeses and three artisan goat cheeses, with organic honey and fair-trade preserves.',
        },
        price: 18,
        diet: 'veg',
        allergens: [7],
      },
      {
        name: 'Lasagna di Patate',
        desc: {
          it: 'Lasagna con sfoglia di patate, pomodoro e verdure fresche di stagione.',
          en: 'Lasagna layered with potato, tomato and fresh seasonal vegetables.',
        },
        price: 14,
        diet: 'vegan',
      },
      {
        name: 'Tradizione dell’Orto: Sei Proposte Vegetariane',
        desc: {
          it: 'Il ritmo delle stagioni raccontato attraverso la nostra terra: vegetali freschi, sfoglie artigianali, polenta, uova e sformati della casa.',
          en: 'The seasons told through our land: fresh vegetables, artisan pastry, polenta, eggs and house-made flans.',
        },
        price: 18,
        diet: 'veg',
        allergens: [1, 3, 7, 9],
      },
      {
        name: 'Gratinato di Pescato',
        desc: {
          it: 'Gratinato di pesci a filetto, molluschi e crostacei secondo il pescato del giorno, con grana padano.',
          en: 'Gratin of fish fillets, molluscs and crustaceans from the day’s catch, with Grana Padano.',
        },
        price: 20,
        allergens: [1, 2, 4, 7, 14],
      },
    ],
  },
  {
    id: 'primi',
    title: { it: 'Primi', en: 'First courses' },
    dishes: [
      {
        name: 'Risotto allo Zafferano e Funghi Freschi',
        desc: {
          it: 'Riso Carnaroli autentico mantecato con zafferano e funghi freschi.',
          en: 'Carnaroli rice finished with saffron and fresh mushrooms.',
        },
        price: 18,
        diet: 'veg',
        allergens: [7],
      },
      {
        name: 'Gnocchi di Patate e Barbabietola alle Verdure dell’Orto',
        desc: {
          it: 'Gnocchi artigianali di patate e barbabietola saltati con verdure fresche dell’orto.',
          en: 'Artisan potato and beetroot gnocchi tossed with fresh garden vegetables.',
        },
        price: 16,
        diet: 'vegan',
        allergens: [1],
      },
      {
        name: 'Lasagna alla Valtellinese',
        desc: {
          it: 'Lasagna fatta in casa con sfoglia al grano saraceno, verza, patate, formaggio Casera e besciamella.',
          en: 'House-made buckwheat lasagna with savoy cabbage, potatoes, Casera cheese and béchamel.',
        },
        price: 16,
        diet: 'veg',
        allergens: [1, 3, 7],
      },
      {
        name: 'Ravioli di Cassoeula in Brodo di Cappone e Verze',
        desc: {
          it: 'Ravioli fatti in casa ripieni di cassoeula, serviti in brodo di cappone e verze.',
          en: 'House-made ravioli filled with cassoeula, served in capon broth with savoy cabbage.',
        },
        price: 18,
        allergens: [1, 3],
      },
      {
        name: 'Linguine al Polpo, Pomodoro e Pescato del Giorno',
        desc: {
          it: 'Linguine artigianali con polpo, pomodoro e altro pescato, a seconda della disponibilità del giorno.',
          en: 'Artisan linguine with octopus, tomato and other fish, depending on the day’s catch.',
        },
        price: 20,
        allergens: [1, 4, 14],
      },
    ],
  },
  {
    id: 'secondi',
    title: { it: 'Secondi', en: 'Main courses' },
    dishes: [
      {
        name: 'Brasato di Manzo con Polenta',
        desc: {
          it: 'Brasato di manzo da allevamento etico cotto lentamente al vino rosso, servito con polenta calda artigianale.',
          en: 'Ethically farmed beef slow-braised in red wine, with warm artisan polenta.',
        },
        price: 24,
        allergens: [12],
      },
      {
        name: 'Cappone Ruspante Disossato con Salsiccia e Castagne',
        desc: {
          it: 'Cappone ruspante disossato e farcito con salsiccia e castagne, servito con verdure fresche di stagione.',
          en: 'Boned free-range capon stuffed with sausage and chestnuts, with fresh seasonal vegetables.',
        },
        price: 24,
      },
      {
        name: 'Cinque Funghi in Cinque Cotture',
        desc: {
          it: 'Shitake in CBT con spezie Thai, Cardoncelli stufati con salsa di soia, Pleurotus marinati su frytop, Portobello fritto in pastella e Chiodini trifolati.',
          en: 'Sous-vide shiitake with Thai spices, king oysters braised in soy sauce, griddled marinated oyster mushrooms, battered Portobello and sautéed honey mushrooms.',
        },
        price: 22,
        diet: 'vegan',
        allergens: [1, 6],
      },
      {
        name: 'Cassoeula di Costine e Verzini di Maiale',
        desc: {
          it: 'Cassoeula tradizionale con costine e verzini di maiale e verze, cotta lentamente.',
          en: 'Traditional slow-cooked cassoeula with pork ribs, verzini sausages and savoy cabbage.',
        },
        price: 22,
      },
      {
        name: 'Filetto di Pescato del Giorno',
        desc: {
          it: 'Filetto di pesce fresco pescato secondo disponibilità del mercato, cotto alla piastra e servito con verdure fresche di stagione.',
          en: 'Fresh fish fillet from the day’s market, griddled, with fresh seasonal vegetables.',
        },
        price: 28,
        allergens: [4],
      },
    ],
  },
  {
    id: 'dolci',
    title: { it: 'Dolci', en: 'Desserts' },
    dishes: [
      {
        name: 'Torta Paradiso con Crema al Mascarpone',
        desc: {
          it: 'Torta tradizionale pavese fatta in casa, servita con crema morbida al mascarpone.',
          en: 'House-made traditional Pavia sponge cake with soft mascarpone cream.',
        },
        price: 7,
        diet: 'veg',
        allergens: [3, 7],
      },
      { name: 'Frutta di Stagione', price: 5, diet: 'vegan' },
      {
        name: 'Crostata di Castagne e Cioccolato',
        desc: {
          it: 'Crostata artigianale fatta in casa con frolla friabile, castagne e cioccolato fondente.',
          en: 'House-made shortcrust tart with chestnuts and dark chocolate.',
        },
        price: 7,
        diet: 'veg',
        allergens: [1, 3, 7],
      },
      {
        name: 'Panna Cotta al Latte di Cocco',
        desc: {
          it: 'Panna cotta 100% vegetale al latte di cocco, servita con cioccolato fondente e marmellata ai frutti di bosco.',
          en: '100% plant-based coconut milk panna cotta with dark chocolate and berry jam.',
        },
        price: 7,
        diet: 'vegan',
        allergens: [6],
      },
      {
        name: 'Panettone con Crema al Mascarpone all’Amaro Carthusia',
        desc: {
          it: 'Panettone servito con crema al mascarpone aromatizzata all’amaro Carthusia.',
          en: 'Panettone with mascarpone cream flavoured with Carthusia amaro.',
        },
        price: 5,
        diet: 'veg',
        allergens: [1, 3, 7],
      },
    ],
  },
]

/** Il manifesto dell'orto: le verdure di questa stagione. */
export const VEGETABLES: { group: L; items: L }[] = [
  {
    group: { it: 'I Bulbi e le Basi Tradizionali', en: 'Bulbs and Traditional Bases' },
    items: { it: 'Cipolle dorate, cipolle rosse, porri, sedano, aglio.', en: 'Golden onions, red onions, leeks, celery, garlic.' },
  },
  {
    group: { it: 'Le Radici e i Tuberi del Territorio', en: 'Local Roots and Tubers' },
    items: { it: 'Patate a pasta gialla, carote.', en: 'Yellow-fleshed potatoes, carrots.' },
  },
  {
    group: { it: 'Gli Ortaggi della Tradizione Rurale', en: 'Vegetables of the Rural Tradition' },
    items: { it: 'Verze, cavolo nero, broccoli e cavolfiori.', en: 'Savoy cabbage, cavolo nero, broccoli and cauliflower.' },
  },
  {
    group: { it: 'La Selezione dei Boschi e dei Prati', en: 'From the Woods and Meadows' },
    items: {
      it: 'Funghi Porcini dell’Oltrepò Pavese, funghi Shitake, funghi Cardoncelli, funghi Pleurotus, funghi Portobello e funghi Chiodini.',
      en: 'Oltrepò Pavese porcini, shiitake, king oyster, oyster, Portobello and honey mushrooms.',
    },
  },
  {
    group: { it: 'Le Foglie e gli Ortaggi da Campo', en: 'Leaves and Field Vegetables' },
    items: { it: 'Finocchi e carciofi.', en: 'Fennel and artichokes.' },
  },
]

/** Tabella allergeni, Reg. UE 1169/2011. Senza `where` = assente dal menu attuale. */
export const ALLERGENS: { n: number; name: L; where?: L }[] = [
  {
    n: 1,
    name: { it: 'Glutine', en: 'Gluten' },
    where: {
      it: 'Panificati, antipasti caldi e freddi, gratinato di pescato, linguine, lasagne, ravioli, gnocchi e panettone.',
      en: 'Bread, hot and cold starters, seafood gratin, linguine, lasagna, ravioli, gnocchi and panettone.',
    },
  },
  {
    n: 2,
    name: { it: 'Crostacei', en: 'Crustaceans' },
    where: { it: 'Gratinato di pescato.', en: 'Seafood gratin.' },
  },
  {
    n: 3,
    name: { it: 'Uova', en: 'Eggs' },
    where: {
      it: 'Antipasti caldi e freddi, lasagne, ravioli, sformati, torte, crostate e panettone.',
      en: 'Hot and cold starters, lasagna, ravioli, flans, cakes, tarts and panettone.',
    },
  },
  {
    n: 4,
    name: { it: 'Pesce', en: 'Fish' },
    where: { it: 'Filetto e gratinato di pescato, linguine.', en: 'Fish fillet, seafood gratin and linguine.' },
  },
  { n: 5, name: { it: 'Arachidi', en: 'Peanuts' } },
  {
    n: 6,
    name: { it: 'Soia', en: 'Soy' },
    where: { it: 'Funghi cardoncelli (salsa di soia) e panna cotta (lecitina).', en: 'King oyster mushrooms (soy sauce) and panna cotta (lecithin).' },
  },
  {
    n: 7,
    name: { it: 'Latte e latticini', en: 'Milk and dairy' },
    where: {
      it: 'Formaggi, antipasti caldi e freddi, gratinato di pescato, risotto, lasagne, gnocchi, sformati, torte e panettone.',
      en: 'Cheeses, hot and cold starters, seafood gratin, risotto, lasagna, gnocchi, flans, cakes and panettone.',
    },
  },
  { n: 8, name: { it: 'Frutta a guscio', en: 'Tree nuts' } },
  {
    n: 9,
    name: { it: 'Sedano', en: 'Celery' },
    where: { it: 'Basi orticole e Tradizione dell’Orto.', en: 'Vegetable bases and the Tradizione dell’Orto starter.' },
  },
  { n: 10, name: { it: 'Senape', en: 'Mustard' } },
  { n: 11, name: { it: 'Sesamo', en: 'Sesame' } },
  {
    n: 12,
    name: { it: 'Anidride solforosa e solfiti', en: 'Sulphur dioxide and sulphites' },
    where: { it: 'Brasato (cottura con vino).', en: 'Braised beef (cooked in wine).' },
  },
  { n: 13, name: { it: 'Lupini', en: 'Lupin' } },
  {
    n: 14,
    name: { it: 'Molluschi', en: 'Molluscs' },
    where: { it: 'Gratinato di pescato e linguine al polpo.', en: 'Seafood gratin and octopus linguine.' },
  },
]

export type Plate = { src: string; name: L; w: number; h: number }

/** Foto dei piatti dal sito ufficiale. */
export const PLATES: Plate[] = [
  {
    src: '/img/risotto-zafferano.webp',
    name: { it: 'Risotto con cernia, zafferano e arancia', en: 'Risotto with grouper, saffron and orange' },
    w: 1280,
    h: 1600,
  },
  { src: '/img/polpo.webp', name: { it: 'Polpo', en: 'Octopus' }, w: 1280, h: 1600 },
  { src: '/img/agnello.webp', name: { it: 'Costolette di agnello', en: 'Lamb cutlets' }, w: 960, h: 960 },
  { src: '/img/ravioli.webp', name: { it: 'Ravioli fatti in casa', en: 'House made ravioli' }, w: 1280, h: 1600 },
  { src: '/img/black-cod.webp', name: { it: 'Filetto di black cod', en: 'Black cod fillet' }, w: 818, h: 960 },
  {
    src: '/img/risotto-barbabietola.webp',
    name: { it: 'Risotto alla barbabietola', en: 'Beetroot risotto' },
    w: 1200,
    h: 1600,
  },
]
