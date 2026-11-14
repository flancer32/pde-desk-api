# Repository Map

- Path: `ctx/docs/filesystem.md`
- Template Version: `20260707`
- Changed: `20261114`

types.d.ts contains the public type-only Resource Adapter contract and JSDoc aliases. src/ is empty; no runtime modules or DI namespace mapping exist. package.json exports and files declare consumer scope. The project `.npmrc` follows the canonical lockfile-free, fresh dependency policy. test/package/ owns package and installed-artifact verification; test/fixtures/ contains JavaScript/JSDoc type cases. ctx/ is private cognitive context; .agents/ routes maintenance. README.md is the consumer entry; LICENSE and CHANGELOG.md record distribution provenance.

## Boundary

This document is for root-level repository navigation. Follow the applicable local `AGENTS.md` files for deeper directory structure and instructions.
