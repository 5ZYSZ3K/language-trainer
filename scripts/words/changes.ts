/**
 * The file written by hand: what the owner changes in the word quizzes of a learned language. Every run of the command
 * that makes a dataset reads it, so nothing in it is lost when the dataset is made again.
 */
import { createHash } from 'node:crypto'
import { isRecord } from '../../src/core/is-record'

export interface WordChanges {
  /** Words that no word quiz asks. */
  readonly excludedWords: readonly string[]
  /** Words that words from definitions does not ask, though words from sentences may. */
  readonly excludedFromDefinitions: readonly string[]
  /** Words that words from sentences does not ask, though words from definitions may. */
  readonly excludedFromSentences: readonly string[]
  /** Meanings that a word is asked without. `meaning` is the definition as the dataset has it, with or without its grammar note. */
  readonly excludedMeanings: readonly { readonly word: string; readonly meaning: string }[]
  /** Example sentences that no word is asked with, by their Tatoeba ids. */
  readonly excludedSentences: readonly number[]
  /** Corrections to censoring: words of one answer's definitions, as they stand there, to censor or to keep. */
  readonly censoring: readonly { readonly word: string; readonly censor?: readonly string[]; readonly keep?: readonly string[] }[]
  /** Synonyms to add to a word's own, for the near answers. */
  readonly synonyms: readonly { readonly word: string; readonly add: readonly string[] }[]
}

/** Whether `excluded`, the meaning of an exclusion, is the meaning with this text and note: with its note in front or without it. */
export const isMeaning = (excluded: string, { note, text }: { readonly note?: string; readonly text: string }): boolean =>
  excluded === text || excluded === `${note} ${text}`

const isWord = (value: unknown): value is string => typeof value === 'string' && value !== '' && value === value.trim()
const isWords = (value: unknown): boolean => Array.isArray(value) && value.length > 0 && value.every(isWord) && new Set(value).size === value.length

/** For each key of the file: what an entry of its list must be, as a problem says it, and what tells two entries apart. */
const ENTRIES: Readonly<Record<keyof WordChanges, { must: string; fits: (entry: unknown) => boolean; keyOf?: (entry: never) => string }>> = {
  excludedWords: { must: 'be a word', fits: isWord },
  excludedFromDefinitions: { must: 'be a word', fits: isWord },
  excludedFromSentences: { must: 'be a word', fits: isWord },
  excludedMeanings: {
    must: 'be { word, meaning }',
    fits: (entry) => hasOnly(entry, ['word', 'meaning']) && isWord(entry.word) && isWord(entry.meaning),
  },
  excludedSentences: { must: 'be the id of a sentence, a whole number', fits: (entry) => Number.isInteger(entry) && (entry as number) > 0 },
  censoring: {
    must: 'be { word, censor, keep }, with words in censor, in keep or in both, none of them in both',
    fits: (entry) =>
      hasOnly(entry, ['word', 'censor', 'keep']) &&
      isWord(entry.word) &&
      (entry.censor !== undefined || entry.keep !== undefined) &&
      [entry.censor, entry.keep].every((words) => words === undefined || isWords(words)) &&
      !((entry.censor ?? []) as string[]).some((word) => ((entry.keep ?? []) as string[]).includes(word)),
    keyOf: ({ word }: { word: string }) => word,
  },
  synonyms: {
    must: 'be { word, add }, with other words in add',
    fits: (entry) => hasOnly(entry, ['word', 'add']) && isWord(entry.word) && isWords(entry.add) && !(entry.add as string[]).includes(entry.word),
    keyOf: ({ word }: { word: string }) => word,
  },
}

const hasOnly = (value: unknown, keys: readonly string[]): value is Record<string, unknown> => isRecord(value) && Object.keys(value).every((key) => keys.includes(key))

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

/** The changes that are for one quiz alone: the words it does not ask, and the rest, each entry as a list so that the order of its keys doesn't count. */
const ALONE = {
  definitions: {
    excluded: 'excludedFromDefinitions',
    others: ({ excludedMeanings, censoring }: WordChanges): unknown[] => [
      excludedMeanings.map(({ word, meaning }) => [word, meaning]),
      censoring.map(({ word, censor = [], keep = [] }) => [word, censor, keep]),
    ],
  },
  sentences: { excluded: 'excludedFromSentences', others: ({ excludedSentences }: WordChanges): unknown[] => [excludedSentences] },
} as const satisfies Record<ChangedQuiz, unknown>

/** The words that this quiz does not ask: those excluded from every word quiz, and from it alone. */
export const excludedFrom = (quiz: ChangedQuiz, changes: WordChanges): readonly string[] => [...changes.excludedWords, ...changes[ALONE[quiz].excluded]]

/**
 * A short mark of the changes that a quiz's data, which asks the words `asked`, is made with. The data keeps it, so that
 * check-data, which has no exports, can tell that the file has changed since: only a new run can say whether what is new
 * there matches. A change for the other quiz alone leaves it as it is, and so do synonyms for a word that only the
 * other one asks.
 */
export function changesMark(quiz: ChangedQuiz, changes: WordChanges, asked: Iterable<unknown>): string {
  const words = new Set(asked)
  const synonyms = changes.synonyms.filter(({ word }) => words.has(word)).map(({ word, add }) => [word, add])
  const applied = [excludedFrom(quiz, changes), ...ALONE[quiz].others(changes), synonyms]
  return createHash('sha256').update(JSON.stringify(applied)).digest('hex').slice(0, 16)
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

  /** The synonyms added to `word`. */
  synonymsOf(word: string): readonly string[] {
    return this.changes.synonyms.find((entry) => entry.word === word)?.add ?? []
  }

  /**
   * One line for each change that matches nothing. Synonyms given to a word of the vocabulary that this quiz doesn't ask
   * may be for the other one: check-data, which sees the data of both, reports those of a word that neither asks.
   */
  unmatched(): string[] {
    const { excluded } = ALONE[this.quiz]
    const named = { excludedWords: this.changes.excludedWords, [excluded]: this.changes[excluded], synonyms: this.changes.synonyms.map(({ word }) => word) }
    return outsideVocabulary(named, this.words)
  }
}

/** One line for each word that a change names and the vocabulary does not have, by the key of the change. */
export const outsideVocabulary = (named: Readonly<Record<string, readonly string[]>>, vocabulary: ReadonlySet<string>): string[] =>
  Object.entries(named).flatMap(([key, words]) => [...new Set(words)].filter((word) => !vocabulary.has(word)).map((word) => `${key}: ${word} is not a word of the vocabulary`))
