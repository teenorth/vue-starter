import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import tailwindcss from '@tailwindcss/vite';

import markdown from 'vite-plugin-md';
import markdownItAnchor from 'markdown-it-anchor';
import markdownItPrism from 'markdown-it-prism';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      include: [/\.vue$/, /\.md$/],
    }),
    vueDevTools(),
    tailwindcss(),
    markdown({
      markdownItOptions: {
        linkify: true,
        typographer: true,
      },
      markdownItSetup(md) {
        md.use(markdownItAnchor, {
          permalink: true,
          permalinkBefore: false,
          permalinkSymbol: '#',
          callback: (...data: any[]) => {
            console.log('headers', data);
          },
        });
        md.use(markdownItPrism);
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
