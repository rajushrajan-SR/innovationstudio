// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * The production domain is set with the SITE_URL environment variable
 * (for example SITE_URL=https://www.example.com in Cloudflare Pages settings).
 * While it is unset, the build omits canonical URLs, og:url and the sitemap,
 * so no placeholder domain is ever published.
 */
const SITE_URL = process.env.SITE_URL?.replace(/\/$/, '') || undefined;

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: SITE_URL ? [sitemap()] : [],
  vite: { plugins: [tailwindcss()] },
});
