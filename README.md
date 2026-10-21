# @flancer32/pde-desk-api

Public contracts for user-authored Resource adapters. Scaffold only; PDE behavior is not implemented. Not published. Version 0.1.0 identifies the initial private development baseline.

## Role and boundaries

Target: **Platform-neutral type-only contract package**. Intended responsibility: The future adapter integration boundary; one Desk may compose multiple user-authored adapters.

Excluded: Runtime components, DI registration, Desk Core internals and a mandatory pde-resource-* family. No protocol, authentication, transport, cryptography, admission, registration or serving behavior is implemented here. Applications have no operational entrypoint or start command.

`Pde_Desk_Api_` is reserved only; no runtime mapping or executable component exists.

Intended consumers: Resource adapter authors, Desk Core and Desk applications. Future integrations: No implementation dependencies; public declarations only when approved. No sibling PDE dependencies are installed. There are no approved adapter signatures or published types beyond an empty declaration module.

## Development

Use Node.js 24+ and `npm ci`. Native JavaScript ESM; declaration checking has no transpilation.

```sh
npm test
npm run typecheck
npm run check:context
npm run check:platform
npm run check:esm
npm run pack:check
```

Context and platform checks require the installed `adsm-ctx`, `teqfw-platform` and `teqfw-esm-validator` CLIs. `.env` is local and ignored; no configuration is consumed. The npm file allowlist excludes development contexts, tests and configuration. `private: true` prevents publication; npm availability is not claimed.

## Design status

Open: Resource registration, Definition handoff, execution and compatibility signatures. Node/Mobile Office and Desk communication profiles remain unapproved future work. Package checks establish scaffold integrity only, never PDE interoperability or browser security.

Canonical design ownership remains in pde-skill: [Package architecture](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/implementation/package-architecture.md), [TeqFW strategy](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/implementation/teqfw.md), [Desk component](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/components/desk.md), [Mount lifecycle](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/contracts/desk-mount-lifecycle.md), [Invocation contract](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/contracts/invocation-execution.md), [trust](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/contracts/trust-establishment.md). These are design-authoring references, not private-context prerequisites for consuming the scaffold. Apache-2.0; see LICENSE.
