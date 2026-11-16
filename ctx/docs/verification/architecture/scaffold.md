# Resource Adapter Contract Verification

- Path: `ctx/docs/verification/architecture/scaffold.md`
- Changed: `20261116`

Primary target: [implementation boundary](../../architecture/overview.md). Secondary targets: [public consumption](../../code/overview.md), [environment](../../environment/overview.md).

The primary product scenario checks that a consumer can use the public Resource Adapter declarations and ExecutionContext contract. The intended `npm run verify` command runs a minimal observation of that scenario, separate from project health checks. Prerequisites are Node 24+ and the locally installed TypeScript compiler under the lockfile-free dependency policy. Command implementations are defined by `package.json` and must converge on the boundaries in [test layout](../../code/testing.md).

The declarations must expose the five public concepts as named types and JSDoc aliases. ExecutionContext must require the authenticated Consumer identity tuple and reject writes to readonly identity fields. Representative adapter usage must compile and essential invalid interfaces must be rejected. For the installed-artifact boundary, `test/package/consumer.test.mjs` additionally checks the packed README example, named exports and fixtures using an isolated offline temporary installation and the installed compiler; select this separate check when that boundary is affected. No GitHub access or sibling production files are needed after dependency installation.

Passing proves structural contract usability and package boundaries only. It does not prove Resource execution, authorization, current Desk-local Policy enforcement, admission, replay, signed results, runtime Code/Definition validation, factual outcome certainty or async safety. This repository owns no runtime components, DI mapping or Adapter execution integration. Existing Echo prototypes do not implement this public contract.

Select checks for the affected declarations, exports, tests or context and the risk of the change. Runtime integration is verified by the relevant consuming package and assembled application; this repository owns no Gate/Office/Desk group suite. Inspect packed filenames and git diff --check before authorized commits. Evidence from individual runs remains separate from this specification.
