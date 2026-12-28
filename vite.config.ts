import { cloudflare } from '@cloudflare/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import packageJson from './package.json' with { type: 'json' };

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'service-health',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'api/live',
          source: JSON.stringify({
            status: 'ok',
            component: 'coffee',
            version: packageJson.version,
          }),
        });
        this.emitFile({
          type: 'asset',
          fileName: 'live.json',
          source: JSON.stringify({
            status: 'ok',
            version: packageJson.version,
          }),
        });
      },
    },
    cloudflare(),
  ],
  build: {
    license: { fileName: 'oss-licenses.txt' },
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/\/node_modules\/(three|@react-three\/fiber)\//.test(id)) return 'three';
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
        },
      },
    },
  },
});
