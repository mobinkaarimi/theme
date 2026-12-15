import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { renderStaticPage, staticPages } from './src/pages/index.ts';

export default defineConfig({
  base: '/',
  build: {
    rolldownOptions: {
      input: staticPages.map((page) => page.input),
    },
  },
  plugins: [
    tailwindcss(),
    {
      name: 'secret-home-static-pages',
      transformIndexHtml: {
        order: 'pre',
        handler: (html, context) => {
          const document = renderStaticPage(context.path);
          return document ? html.replace('<!-- page-document -->', () => document) : html;
        },
      },
    },
  ],
});
