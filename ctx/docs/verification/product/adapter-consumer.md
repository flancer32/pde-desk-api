# Installed Resource Adapter Consumer

- Path: `ctx/docs/verification/product/adapter-consumer.md`
- Changed: `20261116`

Primary target: the [Resource Adapter product boundary](../../product/overview.md). Related declarations: [implementation boundary](../../architecture/overview.md), [consumer integration](../../architecture/integration.md), [development environment](../../environment/overview.md), and [public consumption](../../code/overview.md).

With Node 24+, npm and locally installed development dependencies, `npm run verify:artifact` packs and installs the type-only package offline in an isolated consumer. The consumer type-checks the installed README adapter and public named types with declaration-file checking enabled, then calls the example's Echo operation with text and a Consumer identity. The expected observation is an `execution-success` containing the supplied text and evidence of no effects. This connects the product use to the architectural contract, distribution environment, declarations and a standalone consumer example.

This observation exercises the README example, not an installed runtime implementation: the package provides types only. It does not establish Desk integration, authenticated identity, authorization, real Resource behavior, transport, or interoperability. The separate [architecture scenario](../architecture/scaffold.md) checks local contract fixtures and essential invalid interfaces.

Use this scenario when the consumer, declarations, example or packed artifact boundary changes. Investigate a failure in the relevant declaration, artifact or example; after correction, rerun the scenario. Individual run evidence is separate from this specification.
