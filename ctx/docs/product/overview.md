# Product Scope

- Path: `ctx/docs/product/overview.md`
- Changed: `20261021`

Purpose: Public contracts for user-authored Resource adapters. Intended consumers: Resource adapter authors, Desk Core and Desk applications.

Scaffold only; PDE behavior is not implemented. Not published. Version 0.1.0 identifies the initial private development baseline.

Intended ownership: The future adapter integration boundary; one Desk may compose multiple user-authored adapters. Exclusions: Runtime components, DI registration, Desk Core internals and a mandatory pde-resource-* family. Scaffold identity is engineering evidence only.

[Package architecture](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/implementation/package-architecture.md), [TeqFW strategy](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/implementation/teqfw.md), [Desk component](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/components/desk.md), [Mount lifecycle](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/contracts/desk-mount-lifecycle.md), [Invocation contract](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/contracts/invocation-execution.md), [trust](https://github.com/flancer32/pde-skill/blob/96400f5410eaf5d913e94bb7b02181ae8cc689da/skills/pde-skill/references/contracts/trust-establishment.md).
