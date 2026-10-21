# Scaffold Verification

- Path: `ctx/docs/verification/architecture/scaffold.md`
- Changed: `20261021`

Primary target: [package architecture](../../architecture/structure.md) and [decisions](../../architecture/decisions.md). Secondary targets: [code](../../code/overview.md) and [environment](../../environment/overview.md).

## Expected corridor

Exactly `@flancer32/pde-desk-api`, private version 0.1.0, Apache-2.0, ESM, Node >=24; required context, declarations, source and tests exist. `Pde_Desk_Api_` is reserved only; no runtime mapping or executable component exists. No PDE functionality or operational start script exists.

## Acquisition and prerequisites

Use Node 24+, npm ci and installed validation CLIs. Maintainers can execute these locally; network install and Git pushes require the environment's permissions.

- npm test: real manifest and type-only integrity assertions.
- npm run typecheck: compiler checks of actual source/tests/declarations without emission.
- npm run check:context: adsm-ctx validate; classify errors and warnings separately.
- npm run check:platform: teqfw-platform .; inspect JSON valid and every violation. Type-only package: no runtime plugin mapping is required. The installed validator accepts an empty test/unit root retained by .gitkeep; no runtime-plugin exemption is needed. Never add fake code to satisfy tooling.
- npm run check:esm: teqfw-esm-validator .; validate source form and package type-map integrity.
- npm run pack:check: inspect actual tarball filenames; only package.json, README.md, LICENSE, CHANGELOG.md, types.d.ts are allowed. Never include ctx/, .agents/, local .env, secrets or unrelated private files.
- git check-ignore .env must succeed; git ls-files .env must be empty. Verify required files, untracked .env existence, staged filenames and git diff --check.
- Before push, commit only reviewed scaffold files on main. After push, compare remote main SHA with HEAD and require a clean worktree.

## Interpretation and lifecycle

Passing checks proves scaffold integrity only. It does not prove PDE conformance, protocol behavior, authentication, storage isolation, key custody or a deployable browser/Node application. Re-run applicable checks whenever source, metadata, context, compiler settings or packaging changes. Preserve failures as actual run evidence; do not weaken contracts to silence tools.
