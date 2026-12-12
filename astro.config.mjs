// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static site for the frontend phase. Cloudflare serves the built `dist/` folder.
export default defineConfig({
  site: 'https://sszshop.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/404') })],
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // No public source maps (CLAUDE.md section 9). Sentry gets them privately in CI later.
      sourcemap: false,
    },
  },
});
