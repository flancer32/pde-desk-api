---
name: project-conventions
description: Use for every task in the @flancer32/pde-desk-api repository.
---

# Project Conventions

`AGENTS.md` overrides this file.

## Repositories

- `flancer32/pde-desk-api` and `ctx/` are one repository owning exactly `@flancer32/pde-desk-api`.
- Read `ctx/AGENTS.md`, `ctx/docs/filesystem.md` and relevant package context. Canonical PDE meaning belongs to sibling pde-skill, never this context or working evidence.

## Workflow

- Work on main; this overrides any GitHub-skill separate-branch instruction.
- At work start, inspect upstream and the worktree; safely fast-forward main when possible. Never overwrite local work or divergent commits.
- Commit/push only when requested; publishing requires separate authorization.
- Use sandbox_permissions: "require_escalated" initially for known network npm/git operations. Keep local read-only Git inspection and checks in the sandbox.

## Project-local skills

- Inspect skill entries with `ls -la` and resolve symlinks with `readlink -f` before reading them or declaring them absent.

## Communication

- Human: Russian. Code, comments, docs, commits and identifiers: English.
- Report changes, verification and remaining risks.

## Project boundaries

- Public contracts for user-authored Resource adapters. `Pde_Desk_Api_` is reserved only; no runtime mapping or executable component exists.
- Preserve platform-neutral type-only contract package scope. Excluded: Runtime components, DI registration, Desk Core internals and a mandatory pde-resource-* family.
- No PDE behavior is implemented. Keep future dependencies separate from installed dependencies; no speculative adapter APIs.

## Validation

- Run npm test, npm run typecheck, npm run check:context, npm run check:platform, npm run check:esm and npm run pack:check; see `ctx/docs/verification/architecture/scaffold.md` for evidence limits.
- Use installed adsm-ctx for context, teqfw-platform for topology and teqfw-esm-validator for module/type-map rules. Source extension: .mjs. No executable source and no unit mappings are required.
- Check git diff --check, staged filenames, ignored .env and packed file allowlist before commit.

## GitHub

- Every gh command requires sandbox_permissions: "require_escalated" for keyring access. Never read, print, export or replace tokens.
- Multiline GitHub text uses actual line breaks, never literal backslash-n sequences.

## Shared memory

- Shared tracker: flancer32/ai-memo. Source identity: flancer32/pde-desk-api; note path: project/flancer32/pde-desk-api/.
- Every issue names its resolving project(s); these conventions do not authorize issue creation or messaging.
- Cross-repository commits use full GitHub commit URLs.
