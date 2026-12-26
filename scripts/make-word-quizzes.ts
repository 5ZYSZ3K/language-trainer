/**
 * Usage: npm run make:cs:word-quizzes [-- [--download] [--review <file>]]
 *
 * Makes the data of the word quizzes, the join files of words from definitions and words from sentences, from the
 * vocabulary, the files written by hand and four published exports. In data/cs/:
 *
 *   wiktionary/word-facts.json       what the dictionaries say of each word that a quiz asks, once
 *   wiktionary/definitions.json      the meanings of the words of words from definitions
 *   wiktionary/other-forms.json      the forms of the synonyms and aspect partners that words from sentences needs
 *   tatoeba/example-sentences.json   the example sentences of the words of words from sentences
 *
 * An export already in exports/ is used, and its date said; only a missing one is downloaded, or all with --download. The
 * same inputs give the same files, byte for byte: it never looks at those made before.
 *
 * It prints how many words each quiz keeps and leaves out, by reason, and which words the export lacks. With --review it
 * also writes a Markdown report for the pull request: for each quiz those counts and 50 random items, drawn with a fixed
 * seed.
 *
 * If a change written by hand cannot be read or matches nothing, or an item that the joins make breaks its quiz type's
 * contract, it lists every such problem, writes none of the files and exits 1.
 */
import { realpathSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeJsonFiles } from '../scraper/harness/data-file'
import { parseList } from '../scraper/list'
import { joinFilePath } from '../src/datasets/join'
import type { ExampleSentence } from '../src/quizzes/word-from-sentences/items'
import { readFilesBelow } from './joins/check'
import { changesMark, parseChanges } from './words/changes'
import { CZECH_EXPORT, ENGLISH_EXPORT, ensureExports, EXPORTS_FOLDER, readExport, readLines, SENTENCES_EXPORT, SPEAKERS_EXPORT, type Export } from './words/exports'
import { CZECH_CHANGES, CZECH_CRUDE_WORDS, CZECH_VOCABULARY, MAKE_WORD_QUIZZES, vocabularyWords } from './words/files'
import { countsByQuiz, reviewOf, type MadeQuizzes } from './words/review'
import { nativeSpeaker, readSentence } from './words/sentences'
import { aspectPartnersOf, czechEntry, dictionaryOf, type AspectEntry, type ExportEntry } from './words/wiktionary'
import { filesOf, makeWordData, quizItems } from './words/word-data'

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
    error(`Usage: ${MAKE_WORD_QUIZZES} [-- [--download] [--review <file>]]`)
    return 2
  }

  const paths = [...CZECH_VOCABULARY, CZECH_CHANGES, CZECH_CRUDE_WORDS]
  const lists = await readFilesBelow(join(root, 'lists'), paths)
  const missing = paths.filter((path) => lists[path] === undefined).map((path) => `lists/${path}: missing`)
  if (missing.length > 0) return refuse(missing, error)
  const read = parseChanges(lists[CZECH_CHANGES]!)
  if ('problems' in read) return refuse(read.problems.map((problem) => `lists/${CZECH_CHANGES}: ${problem}`), error)
  const { changes } = read

  const folder = join(root, EXPORTS_FOLDER)
  await ensureExports({ folder, exports: [CZECH_EXPORT, ENGLISH_EXPORT, SENTENCES_EXPORT, SPEAKERS_EXPORT], download: options.download, fetch, log })
  const data = makeWordData({ words: vocabularyWords(lists), ...(await readExports(({ file }) => join(folder, file))), crudeWords: parseList(lists[CZECH_CRUDE_WORDS]!), changes })
  if (data.unmatched.length > 0) return refuse(data.unmatched.map((change) => `lists/${CZECH_CHANGES}: ${change}`), error)
  const { problems, ...items } = quizItems(data)
  if (problems.length > 0) return refuse(problems, error)

  const mark = changesMark(changes)
  const files = filesOf(data).map(({ file, items }) => ({ path: `data/${joinFilePath(file)}`, value: { ...file, items, changes: mark } }))
  await writeJsonFiles(files.map(({ path, value }, i) => ({ file: join(root, path), tmpFile: join(root, `.word-data-${i + 1}.tmp`), value })))

  const { leftOut } = data
  const made: MadeQuizzes = { definitions: { items: items.definitions, leftOut: leftOut.definitions }, sentences: { items: items.sentences, leftOut: leftOut.sentences } }
  for (const { quiz, counts } of countsByQuiz(made)) {
    log(`${quiz}:`)
    for (const { what, words } of counts) log(`  ${what}: ${words}`)
  }
  const lacking = new Set([...leftOut.definitions, ...leftOut.sentences].filter(({ reason }) => reason === 'noEntry').map(({ word }) => word))
  if (lacking.size > 0) log(`The export has no entry of: ${[...lacking].join(', ')}`)
  log(`Wrote ${files.map(({ path }) => path).join(', ')}. Run: npm run check-data`)
  if (options.review !== undefined) {
    await writeFile(options.review, reviewOf(made))
    log(`Wrote ${options.review}`)
  }
  return 0
}

/** What the exports say, each read once: the entries of Wikislovník, the aspect partners of the English edition and the sentences of native speakers. */
async function readExports(pathOf: (of: Export) => string) {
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
  const natives = new Set<string>()
  for await (const line of readLines(pathOf(SPEAKERS_EXPORT))) {
    const name = nativeSpeaker(line)
    if (name) natives.add(name)
  }
  const sentences: ExampleSentence[] = []
  for await (const line of readLines(pathOf(SENTENCES_EXPORT))) {
    const sentence = readSentence(line, natives)
    if (sentence) sentences.push(sentence)
  }
  return { dictionary: dictionaryOf(entries), aspectPartnersOf: aspectPartnersOf(verbs), sentences }
}

const pick = <Entry, Key extends keyof Entry>(entry: Entry, keys: readonly Key[]): Pick<Entry, Key> =>
  Object.fromEntries(keys.filter((key) => entry[key] !== undefined).map((key) => [key, entry[key]])) as Pick<Entry, Key>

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

const script = fileURLToPath(import.meta.url)
if (process.argv[1] !== undefined && realpathSync(process.argv[1]) === realpathSync(script)) {
  process.exitCode = await runMake({
    root: resolve(dirname(script), '..'),
    args: process.argv.slice(2),
    fetch,
    log: (line) => console.log(line),
    error: (line) => console.error(line),
  })
}
