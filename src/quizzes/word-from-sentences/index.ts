import type { Meter, QuizType } from '../quiz-type'
import { WORD_METER } from '../word/word-page'
import { wordFromSentencesContract, type SentenceWord } from './items'
import { mountWordFromSentences } from './mount'
import { sentenceRulesOf } from './sentence-rules'
import { wordFromSentencesTexts, type WordFromSentencesTextKey } from './texts'

export { wordFromSentencesContract, type ExampleSentence, type SentenceWord } from './items'

const meters: readonly Meter<WordFromSentencesTextKey>[] = [{ id: WORD_METER, label: 'meter.words' }]

/**
 * Type the word that is blanked in three example sentences of the learned language. One try, but a near answer (a
 * synonym or the other aspect in any form, a separable verb without its prefix, or a form of the word that none of the three has) does not end it.
 */
export const wordFromSentences: QuizType<SentenceWord> = {
  id: 'word-from-sentences',
  group: 'vocabulary',
  contract: wordFromSentencesContract,
  meters,
  mainMeter: WORD_METER,
  introNotes: (language) => sentenceRulesOf(language).introNotes ?? [],
  texts: wordFromSentencesTexts,
  mount: mountWordFromSentences,
}
