# Package Purpose

- Path: `ctx/docs/product/overview.md`
- Changed: `20261021`

Public Resource adapter contracts. This repository owns exactly `@flancer32/pde-desk-api`, a private, unpublished type-only package.

Phase II.3.2 implements five public concepts: ResourceAdapter, ResourceOperation, OperationDefinition, ExecutionContext and ExecutionResult. JavaScript/JSDoc consumers can describe multiple adapters and Operations with individual synchronous or Promise-returning executors. No runtime Adapter support is implemented.

Runtime components, DI registration, Desk Core internals and a mandatory pde-resource-* family are excluded. The canonical [Desk component](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/components/desk.md) owns PDE meaning. Package tests prove declarations and installed consumption, not network conformance.
