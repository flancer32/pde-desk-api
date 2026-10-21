# Code Boundary

- Path: `ctx/docs/code/overview.md`
- Changed: `20261021`

src/.gitkeep preserves the intentionally empty source directory. types.d.ts exports an empty declaration module; no adapter method signatures or runtime namespace exist. The empty declare global block satisfies the installed ESM validator without introducing domain types.

Use native .mjs and JavaScript JSDoc, no transpilation. Runtime-specific discovery belongs only to Composition Roots. No production dependencies are needed.

[Test guidance](testing.md).
