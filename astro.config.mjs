import { defineConfig } from 'astro/config';

// The deploy workflow passes the real address and base path, so the same code
// works at dshank.github.io/portfolio and at danshank.com.
export default defineConfig({
  site: process.env.SITE_URL || 'https://danshank.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
