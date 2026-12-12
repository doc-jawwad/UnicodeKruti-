# UnicodeKruti Batch Converter

Convert trees of UTF-8 TXT files between legacy Kruti Dev 010 and Unicode Hindi. The CLI and Node.js API preserve nested paths and Hindi filenames, validate UTF-8 and report file-level outcomes. Conversion runs locally.

Requires Node.js 20 or newer. Version 0.1.0 is a private development build licensed under the MIT License. Publication remains disabled (`private: true`) pending separate release authorization. Install the local tarball from this checkout with `npm install --ignore-scripts ./unicodekruti-batch-0.1.0.tgz` after running `npm pack` in the package directory.

## CLI

Run from a working directory that contains your input and destination trees.

```sh
npx --no-install unicodekruti-batch convert --direction to-unicode --input ./legacy --output ./converted --concurrency 4 --dry-run --json
npx --no-install unicodekruti-batch convert --direction to-kruti --input ./unicode --output ./legacy-output
npx --no-install unicodekruti-batch convert --file --direction to-unicode --input ./legacy.txt --output ./converted.txt
```

Directory conversion is recursive by default. Use `--no-recursive` for top-level files, `--overwrite` to replace existing safe outputs, and `--json` for relative paths and machine-readable status codes. Use `--no-keep-english` to disable English-word preservation and `--visarga auto|visarga|colon` to control how the legacy percent character is interpreted. Use `--concurrency 1–8` to control how many files can be staged at once and `--max-file-bytes` to set a per-file input limit. The two conversion settings apply to `to-unicode`. English preservation is heuristic. Preview representative files before migrating large collections.

Exit codes are 0 for successful runs including skips, 1 for conversion or filesystem failures, and 2 for invalid CLI arguments.

## Node.js API

```js
import { convertText, convertFile, convertDirectory } from 'unicodekruti-batch';

const direction = 'to-unicode';
const text = convertText('esjk uke jke gSA', direction, { keepEnglish: true });
const file = await convertFile({
  inputPath: 'legacy.txt', outputPath: 'out/हिंदी.txt', direction,
  options: { maxFileBytes: 1024 * 1024 },
});
const batch = await convertDirectory({
  inputDir: 'legacy', outputDir: 'converted', direction,
  recursive: true, concurrency: 4, options: { dryRun: true },
});
```

CommonJS consumers can use `require('unicodekruti-batch')`. TypeScript declarations support both module formats. Call `convertText(text, direction, { detailed: true })` to receive the upstream conversion report and an advisory encoding guess. This in-memory result contains document text and fragments. File and directory reports contain relative names, status codes and the counts `converted`, `skipped`, `failed` and `planned`. A dry run validates and converts eligible inputs in memory and counts them as planned. Inspect both `failed` and `cleanupErrors` before treating a run as successful. Invalid options and unsafe root paths reject the API call.

## File handling

Paths must be relative to the working directory and free of parent traversal. Use separate source and destination trees. The converter refuses symlinks and skips `.git` and `node_modules` at every depth, regardless of case. Empty TXT files are valid. The default input limit is 16 MiB per file. Set `options.maxFileBytes` to a positive safe integer to override it. Oversized files appear in the report as `FILE_TOO_LARGE` with their relative names. Directory conversion stages one file at a time by default and accepts up to eight concurrent staging tasks. Reports and atomic installs follow traversal order. An initial UTF-8 BOM is stripped during decoding. Existing outputs are skipped by default. A failure aborts the batch and triggers rollback of outputs already installed. See [SECURITY.md](SECURITY.md) for filesystem assumptions.

For interactive KrutiDev to Unicode conversion, use the [UnicodeKruti converter](https://unicodekruti.com/krutidev-to-unicode-converter/).

Conversion uses KovaPDF’s MIT-licensed engine. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

[Source repository](https://github.com/doc-jawwad/UnicodeKruti-)
