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
                input: {
                    type: 'object',
                    properties: {text: {type: 'string'}},
                    required: ['text'],
                    additionalProperties: false
                },
                output: {type: 'string'}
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
            // context.invocationId is available for Resource-local correlation.
            return {
                outcome: 'execution-success',
                data: args.text,
                evidence: {origin: 'desk', effects: 'none', reason: 'Text returned without Resource mutation.'}
            };
        }
    }]
};
```

The example is a contract illustration, not a Desk runtime integration. Wire v1 permits general I-JSON Invocation arguments: objects, arrays, strings, numbers, booleans and null. A particular Operation Definition may restrict that domain; the mandatory baseline JSON Schema Definition requires an object input. Resource-specific input validation belongs to the adapter. Structural TypeScript declarations do not perform runtime JSON Schema validation. Future Desk Core dispatch must preserve the original JSON argument structure.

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
| ResourceOperation | Stable `code`, required `definition` and `execute`, optional `timeoutMs`. Executor accepts `JsonValue` arguments and context, returning `ExecutionResult \| Promise<ExecutionResult>`. |
| OperationDefinition | Complete Wire v1 `{format, document}` export. `document` is I-JSON; no internal JSON Schema model is imposed. |
| ExecutionContext | Only `invocationId`, the Gate-assigned UUID for correlation. It provides neither authority nor idempotency. |
| ExecutionResult | One explicit final outcome, Resource data where applicable, and existing Wire `evidence` fields `origin`, `reason`, `effects`. |

Operation Codes match `^[a-z][a-z0-9_]*$`, at most 32 characters. Codes are unique across **all Operations in all adapters of a Desk**, and must not be reused for unrelated semantics. Add more entries to `operations` for multiple Operations. The future application Composition Root will select/configure adapters and supply a `ResourceAdapter[]` to Desk Core. Static composition is sufficient; no registration call is defined here. Runtime Code/duplicate validation belongs to future Desk Core integration; declarations cannot enforce it.

`timeoutMs` is a nonnegative safe integer Operation Timeout in milliseconds for Gate's existing effective-timeout selection. Zero permits no positive Admission budget. It is not a Resource cancellation timer. The deadline governs Gate waiting and Desk Admission; timely admitted work may continue afterward.

The mandatory baseline Definition format is `urn:pde:definition:json-schema:1`: a nonempty `description`, JSON Schema Draft 2020-12 `input` object with root `type: 'object'`, optional `output`, `constraints`, `annotations` and preserved extensions. See the complete [Wire Definition rules](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/protocols/wire-v1.md#baseline-exported-definition). Other absolute format URIs remain representable and require a mutually understood translator; URIs are identifiers, never automatic fetch instructions. Type checking cannot validate complete schema semantics, I-JSON numeric/string limits or URI syntax.

| Outcome | Required meaning |
| --- | --- |
| `execution-success` | Confirmed successful execution; requires `data` (including JSON null when appropriate) and Desk-owned evidence. Read-only success may have `effects: 'none'`. |
| `execution-error` | Confirmed error; optional Resource error data. Does not imply absence of effects. `none` needs positive executor evidence. |
| `not-executed` | Positive Desk confirmation that Resource execution did not occur; requires `origin: 'desk'`, `effects: 'none'` and a meaningful reason. Never use after possible effects. |
| `unknown-outcome` | Insufficient certainty; optional Resource data. Effects can be `possible`, `confirmed` or `unknown`, never `none`. |

Use concrete, secret-filtered reasons. Resource error data and partial effects remain Resource-specific; there is no universal error taxonomy or Partial Success outcome. Resource origin is a Desk-attributed report, not a Resource signature. An unhandled exception or Promise rejection does not establish nonexecution. Desk Core will eventually construct signed Wire results; adapters return no signatures, routes or transport envelopes.

Adapters own argument validation, Resource interaction, credentials/configuration, business results and Resource concurrency. Desk Core owns the catalog, Trust, Mount Grants, Admission, replay, execution coordination, signed results and authorized Snapshots. Desk App owns composition and runtime integration. This package implements declarations and consumer tests only.

Sync and Promise return types do **not** implement arbitrary asynchronous effectful execution guarantees. Current-Grant coordination before Resource interaction, revocation during admitted work and delayed Person confirmation remain separate design/implementation work for Phase II.3.3. No runtime adapter support, cancellation protocol, automatic retries, exactly-once execution, durable execution history or late-result retrieval is provided. Timeout, rejection or lost connectivity must not be mistaken for confirmed nonexecution. Operators decide consciously whether to issue another Invocation, which may repeat earlier effects.

There is no plugin manager, loading framework, dynamic registration, conversion framework, sandbox, recovery machinery or diagnostic event hierarchy. Context contains no keys, Grants, authority methods, Gate Credentials, OAuth2 tokens, signing capabilities or raw transport. The API is independent of browser, HTTP and mobile environments.

Install development dependencies with `npm ci`. For full L1, run `npm run verify` and `npm pack --dry-run`; checks include an offline installed-artifact JavaScript/JSDoc consumer with positive and negative type cases. Canonical [package architecture](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/package-architecture.md#resource-adapter-boundary), [outcome contract](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/contracts/invocation-execution.md#outcomes-and-failure-evidence) and [verification strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md) retain their authority. Private maintenance [context](ctx/docs/ai-intro.md) is excluded from the artifact.

### Selective verification

`npm run verify:fast` exercises public Resource Adapter declarations and existing JavaScript/JSDoc consumer fixture, including expected diagnostics; packed consumer remains L1. `npm run verify` remains full L1. Select integration and deep checks by the [canonical verification policy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md); see [local commands and limits](ctx/docs/code/testing.md). Standards follow the [modern-first strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/teqfw.md#modern-first-external-standards).
