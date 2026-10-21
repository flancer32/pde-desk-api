# Implementation Boundary

- Path: `ctx/docs/architecture/overview.md`
- Changed: `20261021`

The root types.d.ts owns the public structural contracts, named type exports and Pde_Desk_Api_ JSDoc aliases. There are no runtime modules or DI namespace mappings. The API is platform-independent and depends on no Core, App, Resource or transport package.

ResourceAdapter contains Operations with individual executors. ResourceOperation supplies stable Code, complete Wire-format Definition, execute and optional timeoutMs. ExecutionContext contains only Invocation ID for correlation. ExecutionResult preserves four accepted outcomes and the existing Wire origin/reason/effects fields; it introduces no separate evidence framework.

Application Composition Roots will select and configure adapters statically. Desk Core will own PDE authorization and execution coordination. The bounded synchronous Echo injection in current Desk Core is a prototype seam, not an implementation of this API.

[Integration](integration.md) owns responsibility boundaries; [decisions](decisions.md) owns accepted choices and deferrals.
