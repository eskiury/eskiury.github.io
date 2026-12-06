import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://eskiury.github.io',
  security: { csp: true },
  i18n: { defaultLocale: 'en', locales: ['en', 'es'] },
  devToolbar: { enabled: false },
});
