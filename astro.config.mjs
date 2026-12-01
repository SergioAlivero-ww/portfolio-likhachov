// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Used for absolute URLs in meta tags (Open Graph)
  site: 'https://serhii-likhachov-portfolio.netlify.app',
  integrations: [mdx(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
