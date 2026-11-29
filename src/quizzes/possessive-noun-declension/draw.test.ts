import { describe, expect, it } from 'vitest'
import { drawSentenceOf, splitItems, type SentenceDraw } from '../adjective-noun-declension/sentence-draw'
import type { GoverningCase, SentenceNounItem } from '../adjective-noun-declension/sentence-items'
import { allCells, cellsOfCase, type CellFilter } from '../noun-declension/filter'
import { possessiveRules } from './page'
import { POSSESSIVE_TABLES } from './tables'
import { advokát, být, dítě, dívatSeNa, dveře, otherVerbs, pomáhat, seeded, zdraví } from './test-support'

// The draw is the one every sentence quiz shares (tested with adjectives with nouns); this is what its rules make of it.

const rules = possessiveRules(POSSESSIVE_TABLES.cs!)
const { nouns, verbs } = splitItems([advokát, dveře, zdraví, dítě, být, pomáhat, dívatSeNa, ...otherVerbs])

function draws(filter: CellFilter, count = 600, from = nouns) {
  const random = seeded(1)
  const drawn: SentenceDraw<SentenceNounItem, 'pronoun', GoverningCase>[] = []
  for (let i = 0; i < count; i++) {
    const draw = drawSentenceOf(rules, from, verbs, filter, drawn.at(-1)?.noun, random)
    if (!draw) break
    drawn.push(draw)
  }
  return drawn
}
const formsOf = (drawn: { caseId: string; number: string }[]) => new Set(drawn.map((draw) => `${draw.caseId}-${draw.number}`))
const pronounsOf = (drawn: { pronoun: string }[]) => new Set(drawn.map((draw) => draw.pronoun))

describe('the draw of possessives with nouns', () => {
  it('offers every case but the vocative', () => {
    expect(rules.cases).toEqual(['nom', 'gen', 'dat', 'acc', 'loc', 'ins'])
  })

  it('never draws the vocative: with every form ticked, it draws the other 12', () => {
    expect(formsOf(draws(allCells()))).toEqual(
      new Set(['nom-sg', 'gen-sg', 'dat-sg', 'acc-sg', 'loc-sg', 'ins-sg', 'nom-pl', 'gen-pl', 'dat-pl', 'acc-pl', 'loc-pl', 'ins-pl']),
    )
  })

  it('draws nothing when only the vocative is ticked', () => {
    expect(drawSentenceOf(rules, nouns, verbs, new Set(cellsOfCase('voc')), undefined, seeded(1))).toBeUndefined()
  })

  it('draws only the forms the filter ticks, and each of them, on the nouns that have them', () => {
    const filter = new Set(['gen-sg', 'dat-pl', 'ins-pl', 'voc-sg'])
    const drawn = draws(filter)
    expect(formsOf(drawn)).toEqual(new Set(['gen-sg', 'dat-pl', 'ins-pl']))
    expect(formsOf(drawn.filter((draw) => draw.noun === zdraví))).toEqual(new Set(['gen-sg']))
    expect(formsOf(drawn.filter((draw) => draw.noun === dveře))).toEqual(new Set(['dat-pl', 'ins-pl']))
  })

  it('puts můj, tvůj or svůj in the first blank, each of the three in every case but the nominative', () => {
    const drawn = draws(allCells(), 2000)
    for (const caseId of ['gen', 'dat', 'acc', 'loc', 'ins']) {
      expect(pronounsOf(drawn.filter((draw) => draw.caseId === caseId)), caseId).toEqual(new Set(['můj', 'tvůj', 'svůj']))
    }
  })

  it('never puts svůj in the nominative, whose subject is to: only můj or tvůj, To je můj advokát', () => {
    const drawn = draws(new Set(cellsOfCase('nom')))
    expect(drawn.length).toBe(600)
    expect(pronounsOf(drawn)).toEqual(new Set(['můj', 'tvůj']))
  })

  it('puts any pronoun with any person: Pomáhám tvému advokátovi, Pomáháš svému advokátovi', () => {
    const drawn = draws(new Set(cellsOfCase('dat')), 2000)
    const pairs = new Set(drawn.map((draw) => `${draw.verb?.person} ${draw.pronoun}`))
    expect(pairs.size).toBe(6 * 3)
  })

  it('draws each pronoun it may about equally often: a third each outside the nominative, half each in it', () => {
    const share = (drawn: { pronoun: string }[], pronoun: string) => drawn.filter((draw) => draw.pronoun === pronoun).length / drawn.length
    const dative = draws(new Set(cellsOfCase('dat')), 3000)
    for (const pronoun of ['můj', 'tvůj', 'svůj']) expect(share(dative, pronoun), pronoun).toBeCloseTo(1 / 3, 1)
    const nominative = draws(new Set(cellsOfCase('nom')), 3000)
    for (const pronoun of ['můj', 'tvůj']) expect(share(nominative, pronoun), pronoun).toBeCloseTo(1 / 2, 1)
  })
})
