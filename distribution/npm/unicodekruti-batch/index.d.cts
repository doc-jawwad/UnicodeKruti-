import type { ConvertReport, EncodingGuess } from '@kovapdf/krutidev-unicode';

export type Direction = 'to-unicode' | 'to-kruti';

export interface TextOptions {
  keepEnglish?: boolean;
  visarga?: 'auto' | 'visarga' | 'colon';
}

export interface FileOptions extends TextOptions {
  dryRun?: boolean;
  overwrite?: boolean;
  maxFileBytes?: number;
}

export interface FileRequest {
  inputPath: string;
  outputPath: string;
  direction: Direction;
  options?: FileOptions;
}

export interface DirectoryRequest {
  inputDir: string;
  outputDir: string;
  direction: Direction;
  recursive?: boolean;
  concurrency?: number;
  options?: FileOptions;
}

export interface BatchReport {
  dryRun: boolean;
  converted: number;
  skipped: number;
  failed: number;
  planned: number;
  entries: Array<{
    path: string;
    status: 'converted' | 'skipped' | 'failed' | 'planned';
    code?: string;
  }>;
  cleanupErrors: Array<{ path: string; code: string }>;
}

export type DetailedTextReport = ConvertReport & { encoding: EncodingGuess };

export function convertText(text: string, direction: Direction, options: TextOptions & { detailed: true }): DetailedTextReport;
export function convertText(text: string, direction: Direction, options?: TextOptions & { detailed?: false }): string;
export function convertText(text: string, direction: Direction, options: TextOptions & { detailed?: boolean }): string | DetailedTextReport;
export function convertText(text: string, options: TextOptions & { direction: Direction; detailed: true }): DetailedTextReport;
export function convertText(text: string, options: TextOptions & { direction: Direction; detailed?: false }): string;
export function convertText(text: string, options: TextOptions & { direction: Direction; detailed?: boolean }): string | DetailedTextReport;

export function convertFile(request: FileRequest): Promise<BatchReport>;
export function convertFile(input: string, output: string, options: FileOptions & { direction: Direction }): Promise<BatchReport>;
export function convertDirectory(request: DirectoryRequest): Promise<BatchReport>;
export function convertDirectory(input: string, output: string, options: FileOptions & {
  direction: Direction;
  recursive?: boolean;
  concurrency?: number;
}): Promise<BatchReport>;
