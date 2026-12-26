/** What the commands that make the data of the word quizzes share: their arguments, their inputs, and writing all of it or nothing. */
import { realpathSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeJson } from '../../scraper/harness/data-file'
import type { Contract } from '../../src/core/contract'
import { contractProblems, readFilesBelow } from '../joins/check'
import { changesMark, parseChanges, type ChangedQuiz, type WordChanges } from './changes'
import { CZECH_EXPORT, ENGLISH_EXPORT, ensureExports, EXPORTS_FOLDER, readExport, type Export } from './exports'
import { CZECH_CHANGES, CZECH_VOCABULARY, vocabularyWords } from './files'
import { countsOf } from './review'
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

/** What a command has made of the vocabulary. */
export interface Made<Item> {
  /** In the order of the vocabulary. */
  readonly items: readonly Item[]
  /** The words left out, each with the id of its reason: `noEntry` if the export has no entry of it. */
  readonly leftOut: readonly { readonly word: string; readonly reason: string }[]
  /** One line for each change written by hand that matches nothing. */
  readonly unmatched: readonly string[]
}

export interface MakeCommand<Item extends { readonly prompt: string }, Result extends Made<Item>> {
  /** Its npm script, as one types it. */
  readonly script: string
  /** The quiz it makes the data of, as the changes tell them apart. */
  readonly quiz: ChangedQuiz
  readonly contract: Contract<Item>
  /** What each reason for leaving a word out means, in the order they are counted. */
  readonly reasons: Readonly<Record<string, string>>
  /** The exports it needs beside the two of Wiktionary. */
  readonly exports?: readonly Export[]
  /** The lists it needs beside the vocabulary and the changes, by path below lists/. */
  readonly lists?: readonly string[]
  readonly make: (inputs: WordInputs) => Result | Promise<Result>
  /** The data files, by path below data/, without the mark of the changes: their envelopes first, in the order they are written. */
  readonly filesOf: (items: readonly Item[]) => Readonly<Record<string, Readonly<Record<string, unknown>>>>
  /** The report for the owner's review, as Markdown. */
  readonly reviewOf: (made: Result) => string
}

/** Runs a command over the repository at `root` and gives its exit code: 0, 1 if nothing was written, 2 for bad usage. */
export async function runMakeCommand<Item extends { readonly prompt: string }, Result extends Made<Item>>(
  command: MakeCommand<Item, Result>,
  { root, args, fetch, log, error }: MakeOptions,
): Promise<number> {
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
  if (made.unmatched.length > 0) return refuse(made.unmatched.map((change) => `lists/${CZECH_CHANGES}: ${change}`), error)
  const broken = contractProblems(command.contract, made.items, ({ prompt }) => prompt)
  if (broken.length > 0) return refuse(broken, error)

  const files = command.filesOf(made.items)
  const changes = changesMark(command.quiz, read.changes, made.items.map(({ prompt }) => prompt))
  for (const [path, data] of Object.entries(files)) await writeJson(join(root, 'data', path), join(root, '.word-data.tmp'), { ...data, changes })
  for (const { what, words } of countsOf(made, command.reasons)) log(`${what}: ${words}`)
  const lacking = made.leftOut.filter(({ reason }) => reason === 'noEntry').map(({ word }) => word)
  if (lacking.length > 0) log(`The export has no entry of: ${lacking.join(', ')}`)
  log(`Wrote ${Object.keys(files).map((path) => `data/${path}`).join(' and ')}. Run: npm run check-data`)
  if (options.review !== undefined) {
    await writeFile(options.review, command.reviewOf(made))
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
