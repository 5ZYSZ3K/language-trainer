/**
 * What check-data checks of the file written by hand (see changes.ts), on a machine that has no exports.
 *
 * The command that makes a quiz's data holds the changes for that quiz against the exports, and writes nothing if one
 * matches nothing. It leaves a mark of those changes in the data. So here a mark that fits says that every change has matched, and one
 * that does not says that the file has changed since: the command has to run again. The rest is what the committed files
 * show by themselves: whether a change names a word of the vocabulary, and whether the items still follow the changes.
 */
import { isRecord } from '../../src/core/is-record'
import { joinFilePath } from '../../src/datasets/join'
import { wordFromDefinitionsContract, type DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { EXAMPLE_SENTENCES, SENTENCE_WORDS } from '../../src/quizzes/word-from-sentences/join.cs'
import { wordsIn } from './censor'
import { changesMark, excludedFrom, isMeaning, outsideVocabulary, parseChanges, type WordChanges } from './changes'
import { CZECH_CHANGES, CZECH_CRUDE_WORDS, CZECH_VOCABULARY, MAKE_DEFINITIONS, MAKE_SENTENCES, vocabularyWords } from './files'

/** The files a check of the word quizzes reads: every file below data/, and its own lists by path below lists/. */
export interface WordCheckFiles {
  readonly data: Readonly<Record<string, string>>
  readonly lists: Readonly<Record<string, string>>
}

/** A check of the word quizzes of one learned language. */
export interface WordCheck {
  /** The files it reads below lists/. */
  readonly lists: readonly string[]
  /** One line per problem, each starting with the file it is about. */
  readonly check: (files: WordCheckFiles) => string[]
}

const DATASET = 'cs/wiktionary/word-from-definitions.json'

/** The checks of the word quizzes that check-data runs. */
export const WORD_CHECKS: readonly WordCheck[] = [{ lists: [...CZECH_VOCABULARY, CZECH_CHANGES, CZECH_CRUDE_WORDS], check: checkCzechChanges }]

function checkCzechChanges({ data, lists }: WordCheckFiles): string[] {
  const where = `lists/${CZECH_CHANGES}`
  const missing: string[] = []
  const vocabulary = new Set(vocabularyWords(lists, missing))
  for (const path of [CZECH_CHANGES, CZECH_CRUDE_WORDS]) if (lists[path] === undefined) missing.push(path)
  if (missing.length > 0) return missing.map((path) => `lists/${path}: missing`)

  const read = parseChanges(lists[CZECH_CHANGES]!)
  if ('problems' in read) return read.problems.map((problem) => `${where}: ${problem}`)
  const { changes } = read

  return [
    ...[...outsideVocabulary(wordsNamedBy(changes), vocabulary), ...unaskedSynonyms(changes, vocabulary, data)].map((problem) => `${where}: ${problem}`),
    ...definitionsProblems(changes, data, where),
    ...sentencesProblems(changes, data, where),
  ]
}

/** The synonyms given to a word of the vocabulary that neither quiz asks: only here is the data of both at hand. */
function unaskedSynonyms(changes: WordChanges, vocabulary: ReadonlySet<string>, data: WordCheckFiles['data']): string[] {
  const files = [DATASET, joinFilePath(EXAMPLE_SENTENCES)].map((path) => readItems(data[path]))
  // Without the data of one of them, which is a problem of its own, nobody can tell.
  if (files.includes(undefined)) return []
  const asked = new Set(files.flatMap((file) => promptsOf(file!.items)))
  return changes.synonyms.filter(({ word }) => vocabulary.has(word) && !asked.has(word)).map(({ word }) => `synonyms: ${word} is not a word that a word quiz asks`)
}

/** What is wrong with the dataset of words from definitions, given the changes. */
function definitionsProblems(changes: WordChanges, data: WordCheckFiles['data'], where: string): string[] {
  const dataset = readDataset(data[DATASET])
  // A dataset that is missing or cannot be read is a problem of its own, which checkData reports.
  if (!dataset) return []
  if (dataset.changes !== changesMark('definitions', changes, dataset.prompts)) return [`${where}: has changed since data/${DATASET} was made. Run: ${MAKE_DEFINITIONS}`]
  return ignoredChanges(changes, dataset.items).map((problem) => `data/${DATASET}: ${problem}. Run: ${MAKE_DEFINITIONS}`)
}

/** What is wrong with the two join files of words from sentences, given the changes. The check of the join has the rest. */
function sentencesProblems(changes: WordChanges, data: WordCheckFiles['data'], where: string): string[] {
  const read = (path: string) => ({ path, file: readItems(data[path]) })
  const [sentences, words] = [read(joinFilePath(EXAMPLE_SENTENCES)), read(joinFilePath(SENTENCE_WORDS))]
  const stale = [sentences, words].filter(({ file }) => file && file.changes !== changesMark('sentences', changes, promptsOf(file.items)))
  if (stale.length > 0) return stale.map(({ path }) => `${where}: has changed since data/${path} was made. Run: ${MAKE_SENTENCES}`)

  const problemsOf = ({ path, file }: ReturnType<typeof read>, find: (item: Record<string, unknown>) => string[]) =>
    (file?.items ?? []).filter(isRecord).flatMap(find).map((problem) => `data/${path}: ${problem}. Run: ${MAKE_SENTENCES}`)
  const listOf = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])
  const excluded = excludedFrom('sentences', changes)
  return [
    ...problemsOf(sentences, ({ prompt, sentences: own }) => [
      ...(excluded.includes(prompt as string) ? [`${String(prompt)} is an item, but it is excluded`] : []),
      ...listOf(own).flatMap((sentence) =>
        isRecord(sentence) && changes.excludedSentences.includes(sentence.id as number) ? [`${String(prompt)} has the sentence ${String(sentence.id)}, but it is excluded`] : [],
      ),
    ]),
    ...problemsOf(words, ({ prompt, synonyms }) =>
      (changes.synonyms.find(({ word }) => word === prompt)?.add ?? []).filter((synonym) => !listOf(synonyms).includes(synonym)).map((synonym) => `${String(prompt)} lacks the synonym ${synonym}`),
    ),
  ]
}

/** The words that the changes name, by the key of the change. */
const wordsNamedBy = (changes: WordChanges): Record<string, readonly string[]> => ({
  excludedWords: changes.excludedWords,
  excludedFromDefinitions: changes.excludedFromDefinitions,
  excludedFromSentences: changes.excludedFromSentences,
  excludedMeanings: changes.excludedMeanings.map(({ word }) => word),
  censoring: changes.censoring.map(({ word }) => word),
  synonyms: changes.synonyms.map(({ word }) => word),
})

/** The changes that the items of words from definitions don't follow, as after an edit of the dataset by hand. */
function ignoredChanges(changes: WordChanges, items: readonly DefinedWord[]): string[] {
  const byPrompt = new Map(items.map((item) => [item.prompt, item]))
  return [
    ...excludedFrom('definitions', changes).filter((word) => byPrompt.has(word)).map((word) => `${word} is an item, but it is excluded`),
    ...changes.excludedMeanings
      .filter(({ word, meaning }) => byPrompt.get(word)?.meanings.some((other) => isMeaning(meaning, other)))
      .map(({ word, meaning }) => `${word} has the meaning "${meaning}", but it is excluded`),
    ...changes.censoring.flatMap(({ word, censor = [], keep = [] }) => {
      const meanings = byPrompt.get(word)?.meanings ?? []
      const lower = (words: readonly string[]) => new Set(words.map((other) => other.toLowerCase()))
      const [toCensor, toKeep] = [lower(censor), lower(keep)]
      const blanked = meanings.flatMap(({ text, censored = [] }) => censored.map(([start, end]) => text.slice(start, end).toLowerCase()))
      const shown = meanings.flatMap(({ text, censored = [] }) => wordsIn(censored.reduceRight((rest, [start, end]) => `${rest.slice(0, start)} ${rest.slice(end)}`, text)))
      return [
        ...[...toCensor].filter((other) => shown.includes(other)).map((other) => `${word} shows ${other}, which is to be censored`),
        ...[...toKeep].filter((other) => blanked.includes(other)).map((other) => `${word} has ${other} censored, which is to be kept`),
      ]
    }),
    ...changes.synonyms.flatMap(({ word, add }) => {
      const item = byPrompt.get(word)
      return item ? add.filter((synonym) => !item.synonyms.includes(synonym)).map((synonym) => `${word} lacks the synonym ${synonym}`) : []
    }),
  ]
}

/** The valid items of the dataset of words from definitions, the prompts of all and the mark of its changes, or undefined if it cannot be read. */
function readDataset(text: string | undefined): { readonly items: DefinedWord[]; readonly prompts: unknown[]; readonly changes: unknown } | undefined {
  const file = readItems(text)
  return file && { ...file, prompts: promptsOf(file.items), items: file.items.filter((item): item is DefinedWord => wordFromDefinitionsContract.validateItem(item).length === 0) }
}

const promptsOf = (items: readonly unknown[]): unknown[] => items.filter(isRecord).map(({ prompt }) => prompt)

/** The items of a data file and the mark of its changes, or undefined if it cannot be read. */
function readItems(text: string | undefined): { readonly items: unknown[]; readonly changes: unknown } | undefined {
  let value: unknown
  try {
    value = JSON.parse(text ?? '')
  } catch {
    return undefined
  }
  return isRecord(value) && Array.isArray(value.items) ? { items: value.items, changes: value.changes } : undefined
}
