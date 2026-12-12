'use strict';

const fs = require('node:fs/promises');
const { constants } = require('node:fs');
const path = require('node:path');
const engine = require('@kovapdf/krutidev-unicode');
const { excluded, fail, inspect, resolvePath, same, stat, txt, validatePart, within } = require('./paths.cjs');

const directions = {
  'to-unicode': 'kruti-to-unicode',
  'to-kruti': 'unicode-to-kruti',
};

const defaultMaxFileBytes = 16 * 1024 * 1024;

function validateOptions(direction, options) {
  if (typeof direction !== 'string' || !Object.hasOwn(directions, direction)) fail('INVALID_DIRECTION');
  if (!options || typeof options !== 'object' || Array.isArray(options)) fail('INVALID_OPTION');
  if (options.visarga !== undefined && !['auto', 'visarga', 'colon'].includes(options.visarga)) {
    fail('INVALID_VISARGA');
  }
  for (const key of ['keepEnglish', 'detailed', 'dryRun', 'overwrite', 'recursive']) {
    if (options[key] !== undefined && typeof options[key] !== 'boolean') fail('INVALID_OPTION');
  }
}

function convertText(text, direction, options = {}) {
  if (direction && typeof direction === 'object') {
    options = direction;
    direction = options.direction;
  }
  validateOptions(direction, options);
  if (typeof text !== 'string') fail('INVALID_TEXT');
  const settings = { keepEnglish: options.keepEnglish, visarga: options.visarga };
  if (options.detailed) {
    return {
      ...engine.convertWithReport(text, directions[direction], settings),
      encoding: engine.detectEncoding(text),
    };
  }
  return direction === 'to-unicode' ? engine.toUnicode(text, settings) : engine.toKruti(text);
}

async function* scan(directory, recursive) {
  await inspect(directory, true);
  const entries = await fs.readdir(directory, { withFileTypes: true });
  entries.sort((a, b) => a.name < b.name ? -1 : Number(a.name > b.name));
  for (const entry of entries) {
    if (excluded(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink() || !entry.isDirectory()) {
      yield { file, symlink: entry.isSymbolicLink() };
    } else if (recursive) {
      yield* scan(file, true);
    }
  }
}

async function readText(file, maxFileBytes) {
  const expected = await inspect(file, false);
  if (expected.size > BigInt(maxFileBytes)) fail('FILE_TOO_LARGE');
  const handle = await fs.open(file, constants.O_RDONLY |
    (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0));
  try {
    const opened = await handle.stat({ bigint: true });
    if (!same(expected, opened)) fail('SOURCE_CHANGED');
    if (opened.size > BigInt(maxFileBytes)) fail('FILE_TOO_LARGE');

    // Read at most one extra byte to detect growth after the handle check.
    const buffer = Buffer.allocUnsafe(Math.min(maxFileBytes, 64 * 1024));
    const decoder = new TextDecoder('utf-8', { fatal: true });
    let total = 0;
    const chunks = [];
    function decode(bytes, stream) {
      try {
        return decoder.decode(bytes, { stream });
      } catch {
        fail('INVALID_UTF8');
      }
    }
    for (;;) {
      const remaining = maxFileBytes - total;
      const length = remaining < buffer.length ? remaining + 1 : buffer.length;
      const { bytesRead } = await handle.read(buffer, 0, length, null);
      if (bytesRead > remaining) fail('FILE_TOO_LARGE');
      if (!bytesRead) break;
      total += bytesRead;
      chunks.push(decode(buffer.subarray(0, bytesRead), true));
    }
    chunks.push(decode(undefined, false));
    return chunks.join('');
  } finally {
    await handle.close();
  }
}

async function destination(file) {
  const info = await inspect(file, false, true);
  if (info && info.nlink > 1n) fail('UNSAFE_DESTINATION');
  return info;
}

async function stage(job, output, created) {
  await inspect(path.dirname(job.target), true, true, created);
  job.workspace = await fs.mkdtemp(path.join(path.dirname(job.target), '.unicodekruti-'));
  job.staged = path.join(job.workspace, 'output');
  job.backup = path.join(job.workspace, 'original');
  const handle = await fs.open(job.staged, 'wx', 0o600);
  try {
    job.identity = await handle.stat({ bigint: true });
    await handle.writeFile(output, 'utf8');
    await handle.sync();
  } finally {
    await handle.close();
  }
}

async function commit(job) {
  const current = await destination(job.target);
  if (job.original) {
    if (!same(current, job.original) || current.ctimeNs !== job.original.ctimeNs) {
      fail('DESTINATION_CHANGED');
    }
    await fs.link(job.target, job.backup);
    if (!same(await stat(job.backup), job.original)) fail('DESTINATION_CHANGED');
    await fs.rename(job.staged, job.target);
  } else {
    await fs.link(job.staged, job.target);
  }
  job.committed = true;
}

async function rollback(job) {
  await inspect(path.dirname(job.target), true);
  if (!same(await stat(job.target), job.identity)) fail('DESTINATION_CHANGED');
  if (job.original) await fs.rename(job.backup, job.target);
  else await fs.unlink(job.target);
}

function reason(error) {
  return typeof error?.code === 'string' && /^[A-Z][A-Z_0-9]{0,60}$/.test(error.code)
    ? error.code : 'CONVERSION_ERROR';
}

async function run(inputPath, outputPath, direction, options, directory, recursive = true, concurrency = 1) {
  validateOptions(direction, options);
  if (typeof recursive !== 'boolean') fail('INVALID_OPTION');
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 8) fail('INVALID_CONCURRENCY');
  const maxFileBytes = options.maxFileBytes === undefined ? defaultMaxFileBytes : options.maxFileBytes;
  if (!Number.isSafeInteger(maxFileBytes) || maxFileBytes < 1) fail('INVALID_MAX_FILE_BYTES');
  const root = await fs.realpath('.');
  if (root.split(path.sep).some(excluded)) fail('EXCLUDED_PATH');
  const input = resolvePath(root, inputPath);
  const output = resolvePath(root, outputPath);
  if (within(input, output) || within(output, input)) fail('OVERLAPPING_PATHS');
  if (!directory && (!txt(input) || !txt(output))) fail('TXT_REQUIRED');
  const source = await inspect(input, directory);
  if (directory) {
    await inspect(output, true, true);
    // Match existing ancestors by identity as well as by spelling on case-insensitive filesystems.
    for (let parent = output; parent !== path.dirname(parent); parent = path.dirname(parent)) {
      if (same(source, await stat(parent))) fail('OVERLAPPING_PATHS');
    }
    const outputIdentity = await stat(output);
    for (let parent = input; outputIdentity && parent !== path.dirname(parent); parent = path.dirname(parent)) {
      if (same(outputIdentity, await stat(parent))) fail('OVERLAPPING_PATHS');
    }
  }
  const entries = [];
  const jobs = [];
  const created = [];
  const cleanupErrors = [];
  const files = directory ? scan(input, recursive) : [{ file: input, symlink: false }];

  async function prepare({ file, symlink }, entry, index) {
    try {
      if (symlink) fail('SYMLINK');
      if (!txt(file)) {
        entry.status = 'skipped';
        entry.code = 'NOT_TXT';
        return;
      }
      entry.path.split(path.sep).forEach(validatePart);
      const target = directory ? path.join(output, entry.path) : output;
      const original = await destination(target);
      if (original && !options.overwrite) {
        entry.status = 'skipped';
        entry.code = 'OUTPUT_EXISTS';
        return;
      }
      if (same(original, await stat(file))) fail('OVERLAPPING_PATHS');
      const text = convertText(await readText(file, maxFileBytes), direction, { ...options, detailed: false });
      const job = { target, original, entry };
      jobs[index] = job;
      if (!options.dryRun) await stage(job, text, created);
    } catch (error) {
      entry.status = 'failed';
      entry.code = reason(error);
    }
  }

  let active;
  const pending = [];
  try {
    try {
      for await (const item of files) {
        const relative = directory ? path.relative(input, item.file) : path.basename(input);
        const entry = { path: relative, status: 'pending' };
        const index = entries.push(entry) - 1;
        pending.push(prepare(item, entry, index));
        if (pending.length === concurrency) await Promise.all(pending.splice(0));
      }
    } finally {
      await Promise.all(pending);
    }
    if (!entries.some(entry => entry.status === 'failed')) {
      for (const job of jobs.filter(Boolean)) {
        active = job;
        if (!options.dryRun) await commit(job);
        job.entry.status = options.dryRun ? 'planned' : 'converted';
      }
    }
  } catch (error) {
    if (active) {
      active.entry.status = 'failed';
      active.entry.code = reason(error);
    } else {
      entries.push({ path: '.', status: 'failed', code: reason(error) });
    }
  }
  const aborted = entries.some(entry => entry.status === 'failed');
  for (const job of jobs.filter(Boolean).reverse()) {
    if (aborted && job.committed) {
      try {
        await rollback(job);
        job.entry.status = 'skipped';
        job.entry.code = 'ROLLED_BACK';
      } catch (error) {
        job.entry.status = 'failed';
        job.entry.code = 'ROLLBACK_FAILED';
        cleanupErrors.push({ path: path.relative(root, job.workspace), code: reason(error) });
        continue;
      }
    }
    if (job.workspace) {
      try {
        await inspect(job.workspace, true);
        await fs.rm(job.workspace, { recursive: true });
      } catch (error) {
        cleanupErrors.push({ path: path.relative(root, job.workspace), code: reason(error) });
      }
    }
  }
  if (aborted) {
    for (const directory of created.sort((a, b) => b.length - a.length || (a < b ? -1 : Number(a > b)))) {
      try {
        await fs.rmdir(directory);
      } catch (error) {
        if (error.code !== 'ENOENT') {
          cleanupErrors.push({ path: path.relative(root, directory), code: reason(error) });
        }
      }
    }
  }
  for (const entry of entries) {
    if (entry.status === 'pending') {
      entry.status = 'skipped';
      entry.code = 'BATCH_ABORTED';
    }
  }
  const count = status => entries.filter(entry => entry.status === status).length;
  return {
    dryRun: options.dryRun ?? false,
    converted: count('converted'),
    skipped: count('skipped'),
    failed: count('failed'),
    planned: count('planned'),
    entries,
    cleanupErrors,
  };
}

function convertFile(request, outputPath, options) {
  if (request && typeof request === 'object') {
    return run(request.inputPath, request.outputPath, request.direction, request.options ?? {}, false);
  }
  return run(request, outputPath, options?.direction, options, false);
}

function convertDirectory(request, outputDir, options) {
  if (request && typeof request === 'object') {
    return run(request.inputDir, request.outputDir, request.direction, request.options ?? {}, true,
      request.recursive, request.concurrency);
  }
  return run(request, outputDir, options?.direction, options, true, options?.recursive, options?.concurrency);
}

module.exports = { convertText, convertFile, convertDirectory };
