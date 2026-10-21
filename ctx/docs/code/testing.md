# Test Ownership

- Path: `ctx/docs/code/testing.md`
- Changed: `20261021`

test/package/integrity.test.mjs asserts manifest guardrails, empty source and absent DI mapping. There are no production components requiring unit mappings. test/unit/.gitkeep retains the empty root required by the installed topology validator.

Selected source extension: .mjs. No unit-test exclusions are declared. npm test uses node:test; npm run typecheck checks source, tests and declarations using the local ai-memo compiler template, scoped to owned files rather than entire dependency trees.

[Durable verification](../verification/architecture/scaffold.md) owns checks and evidence limits.
