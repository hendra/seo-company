import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Update to the production domain before deploying.
  site: 'https://seo-company.nicholash3ndra.workers.dev',
  trailingSlash: 'never',
  output: 'static',
  compressHTML: true,
  integrations: [
    react(),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
    },
  },
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  image: {
    // Sharp is the default image service for static builds; keep explicit for clarity.
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
