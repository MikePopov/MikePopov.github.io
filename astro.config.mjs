import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: replace with the real domain before deploying (used for RSS + canonical URLs)
  site: 'https://mpopov.dev',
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
