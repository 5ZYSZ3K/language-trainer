import { nounCaseIds, type CaseId } from '../noun-declension/cells'
import type { CellFilter } from '../noun-declension/filter'
import { adjectiveFitsNoun } from '../sentence/categories'
import { drawSentenceOf, pick, type SentenceDraw, type SentenceRules } from '../sentence/sentence-draw'
import type { AdjectiveItem, AdjectiveNounItem, GoverningVerbItem, SentenceNounItem } from './items'

/** What one round asks: an adjective with its noun, in a case and a number, after a governing verb's form. */
export type Draw = SentenceDraw<SentenceNounItem, 'adjective', CaseId>

/**
 * The adjectives that fit `noun`, in dataset order: those that name it and those that fit one of its categories (see
 * adjectiveFitsNoun). check-data refuses a noun without one.
 */
export const adjectivesFitting = (adjectives: readonly AdjectiveItem[], noun: SentenceNounItem): AdjectiveItem[] =>
  adjectives.filter((adjective) => adjectiveFitsNoun(adjective, noun))

/**
 * The draw of adjectives with nouns: in the first blank one of `adjectives`, the dataset's, that fits the noun, each as
 * likely as another, in any of the seven cases.
 */
export const adjectiveDraw = (adjectives: readonly AdjectiveItem[]): SentenceRules<SentenceNounItem, 'adjective', CaseId> => ({
  kind: 'adjective',
  cases: nounCaseIds,
  baseForm: (noun, _caseId, random) => pick(adjectivesFitting(adjectives, noun), random).adjective,
})

/** The dataset's nouns, its adjectives and its governing verbs, each in dataset order. */
export const splitItems = (items: readonly AdjectiveNounItem[]): { nouns: SentenceNounItem[]; adjectives: AdjectiveItem[]; verbs: GoverningVerbItem[] } => ({
  nouns: items.filter((item) => item.kind === 'noun'),
  adjectives: items.filter((item) => item.kind === 'adjective'),
  verbs: items.filter((item) => item.kind === 'verb'),
})

/**
 * A new round, each part drawn uniformly in turn: a noun (never `previous` again, unless it is the only one), a case, a
 * number, one of `adjectives` that fits the noun, a governing verb of that case that fits the noun and a person and
 * number for the verb (see drawSentenceOf, the draw every sentence quiz shares). Undefined when nothing is left to draw.
 */
export const drawSentence = (
  nouns: readonly SentenceNounItem[],
  adjectives: readonly AdjectiveItem[],
  verbs: readonly GoverningVerbItem[],
  filter: CellFilter,
  previous: SentenceNounItem | undefined,
  random: () => number,
): Draw | undefined => drawSentenceOf(adjectiveDraw(adjectives), nouns, verbs, filter, previous, random)
