# Development and Runtime

- Path: `ctx/docs/environment/overview.md`
- Template Version: `20260605`
- Changed: `20261116`

Node 24+, npm, and globally installed adsm-ctx, teqfw-platform and teqfw-esm-validator are development prerequisites. Install local development dependencies under the canonical lockfile-free dependency policy. Routine checks use the installed tools and dependency graph without network access or temporary installation. An installed-artifact check may use an isolated offline temporary installation when selected. CI and LIVE must establish a current remote graph each run where applicable.

The public API has no runtime modules or platform dependencies. Browser, Node HTTP and Mobile integrations are not implemented or qualified by these types. Packed artifacts exclude ctx/, .agents/, tests and secrets.
