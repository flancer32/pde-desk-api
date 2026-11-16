# @flancer32/pde-desk-api

Small, type-only public boundary for JavaScript Resource adapters. Private, unpublished Apache-2.0 development package; Node.js 24+ development tooling. There is no runtime entry point or TypeScript transpilation.

An adapter supplies Operations; each Operation supplies its own Definition and executor. A conceptual Echo adapter in JavaScript/JSDoc:

```js
/** @type {Pde_Desk_Api_ResourceAdapter} */
export const echo = {
    operations: [{
        code: 'echo',
        definition: {
            format: 'urn:pde:definition:json-schema:1',
            document: {
                description: 'Return the supplied text.',
                inputSchema: {
                    type: 'object',
                    properties: {text: {type: 'string'}},
                    required: ['text'],
                    additionalProperties: false
                },
                outputSchema: {type: 'string'}
            }
        },
        execute(args, context) {
            if (args === null || typeof args !== 'object' || Array.isArray(args)
                || typeof args.text !== 'string' || Object.keys(args).length !== 1) {
                return {
                    outcome: 'not-executed',
                    evidence: {origin: 'desk', effects: 'none', reason: 'Expected only a text string.'}
                };
            }
            // The verified identity is separate from arguments, so argument fields cannot replace it.
            // Resource policy can restrict this Consumer Access to particular targets, including reads.
            const {gateId, accountId, consumerAccessId} = context.consumer;
            // invocationId remains available for Resource-local correlation.
            return {
                outcome: 'execution-success',
                data: args.text,
                evidence: {origin: 'desk', effects: 'none', reason: 'Text returned without Resource mutation.'}
            };
        }
    }]
};
```

The example illustrates the Resource Adapter contract. Current Wire Invocation arguments are JSON objects; the generic API `JsonValue` type also serves Resource results and directly composed adapter helpers. The adapter validates its input before Resource interaction. TypeScript declarations do not perform runtime JSON Schema validation. Desk Core performs current local authorization and preserves the supplied argument object. The separate, read-only `consumer` identity is populated from the verified Wire context; it is descriptive authority context rather than an independent grant or credential. Resource policy may restrict arguments, targets, returned results and effects according to this identity, for reads as well as writes. A refusal before effects uses `not-executed` with `effects: 'none'` and a sanitized reason.

For JSDoc aliases, include this package's declarations in the consumer program. For example, after installation:

```json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "strict": true,
    "noEmit": true,
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "types": ["@flancer32/pde-desk-api"]
  },
  "include": ["*.js"]
}
```

The five concepts are also named type exports at the package root (`ResourceAdapter`, `ResourceOperation`, `OperationDefinition`, `ExecutionContext`, `ExecutionResult`); their `Pde_Desk_Api_` aliases are available to JSDoc. `JsonValue` is an exported supporting type for JSON data. No runtime import is needed.

| Type | Meaning |
| --- | --- |
| ResourceAdapter | An `operations` collection, with no adapter Code, lifecycle or independent authorization identity. |
| ResourceOperation | Stable `code`, required `definition` and `execute`. Executor accepts `JsonValue` arguments and context, returning `ExecutionResult \| Promise<ExecutionResult>`. |
| OperationDefinition | Complete current `{format, document}` export. `document` is an I-JSON object. |
| ExecutionContext | Gate-assigned `invocationId` plus read-only `consumer` identity (`gateId`, `accountId`, `consumerAccessId`) from authenticated Wire context. The identity is descriptive authority context, not credentials or an independent authorization grant. |
| ExecutionResult | One explicit final outcome, Resource data where applicable, and adapter evidence fields `origin`, `reason`, `effects`. |

Operation Codes match `^[a-z][a-z0-9_]*$`, at most 32 characters. Codes are unique across **all Operations in all adapters of a Desk**, and must not be reused for unrelated semantics. Add more entries to `operations` for multiple Operations. The application Composition Root selects/configures adapters and supplies a `ResourceAdapter[]` to Desk Core. Static composition is sufficient; no registration call is defined here. Runtime Code/duplicate validation belongs to Desk Core; declarations cannot enforce it.

Operation timeout belongs only to `definition.document.timeoutMs`, an optional positive millisecond value used by Gate's timeout selection. It is neither a Desk admission deadline nor Resource cancellation. The Adapter API has no duplicate Operation timeout field.

The baseline Definition format is `urn:pde:definition:json-schema:1`: a nonempty `description`, JSON Schema 2020-12 `inputSchema`, optional `outputSchema` and optional positive `timeoutMs`. See [Operation Definitions](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/contracts/operation-discovery-exposure.md#operation-definitions). Other format URIs remain representable and require a suitable translator; no automatic schema fetching is implied. Types do not prove complete schema semantics or I-JSON limits.

| Outcome | Required meaning |
| --- | --- |
| `execution-success` | Confirmed successful execution; requires `data` (including JSON null when appropriate) and Desk-owned evidence. Read-only success may have `effects: 'none'`. |
| `execution-error` | Confirmed error; optional Resource error data. Does not imply absence of effects. `none` needs positive executor evidence. |
| `not-executed` | Positive Desk confirmation that Resource execution did not occur; requires `origin: 'desk'`, `effects: 'none'` and a meaningful reason. Never use after possible effects. |
| `unknown-outcome` | Insufficient certainty; optional Resource data. Effects can be `possible`, `confirmed` or `unknown`, never `none`. |

Use concrete, secret-filtered reasons. Resource error data and partial effects remain Resource-specific; there is no universal error taxonomy or Partial Success outcome. Resource origin is a Desk-attributed report, not a Resource signature. An unhandled exception or Promise rejection does not establish nonexecution. Desk Core constructs signed current Wire results; adapters return no signatures, routes or transport envelopes.

Adapters own argument validation, Resource interaction, credentials/configuration, business results and Resource concurrency. Desk Core owns the catalog, identity/trust, Office attachments, enrollment, Desk-local Policies, replay, execution coordination and signed results. Desk Web owns browser composition and runtime integration. This package implements declarations and consumer tests only.

Sync and Promise return types do not independently guarantee current authorization before delayed effects. Desk Core and Resource integration must preserve the current local Policy check before Resource initiation; a Person confirmation does not replace that decision. No automatic retry, cancellation protocol, exactly-once execution or late-result retrieval is promised. Timeout or lost connectivity is not positive evidence of nonexecution. Consumer decides whether another Invocation is appropriate.

There is no plugin manager, loading framework, dynamic registration, conversion framework, sandbox, recovery machinery or diagnostic event hierarchy. ExecutionContext contains no keys, Policies, authority methods, Gate Credentials, OAuth2 tokens, signing capabilities or raw transport. Its `readonly` declarations are compile-time constraints; the declarations do not freeze runtime objects. The API is independent of browser, HTTP and mobile environments.

Install development dependencies with `npm install`. Canonical [package architecture](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/package-architecture.md#resource-adapter-boundary), [outcome contract](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/contracts/invocation-execution.md#outcomes-and-failure-evidence) and [verification strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md) retain their authority. Private maintenance [context](ctx/docs/ai-intro.md) is excluded from the artifact.

### Selective verification

| Command | Purpose |
| --- | --- |
| `npm test` | Fast, offline package-health smoke; checks package identity and the type-only boundary. |
| `npm run verify` | Checks the public Resource Adapter contract using TypeScript and JavaScript/JSDoc fixtures, including expected errors. Requires installed development dependencies. |
| `npm run test:artifact` | Packs and installs the package offline in a temporary directory, then checks the README example, named exports and type fixtures as an installed consumer. Requires npm and the local TypeScript compiler. |
| `npm run check:context`, `npm run check:esm`, `npm run check:platform` | Run individual project checks using the respective globally installed validators. |
| `npm run pack:check` | Inspect the package contents without publishing. |

These checks establish package and type-contract properties; they do not establish Resource execution, authorization or interoperability. Select checks by the [canonical verification policy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md); see [local commands and limits](ctx/docs/code/testing.md). Standards follow the [modern-first strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/teqfw.md#modern-first-external-standards).
