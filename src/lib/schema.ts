import { season } from '../data/seasonal';
import { site } from '../data/site';

const item = (name: string, description: string, price?: number, image?: string) => ({
  '@type': 'MenuItem',
  name,
  description,
  ...(image && { image }),
  ...(price && { offers: { '@type': 'Offer', price, priceCurrency: 'KZT' } }),
});

export const menuSchema = (origin: URL) => ({
  '@type': 'Menu',
  name: `Меню ${site.name}`,
  url: new URL('#seasonal', origin).href,
  hasMenuSection: [
    {
      '@type': 'MenuSection',
      name: season.title,
      hasMenuItem: season.drinks.map((d) =>
        item(
          d.name,
          [d.ingredients.join(', '), d.volume].filter(Boolean).join(', '),
          d.price,
          new URL(`seasonal/${d.photo}`, origin).href,
        ),
      ),
    },
  ],
});
