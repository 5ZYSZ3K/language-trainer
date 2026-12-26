import type { Meter, QuizType } from '../quiz-type'
import { possessiveNounContract, type PossessiveNounItem } from './items'
import { mountPossessiveNounDeclension } from './mount'
import { FIELD_METERS, SENTENCE_METER } from './page'
import { possessiveNounTexts, type PossessiveNounTextKey } from './texts'

export { POSSESSIVE_REMARKS, POSSESSIVE_TABLES, type PossessiveRemark, type PossessiveTable, type PossessiveVariant } from './tables'
export { possessiveNounContract, type PossessiveNounItem } from './items'

// The page records into these (see page.ts): one meter per field, in field order, and one for whole sentences.
const meters: readonly Meter<PossessiveNounTextKey>[] = [
  { id: FIELD_METERS[0], label: 'meter.pronouns' },
  { id: FIELD_METERS[1], label: 'meter.nouns' },
  { id: SENTENCE_METER, label: 'meter.sentences' },
]

/**
 * Decline a possessive pronoun (`můj`, `tvůj` or `svůj`, drawn each round) together with its noun, in the case a
 * sentence's governing verb asks for: demonstratives with nouns, with the possessive pronoun in the demonstrative's
 * place, never `svůj` in the nominative, and a chip after a form with remarks. The items are the nouns and the governing
 * verbs (a joined dataset); the pronoun's accepted forms come from the language's table.
 */
export const possessiveNounDeclension: QuizType<PossessiveNounItem> = {
  id: 'possessive-noun-declension',
  group: 'sentences',
  contract: possessiveNounContract,
  meters,
  mainMeter: SENTENCE_METER,
  texts: possessiveNounTexts,
  mount: mountPossessiveNounDeclension,
}
