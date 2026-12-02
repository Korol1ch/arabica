export const site = {
  name: 'Arabica coffee',
  slogan: 'Если кофе, то только Арабика!',
  description: 'Кофейни Arabica coffee в Актау. Зимнее меню 2026/27.',
  instagram: 'https://instagram.com/arabicacoffee.kz',
  order: 'https://ig.me/m/arabicacoffee.kz', // директ Instagram для заявок по франшизе
  twoGis: 'https://2gis.kz/aktau/branches/70000001053018616',
};

// Адреса, часы и рейтинги из 2ГИС на 02.12.2026. id — номер филиала из ссылки 2gis.kz/aktau/firm/…
export const branches = [
  { id: '70000001097617710', place: 'УТК Олжа', address: '30-й мкр, 165', hours: '08:00–00:00', rating: 4.7, votes: 266 },
  { id: '70000001053018617', place: 'ЖК Дукат', address: '17-й мкр, 1', hours: '07:00–02:00', rating: 4.6, votes: 543 },
  { id: '70000001102784108', place: 'КД Soho 14', address: '14-й мкр, 99', hours: '08:00–00:00', rating: 4.9, votes: 202 },
];

// Короткая цитата из настоящего отзыва в 2ГИС и темы, о которых гости пишут чаще всего.
export const reviews = {
  quote: { text: 'Моё лучшее утро начинается здесь', author: 'Nurtas Zh', place: 'КД Soho 14', id: '70000001102784108' },
  topics: ['Кофе', 'Сервис', 'Персонал', 'Латте', 'Десерты'],
};

export const formatPrice = (p?: number) => (p ? `${p.toLocaleString('ru-RU')} ₸` : '');
