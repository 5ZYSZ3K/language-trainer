import { formsInText, type TextRange } from '../word/blank'
import type { WordRules } from '../word/word-rules'
import type { SentenceWord } from './items'
import { germanSentenceRules } from './sentence-rules.de'

/** What the blanks of a sentence are found by. */
export type BlankedWord = Pick<SentenceWord, 'prompt' | 'forms' | 'inflection'>

/** One use of the word in a sentence, as the parts of it that are blanked: one, or two where the language can split a word. In order and apart. */
export type Blank = readonly [TextRange, ...TextRange[]]

/** A learned language's own rules for words from sentences. */
export interface SentenceRules {
  /** The uses of `word` in `text`, by where each begins. */
  blanksIn(word: BlankedWord, text: string, rules: WordRules): Blank[]
}

/** The rules of a language that has none of its own: every form of the word is blanked, whatever its capitals. */
export const plainSentenceRules: SentenceRules = {
  blanksIn: (word, text, rules) => formsInText(word, text, rules).map((at) => [at]),
}

/** The languages with rules of their own, by language id. */
const SENTENCE_RULES: Readonly<Partial<Record<string, SentenceRules>>> = {
  de: germanSentenceRules,
}

export const sentenceRulesOf = (language: string): SentenceRules => SENTENCE_RULES[language] ?? plainSentenceRules

/** All parts of some blanks, in the order of the text. */
export const partsOf = (blanks: readonly Blank[]): TextRange[] => blanks.flat().sort(([a], [b]) => a - b)

/** What a blank hides, as one types it: `rufe an` for one of two parts. */
export const textOf = (blank: Blank, text: string): string => blank.map(([start, end]) => text.slice(start, end)).join(' ')
