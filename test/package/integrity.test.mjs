import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
test('package identity and publication guard preserve the type-only boundary', async () => {
    const manifest = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
    assert.equal(manifest.name, '@flancer32/pde-desk-api');
    assert.equal(manifest.version, '0.1.0');
    assert.equal(manifest.type, 'module');
    assert.equal(manifest.license, 'Apache-2.0');
    assert.equal(manifest.engines.node, '>=24.0.0');
    assert.equal(manifest.private, true);
    assert.deepEqual(manifest.exports['.'], {types: './types.d.ts'});
    assert.equal(manifest.scripts.start, undefined);
    for (const spec of Object.values(manifest.dependencies ?? {})) assert.match(spec, /^(git\+https:\/\/github.com\/|[0-9])/);
    assert.equal(manifest.teqfw, undefined);
    assert.deepEqual(await readdir(new URL("src/", root)), [".gitkeep"]);
    assert.equal((await readFile(new URL("types.d.ts", root), "utf8")).trim().split("\n").at(-1), "export {};");
});
