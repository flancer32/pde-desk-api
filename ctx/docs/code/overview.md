# Code and Public Consumption

- Path: `ctx/docs/code/overview.md`
- Template Version: `20260605`
- Changed: `20261105`

types.d.ts declares the five public concepts, supporting JsonValue and their Pde_Desk_Api_ aliases. Keep all contracts here; do not add runtime modules to host interfaces. src/ remains empty and has no namespace mapping.

Executors receive general JsonValue arguments and limited ExecutionContext. They validate arguments themselves and return an explicit result synchronously or via Promise. Success requires data; not-executed requires Desk evidence with effects none; unknown-outcome cannot assert none. Execution errors may have effects. An exception or rejection does not prove nonexecution. Reasons are meaningful and secret-filtered, not a universal taxonomy.

Declarations express structure, not runtime truth. JSON/I-JSON constraints, Code validation/uniqueness, runtime JSON Schema validation and positive evidence for effects none still need runtime responsibility. timeoutMs denotes the existing Gate timeout policy, not cancellation.

See [test layout](testing.md).
