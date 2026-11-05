# Current Decisions

- Path: `ctx/docs/architecture/decisions.md`
- Template Version: `20260605`
- Changed: `20261105`

Keep this package independently consumable because Resource developers should not depend on Desk Core or browser infrastructure. No legacy SDK interface, Gate-owned permission model or transport machinery belongs here. Promise support does not replace a current Desk-local authority decision before effects.

## Decision Records

Record durable architectural decisions, their reasoning, and relevant rejected alternatives here. Do not use this document as a changelog or backlog.
