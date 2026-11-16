# Public Resource Adapter Contract

- Path: `ctx/docs/product/overview.md`
- Template Version: `20260702`
- Changed: `20261105`

This package owns the small platform-independent Resource Adapter programming boundary. Resource developers supply Operation Definitions, argument validation and execution outcomes. Infrastructure owns signing, transport, enrollment and Desk Policies. The [canonical package architecture](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/package-architecture.md#resource-adapter-boundary) owns PDE meaning.

## Product Use and Boundaries

Resource developers define Operations, validate arguments, enforce Resource-specific policy and return execution outcomes through the public Adapter contract. Desk infrastructure incorporates those Operations and owns generic authority, signing and delivery; this package does not provide those infrastructure capabilities. The contract is a programming boundary, not a complete runtime or proof of execution. Executors receive the authenticated Consumer Access identity as descriptive context so a Resource can apply its own local policy to arguments, targets, returned results and effects, including reads. That identity is not a credential or independent authorization grant.

The product scope, ownership and exclusions are summarized here; architecture and implementation details are refined in [architecture](../architecture/overview.md) and [code](../code/overview.md). Canonical PDE terminology and wider product meaning remain at the linked package architecture.
