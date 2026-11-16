# Dependency and Public Boundaries

- Path: `ctx/docs/architecture/integration.md`
- Template Version: `20260605`
- Changed: `20261105`

Desk Core combines adapter Operations into one unique Code namespace. The application chooses adapters and Resource configuration. The adapter receives arguments, Invocation ID and the authenticated Consumer Access identity tuple (`gateId`, `accountId`, `consumerAccessId`) from verified Wire context. The identity is read-only descriptive authority context; no signing key, OAuth Credential, enrollment/Policy state or transport capability crosses this contract. Resource adapters own policy checks for their arguments, targets, returned results and external effects, including reads. They validate arguments before Resource interaction; the type-only contract cannot enforce that ordering. A refusal before effects is reported as `not-executed` with `effects: 'none'` and a sanitized reason. Exceptions do not establish nonexecution. Gate alone owns Invocation timeout; an adapter cannot infer cancellation from Gate expiry. Consumers use public type exports, never sibling source paths.

## Integration Change Boundary

Describe new architectural integrations explicitly before implementation and retain the public contract boundary. Surface any conflict with [product scope](../product/overview.md) rather than silently expanding it.
