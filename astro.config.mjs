import { defineConfig } from 'astro/config';

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export default defineConfig({
  site: process.env.SITE_URL || (domain ? `https://${domain}` : undefined),
  devToolbar: { enabled: false },
});
