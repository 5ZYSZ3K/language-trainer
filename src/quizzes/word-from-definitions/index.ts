import type { Meter, QuizType } from '../quiz-type'
import { WORD_METER } from '../word/word-page'
import { introNotesBy, WORD_RULES } from '../word/word-rules'
import { wordFromDefinitionsContract, type DefinedWord } from './items'
import { mountWordFromDefinitions } from './mount'
import { wordFromDefinitionsTexts, type WordFromDefinitionsTextKey } from './texts'

export { wordFromDefinitionsContract, type DefinedWord, type Meaning } from './items'

const meters: readonly Meter<WordFromDefinitionsTextKey>[] = [{ id: WORD_METER, label: 'meter.words' }]

/**
 * Type the word whose meanings are shown, in the learned language, with the words that would give it away blanked. One
 * try, but a near answer (a synonym, the other aspect, a missing particle or definite article, another form) does not end it.
 */
export const wordFromDefinitions: QuizType<DefinedWord> = {
  id: 'word-from-definitions',
  group: 'vocabulary',
  contract: wordFromDefinitionsContract,
  meters,
  mainMeter: WORD_METER,
  introNotes: (language) => introNotesBy(WORD_RULES[language] ?? {}),
  texts: wordFromDefinitionsTexts,
  mount: mountWordFromDefinitions,
}
