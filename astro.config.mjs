import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.VERIDEX_SITE_URL;
const legacyOrigin = 'https://novadigital.my.id';
const legacyPaths = [
  '/privacy-center/',
  '/privacy-policy/',
  '/privacy-policy/rutinara/',
  '/privacy-policy/calyra-notes/',
  '/privacy-policy/nova-numerica/',
  '/privacy-policy/herdwise/',
  '/privacy-policy/trovana/',
  '/terms-of-service/',
];
const redirects = {
  '/services/': '/publishing/',
  '/portfolio/': '/publishing/',
  ...Object.fromEntries(legacyPaths.map((path) => [path, new URL(path, legacyOrigin).href])),
};

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  redirects,
  integrations: site ? [sitemap({
    filter: (page) => !Object.hasOwn(redirects, new URL(page).pathname),
  })] : [],
});
