import { plainSentenceRules, type SentenceRules } from './plain-sentence-rules'
import { germanSentenceRules } from './sentence-rules.de'

export { partsOf, plainSentenceRules, textOf, type Blank, type BlankedSentence, type BlankedWord, type SentenceRules } from './plain-sentence-rules'

/** The languages with rules of their own, by language id. */
const SENTENCE_RULES: Readonly<Partial<Record<string, SentenceRules>>> = {
  de: germanSentenceRules,
}

/** The rules of a learned language: its own, or the plain ones. */
export const sentenceRulesOf = (language: string): SentenceRules => SENTENCE_RULES[language] ?? plainSentenceRules
