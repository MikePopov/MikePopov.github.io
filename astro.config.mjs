import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mikepopov.github.io',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'vitesse-light',
        dark: 'vitesse-dark',
      },
      defaultColor: false,
    },
  },
});
