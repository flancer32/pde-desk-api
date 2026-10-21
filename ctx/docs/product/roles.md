# Consumers and Authority

- Path: `ctx/docs/product/roles.md`
- Changed: `20261021`

Intended consumers: Resource adapter authors, Desk Core and Desk applications. Intended responsibility: The future adapter integration boundary; one Desk may compose multiple user-authored adapters.

Human maintainers approve public contracts. No new operator, trust or permission authority is introduced by package discovery or DI. Excluded responsibility: Runtime components, DI registration, Desk Core internals and a mandatory pde-resource-* family.
