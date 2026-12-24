import { describe, expect, it } from 'vitest'
import { nounCaseIds, type CaseId } from '../noun-declension/cells'
import { allCells, cellsOfCase, type CellFilter } from '../noun-declension/filter'
import { drawSentenceOf, pick, splitItems, type SentenceDraw, type SentenceRules } from './sentence-draw'
import { GOVERNING_CASES, type GoverningCase, type GoverningVerbItem, type SentenceNounItem } from './sentence-items'
import { advokát, být, dívatSeNa, dveře, jítK, otherVerbs, pomáhat, seeded, zdraví } from './test-support-items'

// The draw every sentence quiz shares is tested with adjectives with nouns (its draw.test.ts); this is what any quiz's
// rules may make of it, and what holds whatever they are: a round's governing verb fits its noun.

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

describe('a round of a sentence quiz', () => {
  type Round = SentenceDraw<SentenceNounItem, 'pronoun', CaseId>
  /** A quiz of all seven cases, whose first blank draws nothing. */
  const rules: SentenceRules<SentenceNounItem, 'pronoun', CaseId> = { kind: 'pronoun', cases: nounCaseIds, baseForm: () => 'ten' }
  /** A filter with both cells of each of `caseIds` ticked, and nothing else. */
  const casesTicked = (...caseIds: CaseId[]): CellFilter => new Set(caseIds.flatMap(cellsOfCase))

  /** Up to 600 rounds in a row with `governing` for governing verbs, each drawn after the one before, as the page does. */
  function draws(governing: readonly GoverningVerbItem[], filter: CellFilter, from: readonly SentenceNounItem[] = nouns): Round[] {
    const random = seeded(1)
    const drawn: Round[] = []
    for (let i = 0; i < 600; i++) {
      const draw = drawSentenceOf(rules, from, governing, filter, drawn.at(-1)?.noun, random)
      if (!draw) break
      drawn.push(draw)
    }
    return drawn
  }
  const verbsWith = (drawn: readonly Round[], noun: SentenceNounItem) => new Set(drawn.filter((draw) => draw.noun === noun).map((draw) => draw.verb?.item))
  const casesOf = (drawn: readonly Round[], noun: SentenceNounItem) => new Set(drawn.filter((draw) => draw.noun === noun).map((draw) => draw.caseId))

  /** A verb of the dative that fits only people. */
  const pomáhatLidem: GoverningVerbItem = { ...pomáhat, categories: ['person'] }

  it('has a governing verb that fits its noun: a verb with categories only with a noun that has one of them, a verb with none with any noun', () => {
    // Two verbs of the dative: one fits only people, the other every noun.
    const drawn = draws([pomáhatLidem, jítK], casesTicked('dat'))
    expect(verbsWith(drawn, advokát)).toEqual(new Set([pomáhatLidem, jítK]))
    // A thing, and a noun with no category.
    expect(verbsWith(drawn, dveře)).toEqual(new Set([jítK]))
    expect(verbsWith(drawn, zdraví)).toEqual(new Set([jítK]))
  })

  it('never asks a noun in a case none of whose verbs fits it, though the filter ticks its forms there', () => {
    // The dative's only verb fits only people; the accusative's fits every noun.
    const drawn = draws([pomáhatLidem, dívatSeNa], casesTicked('dat', 'acc'))
    expect(casesOf(drawn, advokát)).toEqual(new Set(['dat', 'acc']))
    expect(casesOf(drawn, dveře)).toEqual(new Set(['acc']))
    expect(casesOf(drawn, zdraví)).toEqual(new Set(['acc']))
  })

  it('never draws a noun when the filter ticks only cases where no verb fits it, and draws nothing when no noun is left', () => {
    const dative = casesTicked('dat')
    expect(new Set(draws([pomáhatLidem, dívatSeNa], dative).map((draw) => draw.noun))).toEqual(new Set([advokát]))
    expect(draws([pomáhatLidem, dívatSeNa], dative, [dveře, zdraví])).toEqual([])
  })

  it('still asks a noun no verb fits in the vocative, whose sentence has no verb', () => {
    const drawn = draws([pomáhatLidem], casesTicked('dat', 'voc'))
    expect(casesOf(drawn, advokát)).toEqual(new Set(['dat', 'voc']))
    expect(casesOf(drawn, dveře)).toEqual(new Set(['voc']))
    expect(casesOf(drawn, zdraví)).toEqual(new Set(['voc']))
  })
})
