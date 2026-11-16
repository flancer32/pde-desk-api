import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, readFile, writeFile, rm, copyFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const root = fileURLToPath(new URL('../../', import.meta.url));
test('installed declarations type-check README Echo, full JSON arguments, multiple Operations and essential negative cases', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pde-adapter-consumer-'));
    const env = {...process.env}; delete env.npm_config_allow_scripts;
    /** @param {string} cmd @param {string[]} args @param {string} [cwd] @returns {string} */
    const run = (cmd, args, cwd = dir) => execFileSync(cmd, args, {cwd, env, encoding: 'utf8', stdio: 'pipe'});
    try {
        const packed = JSON.parse(run('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', dir], root));
        const pack = Array.isArray(packed) ? packed[0] : Object.values(packed)[0];
        assert.deepEqual(pack.files.map(/** @param {{path: string}} file */ file => file.path).sort(),
            ['CHANGELOG.md', 'LICENSE', 'README.md', 'package.json', 'types.d.ts']);
        await writeFile(join(dir, 'package.json'), JSON.stringify({private: true, type: 'module'}));
        run('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', join(dir, pack.filename)]);
        const installed = join(dir, 'node_modules/@flancer32/pde-desk-api');
        const readme = await readFile(join(installed, 'README.md'), 'utf8');
        const example = readme.match(/```js\n([\s\S]*?)```/);
        assert.ok(example, 'README contains a JavaScript adapter example');
        await writeFile(join(dir, 'echo.js'), example[1]);
        await copyFile(join(root, 'test/fixtures/adapters.js'), join(dir, 'adapters.js'));
        await writeFile(join(dir, 'composition.js'), `import {echo} from './echo.js';
            import {multiple, stringInput, arrayInput} from './adapters.js';
            /** @type {Pde_Desk_Api_ResourceAdapter[]} */
            export const adapters = [echo, multiple, stringInput, arrayInput];
            const context = {invocationId: '00000000-0000-4000-8000-000000000000', consumer: {
                gateId: 'gate-1', accountId: 'account-1', consumerAccessId: 'access-1'
            }};
            echo.operations[0].execute({text: 'Echo'}, context);
            stringInput.operations[0].execute('Text', context);
            arrayInput.operations[0].execute([1, 'two', null], context);
            /** @type {Pde_Desk_Api_JsonValue[]} */
            const argumentsByKind = [{text: 'Echo'}, [1, {nested: true}], 'Text', 42, true, null];
            for (const args of argumentsByKind) multiple.operations[0].execute(args, context);
        `);
        await writeFile(join(dir, 'jsconfig.json'), JSON.stringify({compilerOptions: {
            allowJs: true, checkJs: true, strict: true, noEmit: true, skipLibCheck: false,
            module: 'nodenext', moduleResolution: 'nodenext', target: 'ESNext',
            types: ['@flancer32/pde-desk-api']
        }, include: ['*.js']}));
        // Assert named exports as well as the ambient JSDoc aliases used by the examples.
        await writeFile(join(dir, 'exports.ts'), `import type {
            ResourceAdapter, ResourceOperation, OperationDefinition, ExecutionContext, ExecutionResult, JsonValue
        } from '@flancer32/pde-desk-api';
        const adapter: ResourceAdapter = {operations: []};
        const operation: ResourceOperation | undefined = adapter.operations[0];
        const definition: OperationDefinition | undefined = operation?.definition;
        const context: ExecutionContext = {invocationId: '00000000-0000-4000-8000-000000000000', consumer: {
            gateId: 'gate-1', accountId: 'account-1', consumerAccessId: 'access-1'
        }};
        // @ts-expect-error Authenticated identity is read-only in the public contract.
        context.consumer.consumerAccessId = 'spoofed';
        // @ts-expect-error Invocation identity is read-only in the public contract.
        context.invocationId = 'spoofed';
        function executeJson(args: JsonValue): ExecutionResult | Promise<ExecutionResult> | undefined {
            return operation?.execute(args, context);
        }
        const result = executeJson(null);
        `);
        const compiler = join(root, 'node_modules/typescript/bin/tsc');
        run(process.execPath, [compiler, '-p', 'jsconfig.json']);
        run(process.execPath, [compiler, '--strict', '--noEmit', '--module', 'nodenext', '--moduleResolution', 'nodenext', 'exports.ts']);
        console.log('Installed artifact: README Echo, string/array adapters, full JsonValue arguments, sync/async Operations, named exports, ten negative type checks passed.');
    } catch (error) {
        if (error && typeof error === 'object' && 'stdout' in error) console.error(String(error.stdout));
        throw error;
    } finally {await rm(dir, {recursive: true, force: true});}
});
