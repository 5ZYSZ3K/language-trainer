/**
 * The file written by hand: what the owner changes in the word quizzes of a learned language. Every run of the command
 * that makes their data reads it, so nothing in it is lost when the data is made again.
 */
import { createHash } from 'node:crypto'
import { isRecord } from '../../src/core/is-record'
import { GENDERS, type Gender } from '../../src/quizzes/word/nouns'

export interface WordChanges {
  /** Words that no word quiz asks. */
  readonly excludedWords: readonly string[]
  /** Words that words from definitions does not ask, though words from sentences may. */
  readonly excludedFromDefinitions: readonly string[]
  /** Words that words from sentences does not ask, though words from definitions may. */
  readonly excludedFromSentences: readonly string[]
  /** Example sentences that no word is asked with, by their Tatoeba ids. */
  readonly excludedSentences: readonly number[]
  /** Synonyms to add to a word's own, for the near answers. */
  readonly synonyms: readonly { readonly word: string; readonly add: readonly string[] }[]
  /** The gender of a noun of which the export gives none, in a language whose nouns are typed with a definite article. */
  readonly genders: readonly { readonly word: string; readonly gender: Gender }[]
}

const isWord = (value: unknown): value is string => typeof value === 'string' && value !== '' && value === value.trim()
const isWords = (value: unknown): boolean => Array.isArray(value) && value.length > 0 && value.every(isWord) && new Set(value).size === value.length

/** For each key of the file: what an entry of its list must be, as a problem says it, and what tells two entries apart. */
const ENTRIES: Readonly<Record<keyof WordChanges, { must: string; fits: (entry: unknown) => boolean; keyOf?: (entry: never) => string }>> = {
  excludedWords: { must: 'be a word', fits: isWord },
  excludedFromDefinitions: { must: 'be a word', fits: isWord },
  excludedFromSentences: { must: 'be a word', fits: isWord },
  excludedSentences: { must: 'be the id of a sentence, a whole number', fits: (entry) => Number.isInteger(entry) && (entry as number) > 0 },
  synonyms: {
    must: 'be { word, add }, with other words in add',
    fits: (entry) => hasOnly(entry, ['word', 'add']) && isWord(entry.word) && isWords(entry.add) && !(entry.add as string[]).includes(entry.word),
    keyOf: ({ word }: { word: string }) => word,
  },
  genders: {
    must: `be { word, gender }, with ${GENDERS.join(', ')} as the gender`,
    fits: (entry) => hasOnly(entry, ['word', 'gender']) && isWord(entry.word) && (GENDERS as readonly unknown[]).includes(entry.gender),
    keyOf: ({ word }: { word: string }) => word,
  },
}

const hasOnly = (value: unknown, keys: readonly string[]): value is Record<string, unknown> => isRecord(value) && Object.keys(value).every((key) => keys.includes(key))

/** The genders given by hand, by word. */
export const addedGendersOf = ({ genders }: WordChanges): ReadonlyMap<string, Gender> => new Map(genders.map(({ word, gender }) => [word, gender]))

/** The file's changes, or every reason they cannot be read, each naming its entry. */
export function parseChanges(text: string): { readonly changes: WordChanges } | { readonly problems: string[] } {
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    return { problems: ['not valid JSON'] }
  }
  const keys = Object.keys(ENTRIES) as (keyof WordChanges)[]
  if (!isRecord(value)) return { problems: [`must be an object with ${keys.join(', ')}`] }

  const problems = Object.keys(value).filter((key) => !(key in ENTRIES)).map((key) => `${key} is not one of ${keys.join(', ')}`)
  for (const key of keys) {
    const entries = value[key]
    if (!Array.isArray(entries)) {
      problems.push(`${key} must be a list, empty if there is nothing in it`)
      continue
    }
    const { must, fits, keyOf = JSON.stringify } = ENTRIES[key]
    const seen = new Set<string>()
    entries.forEach((entry: unknown, i) => {
      if (!fits(entry)) return void problems.push(`${key}, entry ${i + 1}: must ${must}`)
      const same = keyOf(entry as never)
      if (seen.has(same)) problems.push(`${key}, entry ${i + 1}: repeats ${same}`)
      seen.add(same)
    })
  }
  return problems.length > 0 ? { problems } : { changes: value as unknown as WordChanges }
}

/** The word quizzes of a language, as the changes tell them apart: words from definitions, words from sentences. */
export type ChangedQuiz = 'definitions' | 'sentences'

/** Which list has the words that one quiz alone does not ask. */
const EXCLUDED_ALONE = { definitions: 'excludedFromDefinitions', sentences: 'excludedFromSentences' } as const satisfies Record<ChangedQuiz, keyof WordChanges>

/** The words that this quiz does not ask: those excluded from every word quiz, and from it alone. */
export const excludedFrom = (quiz: ChangedQuiz, changes: WordChanges): readonly string[] => [...changes.excludedWords, ...changes[EXCLUDED_ALONE[quiz]]]

/**
 * A short mark of all the changes, however their entries are written. Each file of the word quizzes' data keeps that of
 * the changes it is made with, so that check-data, which has no exports, can tell that they have changed since: only a
 * new run can say whether what is new there matches.
 */
export function changesMark(changes: WordChanges): string {
  // Each entry as a list, so that the order of its keys doesn't count.
  const entries = [
    changes.excludedWords,
    changes.excludedFromDefinitions,
    changes.excludedFromSentences,
    changes.excludedSentences,
    changes.synonyms.map(({ word, add }) => [word, add]),
    // Only if there are any, so that the mark of a language without them is the one its files have had from before.
    ...(changes.genders.length > 0 ? [changes.genders.map(({ word, gender }) => [word, gender])] : []),
  ]
  return createHash('sha256').update(JSON.stringify(entries)).digest('hex').slice(0, 16)
}

/** The changes written by hand as a run applies them to one quiz. The rest of what it applies is the quiz's own. */
export class AppliedChanges {
  constructor(
    private readonly quiz: ChangedQuiz,
    protected readonly changes: WordChanges,
    /** The words of the vocabulary. */
    private readonly words: ReadonlySet<string>,
  ) {}

  excludesWord(word: string): boolean {
    return excludedFrom(this.quiz, this.changes).includes(word)
  }

  /** One line for each change for this quiz alone that matches nothing. Those for both are makeWordData's to report. */
  unmatched(): string[] {
    const excluded = EXCLUDED_ALONE[this.quiz]
    return outsideVocabulary({ [excluded]: this.changes[excluded] }, this.words)
  }
}

/** One line for each word that a change names and the vocabulary does not have, by the key of the change. */
export const outsideVocabulary = (named: Readonly<Record<string, readonly string[]>>, vocabulary: ReadonlySet<string>): string[] =>
  Object.entries(named).flatMap(([key, words]) => [...new Set(words)].filter((word) => !vocabulary.has(word)).map((word) => `${key}: ${word} is not a word of the vocabulary`))
