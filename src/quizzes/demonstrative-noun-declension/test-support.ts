import type { SentenceNounItem } from '../adjective-noun-declension/items'
import * as adjectives from '../adjective-noun-declension/test-support'

// Small items of demonstratives with nouns, as the join makes them, for the tests of the draw and the page: the nouns
// of adjectives with nouns' tests without their vocative cells, and the same governing verbs.

export { bydletV, být, dívatSeNa, jítK, jítZ, mluvitS, otherVerbs, pomáhat, seeded } from '../adjective-noun-declension/test-support'

const withoutVocative = ({ cells, ...noun }: SentenceNounItem): SentenceNounItem => ({
  ...noun,
  cells: cells.filter((cell) => !cell.id.startsWith('voc-')),
})

export const advokát = withoutVocative(adjectives.advokát)
/** Plural only. */
export const dveře = withoutVocative(adjectives.dveře)
/** Singular only, and a noun with no category. */
export const zdraví = withoutVocative(adjectives.zdraví)
/** With dual forms beside its plain ones in the genitive, the locative and the instrumental plural (`nohama / nohami`). */
export const noha = withoutVocative(adjectives.noha)
/** With only a dual form in the genitive and the instrumental plural (`rukou`, `rukama`). */
export const ruka = withoutVocative(adjectives.ruka)

/** Neuter, but its plural is feminine: to dítě, ty děti. */
export const dítě: SentenceNounItem = {
  kind: 'noun',
  prompt: 'dítě',
  gender: 's.',
  pluralGender: 'ž.',
  categories: ['person'],
  cells: [
    { id: 'nom-sg', acceptedForms: [{ value: 'dítě' }] },
    { id: 'dat-sg', acceptedForms: [{ value: 'dítěti' }] },
    { id: 'nom-pl', acceptedForms: [{ value: 'děti' }] },
    { id: 'dat-pl', acceptedForms: [{ value: 'dětem' }] },
  ],
}
