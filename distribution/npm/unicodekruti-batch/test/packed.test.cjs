'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const packageDir = path.resolve(__dirname, '..');

test('pack and install locally, then verify CLI and both runtime and TypeScript entry points', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'unicodekruti-install-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const npm = process.env.npm_execpath;
  assert.ok(npm, 'Run this test with npm test');
  function node(args, cwd = root) {
    const result = spawnSync(process.execPath, args, { cwd, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr || result.stdout || String(result.error));
    return result.stdout;
  }
  const archive = JSON.parse(node([npm, 'pack', '--json', '--pack-destination', root], packageDir))[0];
  assert.equal(archive.filename, 'unicodekruti-batch-0.1.0.tgz');
  assert.ok(archive.files.some(file => file.path === 'THIRD_PARTY_NOTICES.md'));
  assert.ok(!archive.files.some(file => file.path.startsWith('test/')));
  const dependency = '@kovapdf/krutidev-unicode';
  const locked = require('../package-lock.json').packages['node_modules/' + dependency];
  // npm ci caches the pinned tarball even when the registry package metadata is cold.
  await fs.writeFile(path.join(root, 'package.json'), JSON.stringify({
    private: true,
    overrides: { [dependency]: locked.resolved },
  }));
  node([npm, 'install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', './' + archive.filename]);
  const installed = JSON.parse(await fs.readFile(path.join(root, 'node_modules/unicodekruti-batch/package.json'), 'utf8'));
  assert.equal(installed.dependencies[dependency], locked.version);
  const cases = [
    ['--eval', "const b = require('unicodekruti-batch'); if (b.convertText('भारत सरकार', 'to-kruti') !== 'Hkkjr ljdkj') process.exit(1);"],
    ['--input-type=module', '--eval', "import { convertText } from 'unicodekruti-batch'; if (convertText('Hkkjr ljdkj', 'to-unicode') !== 'भारत सरकार') process.exit(1);"],
  ];
  for (const args of cases) node(args);
  assert.match(node([npm, 'exec', '--offline', '--', 'unicodekruti-batch', '--help']), /^Usage:/);
  await fs.writeFile(path.join(root, 'legacy.txt'), 'Hkkjr ljdkj');
  const cli = node([npm, 'exec', '--offline', '--', 'unicodekruti-batch', 'convert',
    '--file', '--direction', 'to-unicode', '--input', 'legacy.txt', '--output', 'hindi.txt', '--json']);
  assert.equal(JSON.parse(cli).converted, 1);
  assert.equal(await fs.readFile(path.join(root, 'hindi.txt'), 'utf8'), 'भारत सरकार');
  await fs.writeFile(path.join(root, 'sample.mts'), `
import { convertText, convertDirectory, type BatchReport } from 'unicodekruti-batch';
const result: string = convertText('Word', 'to-unicode');
const kind = convertText(result, 'to-unicode', { detailed: true }).encoding.kind;
const report: Promise<BatchReport> = convertDirectory({ inputDir: 'in', outputDir: 'out', direction: 'to-unicode', concurrency: 4 });
// @ts-expect-error Unknown conversion direction
convertText('Word', 'invalid');
`);
  await fs.writeFile(path.join(root, 'sample.cts'), `
import batch = require('unicodekruti-batch');
const report: Promise<batch.BatchReport> = batch.convertFile({ inputPath: 'a.txt', outputPath: 'b.txt', direction: 'to-kruti', options: { maxFileBytes: 1024 } });
`);
  node([path.join(packageDir, 'node_modules/typescript/bin/tsc'), '--strict',
    '--noEmit', '--module', 'nodenext', 'sample.mts', 'sample.cts']);
});
