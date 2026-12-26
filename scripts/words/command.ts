/** What the commands that make the data of the word quizzes share: their arguments, their inputs, and writing all of it or nothing. */
import { realpathSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeJson } from '../../scraper/harness/data-file'
import { readFilesBelow } from '../joins/check'
import { parseChanges, type WordChanges } from './changes'
import { CZECH_EXPORT, ENGLISH_EXPORT, ensureExports, EXPORTS_FOLDER, readExport, type Export } from './exports'
import { CZECH_CHANGES, CZECH_VOCABULARY, vocabularyWords } from './files'
import { aspectPartnersOf, czechEntry, dictionaryOf, type AspectEntry, type Dictionary, type ExportEntry } from './wiktionary'

export interface MakeOptions {
  /** The repository root. */
  readonly root: string
  /** The command's arguments. */
  readonly args: readonly string[]
  readonly fetch: typeof fetch
  readonly log: (line: string) => void
  readonly error: (line: string) => void
}

/** What a command makes its data from. */
export interface WordInputs {
  /** The vocabulary's words, each once. */
  readonly words: readonly string[]
  readonly dictionary: Dictionary
  readonly aspectPartnersOf: (verb: string) => string[]
  readonly changes: WordChanges
  /** The text of the lists the command asks for, by path below lists/. */
  readonly lists: Readonly<Record<string, string>>
  /** Where an export lies. */
  readonly pathOf: (of: Export) => string
}

/** What a command has made. */
export interface MadeData {
  /** Everything that stops it, one line each; then nothing is written. */
  readonly problems: readonly string[]
  /** The files, by path below data/, their envelopes first, in the order they are written. */
  readonly files: Readonly<Record<string, unknown>>
  /** How many words are kept and left out, one line each. */
  readonly counts: readonly { readonly what: string; readonly words: number }[]
  /** The words that the export has no entry of. */
  readonly lacking: readonly string[]
  /** The report for the owner's review, as Markdown. */
  readonly review: () => string
}

export interface MakeCommand {
  /** Its npm script, as one types it. */
  readonly script: string
  /** The exports it needs beside the two of Wiktionary. */
  readonly exports?: readonly Export[]
  /** The lists it needs beside the vocabulary and the changes, by path below lists/. */
  readonly lists?: readonly string[]
  readonly make: (inputs: WordInputs) => MadeData | Promise<MadeData>
}

/** Runs a command over the repository at `root` and gives its exit code: 0, 1 if nothing was written, 2 for bad usage. */
export async function runMakeCommand(command: MakeCommand, { root, args, fetch, log, error }: MakeOptions): Promise<number> {
  const options = parseArgs(args)
  if (!options) {
    error(`Usage: ${command.script} [-- [--download] [--review <file>]]`)
    return 2
  }

  const paths = [...CZECH_VOCABULARY, CZECH_CHANGES, ...(command.lists ?? [])]
  const lists = await readFilesBelow(join(root, 'lists'), paths)
  const problems = paths.filter((path) => lists[path] === undefined).map((path) => `lists/${path}: missing`)
  const read = parseChanges(lists[CZECH_CHANGES] ?? '{}')
  if (problems.length === 0 && 'problems' in read) problems.push(...read.problems.map((problem) => `lists/${CZECH_CHANGES}: ${problem}`))
  if (problems.length > 0 || 'problems' in read) return refuse(problems, error)

  const folder = join(root, EXPORTS_FOLDER)
  const pathOf = ({ file }: Export) => join(folder, file)
  await ensureExports({ folder, exports: [CZECH_EXPORT, ENGLISH_EXPORT, ...(command.exports ?? [])], download: options.download, fetch, log })

  const entries: ExportEntry[] = []
  for await (const line of readExport(pathOf(CZECH_EXPORT))) {
    const entry = czechEntry(line)
    // Only these fields are read: keeping the rest of 70,000 entries would take a lot of memory.
    if (entry) entries.push(pick(entry, ['word', 'lang_code', 'pos', 'senses', 'forms', 'related', 'synonyms']))
  }
  const verbs: AspectEntry[] = []
  for await (const line of readExport(pathOf(ENGLISH_EXPORT))) {
    const entry = czechEntry(line)
    if (entry?.pos === 'verb') verbs.push(pick(entry, ['word', 'pos', 'forms', 'senses']))
  }

  const made = await command.make({
    words: vocabularyWords(lists),
    dictionary: dictionaryOf(entries),
    aspectPartnersOf: aspectPartnersOf(verbs),
    changes: read.changes,
    lists,
    pathOf,
  })
  if (made.problems.length > 0) return refuse(made.problems, error)

  for (const [path, data] of Object.entries(made.files)) await writeJson(join(root, 'data', path), join(root, '.word-data.tmp'), data)
  for (const { what, words } of made.counts) log(`${what}: ${words}`)
  if (made.lacking.length > 0) log(`The export has no entry of: ${made.lacking.join(', ')}`)
  log(`Wrote ${Object.keys(made.files).map((path) => `data/${path}`).join(' and ')}. Run: npm run check-data`)
  if (options.review !== undefined) {
    await writeFile(options.review, made.review())
    log(`Wrote ${options.review}`)
  }
  return 0
}

/** Runs `run` over this repository if the script at `url` is the one that was started. */
export async function runIfStarted(url: string, run: (options: MakeOptions) => Promise<number>): Promise<void> {
  const script = fileURLToPath(url)
  if (process.argv[1] === undefined || realpathSync(process.argv[1]) !== realpathSync(script)) return
  process.exitCode = await run({
    root: resolve(dirname(script), '..'),
    args: process.argv.slice(2),
    fetch,
    log: (line) => console.log(line),
    error: (line) => console.error(line),
  })
}

function refuse(problems: readonly string[], error: (line: string) => void): number {
  error(`Nothing written, ${problems.length} problem(s):`)
  for (const problem of problems) error(`  - ${problem}`)
  return 1
}

function parseArgs(args: readonly string[]): { download: boolean; review?: string } | undefined {
  const options: { download: boolean; review?: string } = { download: false }
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--download') options.download = true
    else if (args[i] === '--review' && args[i + 1] !== undefined && !args[i + 1]!.startsWith('--')) options.review = args[++i]!
    else return undefined
  }
  return options
}

const pick = <Entry, Key extends keyof Entry>(entry: Entry, keys: readonly Key[]): Pick<Entry, Key> =>
  Object.fromEntries(keys.filter((key) => entry[key] !== undefined).map((key) => [key, entry[key]])) as Pick<Entry, Key>
