# Package Structure

- Path: `ctx/docs/architecture/structure.md`
- Changed: `20261021`

One private repository owns one npm artifact, `@flancer32/pde-desk-api`. The package is a platform-neutral type-only contract package.

`Pde_Desk_Api_` is reserved only; no runtime mapping or executable component exists.

Consumers select implementations at explicit runtime-specific Composition Roots; a namespace declaration is not application activation. No shared monorepo, server assembly or universal registry is introduced.
