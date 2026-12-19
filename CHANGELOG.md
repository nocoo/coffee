# Changelog

## v1.0.7 (2026-12-19)

- Migrate project tooling to Bun `1.5.0`: replace Biome, Vitest, and TypeScript CLI with native `bun fmt`, `bun lint`, `bun check`, and `bun test` via `bunfig.toml`.
- Add zero-dependency `.githooks/pre-commit` hook running staged formatting/lint checks, snapshot `bun check` and `bun test`, and `gitleaks`.
- Upgrade `nocoo/base-ci` workflows and actions from `v2026.27` to `v2026.28` (`75d55d9`) and switch CI `S1`/`S2`/`L1` slots to `bun-check`, `bun-lint-fmt`, and `bun-test` with `BUN_VERSION: "1.5.0"`.
- Update `package.json` scripts, `tsconfig.json`, `vite.config.ts`, `bun.lock`, and `AGENTS.md` to match the Bun 1.5 toolchain, and apply one-time formatting across source, HTML, CSS, script, and test files.

## v1.0.6 (2026-12-19)

- Bump `nocoo/base-ci` to `v2026.27` (`a8a3184`) and Node.js to `26.15.1` (CVE-2026-143945).
