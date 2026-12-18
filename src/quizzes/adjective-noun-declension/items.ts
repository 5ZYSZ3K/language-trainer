import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { nounDeclensionCellIds } from '../noun-declension/cells'
import { fitCategoriesProblems, type Category } from './categories'
import { governingVerbProblems, isText, nounCellsProblems, nounPartsProblems, sentenceItemKey, type GoverningVerbItem, type SentenceNounItem } from './sentence-items'

export {
  GOVERNING_CASES,
  isGoverningCase,
  PERSONS,
  type GoverningCase,
  type GoverningVerbItem,
  type Person,
  type SentenceNounItem,
} from './sentence-items'

/**
 * An adjective: what fills the first blank of a round on a noun it fits (see adjectiveFitsNoun). It says which nouns it
 * fits by `categories`, by `nouns` or by both, and is never without both. Its forms are not data: the language's
 * adjective declension generator decides them.
 */
export interface AdjectiveItem {
  kind: 'adjective'
  /** Its base form. */
  adjective: string
  /** The categories it fits, each once. */
  categories?: Category[]
  /** The nouns it names, by prompt, each once: it fits them whatever their categories. */
  nouns?: string[]
}

/**
 * An item of adjectives with nouns: a noun, which a round asks about, with every case among its cells; an adjective; or
 * a governing verb.
 */
export type AdjectiveNounItem = SentenceNounItem | AdjectiveItem | GoverningVerbItem

/**
 * What the quiz needs of an item: a noun (`kind: 'noun'`), an adjective (`kind: 'adjective'`) or a governing verb
 * (`kind: 'verb'`).
 *
 * A noun has a non-empty `prompt` and `gender`, an optional non-empty `pluralGender`, `categories` (a list of ids of
 * `CATEGORIES`, none twice, empty for a noun with no category) and `cells`: at least one, with ids among the noun quiz's
 * cell ids, in their order and without repeats, each with at least one variant and no remarks (this quiz shows none).
 *
 * An adjective has a non-empty `adjective`, and `categories`, `nouns` or both (see adjectivePartsProblems).
 *
 * A verb has a non-empty `verb`, an optional non-empty `subject` and `preposition`, a `case` among `GOVERNING_CASES`,
 * optional `categories` (then a non-empty list of ids of `CATEGORIES`, none twice) and `forms`, a non-empty text for
 * each of `PERSONS`. Other properties are ignored.
 *
 * A contract sees one item at a time: that the nouns an adjective names are nouns of the dataset, and that some
 * adjective fits each noun, is the join's to check.
 */
export const adjectiveNounContract: Contract<AdjectiveNounItem> = {
  validateItem(value) {
    if (!isRecord(value)) return ['item must be an object']
    if (value.kind === 'noun') return [...nounPartsProblems(value), ...nounCellsProblems(value.cells, nounDeclensionCellIds)]
    if (value.kind === 'adjective') return adjectivePartsProblems(value)
    if (value.kind === 'verb') return governingVerbProblems(value)
    return [`kind must be noun, adjective or verb, found ${JSON.stringify(value.kind)}`]
  },
  // A noun's and a verb's as in every sentence quiz; an adjective's is its base form.
  keyOf: (item) => (item.kind === 'adjective' ? `adjective:${item.adjective}` : sentenceItemKey(item)),
}

/**
 * An adjective's own parts, which its item and its entry of the adjective list share: a non-empty `adjective`, and
 * `categories`, `nouns` or both. `categories`, where it is there, is a non-empty list of categories, none twice (see
 * fitCategoriesProblems); `nouns`, where it is there, is a non-empty list of non-empty text, none twice.
 */
export function adjectivePartsProblems(value: Record<string, unknown>): string[] {
  const problems: string[] = []
  if (!isText(value.adjective)) problems.push('missing adjective')
  if (value.categories === undefined && value.nouns === undefined) problems.push('must have categories, nouns or both')
  if (value.categories !== undefined) problems.push(...fitCategoriesProblems(value.categories))
  if (value.nouns !== undefined) problems.push(...namedNounsProblems(value.nouns))
  return problems
}

/**
 * Every problem with the `nouns` an adjective names. As with its `categories`, naming none is said by leaving the key
 * out, and one problem does not hide another: a list that holds something that is not text still says which of its
 * nouns are there twice.
 */
function namedNounsProblems(nouns: unknown): string[] {
  if (!Array.isArray(nouns)) return ['nouns must be a list of text']
  if (nouns.length === 0) return ['nouns must not be empty (leave it out instead)']
  const values: readonly unknown[] = nouns
  const named = values.filter(isText)
  const repeated = [...new Set(named.filter((noun, i) => named.indexOf(noun) !== i))]
  return [...(named.length < values.length ? ['nouns must be a list of text'] : []), ...repeated.map((noun) => `the noun ${JSON.stringify(noun)} is there twice`)]
}
