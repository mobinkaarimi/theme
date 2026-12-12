import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { renderHeader } from './src/components/layout/header.ts';
import { mainNavigation } from './src/data/navigation.ts';
import { renderHomePage } from './src/pages/home.ts';

export default defineConfig({
  base: './',
  plugins: [
    tailwindcss(),
    {
      name: 'secret-home-static-sections',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html
          .replace('<!-- site-header -->', renderHeader(mainNavigation))
          .replace('<!-- home-content -->', renderHomePage()),
      },
    },
  ],
});
