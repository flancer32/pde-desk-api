# Resource Adapter Contract Verification

- Path: `ctx/docs/verification/architecture/scaffold.md`
- Changed: `20261021`

Primary target: [implementation boundary](../../architecture/overview.md). Secondary targets: [public consumption](../../code/overview.md), [environment](../../environment/overview.md).

L1 Repo Full: `npm run verify` runs package integrity, offline packed-consumer type checks, local type checking, platform/ESM validators, ADSM context validation and packing. `npm pack --dry-run` also inspects the public artifact. Prerequisites: locked dependencies and installed validator CLIs, Node 24+.

The installed artifact must expose the five public concepts as named types and JSDoc aliases. The README Echo, string/array adapters, full JsonValue argument domain and multi-Operation fixtures must compile with strict checking and without skipLibCheck. Essential invalid interfaces must be rejected through used @ts-expect-error directives. test/package/consumer.test.mjs implements these observations using an isolated temporary installation and the installed compiler. No GitHub access or sibling production files are needed after dependency installation.

Passing proves structural contract usability and package boundaries only. It does not prove Resource execution, authorization, current-Grant coordination, Admission, replay, signed results, runtime Code/Definition validation, factual outcome certainty or async safety. No runtime components, DI mapping or Adapter integration exist here. Existing Echo prototypes do not implement this public contract.

Re-run L1 when declarations, exports, tests or context change. Phase II.3.3 runtime integration will require its own applicable group verification. Full Gate/Office/Desk group suites are outside this declaration-only task. Inspect packed filenames and git diff --check before authorized commits. Evidence from individual runs remains separate from this specification.
