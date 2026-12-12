'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');
const { convertText, convertFile, convertDirectory } = require('unicodekruti-batch');

const options = { direction: 'to-unicode' };
const fixture = name => fs.readFile(path.join(__dirname, 'fixtures', name), 'utf8');
const cli = path.resolve(__dirname, '../cli.cjs');

async function workspace(t) {
  const previous = process.cwd();
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'unicodekruti-test-'));
  process.chdir(root);
  t.after(async () => {
    process.chdir(previous);
    await fs.rm(root, { recursive: true, force: true });
  });
  await fs.mkdir('legacy');
}

test('both conversion directions and upstream diagnostic API', async () => {
  const legacy = await fixture('legacy.txt');
  const hindi = await fixture('हिंदी.txt');
  assert.equal(convertText(legacy, options), hindi);
  assert.equal(convertText(hindi, { direction: 'to-kruti' }), legacy);
  const detailed = convertText(legacy, { ...options, detailed: true });
  assert.equal(detailed.text, hindi);
  assert.equal(detailed.encoding.kind, 'kruti');
  assert.equal(convertText('Word', options), 'Word');
  assert.notEqual(convertText('Word', { ...options, keepEnglish: false }), 'Word');
  assert.notEqual(convertText('fo"k;% ge', { ...options, visarga: 'colon' }),
    convertText('fo"k;% ge', { ...options, visarga: 'visarga' }));
});

test('nested Hindi filenames, empty TXT, source preservation and extension filtering', async t => {
  await workspace(t);
  await fs.mkdir('legacy/nested');
  const original = await fixture('legacy.txt');
  await fs.writeFile('legacy/nested/हिंदी.TXT', original);
  await fs.writeFile('legacy/empty.txt', '');
  await fs.writeFile('legacy/other.csv', original);
  const report = await convertDirectory('legacy', 'out', options);
  assert.equal(report.converted, 2);
  assert.equal(report.skipped, 1);
  assert.equal(await fs.readFile('out/nested/हिंदी.TXT', 'utf8'), await fixture('हिंदी.txt'));
  assert.equal(await fs.readFile('legacy/nested/हिंदी.TXT', 'utf8'), original);
  assert.equal(await fs.readFile('out/empty.txt', 'utf8'), '');
  await assert.rejects(fs.stat('out/other.csv'), { code: 'ENOENT' });
});

test('invalid UTF-8 aborts the batch and removes staged output', async t => {
  await workspace(t);
  await fs.writeFile('legacy/a.txt', 'Word');
  await fs.writeFile('legacy/z.txt', Buffer.from([0xc0, 0xaf]));
  const report = await convertDirectory('legacy', 'out', options);
  assert.equal(report.failed, 1);
  assert.equal(report.converted, 0);
  assert.equal(report.entries[1].code, 'INVALID_UTF8');
  assert.deepEqual(report.cleanupErrors, []);
  await assert.rejects(fs.stat('out'), { code: 'ENOENT' });
});

test('protect existing output, allow explicit overwrite and reject input/output aliases', async t => {
  await workspace(t);
  await fs.writeFile('legacy/a.txt', 'Word');
  await fs.writeFile('out.txt', 'prior');
  assert.equal((await convertFile('legacy/a.txt', 'out.txt', options)).skipped, 1);
  assert.equal(await fs.readFile('out.txt', 'utf8'), 'prior');
  assert.equal((await convertFile('legacy/a.txt', 'out.txt', { ...options, overwrite: true })).converted, 1);
  assert.equal(await fs.readFile('out.txt', 'utf8'), 'Word');
  await fs.link('legacy/a.txt', 'alias.txt');
  assert.equal((await convertFile('legacy/a.txt', 'alias.txt', { ...options, overwrite: true })).failed, 1);
  await assert.rejects(convertDirectory('legacy', 'legacy/out', options), { code: 'OVERLAPPING_PATHS' });
});

test('refuse symlink inputs and symlinked output files or ancestors', async t => {
  await workspace(t);
  await fs.writeFile('legacy/a.txt', 'Word');
  await fs.symlink('a.txt', 'legacy/link.txt');
  await fs.symlink('legacy', 'link-directory', 'dir');
  await fs.symlink('legacy/a.txt', 'link-output.txt');
  await assert.rejects(convertFile('legacy/link.txt', 'out.txt', options), { code: 'SYMLINK' });
  assert.equal((await convertDirectory('legacy', 'out', options)).entries[1].code, 'SYMLINK');
  const direct = await convertFile('legacy/a.txt', 'link-output.txt', { ...options, overwrite: true });
  assert.equal(direct.entries[0].code, 'SYMLINK');
  const ancestor = await convertFile('legacy/a.txt', 'link-directory/out.txt', options);
  assert.equal(ancestor.entries[0].code, 'SYMLINK');
  assert.equal(await fs.readFile('legacy/a.txt', 'utf8'), 'Word');
});

test('reject traversal, unsafe absolute paths and explicitly excluded paths', async t => {
  await workspace(t);
  for (const value of ['../legacy', 'tmp/../legacy', 'tmp\\..\\legacy', '/legacy', 'C:\\legacy', '\\\\server\\share']) {
    await assert.rejects(convertDirectory(value, 'out', options), { code: 'UNSAFE_PATH' });
    await assert.rejects(convertDirectory('legacy', value, options), { code: 'UNSAFE_PATH' });
  }
  for (const value of ['.git/legacy', 'cache/.GIT/legacy', 'tmp/Node_Modules/legacy']) {
    await assert.rejects(convertDirectory(value, 'out', options), { code: 'EXCLUDED_PATH' });
    await assert.rejects(convertDirectory('legacy', value, options), { code: 'EXCLUDED_PATH' });
  }
  await assert.rejects(convertFile('legacy/a.csv', 'out.txt', options), { code: 'TXT_REQUIRED' });
});

test('skip excluded directories at every depth, including mixed-case names', async t => {
  await workspace(t);
  for (const dir of ['legacy/.git', 'legacy/a/.GIT', 'legacy/a/NoDe_MoDuLeS', 'legacy/node_modules']) {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, 'ignore.txt'), 'Word');
  }
  await fs.writeFile('legacy/a/visible.txt', 'Word');
  const report = await convertDirectory('legacy', 'out', options);
  assert.equal(report.converted, 1);
  assert.deepEqual(await fs.readdir('out/a'), ['visible.txt']);
  assert.deepEqual(await fs.readdir('out'), ['a']);
});

test('rollback restores overwritten files and removes new outputs after a late commit failure', async t => {
  await workspace(t);
  await fs.mkdir('out');
  await fs.writeFile('out/a.txt', 'prior');
  for (const file of ['a.txt', 'b.txt', 'c.txt']) await fs.writeFile('legacy/' + file, 'Word');
  const link = fs.link;
  t.mock.method(fs, 'link', async (source, target) => {
    if (target.endsWith(path.join('out', 'c.txt'))) {
      assert.equal(await fs.readFile('out/a.txt', 'utf8'), 'Word');
      assert.equal(await fs.readFile('out/b.txt', 'utf8'), 'Word');
      throw Object.assign(new Error('simulated commit failure'), { code: 'EIO' });
    }
    return link(source, target);
  });
  const report = await convertDirectory('legacy', 'out', { ...options, overwrite: true });
  assert.equal(report.failed, 1);
  assert.equal(report.converted, 0);
  assert.deepEqual(report.entries.map(entry => entry.code), ['ROLLED_BACK', 'ROLLED_BACK', 'EIO']);
  assert.deepEqual(report.cleanupErrors, []);
  assert.equal(await fs.readFile('out/a.txt', 'utf8'), 'prior');
  assert.deepEqual(await fs.readdir('out'), ['a.txt']);
});

test('CLI validates arguments and returns JSON without document contents', async t => {
  await workspace(t);
  const secret = 'SECURITY-TEST-SECRET-CONTENT';
  await fs.writeFile('legacy/a.txt', secret);
  const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
  const args = ['convert', '--direction', 'to-unicode', '--input', 'legacy', '--output', 'out'];
  for (const invalid of [['convert', '--direction', 'bad'], [...args, '--input', 'legacy'],
    [...args, '--bad'], [...args, '--concurrency', '9'], [...args, '--max-file-bytes', '1e5'], [...args, '--keep-english', '--no-keep-english']]) {
    assert.equal(run(...invalid).status, 2);
  }
  const preview = run(...args, '--dry-run', '--json', '--concurrency', '2', '--max-file-bytes', '1024');
  assert.equal(preview.status, 0, preview.stderr);
  assert.equal(JSON.parse(preview.stdout).planned, 1);
  await assert.rejects(fs.stat('out'), { code: 'ENOENT' });
  const result = run(...args, '--json');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).converted, 1);
  assert.equal(result.stdout.includes(secret), false);
  assert.equal(result.stderr.includes(secret), false);
  assert.equal(run(...args).stdout.includes(secret), false);
  const bad = run(...args, '--visarga', secret, '--json');
  assert.equal(bad.status, 2);
  assert.deepEqual(JSON.parse(bad.stdout), { error: 'INVALID_ARGUMENTS' });
  assert.equal((bad.stdout + bad.stderr).includes(secret), false);
});

test('ESM and CommonJS resolve the same implementation', async () => {
  const esm = await import('unicodekruti-batch');
  assert.equal(esm.convertText, convertText);
});

test('byte limits accept smaller and exact sizes and report oversized relative filenames', async t => {
  await workspace(t);
  await fs.mkdir('legacy/nested');
  for (const [file, text] of [['small.txt', 'अ'], ['exact.txt', 'आआ'], ['nested/हिंदी.txt', 'इइइ']]) {
    await fs.writeFile('legacy/' + file, text);
  }
  const request = {
    inputDir: 'legacy', outputDir: 'out', direction: 'to-kruti',
    options: { maxFileBytes: 6 },
  };
  for (const name of ['small.txt', 'exact.txt']) {
    const result = await convertFile({
      inputPath: 'legacy/' + name, outputPath: 'out/' + name,
      direction: request.direction, options: request.options,
    });
    assert.equal(result.converted, 1);
  }
  const report = await convertDirectory({ ...request, outputDir: 'batch-out', concurrency: 2 });
  assert.equal(report.converted, 0);
  assert.equal(report.failed, 1);
  assert.deepEqual(report.entries.find(entry => entry.status === 'failed'), {
    path: path.join('nested', 'हिंदी.txt'), status: 'failed', code: 'FILE_TOO_LARGE',
  });
  await assert.rejects(fs.lstat('batch-out'), { code: 'ENOENT' });
  for (const maxFileBytes of [0, -1, 1.5, '6', null, Number.MAX_SAFE_INTEGER + 1]) {
    await assert.rejects(convertDirectory({ ...request, options: { maxFileBytes } }),
      { code: 'INVALID_MAX_FILE_BYTES' });
  }
  const big = await fs.open('legacy/default-limit.txt', 'w');
  await big.truncate(16 * 1024 * 1024 + 1);
  await big.close();
  const defaultLimit = await convertFile({
    inputPath: 'legacy/default-limit.txt', outputPath: 'large.txt', direction: 'to-kruti',
  });
  assert.equal(defaultLimit.entries[0].code, 'FILE_TOO_LARGE');
});

test('rechecks the opened handle before reading when an input grows', async t => {
  await workspace(t);
  await fs.writeFile('legacy/a.txt', 'Word');
  const open = fs.open;
  t.mock.method(fs, 'open', async (filename, ...args) => {
    await fs.appendFile(filename, 's');
    return open(filename, ...args);
  });
  const result = await convertFile({
    inputPath: 'legacy/a.txt', outputPath: 'out.txt', direction: 'to-unicode',
    options: { maxFileBytes: 4 },
  });
  assert.equal(result.entries[0].code, 'FILE_TOO_LARGE');
  await assert.rejects(fs.lstat('out.txt'), { code: 'ENOENT' });
});

test('bounds concurrent staging and drains all workers before cleaning up a staging failure', async t => {
  await workspace(t);
  await fs.mkdir('out');
  await fs.writeFile('out/a.txt', 'prior');
  for (const name of ['a.txt', 'b.txt', 'c.txt', 'd.txt']) await fs.writeFile('legacy/' + name, 'Word');
  const request = { inputDir: 'legacy', outputDir: 'out', direction: 'to-unicode',
    options: { overwrite: true } };
  for (const concurrency of [0, -1, 9, 1.5, '2', null]) {
    await assert.rejects(convertDirectory({ ...request, concurrency }), { code: 'INVALID_CONCURRENCY' });
  }

  let active = 0;
  let peak = 0;
  let calls = 0;
  const open = fs.open;
  t.mock.method(fs, 'open', async (...args) => {
    if (args[1] !== 'wx') return open(...args);
    const call = ++calls;
    active++;
    peak = Math.max(peak, active);
    try {
      await new Promise(resolve => setTimeout(resolve, 35));
      const handle = await open(...args);
      if (call === 2) {
        handle.writeFile = async () => {
          await handle.write('partial');
          throw Object.assign(new Error('staging failure'), { code: 'EIO' });
        };
      }
      return handle;
    } finally {
      active--;
    }
  });

  const report = await convertDirectory({ ...request, concurrency: 2 });
  assert.equal(peak, 2);
  assert.equal(calls, 4);
  assert.deepEqual(report.entries.map(entry => entry.path), ['a.txt', 'b.txt', 'c.txt', 'd.txt']);
  assert.equal(report.failed, 1);
  assert.equal(report.converted, 0);
  assert.deepEqual(report.cleanupErrors, []);
  assert.equal(await fs.readFile('out/a.txt', 'utf8'), 'prior');
  assert.equal(await fs.readFile('legacy/a.txt', 'utf8'), 'Word');
  assert.deepEqual(await fs.readdir('out'), ['a.txt']);
  peak = 0;
  assert.equal((await convertDirectory(request)).converted, 4);
  assert.equal(peak, 1);
  assert.equal((await convertDirectory({ ...request, outputDir: 'max-out', concurrency: 8 })).converted, 4);
});
