/**
 * Usage: npm run make:cs:word-quizzes [-- [--download] [--review <file>]]
 *
 * (tsx scripts/make-word-quizzes.ts <language> [--download] [--review <file>])
 *
 * Makes the data of the word quizzes of a learned language, the join files of words from definitions and, if it has that
 * quiz, words from sentences, from the vocabulary, the files written by hand and published exports, by what the language
 * brings (scripts/words/language.ts). For Czech, in data/cs/:
 *
 *   wiktionary/word-facts.json       what the dictionaries say of each word that a quiz may ask, once
 *   wiktionary/definitions.json      every meaning of the words that words from definitions may ask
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
 * If a change written by hand cannot be read or matches nothing, a noun of a language with a definite article has neither a gender nor
 * "no singular", or an item that the joins make breaks its quiz type's
 * contract, it lists every such problem, writes none of the files and exits 1.
 */
import { realpathSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeJsonFiles } from '../scraper/harness/data-file'
import { parseList } from '../src/core/word-list'
import { joinFilePath } from '../src/datasets/join'
import type { ExampleSentence } from '../src/quizzes/word-from-sentences/items'
import { readFilesBelow } from './joins/check'
import { changesMark, parseChanges } from './words/changes'
import { ensureExports, EXPORTS_FOLDER, readExport, readLines, SPEAKERS_EXPORT, type Export } from './words/exports'
import { listsOf, vocabularyOf, wordsOf, type SentenceChoiceRules, type WordLanguage } from './words/language'
import { WORD_LANGUAGES } from './words/languages'
import { pick } from './words/pick'
import { countsByQuiz, reviewOf } from './words/review'
import { nativeSpeaker, readSentence } from './words/sentences'
import { entryOf, mayHaveCode, openDictionary, type AspectEntry, type Dictionary } from './words/wiktionary'
import { filesOf, makeWordData, quizzesOf } from './words/word-data'

export interface MakeOptions {
  /** The repository root. */
  readonly root: string
  /** The script's arguments: the learned language's id, then the command's own. */
  readonly args: readonly string[]
  /** The learned languages there are, by id. */
  readonly languages: Readonly<Record<string, WordLanguage>>
  readonly fetch: typeof fetch
  readonly log: (line: string) => void
  readonly error: (line: string) => void
}

/** Runs the command over the repository at `root` and gives its exit code: 0, 1 if nothing was written, 2 for bad usage. */
export async function runMake({ root, args: [id, ...args], languages, fetch, log, error }: MakeOptions): Promise<number> {
  const language = id !== undefined && Object.hasOwn(languages, id) ? languages[id] : undefined
  if (!language) {
    error(`Usage: tsx scripts/make-word-quizzes.ts <language> [--download] [--review <file>], one of: ${Object.keys(languages).join(', ')}`)
    return 2
  }
  const options = parseArgs(args)
  if (!options) {
    error(`Usage: ${language.command} [-- [--download] [--review <file>]]`)
    return 2
  }

  const paths = listsOf(language)
  const lists = await readFilesBelow(join(root, 'lists'), paths)
  const missing = paths.filter((path) => lists[path] === undefined).map((path) => `lists/${path}: missing`)
  if (missing.length > 0) return refuse(missing, error)
  const read = parseChanges(lists[language.changes]!)
  if ('problems' in read) return refuse(read.problems.map((problem) => `lists/${language.changes}: ${problem}`), error)
  const { changes } = read

  const folder = join(root, EXPORTS_FOLDER)
  const { aspectPartners, sentences: rules } = language
  const exports = [language.dictionary, ...(aspectPartners ? [aspectPartners.export] : []), ...(rules ? [rules.export, SPEAKERS_EXPORT] : [])]
  await ensureExports({ folder, exports, download: options.download, fetch, log })
  const pathOf = ({ file }: Export) => join(folder, file)
  const vocabulary = vocabularyOf(language, lists)
  const data = makeWordData({
    words: wordsOf(vocabulary),
    dictionary: await readDictionary(pathOf(language.dictionary), language, lists),
    ...(aspectPartners && { aspectPartnersOf: aspectPartners.partnersOf(await readVerbs(pathOf(aspectPartners.export), language)) }),
    ...(rules && { forSentences: { rules, sentences: await readSentences(pathOf, rules), crudeWords: parseList(lists[rules.crudeWords]!) } }),
    changes,
  })
  if (data.unmatched.length > 0) return refuse(data.unmatched.map((change) => `lists/${language.changes}: ${change}`), error)
  const { made, problems } = quizzesOf(data, language, vocabulary)
  if (problems.length > 0) return refuse(problems, error)

  const mark = changesMark(changes)
  const files = filesOf(data, language).map(({ file, items }) => ({ path: `data/${joinFilePath(file)}`, value: { ...file, items, changes: mark } }))
  await writeJsonFiles(files.map(({ path, value }, i) => ({ file: join(root, path), tmpFile: join(root, `.word-data-${i + 1}.tmp`), value })))

  for (const { quiz, counts } of countsByQuiz(made)) {
    log(`${quiz}:`)
    for (const { what, words } of counts) log(`  ${what}: ${words}`)
  }
  const lacking = new Set([...made.definitions.leftOut, ...(made.sentences?.leftOut ?? [])].filter(({ reason }) => reason === 'noEntry').map(({ word }) => word))
  if (lacking.size > 0) log(`The export has no entry of: ${[...lacking].join(', ')}`)
  log(`Wrote ${files.map(({ path }) => path).join(', ')}. Run: npm run check-data`)
  if (options.review !== undefined) {
    await writeFile(options.review, reviewOf(made, language.entries, rules?.join.sentenceRules))
    log(`Wrote ${options.review}`)
  }
  return 0
}

/** The language's entries in its Wiktionary, each read as it comes: the German edition has a million. */
async function readDictionary(path: string, { entries: rules, particles }: WordLanguage, lists: Readonly<Record<string, string>>): Promise<Dictionary> {
  const { add, dictionary } = openDictionary(rules, new Set(particles === undefined ? [] : parseList(lists[particles]!)))
  for await (const line of readExport(path, (text) => mayHaveCode(text, rules.code))) {
    const entry = entryOf(line, rules.code)
    if (entry) add(entry)
  }
  return dictionary
}

/** The language's verbs in the export that has their aspect partners. */
async function readVerbs(path: string, { entries: { code } }: WordLanguage): Promise<AspectEntry[]> {
  const verbs: AspectEntry[] = []
  for await (const line of readExport(path)) {
    const entry = entryOf(line, code)
    if (entry?.pos === 'verb') verbs.push(pick(entry, ['word', 'pos', 'forms', 'senses']))
  }
  return verbs
}

/** The sentences of the language's native speakers. */
async function readSentences(pathOf: (of: Export) => string, { export: sentencesExport, code }: SentenceChoiceRules): Promise<ExampleSentence[]> {
  const natives = new Set<string>()
  for await (const line of readLines(pathOf(SPEAKERS_EXPORT))) {
    const name = nativeSpeaker(line, code)
    if (name) natives.add(name)
  }
  const sentences: ExampleSentence[] = []
  for await (const line of readLines(pathOf(sentencesExport))) {
    const sentence = readSentence(line, natives)
    if (sentence) sentences.push(sentence)
  }
  return sentences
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

const script = fileURLToPath(import.meta.url)
if (process.argv[1] !== undefined && realpathSync(process.argv[1]) === realpathSync(script)) {
  process.exitCode = await runMake({
    root: resolve(dirname(script), '..'),
    args: process.argv.slice(2),
    languages: WORD_LANGUAGES,
    fetch,
    log: (line) => console.log(line),
    error: (line) => console.error(line),
  })
}
