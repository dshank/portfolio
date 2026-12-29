import { defineConfig } from 'astro/config';

// The site is published at the root of danshank.com. To build it for another
// address, set SITE_URL and BASE_PATH.
export default defineConfig({
  site: process.env.SITE_URL || 'https://danshank.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
