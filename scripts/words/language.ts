/** What a learned language brings to the command that makes the data of its word quizzes, and to what check-data checks of them. */
import { parseList } from '../../src/core/word-list'
import type { DefinitionsJoin } from '../../src/quizzes/word-from-definitions/join'
import type { SentencesJoin } from '../../src/quizzes/word-from-sentences/join'
import type { Export } from './exports'
import type { AspectEntry, Dictionary, EntryRules } from './wiktionary'

export interface WordLanguage {
  /** The npm script that makes the data, as one types it. */
  readonly command: string
  /** The file written by hand, below lists/ (see changes.ts). It is not bundled into the page. */
  readonly changes: string
  /** The export of the Wiktionary in this language. */
  readonly dictionary: Export
  /** How its entries are read. */
  readonly entries: EntryRules
  /** The one of the vocabulary's word lists (a test checks that it is) whose words are adverbs for the word quizzes also where the dictionary calls them particles. Left out if there is none. */
  readonly particles?: string
  /** Where the aspect partners of its verbs come from. A language without them leaves it out, and every word has none. */
  readonly aspectPartners?: AspectPartnerRules
  readonly definitions: DefinitionsJoin
  /** Left out for a language that has only words from definitions. */
  readonly sentences?: SentenceRules
}

export interface AspectPartnerRules {
  /** An export of entries, of which those of the language's verbs are read. */
  readonly export: Export
  /** The aspect partners of each verb, by those entries. */
  partnersOf(entries: Iterable<AspectEntry>): (verb: string) => readonly string[]
}

/** What words from sentences needs of a learned language. */
export interface SentenceRules {
  readonly join: SentencesJoin
  /** Tatoeba's sentences in the language. */
  readonly export: Export
  /** The language's code at Tatoeba. */
  readonly code: string
  /** The crude and grim words that no example sentence may have, below lists/. Nothing bundles it. */
  readonly crudeWords: string
  /** What `word`, in lower case, negates (`zabil` for `nezabil`), if the language negates a word by a change of it. */
  negatedBy?(word: string): string | undefined
  /** The test for a word of `answer`'s word family. A sentence that has one, other than a form of the answer, is passed over. */
  wordFamily(answer: string, dictionary: Dictionary): (word: string) => boolean
}

/** The words of each word list that the joins of a language's word quizzes read, by path, from the text of the files (`lists`, by path below lists/). */
export const vocabularyOf = ({ definitions }: Pick<WordLanguage, 'definitions'>, lists: Readonly<Record<string, string>>): Record<string, string[]> =>
  Object.fromEntries(definitions.lists.map((path) => [path, parseList(lists[path] ?? '')]))

/** The words of a vocabulary, each once. */
export const wordsOf = (vocabulary: Readonly<Record<string, readonly string[]>>): string[] => [...new Set(Object.values(vocabulary).flat())]

/** Every file below lists/ that a language's word quizzes are made with. */
export const listsOf = ({ definitions, changes, sentences }: WordLanguage): string[] => [...definitions.lists, changes, ...(sentences ? [sentences.crudeWords] : [])]
