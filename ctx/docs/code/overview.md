# Code and Public Consumption

- Path: `ctx/docs/code/overview.md`
- Template Version: `20260605`
- Changed: `20261203`

types.d.ts declares the five public concepts, supporting JsonValue and their Pde_Desk_Api_ aliases. Keep all contracts here; do not add runtime modules to host interfaces. This package has no runtime namespace mapping.

Executors receive general JsonValue arguments and ExecutionContext containing the authenticated Consumer identity in read-only fields. The identity is descriptive authority context, not credentials or an independent authorization grant, and remains separate from arguments. Resource-specific argument, target, result and effect policy applies to reads and writes. Executors validate arguments themselves and return an explicit result synchronously or via Promise. Success requires data; not-executed requires Desk evidence with effects none; unknown-outcome cannot assert none. Execution errors may have effects. An exception or rejection does not prove nonexecution. Reasons are meaningful and secret-filtered, not a universal taxonomy. Type declarations express readonly constraints but do not freeze runtime objects.

Declarations express structure, not runtime truth. JSON/I-JSON constraints, Code validation/uniqueness, runtime JSON Schema validation and positive evidence for effects none still need runtime responsibility. timeoutMs denotes the existing Gate timeout policy, not cancellation.

See [test layout](testing.md).

## Diagnostic applicability

This package is type-only and emits no runtime diagnostics or collection; Resource implementations follow the shared policy without adding logging to this API.

Follow the [first-party diagnostic strategy](https://github.com/flancer32/pde-skill/blob/main/ctx/docs/code/teqfw.md#diagnostic-logging) and [diagnostic acceptance](https://github.com/flancer32/pde-skill/blob/main/ctx/docs/code/verification-and-compatibility.md#distributed-diagnostic-acceptance); these define accepted targets, not proof of implementation.
