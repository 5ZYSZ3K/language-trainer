/** What a learned language brings to the command that makes the data of its word quizzes, and to what check-data checks of them. */
import { parseList } from '../../src/core/word-list'
import type { DefinitionsJoin } from '../../src/quizzes/word-from-definitions/join'
import type { Inflection } from '../../src/quizzes/word-from-sentences/inflection'
import type { ExampleSentence } from '../../src/quizzes/word-from-sentences/items'
import type { SentencesJoin } from '../../src/quizzes/word-from-sentences/join'
import type { Blank, BlankedWord } from '../../src/quizzes/word-from-sentences/sentence-rules'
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
  readonly sentences?: SentenceChoiceRules
}

export interface AspectPartnerRules {
  /** An export of entries, of which those of the language's verbs are read. */
  readonly export: Export
  /** The aspect partners of each verb, by those entries. */
  partnersOf(entries: Iterable<AspectEntry>): (verb: string) => readonly string[]
}

/** What a learned language brings to the choice of its example sentences. How the page reads them is the `sentenceRules` of the join. */
export interface SentenceChoiceRules {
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
  /**
   * The test for a use of `word` in a sentence that could be one of another word, for a language that does not go by the
   * plain rule: a form is doubtful if any other word in the dictionary has it (see sentences.ts).
   */
  otherUses?(dictionary: Dictionary, vocabulary: ReadonlySet<string>): (word: string, blank: Blank, sentence: ExampleSentence) => boolean
  /** What else a sentence may have of `word` than one of its forms: groups of words, of which it has to have one whole group (`rufe` and `an`); left out if the language splits no word. */
  splitParts?(word: BlankedWord): (readonly string[])[]
  /** The words that a sentence has in two parts, put together (`umbringe` for `bringe … um`), which may be crude or grim too; left out if the language splits none. */
  splitWords?(dictionary: Dictionary): (text: string) => string[]
  /** The test for a sentence in an old or foreign spelling, which is passed over; left out if the language has no such rule. */
  oldSpelling?(dictionary: Dictionary, vocabulary: ReadonlySet<string>): (text: string) => boolean
  /** What the join's file of inflections is to say of `word`; left out if it has none. */
  wordInflectionOf?(word: string, dictionary: Dictionary): Inflection | undefined
}

/** The words of each word list that the joins of a language's word quizzes read, by path, from the text of the files (`lists`, by path below lists/). */
export const vocabularyOf = ({ definitions }: Pick<WordLanguage, 'definitions'>, lists: Readonly<Record<string, string>>): Record<string, string[]> =>
  Object.fromEntries(definitions.lists.map((path) => [path, parseList(lists[path] ?? '')]))

/** The words of a vocabulary, each once. */
export const wordsOf = (vocabulary: Readonly<Record<string, readonly string[]>>): string[] => [...new Set(Object.values(vocabulary).flat())]

/** Every file below lists/ that a language's word quizzes are made with. */
export const listsOf = ({ definitions, changes, sentences }: WordLanguage): string[] => [...definitions.lists, changes, ...(sentences ? [sentences.crudeWords] : [])]
