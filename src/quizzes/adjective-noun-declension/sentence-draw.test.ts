import { describe, expect, it } from 'vitest'
import { allCells } from '../noun-declension/filter'
import { drawSentenceOf, pick, splitItems, type SentenceDraw, type SentenceRules } from './sentence-draw'
import { GOVERNING_CASES, type GoverningCase, type SentenceNounItem } from './sentence-items'
import { advokát, být, dívatSeNa, dveře, otherVerbs, pomáhat, seeded, zdraví } from './test-support'

// The draw every sentence quiz shares is tested with adjectives with nouns (draw.test.ts); this is what any quiz's
// rules may make of it.

const { nouns, verbs } = splitItems([advokát, dveře, zdraví, být, pomáhat, dívatSeNa, ...otherVerbs])

describe('the first blank’s word of a sentence quiz', () => {
  it('may depend on the round’s case: a quiz can leave svůj out of the nominative, whose possessor is the subject', () => {
    const rules: SentenceRules<SentenceNounItem, 'pronoun', GoverningCase> = {
      kind: 'pronoun',
      cases: GOVERNING_CASES,
      baseForm: (_noun, caseId, random) => pick(caseId === 'nom' ? ['můj', 'tvůj'] : ['můj', 'tvůj', 'svůj'], random),
    }
    const random = seeded(1)
    const drawn: SentenceDraw<SentenceNounItem, 'pronoun', GoverningCase>[] = []
    for (let i = 0; i < 600; i++) drawn.push(drawSentenceOf(rules, nouns, verbs, allCells(), drawn.at(-1)?.noun, random)!)

    const pronounsIn = (nominative: boolean) => new Set(drawn.filter((draw) => (draw.caseId === 'nom') === nominative).map((draw) => draw.pronoun))
    expect(pronounsIn(true)).toEqual(new Set(['můj', 'tvůj']))
    expect(pronounsIn(false)).toEqual(new Set(['můj', 'tvůj', 'svůj']))
  })
})
