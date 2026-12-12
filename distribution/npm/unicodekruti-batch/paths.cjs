'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');

function fail(code) {
  const error = new Error(code);
  error.code = code;
  throw error;
}

const excluded = name => ['.git', 'node_modules'].includes(name.toLowerCase());
const txt = name => path.extname(name).toLowerCase() === '.txt';

function validatePart(part) {
  if (excluded(part)) fail('EXCLUDED_PATH');
  if (part === '..' || /[\\/<>:"|?*\x00-\x1f]|[ .]$/.test(part) ||
      /^(?:con|prn|aux|nul|(?:com|lpt)[1-9¹²³])(?:\.|$)/i.test(part)) {
    fail('UNSAFE_PATH');
  }
}

function resolvePath(root, value) {
  if (typeof value !== 'string' || !value || /^[\\/]/.test(value)) fail('UNSAFE_PATH');
  const parts = value.split(/[\\/]/).filter(part => part && part !== '.');
  parts.forEach(validatePart);
  return path.join(root, ...parts);
}

async function stat(file) {
  return fs.lstat(file, { bigint: true }).catch(error => {
    if (error.code === 'ENOENT') return undefined;
    throw error;
  });
}

async function inspect(file, directory, missingAllowed = false, created) {
  const root = path.parse(file).root;
  const parts = file.slice(root.length).split(path.sep).filter(Boolean);
  let current = root;
  let info;
  for (const [index, part] of parts.entries()) {
    current = path.join(current, part);
    info = await stat(current);
    const needsDirectory = directory || index < parts.length - 1;
    if (!info && missingAllowed) {
      if (!created || !needsDirectory) return undefined;
      try {
        await fs.mkdir(current, { mode: 0o700 });
        created.push(current);
      } catch (error) {
        if (error.code !== 'EEXIST') throw error;
      }
      info = await stat(current);
    }
    if (!info) fail('MISSING_INPUT');
    if (info.isSymbolicLink()) fail('SYMLINK');
    if (needsDirectory ? !info.isDirectory() : !info.isFile()) fail('UNSAFE_PATH');
  }
  return info;
}

function same(first, second) {
  return !!first && !!second && first.dev === second.dev && first.ino === second.ino;
}

function within(root, file) {
  const relative = path.relative(root, file);
  return relative === '' || (!path.isAbsolute(relative) && relative !== '..' &&
    !relative.startsWith('..' + path.sep));
}

module.exports = { excluded, fail, inspect, resolvePath, same, stat, txt, validatePart, within };
