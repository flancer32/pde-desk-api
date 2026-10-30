# Implementation Boundary

- Path: `ctx/docs/architecture/overview.md`
- Changed: `20261030`

`types.d.ts` owns the structural ResourceAdapter, ResourceOperation, OperationDefinition, ExecutionContext and ExecutionResult contracts, named exports and ambient aliases. This type-only package has no runtime namespace, Core dependency or platform host. Definitions are complete object documents with current `inputSchema`/`outputSchema` fields. Adapter outcomes are converted to current Wire outcomes by Desk Core; the Adapter API exposes no Wire envelope.
