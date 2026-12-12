#!/usr/bin/env node
'use strict';

const { parseArgs } = require('node:util');
const { convertFile, convertDirectory } = require('./index.cjs');

const usage = `Usage: unicodekruti-batch convert --direction <to-unicode|to-kruti> --input <path> --output <path>
  --file               Convert one TXT file
  --no-recursive       Process the top level only
  --concurrency <n>    Stage up to n files at once (1–8, default 1)
  --max-file-bytes <n> Limit UTF-8 input size (default 16777216)
  --dry-run            Validate and plan without writing
  --json               Print a JSON report
  --overwrite          Replace existing regular output files
  --keep-english       Preserve recognized English (default)
  --no-keep-english    Disable English preservation
  --visarga <mode>     auto, visarga, or colon
`;

async function main(args) {
  if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
    process.stdout.write(usage);
    return;
  }
  const json = args.includes('--json');
  let values;
  try {
    if (args[0] !== 'convert') throw new Error();
    const parsed = parseArgs({
      args: args.slice(1),
      tokens: true,
      options: {
        direction: { type: 'string' },
        input: { type: 'string' },
        output: { type: 'string' },
        file: { type: 'boolean' },
        concurrency: { type: 'string' },
        'max-file-bytes': { type: 'string' },
        'no-recursive': { type: 'boolean' },
        'dry-run': { type: 'boolean' },
        json: { type: 'boolean' },
        overwrite: { type: 'boolean' },
        'keep-english': { type: 'boolean' },
        'no-keep-english': { type: 'boolean' },
        visarga: { type: 'string' },
      },
    });
    values = parsed.values;
    const flags = parsed.tokens.map(token => token.name);
    const validInteger = (value, max) => value === undefined ||
      (/^[0-9]+$/.test(value) && Number.isSafeInteger(Number(value)) && Number(value) >= 1 && Number(value) <= max);
    if (new Set(flags).size !== flags.length ||
        (values['keep-english'] && values['no-keep-english']) ||
        (values.file && (values['no-recursive'] || values.concurrency !== undefined)) ||
        !validInteger(values.concurrency, 8) ||
        !validInteger(values['max-file-bytes'], Number.MAX_SAFE_INTEGER) ||
        !values.input || !values.output ||
        !['to-unicode', 'to-kruti'].includes(values.direction) ||
        (values.visarga !== undefined && !['auto', 'visarga', 'colon'].includes(values.visarga))) {
      throw new Error();
    }
  } catch {
    if (json) process.stdout.write(JSON.stringify({ error: 'INVALID_ARGUMENTS' }) + '\n');
    else process.stderr.write('INVALID_ARGUMENTS\n' + usage);
    process.exitCode = 2;
    return;
  }
  try {
    const { direction, input, output } = values;
    const options = {
      dryRun: values['dry-run'],
      overwrite: values.overwrite,
      keepEnglish: !values['no-keep-english'],
      visarga: values.visarga,
      maxFileBytes: values['max-file-bytes'] === undefined ? undefined : Number(values['max-file-bytes']),
    };
    const report = values.file
      ? await convertFile({ inputPath: input, outputPath: output, direction, options })
      : await convertDirectory({
        inputDir: input,
        outputDir: output,
        direction,
        options,
        recursive: !values['no-recursive'],
        concurrency: values.concurrency === undefined ? undefined : Number(values.concurrency),
      });
    if (json) process.stdout.write(JSON.stringify(report) + '\n');
    else {
      const { converted, skipped, failed, planned, cleanupErrors } = report;
      process.stdout.write(`Converted ${converted}, skipped ${skipped}, failed ${failed}, planned ${planned}, cleanup errors ${cleanupErrors.length}\n`);
    }
    if (report.failed || report.cleanupErrors.length) process.exitCode = 1;
  } catch (error) {
    const code = typeof error?.code === 'string' && /^[A-Z][A-Z_0-9]{0,60}$/.test(error.code)
      ? error.code : 'CONVERSION_ERROR';
    if (json) process.stdout.write(JSON.stringify({ error: code }) + '\n');
    else process.stderr.write(code + '\n');
    process.exitCode = 1;
  }
}

main(process.argv.slice(2));
