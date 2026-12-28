import { isCorrect } from '../../core/matching'
import { formsInText, type TextRange } from '../word/blank'
import { nearAnswerOf, type NearAnswer } from '../word/near-answers'
import { withAndWithoutParticle, withoutParticle, type WordRules } from '../word/word-rules'
import type { SentenceWord } from './items'
import type { WordFromSentencesTextKey } from './texts'

/** What the blanks of a sentence are found by. */
export type BlankedWord = Pick<SentenceWord, 'prompt' | 'forms' | 'inflection'>

/** One use of the word in a sentence, as the parts of it that are blanked: one, or two where the language can split a word. In order and apart. */
export type Blank = readonly [TextRange, ...TextRange[]]

/** A sentence on the page with its blanks. */
export interface BlankedSentence {
  readonly text: string
  readonly blanks: readonly Blank[]
}

/** A learned language's own rules for words from sentences. */
export interface SentenceRules {
  /** The uses of `word` in `text`, by where each begins. */
  blanksIn(word: BlankedWord, text: string, rules: WordRules): Blank[]
  /** Everything that is right for `word`, by the matching rules, while the page shows `sentences`. */
  rightAnswers(word: SentenceWord, sentences: readonly BlankedSentence[], rules: WordRules): string[]
  /** How `typed`, which is not right, is close to `word`; undefined if it is not. */
  nearAnswer(word: SentenceWord, typed: string, rules: WordRules): NearAnswer | undefined
  /** What the info adds to the quiz's intro for this language, as keys of its texts; left out if nothing. */
  readonly introNotes?: readonly WordFromSentencesTextKey[]
}

/** All parts of some blanks, in the order of the text. */
export const partsOf = (blanks: readonly Blank[]): TextRange[] => blanks.flat().sort(([a], [b]) => a - b)

/** What a blank hides, as one types it: `rufe an` for one of two parts. */
export const textOf = (blank: Blank, text: string): string => blank.map(([start, end]) => text.slice(start, end)).join(' ')

/** What the blanks of some sentences hide. */
export const hiddenIn = (sentences: readonly BlankedSentence[]): string[] => sentences.flatMap(({ text, blanks }) => blanks.map((blank) => textOf(blank, text)))

/** `word` and `forms`, which have no particle, and if `word` is a reflexive verb each of them with its particle and without it. */
const anyFormOf = (word: string, forms: readonly string[], rules: WordRules): string[] =>
  withAndWithoutParticle(word, [withoutParticle(word, rules), ...forms], rules)

/** The rules of a language that has none of its own. */
export const plainSentenceRules: SentenceRules = {
  /** Every form of the word is blanked, whatever its capitals. */
  blanksIn: (word, text, rules) => formsInText(word, text, rules).map((at) => [at]),

  /** The dictionary form and the forms in the sentences; a reflexive verb's with its particle and without it. */
  rightAnswers: ({ prompt }, sentences, rules) => anyFormOf(prompt, hiddenIn(sentences), rules),

  /** The blanks ask for inflected forms, so a synonym and the aspect partner are near answers in any form of theirs. */
  nearAnswer(word, typed, rules) {
    const isFormOf = (other: string) => isCorrect(typed, anyFormOf(other, word.synonymAndPartnerForms[other] ?? [], rules))
    return nearAnswerOf(word, typed, rules) ?? (word.aspectPartners.some(isFormOf) ? 'aspect-partner' : word.synonyms.some(isFormOf) ? 'synonym' : undefined)
  },
}
