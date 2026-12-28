# Coffee

Bilingual 3D coffee flavor wheel, origin atlas, brew lab, and tasting journal on Vite, React, and Cloudflare Workers Static Assets (`coffee.hexly.ai`).
Docs: [README](README.md) · [Architecture](docs/architecture.md) · [Content Model](docs/content-model.md) · [Deployment](docs/deployment.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- No `.env`, DB, or API keys needed; run `bun run validate` (format, lint, typecheck, test:coverage, build) before committing. Local Git hook `.githooks/pre-commit` enforces staged `bun fmt --check`, `bun lint --max-warnings=0`, snapshot `bun check` + `bun test`, and `gitleaks` (`git config core.hooksPath .githooks`).
- `bun run build` runs `bun check --no-script && cf build && node scripts/check-budgets.mjs` (emits Build Output v1 to `.cloudflare/output/v1/workers/default/` and enforces bundle budgets).
- `bun run typecheck` runs `cf workers types && bun check --no-script` (generates `.cloudflare/types/index.d.ts`); `bun run check` runs `bun fmt --check --no-script && bun lint --no-script --max-warnings=0 && bun check --no-script`; `bun run dev` / `cf dev` starts local dev.
- `bun run test:e2e` targets local preview (`127.0.0.1:4173`) unless `COFFEE_BASE_URL` is set; never point `COFFEE_BASE_URL` at prod.
- `bun run deploy` runs `validate` + `deploy:check` (`cf deploy --prebuilt --dry-run`) + `cf deploy --prebuilt` using `cloudflare.config.ts`; requires explicit authorization.

## Invariants

- All content ships in-repo; runtime never requires API keys, databases, SQLite, or `.env` files.
- Tasting journal lives in browser `localStorage`; never silently overwrite damaged or incompatible user data.
- Worker serves static Vite assets only (`coffee.hexly.ai`); never add D1, server runtimes, or remote `-test` Workers.
- `/live.json` is the build-emitted static JSON health document per `system1-live` (`/api/live` redirects `301` to `/live.json`), not an application API.
- Ambient audio is synthesized in-browser and stays muted until explicitly enabled by the user.
- MVVM: keep `src/lib` viewmodels/logic free of View/DOM imports and keep page routes thin.
- `package.json` `"version"` is the version authority (rendered as `vX.Y.Z`).
- Prod CD (`pipeline.yml` -> `deploy-worker.yml`, `deploy-cli: cf`) reuses the `.cloudflare/output` B1 artifact (`cf-output-<sha>`) on `main` push and checks `coffee.hexly.ai/live.json` and `/api/live` 301 redirect ([Deployment](docs/deployment.md)).

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml)).

- `L2 Runtime` & `L3 Integration`: `N/A` (static site and static `/live.json`, no app API); docs review is `manual`.
- `L1 Unit`: `bun test` with `base-ci` `lcov_gate.ts` enforcing aggregate 90% lines / 90% functions on `src/lib/**/*.ts` and `src/data/**/*.ts` (excludes `src/data/types.ts`, `src/lib/sound.ts`, `.tsx` views; Bun 1.5 LCOV omits `BRF/BRH` branch records).
- `S2 Lint` gaps (vs Biome): `bun lint` lacks `css/*` rules (e.g. `noDescendingSpecificity`, `noDuplicateProperties`, `noImportantStyles`), `html/*` rules, `performance/noDelete`, and `security.noSecrets` (covered by `gitleaks` in `G1: Secrets` and `.githooks/pre-commit`).
- Local Git hooks: `.githooks/pre-commit` (zero-dep; run `git config core.hooksPath .githooks` on fresh clones).
