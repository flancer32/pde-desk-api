# Resource Adapter Contract Verification

- Path: `ctx/docs/verification/architecture/scaffold.md`
- Changed: `20261116`

Primary target: [implementation boundary](../../architecture/overview.md). Secondary targets: [public consumption](../../code/overview.md), [environment](../../environment/overview.md).

The primary product scenario checks that a consumer can use the public Resource Adapter declarations and ExecutionContext contract. `npm run verify` runs a minimal observation of that scenario, separate from project health checks. Prerequisites are Node 24+ and the locally installed TypeScript compiler under the lockfile-free dependency policy. Command boundaries are described in [test layout](../../code/testing.md).

The declarations must expose the five public concepts as named types and JSDoc aliases. `ExecutionContext.consumer` contains the verified Wire Gate, Account and stable Consumer UUID fields. `npm run verify` checks representative JSDoc adapter usage and rejects essential invalid interfaces, including a missing Consumer identity and writes to readonly identity fields. It skips internal declaration-file checks and does not exercise named imports. For the installed-artifact boundary, the separate [consumer scenario](../product/adapter-consumer.md) checks named exports, declaration files and the packed README example. No GitHub access or sibling production files are needed after dependency installation.

Passing `npm run verify` supports structural contract usability for its fixtures only. It does not prove installed package boundaries, Resource execution, authorization, current Desk-local Policy enforcement, admission, replay, signed results, runtime Code/Definition validation, factual outcome certainty or async safety. This repository owns no runtime components, DI mapping or Adapter execution integration. Existing Echo prototypes do not implement this public contract.

Select checks for the affected declarations, exports, tests or context and the risk of the change. Runtime integration is verified by the relevant consuming package and assembled application; this repository owns no Gate/Office/Desk group suite. Inspect packed filenames and git diff --check before authorized commits. Evidence from individual runs remains separate from this specification.
