import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, readFile, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const root = fileURLToPath(new URL('../../', import.meta.url));
test('installed package supports the README adapter and named imports', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'pde-adapter-consumer-'));
    const env = {...process.env}; delete env.npm_config_allow_scripts;
    /** @param {string} cmd @param {string[]} args @param {string} [cwd] @returns {string} */
    const run = (cmd, args, cwd = dir) => execFileSync(cmd, args, {cwd, env, encoding: 'utf8', stdio: 'pipe'});
    try {
        const packed = JSON.parse(run('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', dir], root));
        const pack = Array.isArray(packed) ? packed[0] : Object.values(packed)[0];
        const files = pack.files.map(/** @param {{path: string}} file */ file => file.path);
        assert.ok(files.includes('types.d.ts') && files.includes('README.md'));
        assert.ok(files.every((/** @type {string} */ file) => !/^(ctx|test|\.agents)\//.test(file)));
        await writeFile(join(dir, 'package.json'), JSON.stringify({private: true, type: 'module'}));
        run('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', join(dir, pack.filename)]);
        const installed = join(dir, 'node_modules/@flancer32/pde-desk-api');
        const readme = await readFile(join(installed, 'README.md'), 'utf8');
        const example = readme.match(/```js\n([\s\S]*?)```/);
        assert.ok(example, 'README contains a JavaScript adapter example');
        await writeFile(join(dir, 'echo.js'), example[1]);
        await writeFile(join(dir, 'tsconfig.json'), JSON.stringify({compilerOptions: {
            allowJs: true, checkJs: true, strict: true, noEmit: true, skipLibCheck: false,
            module: 'nodenext', moduleResolution: 'nodenext', target: 'ESNext',
            types: ['@flancer32/pde-desk-api']
        }, include: ['*.js', '*.ts']}));
        // Assert named exports as well as the ambient JSDoc aliases used by the examples.
        await writeFile(join(dir, 'exports.ts'), `import type {
            ResourceAdapter, ResourceOperation, OperationDefinition, ExecutionContext, ExecutionResult, JsonValue
        } from '@flancer32/pde-desk-api';
        const adapter: ResourceAdapter = {operations: []};
        const operation: ResourceOperation | undefined = adapter.operations[0];
        const definition: OperationDefinition | undefined = operation?.definition;
        const context: ExecutionContext = {invocationId: '00000000-0000-4000-8000-000000000000', consumer: {
            gateId: 'gate-1', accountId: 'account-1', consumerId: '00000000-0000-4000-8000-000000000001'
        }};
        function executeJson(args: JsonValue): ExecutionResult | Promise<ExecutionResult> | undefined {
            return operation?.execute(args, context);
        }
        const result = executeJson(null);
        `);
        const compiler = join(root, 'node_modules/typescript/bin/tsc');
        run(process.execPath, [compiler, '-p', 'tsconfig.json']);
        const result = JSON.parse(run(process.execPath, ['--input-type=module', '-e', `
            import {echo} from './echo.js';
            const context = {invocationId: 'invocation-1', consumer: {
                gateId: 'gate-1', accountId: 'account-1', consumerId: '00000000-0000-4000-8000-000000000001'
            }};
            console.log(JSON.stringify(await echo.operations[0].execute({text: 'Hello'}, context)));
        `]));
        assert.equal(result.outcome, 'execution-success');
        assert.equal(result.data, 'Hello');
        assert.equal(result.evidence.effects, 'none');
    } catch (error) {
        if (error && typeof error === 'object' && 'stdout' in error) console.error(String(error.stdout));
        throw error;
    } finally {await rm(dir, {recursive: true, force: true});}
});
