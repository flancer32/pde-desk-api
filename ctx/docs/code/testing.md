# Test Layout

- Path: `ctx/docs/code/testing.md`
- Changed: `20261021`

Run `npm run verify` and `npm pack --dry-run` after installing the committed dependency graph. node:test owns test/package; TypeScript checks declarations and JavaScript/JSDoc fixtures without transpilation.

The installed-consumer test packs the actual package, installs it offline into an isolated temporary directory and resolves its declarations through installed metadata. It type-checks the packed README Echo example, multiple Operations with sync and Promise executors, multiple adapter composition and named exports. Object Echo, string and array adapters plus calls with every JsonValue variant verify the full argument domain. Six @ts-expect-error checks reject missing executor, missing Definition, invalid outcome, missing success data, contradictory nonexecution and contradictory unknown effects; unused directives fail compilation. The existing local TypeScript compiler is tooling only, not a sibling source dependency.

The artifact allowlist excludes context, agent materials and tests. No runtime imports of interfaces or network access are needed. No full Gate/Office/Desk group suites apply to this declaration-only iteration. [Verification specification](../verification/architecture/scaffold.md) owns interpretation and limits.
