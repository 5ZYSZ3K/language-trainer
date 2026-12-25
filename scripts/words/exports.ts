/** The exports the word quizzes are made from: large files, kept in a folder that Git ignores, and read a line at a time. */
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, rename, rm, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { Readable } from 'node:stream'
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

/** Every line of an export, parsed. A name in `.gz` is unpacked on the way. */
export async function* readExport(path: string): AsyncGenerator<unknown> {
  const unpack = path.endsWith('.gz') ? [createGunzip()] : []
  const file = createReadStream(path)
  // A read or unpacking error has to reach the reader of the lines, which readline would not pass on.
  const input = unpack[0] ? file.on('error', (error) => unpack[0]!.destroy(error)).pipe(unpack[0]) : file
  let failure: Error | undefined
  input.on('error', (error: Error) => (failure = error))
  const lines = createInterface({ input, crlfDelay: Infinity })
  input.on('error', () => lines.close())
  for await (const line of lines) if (line !== '') yield JSON.parse(line)
  if (failure) throw failure
}
