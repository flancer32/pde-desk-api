# Dependency and Public Boundaries

- Path: `ctx/docs/architecture/integration.md`
- Changed: `20261031`

Desk Core combines adapter Operations into one unique Code namespace. The application chooses adapters and Resource configuration. The adapter receives only arguments and Invocation ID; no signing key, OAuth Credential, enrollment/Policy state or transport capability crosses this contract. Adapter executors are responsible for validating arguments before Resource interaction; the type-only contract cannot enforce that ordering. Exceptions do not establish nonexecution. Gate alone owns Invocation timeout; an adapter cannot infer cancellation from Gate expiry. Consumers use public type exports, never sibling source paths.
