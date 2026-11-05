# Package Orientation

- Path: `ctx/docs/ai-intro.md`
- Template Version: `20260623`
- Changed: `20261105`

Current scope and exclusions: [product](product/overview.md). Read [architecture](architecture/overview.md), [environment](environment/overview.md), [code](code/overview.md), then [verification](verification/architecture/scaffold.md).

Canonical meaning and [first-party verification strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md) remain externally owned. This repository is private and unpublished. Actual implementation and deferred contracts are distinct.

## Boundary

This orientation routes readers to authoritative project documents; it does not independently define product requirements, architecture contracts, environment constraints, code rules, or operational workflows.

## Project Classification

This private, type-only package defines a portable Resource Adapter programming boundary for Resource developers and Desk implementers. It uses native package/type declarations and has no runtime host or transport. It is not Desk Core, an authorization service, or a Resource execution implementation. ADSM governs this repository context; the externally owned PDE package architecture supplies canonical product meaning.
