# Code and Public Consumption

- Path: `ctx/docs/code/overview.md`
- Changed: `20261021`

types.d.ts is an empty module with a reserved Pde_Desk_Api_ naming prefix and no runtime mapping. The bounded synchronous Echo injection in Desk Core is a prototype seam, not a generic registration API.

src/PackageInfo.mjs, where present, remains identity-only and follows the canonical TeqFW type map. lib/ and web/ are ordinary ESM boundaries with their own exported contracts and behavior tests; they are not fictitious DI components. Keep dependencies injected in Core, select implementations in App.

See [test layout](testing.md).
