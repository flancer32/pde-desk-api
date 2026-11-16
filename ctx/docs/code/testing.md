# Test Layout

- Path: `ctx/docs/code/testing.md`
- Template Version: `20261104`
- Changed: `20261105`

When full L1 is selected, run `npm run verify` and `npm pack --dry-run` after installing the committed dependency graph. node:test owns test/package; TypeScript checks declarations and JavaScript/JSDoc fixtures without transpilation.

The installed-consumer test packs the actual package, installs it offline into an isolated temporary directory and resolves its declarations through installed metadata. It type-checks the packed README Echo example, multiple Operations with sync and Promise executors, multiple adapter composition and named exports. Object Echo, string and array adapters plus calls with every JsonValue variant verify the full argument domain. Ten @ts-expect-error checks reject missing executor, missing Definition, invalid outcome, missing success data, contradictory nonexecution, contradictory unknown effects, missing Consumer identity and writes to read-only identity fields; unused directives fail compilation. The existing local TypeScript compiler is tooling only, not a sibling source dependency.

The artifact allowlist excludes context, agent materials and tests. No runtime imports of interfaces or network access are needed. No full Gate/Office/Desk group suites apply to this declaration-only iteration. [Verification specification](../verification/architecture/scaffold.md) owns interpretation and limits.

## Local Fast and Scope Selection

Select checks using the [canonical verification policy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md); external standards follow the [modern-first strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/teqfw.md#modern-first-external-standards). After explicit locked installation, routine L0 is `npm run verify:fast`:

```bash
npm run typecheck
```

Public Resource Adapter declarations and existing JavaScript/JSDoc consumer fixture, including expected diagnostics; packed consumer remains L1. This bounded check does not replace full L1 or cross-package qualification. Documentation-only edits use context/affected-reference validation and `git diff --check` without unrelated runtime suites. Deep behavior checks stay at their owner; signatures, authority, Desk-local Policies, replay, durable state and uncertainty changes require their targeted negative/failure coverage.

`npm run verify` retains the complete L1 suite. This package owns no App group command; select the relevant consuming App smoke for integration changes and targeted L3 only for cross-boundary risk. Report exact commands/results and omitted levels.

## Verification Target Boundary

Keep executable test organization, framework conventions, fixtures, and isolation at the code level. A durable specification under `ctx/docs/verification/` states its primary declared target, observable expectation, applicability, interpretation limits, and blind spots. Distinguish project health checks from product verification; use the project-specific scope and limits above and the `adsm-ctx` testing and verification guidance.
