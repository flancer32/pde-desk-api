# Development and Runtime

- Path: `ctx/docs/environment/overview.md`
- Template Version: `20260605`
- Changed: `20261105`

Node 24+, npm, installed adsm-ctx, teqfw-platform and teqfw-esm-validator. npm ci installs the locked development tools. Ordinary verification uses an offline temporary package installation and the local TypeScript compiler; no GitHub request or sibling checkout is required afterward.

The public API has no runtime modules or platform dependencies. Browser, Node HTTP and Mobile integrations are not implemented or qualified by these types. Packed artifacts exclude ctx/, .agents/, tests and secrets.
