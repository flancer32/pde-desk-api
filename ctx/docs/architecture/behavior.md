# Behavior Boundary

- Path: `ctx/docs/architecture/behavior.md`
- Changed: `20261021`

No runtime behavior exists. The root export resolves declarations only.

Future behavior belongs to The future adapter integration boundary; one Desk may compose multiple user-authored adapters. No PDE exchange or startup lifecycle is implemented; do not extract the Gate prototype in this iteration.
