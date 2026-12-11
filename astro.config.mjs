import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rss from '@astrojs/rss';

export default defineConfig({
  site: 'https://subhadipdatta.github.io',
  base: '/',
  integrations: [
    tailwind(),
    mdx(),
    sitemap(),
    rss()
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  },
  compressHTML: true,
  prefetch: true,
  // Ensure .nojekyll is copied to dist
  publicDir: './public',
});