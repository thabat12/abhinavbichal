// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live URL (used for RSS, sitemap, canonical links). `npm run deploy` sets SITE_URL
// automatically from the AWS stack (your *.cloudfront.net address, or your domain if you add one).
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  integrations: [sitemap()],
  // Emit /about/index.html etc. — works well with S3 + CloudFront
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
