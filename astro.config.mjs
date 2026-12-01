import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://abhilashadhar.design',
  integrations: [tailwind()],
});
