import type { GoverningVerbItem, SentenceNounItem } from '../sentence/sentence-items'
import { advokát, dveře, zdraví } from '../sentence/test-support-items'
import type { AdjectiveItem } from './items'

// Small items that only adjectives with nouns' tests use, as the join makes them: its adjectives, each naming the nouns
// it fits, as the adjective list does, and a governing verb.

/** An adjective that fits the nouns it names (`nouns`, items or prompts), whatever their categories. */
export const adjectiveFor = (adjective: string, ...nouns: (SentenceNounItem | string)[]): AdjectiveItem => ({
  kind: 'adjective',
  adjective,
  nouns: nouns.map((noun) => (typeof noun === 'string' ? noun : noun.prompt)),
})

/** The adjectives of the three nouns, in adjective list order: advokát has dobrý and chytrý, dveře dřevěný, zdraví dobrý. */
export const dobrý = adjectiveFor('dobrý', advokát, zdraví)
export const dřevěný = adjectiveFor('dřevěný', dveře)
export const chytrý = adjectiveFor('chytrý', advokát)
export const adjectives: AdjectiveItem[] = [dobrý, dřevěný, chytrý]

/** A governing verb with a syllabic preposition, whose form a sentence picks: `Žiji bez starého`. */
export const žítBez: GoverningVerbItem = {
  kind: 'verb',
  verb: 'žít',
  preposition: 'bez',
  case: 'gen',
  forms: { '1sg': 'žiji', '2sg': 'žiješ', '3sg': 'žije', '1pl': 'žijeme', '2pl': 'žijete', '3pl': 'žijí' },
}
