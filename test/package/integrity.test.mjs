import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
test('package exposes its public type declarations', async () => {
    const manifest = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
    assert.equal(manifest.private, true);
    assert.equal(new URL(manifest.exports['.'].types, root).href, new URL(manifest.types, root).href);
    await access(new URL(manifest.types, root));
});
