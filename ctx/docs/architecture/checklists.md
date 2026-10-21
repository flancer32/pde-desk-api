# Architecture Review

- Path: `ctx/docs/architecture/checklists.md`
- Changed: `20261021`

Check intended ownership (The future adapter integration boundary; one Desk may compose multiple user-authored adapters) and exclusions (Runtime components, DI registration, Desk Core internals and a mandatory pde-resource-* family) before adding behavior.

Require approved public contracts, correct dependency direction, explicit host composition and [scaffold verification](../verification/architecture/scaffold.md). Package checks do not qualify PDE or platform behavior.
