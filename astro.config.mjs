import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hybrid-lab.org',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
