# Current Decisions

- Path: `ctx/docs/architecture/decisions.md`
- Changed: `20261030`

Keep this package independently consumable because Resource developers should not depend on Desk Core or browser infrastructure. No legacy SDK interface, Gate-owned permission model or transport machinery belongs here. Promise support does not replace a current Desk-local authority decision before effects.
