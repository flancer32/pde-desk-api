# Resource Adapter Contract Verification

- Path: `ctx/docs/verification/architecture/scaffold.md`
- Changed: `20261031`

Primary target: [implementation boundary](../../architecture/overview.md). Secondary targets: [public consumption](../../code/overview.md), [environment](../../environment/overview.md).

L1 Repo Full: `npm run verify` runs package integrity, offline packed-consumer type checks, local type checking, platform/ESM validators, ADSM context validation and packing. `npm pack --dry-run` also inspects the public artifact. Prerequisites: locked dependencies and installed validator CLIs, Node 24+.

The installed artifact must expose the five public concepts as named types and JSDoc aliases. ExecutionContext must require the authenticated Consumer identity tuple and reject writes to readonly identity fields. The README Echo, string/array adapters, full JsonValue argument domain and multi-Operation fixtures must compile with strict checking and without skipLibCheck. Essential invalid interfaces must be rejected through used @ts-expect-error directives. test/package/consumer.test.mjs implements these observations using an isolated temporary installation and the installed compiler. No GitHub access or sibling production files are needed after dependency installation.

Passing proves structural contract usability and package boundaries only. It does not prove Resource execution, authorization, current Desk-local Policy enforcement, admission, replay, signed results, runtime Code/Definition validation, factual outcome certainty or async safety. This repository owns no runtime components, DI mapping or Adapter execution integration. Existing Echo prototypes do not implement this public contract.

Re-run L1 when declarations, exports, tests or context change. Runtime integration is verified by the relevant consuming package and assembled application; this repository owns no Gate/Office/Desk group suite. Inspect packed filenames and git diff --check before authorized commits. Evidence from individual runs remains separate from this specification.
