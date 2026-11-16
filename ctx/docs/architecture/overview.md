# Implementation Boundary

- Path: `ctx/docs/architecture/overview.md`
- Template Version: `20260702`
- Changed: `20261105`

`types.d.ts` owns the structural ResourceAdapter, ResourceOperation, OperationDefinition, ExecutionContext and ExecutionResult contracts, named exports and ambient aliases. ExecutionContext carries the authenticated, read-only Consumer Access identity (`gateId`, `accountId`, `consumerAccessId`) alongside `invocationId`; it is descriptive context, not credentials or an independent grant. Resource-specific argument and target policy belongs to the Resource Adapter, including filtering reads and returned results. This type-only package has no runtime namespace, Core dependency or platform host. Definitions are complete object documents with current `inputSchema`/`outputSchema` fields. Adapter outcomes are converted to current Wire outcomes by Desk Core; the Adapter API exposes no Wire envelope.

## Architecture Boundary and Reading Map

Architecture realizes the [product scope](../product/overview.md) without redefining it. This package separates the portable type contract from the consuming Desk runtime; it owns no runtime state or platform host. [Integration](integration.md) describes the consumer boundary and [decisions](decisions.md) records its rationale. Runtime and test constraints are described at the [environment](../environment/overview.md) and [code](../code/overview.md) levels. Human direction and agent refinement follow the applicable context instructions; report product gaps and architectural drift instead of inventing meaning.
