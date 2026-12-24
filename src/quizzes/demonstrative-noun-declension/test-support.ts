import type { SentenceNounItem } from '../adjective-noun-declension/items'

// Small items of demonstratives with nouns, as the join makes them, for the tests of the draw and the page: the nouns
// of adjectives with nouns' tests, with their vocative cells, which this quiz never asks, and the same governing verbs.

export { advokát, bydletV, být, dívatSeNa, dveře, jítK, jítZ, mluvitS, noha, otherVerbs, pomáhat, ruka, seeded, zdraví } from '../adjective-noun-declension/test-support'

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
    { id: 'voc-sg', acceptedForms: [{ value: 'dítě' }] },
    { id: 'nom-pl', acceptedForms: [{ value: 'děti' }] },
    { id: 'dat-pl', acceptedForms: [{ value: 'dětem' }] },
    { id: 'voc-pl', acceptedForms: [{ value: 'děti' }] },
  ],
}
