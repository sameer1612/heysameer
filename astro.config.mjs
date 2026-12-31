// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://heysameer.web.app',
  markdown: {
    shikiConfig: {
      // Written out as CSS variables, so global.css can strengthen the faint colours.
      themes: { light: 'github-light' },
      defaultColor: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  server: {
    host: true,
    port: 3000,
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
});
