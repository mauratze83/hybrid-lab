import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

const SITE = 'https://hybrid-lab.org';

// Letzte Änderung je Artikel (updated, sonst date) für <lastmod> in der Sitemap
const lastmod = {};
for (const file of readdirSync('./src/content/artikel')) {
  if (!file.endsWith('.md')) continue;
  const fm = readFileSync(`./src/content/artikel/${file}`, 'utf8').split('---')[1] ?? '';
  const d = fm.match(/^updated:\s*(\S+)/m)?.[1] ?? fm.match(/^date:\s*(\S+)/m)?.[1];
  if (d) lastmod[`${SITE}/artikel/${file.replace(/\.md$/, '')}/`] = new Date(d).toISOString();
}
const newest = Object.values(lastmod).sort().at(-1);

// Alte URLs (Ausrüstungs-Artikel und Kategorieseiten bis Dezember 2026) → passende neue Seite.
// GitHub Pages kann keine 301; Astro erzeugt Weiterleitungsseiten mit Canonical auf das Ziel.
const ALL = '/artikel/';
const redirects = {
  '/artikel/marathon-und-70-3-in-einem-jahr': '/artikel/duesseldorf-3-30-lauf-coach-mit-claude/',
  '/artikel/asics-megablast-superblast-3-schuhrotation': ALL,
  '/artikel/indoor-radtraining-ausruestung': ALL,
  '/artikel/kettlebell-training-fuer-laeufer-und-triathleten': ALL,
  '/artikel/laufen-im-winter-kleidung': ALL,
  '/artikel/rad-setup-rose-xlite-van-rysel-d100-rouvy': ALL,
  '/artikel/sportstech-spad1000-laufband': ALL,
  '/artikel/supplements-meine-routine': ALL,
  '/artikel/themagic5-schwimmbrille': ALL,
  '/kategorie/laufen': '/artikel/duesseldorf-3-30-lauf-coach-mit-claude/',
  '/kategorie/rad': ALL,
  '/kategorie/schwimmen': ALL,
  '/kategorie/triathlon': ALL,
  '/kategorie/hybrid-training': '/artikel/training-os-trainings-dashboard/',
  '/kategorie/ausruestung': ALL,
  '/kategorie/ernaehrung': ALL,
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !Object.keys(redirects).some((r) => page === `${SITE}${r}/`),
      serialize(item) {
        if (lastmod[item.url]) item.lastmod = lastmod[item.url];
        else if (item.url === `${SITE}/` || item.url === `${SITE}/artikel/`) item.lastmod = newest;
        return item;
      },
    }),
  ],
});
