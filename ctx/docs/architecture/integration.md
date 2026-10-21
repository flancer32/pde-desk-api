# Dependency and Public Boundaries

- Path: `ctx/docs/architecture/integration.md`
- Changed: `20261021`

The root package export is type-only. Consumers may load the canonical declarations through compiler `types` configuration for JSDoc aliases, or use named type exports. See the public README for a complete Echo example and compiler configuration. No sibling source imports or fictitious TeqFW namespace registration are needed.

The future Desk App Composition Root supplies ResourceAdapter[] to Desk Core. Multiple Operations in multiple adapters form one Desk API: Code uniqueness is global to that API. Declarations do not enforce Code syntax, uniqueness, complete Definition validity or factual execution evidence. Runtime validation and duplicate rejection belong to Desk Core integration.

Wire v1 permits general I-JSON Invocation arguments; an Operation Definition may restrict them, including the mandatory baseline object input. Future Desk Core dispatch preserves the original argument structure.

Adapters own Definitions, argument validation, Resource credentials/configuration, interaction, business results and Resource concurrency. Desk Core owns catalog/resolution, Trust/Mount Grants, Admission/replay, execution coordination, signed results and authorized Snapshot publication. Desk App owns selection/configuration and runtime composition. Adapter identity grants no PDE authority.

ExecutionContext exposes only invocationId. No keys, Grant state, Gate Credentials, OAuth2 tokens, authority methods, signing or transport internals cross this boundary. Sync/Promise support alone resolves neither current authorization before Resource interaction nor revocation and Person confirmation during admitted processing.

The [canonical adapter boundary](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/package-architecture.md#resource-adapter-boundary) owns accepted architecture. package.json owns actual dependencies/exports; package-lock.json pins development tools. No production dependencies are added. Development Git dependencies remain permitted by the [verification strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md); dependency updates are intentional, remote-main freshness is not L1.
