import { defineConfig } from 'astro/config';

// Preview build for GitHub Pages. For the live site, set site to
// https://www.etgbjj.co.uk and remove base.
export default defineConfig({
  site: 'https://shane-smy.github.io',
  base: '/etg-website',
});
