/**
 * Usage: npm run make:cs:word-from-definitions [-- [--download] [--review <file>]]
 *
 * Makes the dataset of words from definitions, data/cs/wiktionary/word-from-definitions.json, from the vocabulary, the
 * file written by hand and two published exports. An export already in exports/ is used, and its date said; only a
 * missing one is downloaded, or both with --download. The same inputs give the same file, byte for byte.
 *
 * It prints how many words are kept and left out, by reason, and which words the export lacks. With --review it also
 * writes a Markdown report for the pull request: those counts and 50 random items, drawn with a fixed seed.
 *
 * If a change written by hand cannot be read or matches nothing, or an item breaks the quiz type's contract, it lists
 * every such problem, writes nothing and exits 1.
 */
import { realpathSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeData } from '../scraper/harness/data-file'
import { datasetPath, type Pool } from '../src/datasets/pool'
import { wordFromDefinitionsContract } from '../src/quizzes/word-from-definitions/items'
import { contractProblems, readFilesBelow } from './joins/check'
import { changesMark, parseChanges } from './words/changes'
import { makeDefinedWords } from './words/definitions'
import { CZECH_EXPORT, ENGLISH_EXPORT, ensureExports, EXPORTS_FOLDER, readExport } from './words/exports'
import { CZECH_CHANGES, CZECH_VOCABULARY, MAKE_DEFINITIONS, vocabularyWords } from './words/files'
import { countLines, reviewOf } from './words/review'
import { aspectPartnersOf, czechEntry, dictionaryOf, type AspectEntry, type ExportEntry } from './words/wiktionary'

const POOL: Pool = { language: 'cs', source: 'wiktionary', quizType: 'word-from-definitions' }

export interface MakeOptions {
  /** The repository root. */
  readonly root: string
  /** The command's arguments. */
  readonly args: readonly string[]
  readonly fetch: typeof fetch
  readonly log: (line: string) => void
  readonly error: (line: string) => void
}

/** Runs the command over the repository at `root` and gives its exit code: 0, 1 if nothing was written, 2 for bad usage. */
export async function runMake({ root, args, fetch, log, error }: MakeOptions): Promise<number> {
  const options = parseArgs(args)
  if (!options) {
    error(`Usage: ${MAKE_DEFINITIONS} [-- [--download] [--review <file>]]`)
    return 2
  }

  const lists = await readFilesBelow(join(root, 'lists'), [...CZECH_VOCABULARY, CZECH_CHANGES])
  const problems = [...CZECH_VOCABULARY, CZECH_CHANGES].filter((path) => lists[path] === undefined).map((path) => `lists/${path}: missing`)
  const read = parseChanges(lists[CZECH_CHANGES] ?? '{}')
  if (problems.length === 0 && 'problems' in read) problems.push(...read.problems.map((problem) => `lists/${CZECH_CHANGES}: ${problem}`))
  if (problems.length > 0 || 'problems' in read) return refuse(problems, error)

  const folder = join(root, EXPORTS_FOLDER)
  await ensureExports({ folder, exports: [CZECH_EXPORT, ENGLISH_EXPORT], download: options.download, fetch, log })

  const entries: ExportEntry[] = []
  for await (const line of readExport(join(folder, CZECH_EXPORT.file))) {
    const entry = czechEntry(line)
    // Only these fields are read: keeping the rest of 70,000 entries would take a lot of memory.
    if (entry) entries.push(pick(entry, ['word', 'lang_code', 'pos', 'senses', 'forms', 'related', 'synonyms']))
  }
  const verbs: AspectEntry[] = []
  for await (const line of readExport(join(folder, ENGLISH_EXPORT.file))) {
    const entry = czechEntry(line)
    if (entry?.pos === 'verb') verbs.push(pick(entry, ['word', 'pos', 'forms', 'senses']))
  }

  const { changes } = read
  const made = makeDefinedWords({ words: vocabularyWords(lists), dictionary: dictionaryOf(entries), aspectPartnersOf: aspectPartnersOf(verbs), changes })
  if (made.unmatched.length > 0) return refuse(made.unmatched.map((change) => `lists/${CZECH_CHANGES}: ${change}`), error)

  const invalid = contractProblems(wordFromDefinitionsContract, made.items, ({ prompt }) => prompt)
  if (invalid.length > 0) return refuse(invalid, error)

  const file = join(root, 'data', datasetPath(POOL))
  await writeData(file, join(root, '.word-data.tmp'), { ...POOL, items: made.items, changes: changesMark(changes) })
  for (const { what, words } of countLines(made)) log(`${what}: ${words}`)
  const lacking = made.leftOut.filter(({ reason }) => reason === 'noEntry').map(({ word }) => word)
  if (lacking.length > 0) log(`The export has no entry of: ${lacking.join(', ')}`)
  log(`Wrote data/${datasetPath(POOL)}. Run: npm run check-data`)
  if (options.review !== undefined) {
    await writeFile(options.review, reviewOf(made))
    log(`Wrote ${options.review}`)
  }
  return 0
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

const isEntryPoint = process.argv[1] !== undefined && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
if (isEntryPoint) {
  process.exitCode = await runMake({
    root: resolve(dirname(fileURLToPath(import.meta.url)), '..'),
    args: process.argv.slice(2),
    fetch,
    log: (line) => console.log(line),
    error: (line) => console.error(line),
  })
}
