/**
 * What check-data checks of the data of the word quizzes and of the file written by hand (see changes.ts), on a machine
 * that has no exports.
 *
 * The command that makes the data holds the changes against the exports, and writes nothing if one matches nothing. It
 * leaves a mark of them in each file. So here a mark that fits says that every change has matched, and one that does not
 * says that the file written by hand has changed since: the command has to run again. The rest is what the committed files
 * show by themselves: whether a change names a word of the vocabulary, whether the items still follow the changes, and
 * whether a quiz asks each word that has facts. The checks of the joins have what is wrong with the data itself.
 */
import { isRecord } from '../../src/core/is-record'
import { joinFilePath } from '../../src/datasets/join'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { DEFINITIONS } from '../../src/quizzes/word-from-definitions/join.cs'
import type { SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { EXAMPLE_SENTENCES } from '../../src/quizzes/word-from-sentences/join.cs'
import type { WordFacts } from '../../src/quizzes/word/word-facts'
import { WORD_FACTS } from '../../src/quizzes/word/word-facts.cs'
import { readJoinInputs, type JoinCheck } from '../joins/check'
import { czechWordsFromDefinitionsCheck } from '../joins/word-from-definitions'
import { czechWordsFromSentencesCheck } from '../joins/word-from-sentences'
import { wordsIn } from './censor'
import { changesMark, excludedFrom, isMeaning, outsideVocabulary, parseChanges, type WordChanges } from './changes'
import { CZECH_CHANGES, CZECH_CRUDE_WORDS, CZECH_VOCABULARY, MAKE_WORD_QUIZZES, vocabularyWords } from './files'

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

/** The checks of the word quizzes that check-data runs. */
export const WORD_CHECKS: readonly WordCheck[] = [{ lists: [...CZECH_VOCABULARY, CZECH_CHANGES, CZECH_CRUDE_WORDS], check: checkCzechWords }]

const [FACTS_PATH, DEFINITIONS_PATH, SENTENCES_PATH] = [WORD_FACTS, DEFINITIONS, EXAMPLE_SENTENCES].map(joinFilePath) as [string, string, string]

/** Every file that a word quiz is joined from, each once. */
const DATA_PATHS = [...new Set([czechWordsFromDefinitionsCheck, czechWordsFromSentencesCheck].flatMap(({ join }) => join.files ?? []).map(joinFilePath))]

function checkCzechWords({ data, lists }: WordCheckFiles): string[] {
  const where = `lists/${CZECH_CHANGES}`
  const missing: string[] = []
  const vocabulary = new Set(vocabularyWords(lists, missing))
  for (const path of [CZECH_CHANGES, CZECH_CRUDE_WORDS]) if (lists[path] === undefined) missing.push(path)
  if (missing.length > 0) return missing.map((path) => `lists/${path}: missing`)

  const read = parseChanges(lists[CZECH_CHANGES]!)
  if ('problems' in read) return read.problems.map((problem) => `${where}: ${problem}`)
  const { changes } = read

  const problems = [...outsideVocabulary(wordsNamedBy(changes), vocabulary).map((problem) => `${where}: ${problem}`), ...unaskedFacts(data)]
  const mark = changesMark(changes)
  // A file that is missing or cannot be read is a problem of its own, which the checks of the joins report.
  const stale = DATA_PATHS.filter((path) => {
    const file = readFile(data[path])
    return file && file.changes !== mark
  })
  if (stale.length > 0) return [...problems, ...stale.map((path) => `${where}: has changed since data/${path} was made. Run: ${MAKE_WORD_QUIZZES}`)]

  const definitions = itemsOf<DefinedWord>(czechWordsFromDefinitionsCheck, data)
  const sentences = itemsOf<SentenceWord>(czechWordsFromSentencesCheck, data)
  return [
    ...problems,
    ...[
      ...ignoredByDefinitions(changes, definitions).map((problem) => `data/${DEFINITIONS_PATH}: ${problem}`),
      ...ignoredBySentences(changes, sentences).map((problem) => `data/${SENTENCES_PATH}: ${problem}`),
      ...lackedSynonyms(changes, [...definitions, ...sentences]).map((problem) => `data/${FACTS_PATH}: ${problem}`),
    ].map((problem) => `${problem}. Run: ${MAKE_WORD_QUIZZES}`),
  ]
}

/** The words that have facts though neither quiz asks them: only here are the words of both at hand. */
function unaskedFacts(data: WordCheckFiles['data']): string[] {
  const [facts, ...quizzes] = [FACTS_PATH, DEFINITIONS_PATH, SENTENCES_PATH].map((path) => readFile(data[path])?.prompts)
  // Without the words of one of the quizzes nobody can tell.
  if (!facts || quizzes.includes(undefined)) return []
  const asked = new Set(quizzes.flat())
  return facts.filter((word) => !asked.has(word)).map((word) => `data/${FACTS_PATH}: no word quiz asks ${word}. Run: ${MAKE_WORD_QUIZZES}`)
}

/** The items of a quiz, as the page makes them; none if its join has a problem, which its check reports. */
function itemsOf<Item>({ join, check }: JoinCheck, data: WordCheckFiles['data']): readonly Item[] {
  const inputs = readJoinInputs(join, { data, lists: {} }, [])
  return inputs ? (check(inputs).items as readonly Item[]) : []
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

/** The changes that the items of words from definitions don't follow, as after an edit of the data by hand. */
function ignoredByDefinitions(changes: WordChanges, items: readonly DefinedWord[]): string[] {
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
  ]
}

/** The changes that the items of words from sentences don't follow. */
function ignoredBySentences(changes: WordChanges, items: readonly SentenceWord[]): string[] {
  const excluded = excludedFrom('sentences', changes)
  return items.flatMap(({ prompt, sentences }) => [
    ...(excluded.includes(prompt) ? [`${prompt} is an item, but it is excluded`] : []),
    ...sentences.filter(({ id }) => changes.excludedSentences.includes(id)).map(({ id }) => `${prompt} has the sentence ${id}, but it is excluded`),
  ])
}

/** The synonyms added by hand that the facts of their word lack, by the items of both quizzes. */
function lackedSynonyms(changes: WordChanges, items: readonly WordFacts[]): string[] {
  const byPrompt = new Map(items.map((item) => [item.prompt, item]))
  return changes.synonyms.flatMap(({ word, add }) => {
    const item = byPrompt.get(word)
    return item ? add.filter((synonym) => !item.synonyms.includes(synonym)).map((synonym) => `${word} lacks the synonym ${synonym}`) : []
  })
}

/** The words of a data file and the mark of its changes, or undefined if it cannot be read. */
function readFile(text: string | undefined): { readonly prompts: readonly string[]; readonly changes: unknown } | undefined {
  let value: unknown
  try {
    value = JSON.parse(text ?? '')
  } catch {
    return undefined
  }
  if (!isRecord(value) || !Array.isArray(value.items)) return undefined
  const prompts = value.items.map((item: unknown) => (isRecord(item) ? item.prompt : undefined)).filter((prompt) => typeof prompt === 'string')
  return { prompts, changes: value.changes }
}
