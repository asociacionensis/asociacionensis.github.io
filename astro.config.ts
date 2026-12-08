import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

/**
 * Every locale the site ships, as a literal tuple rather than `string[]`, so
 * `defineConfig` infers the `'es' | 'ca'` union and `i18n.defaultLocale` is
 * checked against it instead of being accepted as any string.
 */
const LOCALES: ['es', 'ca'] = ['es', 'ca'];

// https://astro.build/config
export default defineConfig({
  site: 'https://asociacionensis.github.io',
  // Org/user site served from the domain root: `build.format` is left at its
  // default ('directory') rather than restated here.
  trailingSlash: 'ignore',
  // Collapses insignificant whitespace in the shipped HTML. This does NOT strip
  // HTML comments — developer notes are written as {/* ... */} so the compiler
  // drops them instead. `true` (lossless whole-document collapse) is kept over
  // the v7 default of 'jsx' because 'jsx' also collapses whitespace inside text
  // runs, which would silently reflow any prose not padded with {' '}.
  compressHTML: true,
  // Spanish is the default and stays unprefixed (`/eventos`); Catalan is
  // prefixed (`/ca/eventos`). Keeping the default locale unprefixed preserves
  // every existing URL, so no canonical link or inbound link is invalidated.
  i18n: {
    defaultLocale: 'es',
    locales: LOCALES,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // /proyectos/recreacion-historica still renders placeholder copy and
      // carries `noindex, follow` (see ProjectPage.astro). Listing it in the
      // sitemap would contradict that directive, so it stays out until its copy
      // lands. The Sant Martí page is written, so it is listed.
      filter: (page) => !/\/proyectos\/recreacion-historica/.test(page),
    }),
    icon({
      // Icons are inlined at build time and bundled locally: the build stays
      // offline and no Iconify runtime ships to the browser. lucide covers the
      // UI glyphs, tabler covers the brand marks (lucide dropped brand logos).
      // Listing them explicitly keeps the icon budget visible and the build fast.
      include: {
        lucide: [
          'arrow-right',
          'calendar',
          'external-link',
          'globe',
          'handshake',
          'languages',
          'mail',
          'map-pin',
          'moon',
          'phone',
          'sun',
          'x',
        ],
        tabler: ['brand-facebook', 'brand-instagram', 'brand-whatsapp'],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});