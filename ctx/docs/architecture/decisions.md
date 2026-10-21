# Decisions and Deferred Contracts

- Path: `ctx/docs/architecture/decisions.md`
- Changed: `20261021`

Phase II.3.1 approved the minimal public Resource Adapter API; the human Phase II.3.2 task authorizes its type-only implementation on 2026-10-21. Accepted: Operations with individual executors, existing Wire `{format, document}` Definition representation, explicit ExecutionResult, and `ExecutionResult | Promise<ExecutionResult>` execution. Static application composition is sufficient initially.

Apply the canonical [rapid-evolution principle](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/concepts.md#intelligent-operation-and-rapid-evolution): small contracts, independent replaceable components, no unnecessary abstractions, fail fast instead of automatic recovery. Preserve uncertainty explicitly without an evidence framework. Operators make informed decisions about new attempts, including possible repeated effects. Simplicity never weakens authorization, replay or outcome guarantees.

Actual implementation: declarations and package/installed-consumer type tests. Promise-compatible declarations do not implement async authorization/effect coordination. No required adapter identity, lifecycle, plugin manager, registry, recovery instructions, retryability flags or universal Resource error taxonomy.

Deferred: runtime Operation Catalog and dispatch (Phase II.3.3), dynamic adapter registration, current-Grant coordination during async work, revocation/Resource-start serialization, delayed Person confirmation, durable execution state, advanced Resource recovery and diagnostics. These are not promises that all such mechanisms will be needed. No automatic Invocation retries, cancellation protocol or persistent history are selected.

Private version 0.1.0, Apache-2.0, Node 24+ tooling and native ESM without transpilation remain unchanged. Network contracts retain their canonical owners.
