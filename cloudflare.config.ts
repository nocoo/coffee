import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'd51a8fde361e4be31db17d8c56737c1f',
  worker: {
    name: 'coffee',
    compatibilityDate: '2026-09-11',
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: 'single-page-application',
    },
    domains: ['coffee.hexly.ai'],
  },
});
