# Coffee

Bilingual 3D coffee flavor wheel, origin atlas, brew lab, and tasting journal on Vite, React, and Cloudflare Workers Static Assets (`coffee.hexly.ai`).
Docs: [README](README.md) · [Architecture](docs/architecture.md) · [Content Model](docs/content-model.md) · [Deployment](docs/deployment.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- No `.env`, DB, or API keys needed; run `bun run validate` (lint, typecheck, test, build) before committing (no local Git hooks installed).
- `bun run build` runs `tsc -b && cf build && node scripts/check-budgets.mjs` (emits Build Output v1 to `.cloudflare/output/v1/workers/default/` and enforces bundle budgets).
- `bun run typecheck` runs `cf workers types && tsc -b` (generates `.cloudflare/types/index.d.ts`); `bun run dev` / `cf dev` starts local dev.
- `bun run test:e2e` targets local preview (`127.0.0.1:4173`) unless `COFFEE_BASE_URL` is set; never point `COFFEE_BASE_URL` at prod.
- `bun run deploy` runs `validate` + `deploy:check` (`cf deploy --prebuilt --dry-run`) + `cf deploy --prebuilt` using `cloudflare.config.ts`; requires explicit authorization.

## Invariants

- All content ships in-repo; runtime never requires API keys, databases, SQLite, or `.env` files.
- Tasting journal lives in browser `localStorage`; never silently overwrite damaged or incompatible user data.
- Worker serves static Vite assets only (`coffee.hexly.ai`); never add D1, server runtimes, or remote `-test` Workers.
- `/api/live` is a build-emitted static JSON health document, not an application API.
- Ambient audio is synthesized in-browser and stays muted until explicitly enabled by the user.
- MVVM: keep `src/lib` viewmodels/logic free of View/DOM imports and keep page routes thin.
- `package.json` `"version"` is the version authority (rendered as `vX.Y.Z`).
- Prod CD (`pipeline.yml` -> `deploy-worker.yml`, `deploy-cli: cf`) reuses the `.cloudflare/output` B1 artifact (`cf-output-<sha>`) on `main` push and checks `coffee.hexly.ai/api/live` ([Deployment](docs/deployment.md)).

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml)).

- `L2 Runtime` & `L3 Integration`: `N/A` (static site and static `/api/live`, no app API); docs review is `manual`.
- `L1 Unit`: 80% V8 floors on `src/lib/**/*.ts` and `src/data/**/*.ts` (excludes `src/data/types.ts`, `src/lib/sound.ts`, `.tsx` views).
- Local Git hooks: `planned` (none installed; run `bun run validate` manually before commit).
