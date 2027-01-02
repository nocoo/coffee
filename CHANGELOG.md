# Changelog

## v1.0.10 (2027-01-02)

- Standardize standalone PWA metadata per `system1-pwa`: add `viewport-fit=cover`, dual Basalt L0 `theme-color` (`#f2f2f2` / `#131313`), and iOS standalone web app meta tags (`Coffee`) in `index.html`.
- Migrate browser favicons, 180×180 `apple-touch-icon` (replacing 192px `/icon-192.png`), and `manifest.webmanifest` `192x192` / `512x512` icons to stable `hexly.ai` proxy URLs, and align manifest display metadata.
- Allow `https://hexly.ai` in `public/_headers` CSP `img-src`, lock `manifest-src 'self'`, and configure explicit `application/manifest+json; charset=utf-8` caching headers for `/manifest.webmanifest`.

## v1.0.9 (2026-12-28)

- Retire legacy static `/api/live` artifact and redirect `/api/live` to `/live.json` with HTTP `301` via `public/_redirects`.
- Update CD smoke check, unit tests, and `AGENTS.md` to treat `/live.json` as primary liveness per `system1-live` and verify the `/api/live` 301 redirect.

## v1.0.8 (2026-12-28)

- Add static `/live.json` health endpoint (`{"status":"ok","version":"1.0.8"}`) with `Content-Type: application/json; charset=utf-8`, `Cache-Control: no-store`, and `X-Robots-Tag: noindex` headers in `public/_headers` per `system1-live`, while keeping legacy `/api/live` intact.
- Add unit tests verifying `/live.json` build output, `_headers`, and Static Assets routing, and extend CD smoke verification to check `/live.json`.
- Include recent dependency bumps (`three`, `@types/three`, `vite`, `@cloudflare/vite-plugin`, `@playwright/test`, `lucide-react`) and `nocoo/base-ci` `v2026.29`.

## v1.0.7 (2026-12-19)

- Migrate project tooling to Bun `1.5.0`: replace Biome, Vitest, and TypeScript CLI with native `bun fmt`, `bun lint`, `bun check`, and `bun test` via `bunfig.toml`.
- Add zero-dependency `.githooks/pre-commit` hook running staged formatting/lint checks, snapshot `bun check` and `bun test`, and `gitleaks`.
- Upgrade `nocoo/base-ci` workflows and actions from `v2026.27` to `v2026.28` (`75d55d9`) and switch CI `S1`/`S2`/`L1` slots to `bun-check`, `bun-lint-fmt`, and `bun-test` with `BUN_VERSION: "1.5.0"`.
- Update `package.json` scripts, `tsconfig.json`, `vite.config.ts`, `bun.lock`, and `AGENTS.md` to match the Bun 1.5 toolchain, and apply one-time formatting across source, HTML, CSS, script, and test files.

## v1.0.6 (2026-12-19)

- Bump `nocoo/base-ci` to `v2026.27` (`a8a3184`) and Node.js to `26.15.1` (CVE-2026-143945).
