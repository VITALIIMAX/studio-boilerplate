// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import react from '@astrojs/react';

// https://astro.build/config
// Astro 6: 'static' output with per-page SSR via `export const prerender = false`
export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL || 'https://example.ru',
  security: {
    checkOrigin: false,
  },
  vite: {
    plugins: [tailwindcss()],
    css: {
      transformer: 'lightningcss',
    },
    build: {
      cssMinify: 'lightningcss',
    },
  },
  adapter: node({
    mode: 'standalone'
  }),
  integrations: [
    react(),
    sitemap(),
    keystatic(),
  ]
});
