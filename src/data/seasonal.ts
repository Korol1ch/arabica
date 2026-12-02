// Сезонная линейка. Чтобы сменить сезон, правьте только этот файл и фото в public/seasonal/.
// Граммовки — внутренняя техкарта, на сайт не выводим: только состав словами, объём и ноты.

export type Badge = 'new' | 'hit' | 'decaf' | 'nocoffee';

export const badgeLabels: Record<Badge, string> = {
  new: 'Новинка',
  hit: 'Хит сезона',
  decaf: 'Без кофеина',
  nocoffee: 'Без кофе',
};

export interface SeasonalDrink {
  slug: string;
  name: string;
  mood: string;
  ingredients: string[];
  notes: string;
  volume?: string; // не задан — на сайте не показывается
  price?: number; // ₸; не задана — на сайте не показывается
  badges: Badge[];
  temperature?: 'hot';
  /** Файл в public/seasonal/ для Google. На странице — его слои: layers/<slug>-left|right|cup.webp. */
  photo: string;
  photoAlt: string;
  colors: { bg: string; deep: string };
}

export const season = {
  id: 'winter-2026-27',
  title: 'Зимнее меню',
  heroTitle: 'Зимнее меню уже здесь',
  heroSky: '#142B44',
  // TODO: дата окончания сезона, например '28 февраля'. Пока не задана — пишем «Только этой зимой».
  until: null as string | null,
  untilFallback: 'Только этой зимой',
  accent: '#F08A24',
  drinks: [
    {
      slug: 'matcha-mandarin',
      name: 'Матча Мандарин',
      mood: 'Новогодние мандарины встретили матчу',
      ingredients: [
        'японская матча',
        'мандариновая основа',
        'молоко',
      ],
      notes: 'травянистая свежесть, цитрус, сливочность',
      volume: '400 мл',
      price: 1890, // TODO: вымышленная цена, заменить до публикации
      badges: ['new', 'nocoffee'],
      photo: 'matcha-mandarin.webp',
      photoAlt: 'Слоистый напиток в стакане с купольной крышкой: зелёная матча сверху, мандариновое пюре снизу, рядом мандарин, корица и ложка матчи',
      colors: { bg: '#CFE0B2', deep: '#26401A' },
    },
    {
      slug: 'sakura-ube',
      name: 'Сакура Убэ',
      mood: 'Цветёт даже в декабре',
      ingredients: [
        'фиолетовый ямс убэ',
        'сакура',
        'молоко',
        'воздушная пенка',
      ],
      notes: 'ванильно-ореховый убэ, цветочная сакура',
      volume: '400 мл',
      price: 1990, // TODO: вымышленная цена, заменить до публикации
      badges: ['new', 'nocoffee'],
      photo: 'sakura-ube.webp',
      photoAlt: 'Розовый напиток с белой пенкой в стакане с купольной крышкой, рядом ветки сакуры, фиолетовый ямс и порошок убэ',
      colors: { bg: '#E7D6F0', deep: '#46246F' },
    },
    {
      slug: 'grapefruit-cherry',
      name: 'Грейпфрут Вишня',
      mood: 'Согревает без кофе',
      ingredients: [
        'грейпфрут',
        'вишнёвая основа',
        'горячая вода',
        'долька апельсина',
        'мята',
      ],
      notes: 'ягодная кислинка, горчинка цитруса, свежесть мяты',
      volume: '3 л',
      price: 1690, // TODO: вымышленная цена, заменить до публикации
      badges: ['new', 'decaf'],
      temperature: 'hot',
      photo: 'grapefruit-cherry.webp',
      photoAlt: 'Рубиновый горячий напиток в стеклянном кувшине с вишней, дольками цитруса и мятой, рядом грейпфрут, вишня и корица',
      colors: { bg: '#F7CDC4', deep: '#6B0E22' },
    },
    {
      slug: 'white-mocha',
      name: 'Белошоколадная мокка',
      mood: 'Сливочная сладость для долгих вечеров',
      ingredients: [
        'белый шоколад',
        'эспрессо',
        'молоко',
      ],
      notes: 'сливочная сладость, карамель, мягкий кофе',
      volume: '400 мл',
      price: 1790, // TODO: вымышленная цена, заменить до публикации
      badges: ['new'],
      temperature: 'hot',
      photo: 'white-mocha.webp',
      photoAlt: 'Мокка в стеклянной кружке с латте-артом и стружкой белого шоколада, рядом плитка шоколада, корица и кофейные зёрна',
      colors: { bg: '#EFE6D6', deep: '#4A2F1D' },
    },
    {
      slug: 'gingerbread',
      name: 'Имбирный пряник',
      mood: 'Новый год в одном стакане',
      ingredients: [
        'эспрессо',
        'имбирь',
        'корица',
        'сироп лесного ореха',
        'молоко',
      ],
      notes: 'пряное тепло, орех, выпечка',
      volume: '400 мл',
      price: 1890, // TODO: вымышленная цена, заменить до публикации
      badges: ['hit', 'new'],
      temperature: 'hot',
      photo: 'gingerbread.webp',
      photoAlt: 'Пряный латте с корицей в стеклянной кружке, рядом имбирные пряники, корень имбиря, корица и кофейные зёрна',
      colors: { bg: '#E9CBA1', deep: '#55300F' },
    },
  ] satisfies SeasonalDrink[] as SeasonalDrink[],
};
