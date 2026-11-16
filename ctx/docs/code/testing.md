# Test Layout

- Path: `ctx/docs/code/testing.md`
- Template Version: `20261104`
- Changed: `20261116`

Project testing checks package health and engineering conventions; product verification checks the declared Resource Adapter contract against the [verification specification](../verification/architecture/scaffold.md). Select the smallest useful check for the changed responsibility and risk. Do not infer runtime authorization or execution from declaration checks.

`npm test` is a very fast local package-health smoke using the installed graph, without network access, temporary installations or end-to-end scenarios. Use focused `test:*` commands for other project checks where useful. `npm run verify` checks the minimal primary product scenario; additional product scenarios may use `verify:*`. Avoid indiscriminate aggregates and duplicate checks. Document each command's actual coverage and prerequisites.

The installed-consumer test in `test/package/consumer.test.mjs` packs the package, installs it offline in an isolated temporary directory and checks its public declarations and README example with the local TypeScript compiler. This is a separately selectable artifact check, not part of the intended `npm test` smoke. JavaScript/JSDoc fixtures in `test/fixtures/` support type checks and are not standalone runtime tests. Keep useful public contract and artifact coverage when changing command boundaries; select the artifact check when its boundary matters.

## Selection and Limits

Select checks using the [canonical verification policy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/verification-and-compatibility.md); external standards follow the [modern-first strategy](https://github.com/flancer32/pde-skill/blob/main/skills/pde-skill/references/implementation/teqfw.md#modern-first-external-standards). `npm run typecheck` checks public declarations and JavaScript/JSDoc fixtures, including expected diagnostics, without transpilation. The commands actually available are defined by `package.json`; their implementation must converge on the command boundaries above. Documentation-only edits use context/affected-reference validation and `git diff --check` without unrelated runtime suites. Deep behavior checks stay with their runtime owner.

The artifact allowlist excludes context, agent materials and tests. This declaration-only package owns no Gate/Office/Desk group suite. Select a relevant consuming App smoke for affected integrations and targeted cross-boundary checks only where risk requires them. Report commands, results and omitted coverage without treating a smoke as full qualification.

## Verification Target Boundary

Keep executable test organization, framework conventions, fixtures, and isolation at the code level. A durable specification under `ctx/docs/verification/` states its primary declared target, observable expectation, applicability, interpretation limits, and blind spots. Distinguish project health checks from product verification; use the project-specific scope and limits above and the `adsm-ctx` testing and verification guidance.
