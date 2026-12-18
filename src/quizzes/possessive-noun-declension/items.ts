import type { Contract } from '../../core/contract'
import {
  GOVERNING_CASE_CELL_IDS,
  nounCellsProblems,
  nounPartsProblems,
  sentenceItemKey,
  sentenceItemProblems,
  type GoverningVerbItem,
  type SentenceNounItem,
} from '../adjective-noun-declension/sentence-items'

/** A noun (`SentenceNounItem`, with no vocative cell) or a governing verb: the items of demonstratives with nouns. */
export type PossessiveNounItem = SentenceNounItem | GoverningVerbItem

/**
 * What the quiz needs of an item: a noun (`kind: 'noun'`) or a governing verb (`kind: 'verb'`), as in demonstratives
 * with nouns.
 *
 * A noun has a non-empty `prompt` and `gender`, an optional non-empty `pluralGender`, `categories` (a list of ids of
 * `CATEGORIES`, none twice, empty for a noun with no category), and `cells`: at least one, with ids among the noun
 * quiz's cell ids but the vocative ones, in their order and without repeats, each with at least one variant and no
 * remarks (only the pronoun's variants have them, from the table).
 *
 * A verb is as in adjectives with nouns: a non-empty `verb`, an optional non-empty `subject` and `preposition`, a
 * `case` among `GOVERNING_CASES`, optional `categories` (then a non-empty list of ids of `CATEGORIES`, none twice) and
 * `forms`, a non-empty text for each person. Other properties are ignored.
 */
export const possessiveNounContract: Contract<PossessiveNounItem> = {
  validateItem: (value) =>
    sentenceItemProblems(value, { noun: (noun) => [...nounPartsProblems(noun), ...nounCellsProblems(noun.cells, GOVERNING_CASE_CELL_IDS)] }),
  keyOf: sentenceItemKey,
}
