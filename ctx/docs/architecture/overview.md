# Implementation Boundary

- Path: `ctx/docs/architecture/overview.md`
- Changed: `20261021`

types.d.ts is an empty module with a reserved Pde_Desk_Api_ naming prefix and no runtime mapping. The bounded synchronous Echo injection in Desk Core is a prototype seam, not a generic registration API.

Native ESM; application Composition Roots select capabilities explicitly. DI is not an isolation boundary. Public ./lib exports are ordinary ESM factory/capability boundaries, deliberately outside the namespace-addressed src/ component tree. Node delivery entries are separate public subpaths; never import them into a browser.

[Integration](integration.md) owns dependency policy; [decisions](decisions.md) owns limits.
