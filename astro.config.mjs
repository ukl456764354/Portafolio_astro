import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://JesusGaAl.github.io',
  base: '/Portafolio_astro',
  integrations: [mdx(), sitemap(), tailwind()]
});
