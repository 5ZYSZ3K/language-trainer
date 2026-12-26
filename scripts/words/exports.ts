/** The exports the word quizzes are made from: large files, kept in a folder that Git ignores, and read a line at a time. */
import { spawn } from 'node:child_process'
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, rename, rm, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { PassThrough, Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import type { ReadableStream } from 'node:stream/web'
import { createGunzip } from 'node:zlib'

/** The folder of the exports, from the repository root. */
export const EXPORTS_FOLDER = 'exports'

export interface Export {
  /** Its name in the folder, the one it is published under. */
  readonly file: string
  readonly url: string
}

/** Wikislovník: the entries of the Czech edition, of every language. */
export const CZECH_EXPORT: Export = { file: 'raw-wiktextract-data.jsonl.gz', url: 'https://kaikki.org/cswiktionary/raw-wiktextract-data.jsonl.gz' }
/** The Czech entries of the English edition. */
export const ENGLISH_EXPORT: Export = { file: 'kaikki.org-dictionary-Czech.jsonl', url: 'https://kaikki.org/dictionary/Czech/kaikki.org-dictionary-Czech.jsonl' }

/** Tatoeba: the Czech sentences, with their ids and owners. */
export const SENTENCES_EXPORT: Export = { file: 'ces_sentences_detailed.tsv.bz2', url: 'https://downloads.tatoeba.org/exports/per_language/ces/ces_sentences_detailed.tsv.bz2' }
/** Tatoeba: the languages its members say they speak, and how well. */
export const SPEAKERS_EXPORT: Export = { file: 'user_languages.tar.bz2', url: 'https://downloads.tatoeba.org/exports/user_languages.tar.bz2' }

export interface EnsureExportsOptions {
  readonly folder: string
  readonly exports: readonly Export[]
  /** Downloads every export again, those in the folder too. */
  readonly download: boolean
  readonly fetch: typeof fetch
  readonly log: (line: string) => void
}

/**
 * Sees that the folder holds every export. One that is there is used, and its date said; only a missing one is
 * downloaded, unless `download` asks for all of them. A download has another name until it is complete, so a broken one
 * is never taken for an export, and the export it was to replace stays.
 */
export async function ensureExports({ folder, exports, download, fetch, log }: EnsureExportsOptions): Promise<void> {
  await mkdir(folder, { recursive: true })
  for (const { file, url } of exports) {
    const path = join(folder, file)
    const date = await dateOf(path)
    if (date !== undefined && !download) {
      log(`Using ${file}, already here, from ${date}`)
      continue
    }
    log(`Downloading ${url}`)
    const partial = `${path}.part`
    try {
      const response = await fetch(url)
      if (!response.ok || !response.body) throw new Error(`${url} answered ${response.status}`)
      await pipeline(Readable.fromWeb(response.body as ReadableStream), createWriteStream(partial))
      await rename(partial, path)
    } catch (error) {
      await rm(partial, { force: true })
      throw error
    }
  }
}

/** The day a file was last written, or undefined if there is no such file. */
async function dateOf(path: string): Promise<string | undefined> {
  try {
    return (await stat(path)).mtime.toISOString().slice(0, 10)
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined
    throw error
  }
}

/** Every line of an export of JSON lines, parsed. */
export async function* readExport(path: string): AsyncGenerator<unknown> {
  for await (const line of readLines(path)) yield JSON.parse(line)
}

/**
 * Every line of an export that is not empty. A name in `.gz` is unpacked on the way; so is one in `.bz2`, by the system's
 * `bzip2`, since Node cannot, and one in `.tar.bz2`, an archive of one file, by its `tar`.
 */
export async function* readLines(path: string): AsyncGenerator<string> {
  const input = path.endsWith('.bz2') ? unpackedBy(path.endsWith('.tar.bz2') ? ['tar', '-xOjf', path] : ['bzip2', '-dc', path], path) : openFile(path)
  let failure: Error | undefined
  input.on('error', (error: Error) => (failure = error))
  const lines = createInterface({ input, crlfDelay: Infinity })
  input.on('error', () => lines.close())
  for await (const line of lines) if (line !== '') yield line
  if (failure) throw failure
}

function openFile(path: string): Readable {
  const file = createReadStream(path)
  if (!path.endsWith('.gz')) return file
  const unpack = createGunzip()
  // A read error has to reach the reader of the lines, which readline would not pass on.
  return file.on('error', (error) => unpack.destroy(error)).pipe(unpack)
}

/** What the command prints. It ends with an error if the command fails, so that a broken file is never read as a short one. */
function unpackedBy([command, ...args]: readonly [string, ...string[]], path: string): Readable {
  const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'] })
  const output = new PassThrough()
  let said = ''
  child.stderr.on('data', (text: Buffer) => (said += text.toString()))
  child.stdout.pipe(output, { end: false })
  child.on('error', (error) => output.destroy(new Error(`${path} needs the command ${command}: ${error.message}`)))
  child.on('close', (code) => (code === 0 ? output.end() : output.destroy(new Error(`${path} cannot be unpacked: ${said.trim() || `${command} ended with ${code}`}`))))
  return output
}
