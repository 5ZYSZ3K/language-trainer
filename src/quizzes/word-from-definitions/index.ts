import type { Meter, QuizType } from '../quiz-type'
import { WORD_METER } from '../word/word-page'
import { wordFromDefinitionsContract, type DefinedWord } from './items'
import { mountWordFromDefinitions } from './mount'
import { wordFromDefinitionsTexts, type WordFromDefinitionsTextKey } from './texts'

export { wordFromDefinitionsContract, type DefinedWord, type Meaning } from './items'

/** The learned languages whose nouns are typed with an article. */
const introNotes: Readonly<Record<string, readonly WordFromDefinitionsTextKey[]>> = { de: ['intro.article'] }

const meters: readonly Meter<WordFromDefinitionsTextKey>[] = [{ id: WORD_METER, label: 'meter.words' }]

/**
 * Type the word whose meanings are shown, in the learned language, with the words that would give it away blanked. One
 * try, but a near answer (a synonym, the other aspect, a missing particle or article, another form) does not end it.
 */
export const wordFromDefinitions: QuizType<DefinedWord> = {
  id: 'word-from-definitions',
  group: 'vocabulary',
  contract: wordFromDefinitionsContract,
  meters,
  mainMeter: WORD_METER,
  introNotes,
  texts: wordFromDefinitionsTexts,
  mount: mountWordFromDefinitions,
}
