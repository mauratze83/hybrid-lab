# hybrid-lab.org

Astro-Website (statisch), deployt per GitHub Actions auf GitHub Pages, Domain hybrid-lab.org (DNS bei united-domains).
Sprache der Seite: Deutsch, Du-Ansprache, Ich-Perspektive des Betreibers.

## Ton: der Bad Guy mit Augenzwinkern
Hybrid Lab ist die ehrliche Gegenseite zu Hochglanz-Fitness-Instagram, wo alles schön und mühelos aussieht.
- Selbstironie und trockener Witz, vor allem in Einstieg, Übergängen und Fazit. Bewährtes Muster: „Auf Instagram sieht das so aus: … Bei mir: …“.
- Der Witz geht auf Kosten des Hochglanz-Genres oder auf eigene Kosten – nie auf Kosten von Anfängern, Langsamen, Körpern oder namentlich genannten Personen und Marken.
- Selbstironie nur über echte Erlebnisse des Betreibers; nichts erfinden. Ohne echtes Erlebnis: allgemeine Beobachtung statt Ich-Anekdote.
- Fakten bleiben ernst: Zahlen, technische Angaben, Sicherheit und Gesundheit nicht ins Lächerliche ziehen.
- Augenzwinkern, kein Zynismus: Jeder Artikel muss am Ende trotzdem echt weiterhelfen. Etwa ein bis drei Pointen pro Artikel reichen.

## Ausrichtung (seit Dezember 2026)
Hybrid Lab ist Manuels Labor für kleine Projekte, die er mit KI baut (Training, Haus, Energie). Auf der Seite allgemein von „KI“ sprechen, nicht auf Claude festlegen; Claude höchstens beiläufig als genutztes Werkzeug nennen (z. B. „ich nutze Claude“). Kein Affiliate, keine Werbung, kein eigener Instagram-Account mehr; verlinkt wird nur sein privates Instagram (@mauratze, in `site.config.mjs`). Die Startseite verweist auf Speicherklar (speicherklar.de). Perspektivisch kann Hybrid Lab Dachmarke für Speicherklar und weitere Projekte werden.

## Neues Projekt-Artikel anlegen
- Datei `src/content/artikel/<slug>.md` (Slug = URL, kleingeschrieben, Bindestriche, keine Umlaute).
- Frontmatter (Schema in `src/content.config.ts`): `title`, `description` (≤170 Zeichen, SEO), `date`, `category` (Training | Energie | Auto | Alltag),
  `kurz` (Kurzname des Projekts, erscheint auf Startseite und Karten), `stack` (z. B. [KI, intervals.icu]), `tags`, optional `bilder`, `updated` und `draft: true`.
- `seoTitle` (max. 60 Zeichen) setzen: Titel nur fürs Suchergebnis, so formuliert, wie jemand sucht (z. B. „SENEC-Dashboard selbst bauen: PV, Speicher & E-Auto“). `title` bleibt die H1 im gewohnten Ton. `description` ideal 120–160 Zeichen.
- Bei inhaltlichen Nachträgen `updated` setzen (landet als `dateModified` im JSON-LD und als `lastmod` in der Sitemap).
- Bildergalerie: Screenshots als WebP (max. 1600 px breit) unter `public/projekte/<projekt>/`, im Frontmatter `bilder: [{ src, w, h, alt, caption }]`. Das erste Bild ist groß in der Galerie und Vorschaubild der Karte. Persönliche Daten in Screenshots sind für Manuel ok.
- Struktur: kurzer Einstieg im Ton, „Was es kann“, „Wie das zusammenhängt“, Anleitung zum Nachbauen (gern mit Prompt), „Grenzen“, Fazit.
- Nichts erfinden: nur Funktionen, Erlebnisse und Zahlen, die Manuel selbst genannt hat. Keine Gesundheitsdaten-Werte veröffentlichen, Wohnort höchstens „Niederrhein“.
- Keine Affiliate-Links, keine Cookies, keine Tracker, keine externen Skripte.
- Berufliches bleibt draußen: das Chatbot-Dashboard und andere Projekte aus Manuels Job nie erwähnen, auch nicht als Beispiel. Beruf höchstens als „Vollzeitjob“.

## SEO-Technik
- `trailingSlash: 'always'`: interne Links immer mit Schrägstrich am Ende schreiben (`/artikel/<slug>/`, `/ueber/`), sonst kostet jeder Klick eine Weiterleitung.
- Artikel untereinander verlinken, wo es passt; Linktext beschreibt das Ziel.
- Gelöschte oder umbenannte Seiten nie einfach 404 laufen lassen: in `astro.config.mjs` unter `redirects` auf die passendste Seite umleiten.
- Strukturierte Daten: Startseite `WebSite` + `Person`, Artikel `BlogPosting` + `BreadcrumbList` (in `src/pages/artikel/[slug].astro`), über die `jsonLd`-Prop von `Base.astro`.
- Google Search Console: Bestätigungsdatei `public/google0311dde226bca7e6.html` nie löschen. Bing Webmaster Tools: Meta-Tag `msvalidate.01` in `Base.astro` nie entfernen.

## Prüfen & veröffentlichen
`npm run build` muss fehlerfrei durchlaufen; Push auf `main` deployt automatisch.

## Gesundheit
- Keine Heil- oder Leistungsversprechen; bei Training/Gesundheit Hinweis, dass nichts ärztliche Beratung ersetzt.

## Icons & Vorschaubilder
- Vorschaubilder für Link-Vorschauen entstehen automatisch beim Build (`src/lib/og.ts`, `/og/<slug>.png`) – nichts manuell zu tun.
- Logo-Set (Profilbild, Logos, Bildmarke) liegt in `public/brand/`, erzeugt mit `node scripts/brand.mjs`.
- Favicons/App-Icons: nach Logo-Änderung `node scripts/icons.mjs` ausführen und die Dateien in `public/` committen.

## Seitenstruktur
- Startseite: Hero mit „Im Labor“-Liste aller Projekte, Speicherklar-Block, Projektkarten (neuestes groß), Über-mich-Teaser.
- `/artikel` = alle Projekte, `/artikel/<slug>` = Projekt-Artikel, `/ueber` = Über mich. Navigation: Projekte, Über mich.
- Themenfelder zentral in `src/lib/categories.ts` und im Schema; es gibt keine Kategorieseiten mehr.

## Animationen
- Nur `transform`/`opacity` animieren, UI-Bewegungen unter 300 ms, Kurven `--ease-out`/`--ease-in-out` aus `global.css`.
- Hover-Effekte nur im Block `@media (hover: hover) and (pointer: fine)`; jede neue Bewegung braucht eine Variante im `prefers-reduced-motion`-Block.
- Kein Einblenden beim Scrollen, keine Dauerschleifen.
