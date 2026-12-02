import { defineConfig } from 'astro/config';

// Адрес на GitHub Pages; нужен для og:image, canonical и Schema.org. Свой домен: поменять site и убрать base.
export default defineConfig({ site: 'https://korol1ch.github.io/arabica/', base: '/arabica/', devToolbar: { enabled: false } });
