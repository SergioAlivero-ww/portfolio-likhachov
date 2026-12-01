// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Used for absolute URLs in meta tags (Open Graph)
  site: 'https://serhii-likhachov-portfolio.netlify.app',
  integrations: [mdx(), react()],
  markdown: {
    // Keep quotes and apostrophes exactly as written in content.md
    // (no automatic “smart” quotes)
    processor: satteri({ features: { smartPunctuation: false } }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
