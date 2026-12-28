import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import cloudflareConfig from '../cloudflare.config';
import packageJson from '../package.json';
import viteConfig from '../vite.config';

describe('static /live.json health contract', () => {
  it('emits live.json and legacy api/live matching package.json version', () => {
    const plugins = Array.isArray(viteConfig.plugins) ? viteConfig.plugins.flat() : [];
    const healthPlugin = plugins.find(
      (plugin): plugin is { name: string; generateBundle: () => void } =>
        typeof plugin === 'object' &&
        plugin !== null &&
        'name' in plugin &&
        plugin.name === 'service-health',
    );
    expect(healthPlugin).toBeDefined();

    const emitted: Array<{ fileName: string; source: string }> = [];
    const generateBundle = healthPlugin!.generateBundle as unknown as (this: {
      emitFile: (file: { type: string; fileName: string; source: string }) => void;
    }) => void;
    generateBundle.call({
      emitFile(file) {
        emitted.push({ fileName: file.fileName, source: file.source });
      },
    });

    const liveJson = emitted.find((file) => file.fileName === 'live.json');
    const apiLive = emitted.find((file) => file.fileName === 'api/live');
    expect(liveJson).toBeDefined();
    expect(apiLive).toBeDefined();
    expect(Buffer.byteLength(liveJson!.source, 'utf8')).toBeLessThanOrEqual(4096);
    expect(JSON.parse(liveJson!.source)).toEqual({
      status: 'ok',
      version: packageJson.version,
    });
    expect(JSON.parse(apiLive!.source)).toEqual({
      status: 'ok',
      component: 'coffee',
      version: packageJson.version,
    });
  });

  it('configures /live.json static asset headers in public/_headers', () => {
    const headers = readFileSync(resolve(import.meta.dirname, '../public/_headers'), 'utf8');
    expect(headers).toMatch(
      /\/live\.json\n\s+! Cache-Control\n\s+Content-Type: application\/json; charset=utf-8\n\s+Cache-Control: no-store\n\s+X-Robots-Tag: noindex/,
    );
  });

  it('serves /live.json via Static Assets without forcing Worker invocation', () => {
    const worker = (cloudflareConfig as { worker?: { assets?: { runWorkerFirst?: unknown } } })
      .worker;
    expect(worker?.assets?.runWorkerFirst).not.toBe(true);
  });
});
