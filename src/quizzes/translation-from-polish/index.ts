import type { Item } from '../../core/cell'
import type { Meter, QuizType } from '../quiz-type'
import { translationContract } from './items'
import { mountTranslationFromPolish } from './mount'
import { translationTexts, type TranslationTextKey } from './texts'

export { PROMPT_LANG, TRANSLATION_CELL_ID, translationContract } from './items'

const meters: readonly Meter<TranslationTextKey>[] = [{ id: 'words', label: 'meter.words' }]

/**
 * Temporary (#25 removes it): translate a Polish word or phrase into the learned language. The items are the words of
 * two handout pages, a hand-written dataset; any one of an item's accepted forms is correct.
 */
export const translationFromPolish: QuizType<Item> = {
  id: 'translation-from-polish',
  contract: translationContract,
  meters,
  texts: translationTexts,
  mount: mountTranslationFromPolish,
}
