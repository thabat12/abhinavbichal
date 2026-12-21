// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Your live URL (used for RSS, sitemap, canonical links). Update if the domain differs.
export default defineConfig({
  site: 'https://abhinavbichal.com',
  integrations: [sitemap()],
  // Emit /about/index.html etc. — works well with S3 + CloudFront
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
