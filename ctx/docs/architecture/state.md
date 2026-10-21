# State Ownership

- Path: `ctx/docs/architecture/state.md`
- Changed: `20261021`

No durable state, credentials, transport sessions, timers or process-global registry exist in this scaffold.

Future local responsibility: The future adapter integration boundary; one Desk may compose multiple user-authored adapters. Physical storage and runtime facilities do not transfer logical authority. Exact persistence and capability contracts require design.
