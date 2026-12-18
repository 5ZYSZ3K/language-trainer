import type { CaseId } from '../noun-declension/cells'
import { adjectiveDraw, splitItems } from './draw'
import type { AdjectiveDeclensionGenerator } from './generators'
import type { AdjectiveItem, AdjectiveNounItem, SentenceNounItem } from './items'
import { TwoFieldSentencePage, type SentencePageHost, type TwoFieldSentenceRules } from './sentence-page'

/** The meter of each field, in field order (the adjective, then the noun), and the meter of whole sentences. */
export const FIELD_METERS = ['adjectives', 'nouns'] as const
export const SENTENCE_METER = 'sentences'

export interface SentencePageDeps extends SentencePageHost {
  readonly items: readonly AdjectiveNounItem[]
  readonly generator: AdjectiveDeclensionGenerator
}

/**
 * The rules of adjectives with nouns: one of `adjectives`, the dataset's, that fits the noun (see adjectiveDraw),
 * declined by the generator, in any of the seven cases.
 */
export const adjectiveRules = (
  generator: AdjectiveDeclensionGenerator,
  adjectives: readonly AdjectiveItem[],
): TwoFieldSentenceRules<SentenceNounItem, 'adjective', CaseId> => ({
  ...adjectiveDraw(adjectives),
  acceptedForms: (adjective, form) => generator.decline(adjective, form).map((value) => ({ value })),
})

/**
 * The page of adjectives with nouns without its DOM: the page of a sentence quiz of two fields (see TwoFieldSentencePage)
 * with an adjective in the first blank, one of the dataset's adjective items that fits the round's noun, its forms from
 * the language's adjective declension generator.
 */
export class SentencePage extends TwoFieldSentencePage<SentenceNounItem, 'adjective', CaseId> {
  constructor({ generator, items, ...deps }: SentencePageDeps) {
    const { nouns, adjectives, verbs } = splitItems(items)
    super({ ...deps, items: [...nouns, ...verbs], rules: adjectiveRules(generator, adjectives), meters: { fields: FIELD_METERS, sentence: SENTENCE_METER } })
  }
}
