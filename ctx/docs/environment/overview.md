# Development and Runtime

- Path: `ctx/docs/environment/overview.md`
- Template Version: `20260605`
- Changed: `20261114`

Node 24+, npm, installed adsm-ctx, teqfw-platform and teqfw-esm-validator. Install development tools under the canonical lockfile-free dependency policy. Ordinary verification uses an offline temporary package installation and the local TypeScript compiler after installation; CI and LIVE must establish a current remote graph each run.

The public API has no runtime modules or platform dependencies. Browser, Node HTTP and Mobile integrations are not implemented or qualified by these types. Packed artifacts exclude ctx/, .agents/, tests and secrets.
