import { describe, expect, it } from 'vitest'
import type { CaseId } from '../noun-declension/cells'
import { allCells, cellsOfCase, type CellFilter } from '../noun-declension/filter'
import { advokát, být, dívatSeNa, dveře, otherVerbs, pomáhat, seeded, zdraví } from '../sentence/test-support-items'
import { adjectivesFitting, drawSentence, splitItems, type Draw } from './draw'
import type { AdjectiveItem } from './items'
import { adjectiveFor, chytrý, dobrý, dřevěný } from './test-support'

const all = allCells()
const items = [advokát, dveře, zdraví, dobrý, dřevěný, chytrý, být, pomáhat, dívatSeNa, ...otherVerbs]
const { nouns, adjectives, verbs } = splitItems(items)

/** A filter with both cells of each of `caseIds` ticked, and nothing else. */
const casesTicked = (...caseIds: CaseId[]): CellFilter => new Set(caseIds.flatMap(cellsOfCase))
/** The case and the number of a draw, as a cell id: `gen-sg`. */
const formOf = (draw: Draw) => `${draw.caseId}-${draw.number}`

/** `count` rounds in a row, each drawn after the one before, as the page does. */
function draws(filter: CellFilter, count = 300, from = nouns, seed = 1, among = adjectives): Draw[] {
  const random = seeded(seed)
  const drawn: Draw[] = []
  for (let i = 0; i < count; i++) {
    const draw = drawSentence(from, among, verbs, filter, drawn.at(-1)?.noun, random)
    if (!draw) break
    drawn.push(draw)
  }
  return drawn
}

/** The adjectives drawn for `noun` in `drawn`. */
const adjectivesOf = (drawn: readonly Draw[], noun: unknown) => new Set(drawn.filter((draw) => draw.noun === noun).map((draw) => draw.adjective))

describe('splitItems', () => {
  it('parts the dataset into its nouns, its adjectives and its governing verbs, each in dataset order', () => {
    expect(nouns).toEqual([advokát, dveře, zdraví])
    expect(adjectives).toEqual([dobrý, dřevěný, chytrý])
    expect(verbs).toEqual([být, pomáhat, dívatSeNa, ...otherVerbs])
  })
})

describe('adjectivesFitting', () => {
  it('gives the adjectives that fit a noun, in dataset order: those that name it and those that fit one of its categories', () => {
    const hodný: AdjectiveItem = { kind: 'adjective', adjective: 'hodný', categories: ['person', 'animal'] }
    expect(adjectivesFitting([dobrý, dřevěný, hodný, chytrý], advokát)).toEqual([dobrý, hodný, chytrý])
    expect(adjectivesFitting([dobrý, dřevěný, hodný, chytrý], dveře)).toEqual([dřevěný])
  })

  it('gives a noun with no category only the adjectives that name it', () => {
    const každý: AdjectiveItem = { kind: 'adjective', adjective: 'každý', categories: ['person', 'thing', 'idea'] }
    expect(adjectivesFitting([dobrý, každý], zdraví)).toEqual([dobrý])
    expect(adjectivesFitting([každý], zdraví)).toEqual([])
  })
})

describe('drawSentence', () => {
  it('draws only the forms the filter has ticked, a case and a number each, and every one of them', () => {
    const drawn = draws(new Set(['gen-sg', 'dat-sg', 'dat-pl', 'ins-pl']), 600, [advokát])
    expect(new Set(drawn.map(formOf))).toEqual(new Set(['gen-sg', 'dat-sg', 'dat-pl', 'ins-pl']))
  })

  it('draws a ticked form only on a noun that has it: dveře only in the plural, zdraví only in the singular', () => {
    const filter = new Set(['gen-sg', 'ins-pl'])
    const drawn = draws(filter, 600)
    const formsOf = (noun: unknown) => new Set(drawn.filter((draw) => draw.noun === noun).map(formOf))
    expect(formsOf(advokát)).toEqual(new Set(['gen-sg', 'ins-pl']))
    expect(formsOf(dveře)).toEqual(new Set(['ins-pl']))
    expect(formsOf(zdraví)).toEqual(new Set(['gen-sg']))
  })

  it('never draws a noun none of whose forms is ticked', () => {
    const drawn = draws(new Set(['gen-sg', 'loc-sg']))
    expect(new Set(drawn.map((draw) => draw.noun))).toEqual(new Set([advokát, zdraví]))
  })

  it('draws the case first, uniformly among those with a ticked form, then a ticked number of it', () => {
    // Genitive and instrumental half the time each, the genitive's two numbers a quarter each: not a third per form.
    const drawn = draws(new Set(['gen-sg', 'gen-pl', 'ins-sg']), 4000, [advokát])
    const share = (form: string) => drawn.filter((draw) => formOf(draw) === form).length / drawn.length
    expect(share('ins-sg')).toBeCloseTo(0.5, 1)
    expect(share('gen-sg')).toBeCloseTo(0.25, 1)
    expect(share('gen-pl')).toBeCloseTo(0.25, 1)
  })

  it('draws a number the noun has in that case: dveře always plural, zdraví always singular, advokát both', () => {
    const drawn = draws(all, 600)
    const numbersOf = (noun: unknown) => new Set(drawn.filter((draw) => draw.noun === noun).map((draw) => draw.number))
    expect(numbersOf(dveře)).toEqual(new Set(['pl']))
    expect(numbersOf(zdraví)).toEqual(new Set(['sg']))
    expect(numbersOf(advokát)).toEqual(new Set(['sg', 'pl']))
  })

  it('draws an adjective that names the noun, and every one that does', () => {
    const drawn = draws(all)
    expect(adjectivesOf(drawn, advokát)).toEqual(new Set(['dobrý', 'chytrý']))
    expect(adjectivesOf(drawn, dveře)).toEqual(new Set(['dřevěný']))
    expect(adjectivesOf(drawn, zdraví)).toEqual(new Set(['dobrý']))
  })

  it('draws an adjective that fits one of the noun’s categories, whether or not it names the noun', () => {
    const hodný: AdjectiveItem = { kind: 'adjective', adjective: 'hodný', categories: ['person', 'animal'] }
    const těžký: AdjectiveItem = { kind: 'adjective', adjective: 'těžký', categories: ['thing'], nouns: ['zdraví'] }
    const drawn = draws(all, 300, nouns, 1, [hodný, těžký, chytrý])
    expect(adjectivesOf(drawn, advokát)).toEqual(new Set(['hodný', 'chytrý']))
    expect(adjectivesOf(drawn, dveře)).toEqual(new Set(['těžký']))
    // zdraví has no category: only the adjective that names it is drawn.
    expect(adjectivesOf(drawn, zdraví)).toEqual(new Set(['těžký']))
  })

  it('draws the adjective uniformly among those that fit: one that fits by name and by category counts once', () => {
    const both: AdjectiveItem = { ...adjectiveFor('dobrý', advokát), categories: ['person'] }
    const drawn = draws(all, 4000, [advokát], 1, [both, chytrý, dřevěný])
    const share = (adjective: string) => drawn.filter((draw) => draw.adjective === adjective).length / drawn.length
    expect(share('dobrý')).toBeCloseTo(0.5, 1)
    expect(share('chytrý')).toBeCloseTo(0.5, 1)
  })

  it('never draws the same noun twice in a row, unless there is only one', () => {
    const drawn = draws(all)
    expect(drawn.filter((draw, i) => i > 0 && draw.noun === drawn[i - 1]!.noun)).toEqual([])
    expect(draws(all, 5, [dveře]).map((draw) => draw.noun)).toEqual([dveře, dveře, dveře, dveře, dveře])
  })

  it('draws a governing verb of the case, in any person and number', () => {
    const drawn = draws(casesTicked('dat', 'acc'), 600)
    for (const draw of drawn) expect(draw.verb?.item.case).toBe(draw.caseId)
    expect(new Set(drawn.filter((draw) => draw.caseId === 'acc').map((draw) => draw.verb?.item))).toEqual(new Set([dívatSeNa, otherVerbs[3]]))
    expect(new Set(drawn.map((draw) => draw.verb?.person))).toEqual(new Set(['1sg', '2sg', '3sg', '1pl', '2pl', '3pl']))
  })

  it('in the nominative, uses to + být in the third person, its number following the noun’s: to je dobrý advokát, to jsou dobří advokáti', () => {
    const drawn = draws(casesTicked('nom'), 600)
    for (const draw of drawn) {
      expect(draw.verb?.item).toBe(být)
      expect(draw.verb?.person).toBe(`3${draw.number}`)
    }
    // Nothing about the verb is drawn: its number is the noun's, and both occur.
    expect(new Set(drawn.map((draw) => draw.verb?.person))).toEqual(new Set(['3sg', '3pl']))
  })

  it('puts a verb with a subject in the third person in any case, since the subject is', () => {
    const toPomáhat = { ...pomáhat, subject: 'to' }
    const random = seeded(1)
    const persons = Array.from({ length: 300 }, () => drawSentence(nouns, adjectives, [toPomáhat], casesTicked('dat'), undefined, random)?.verb?.person)
    expect(new Set(persons)).toEqual(new Set(['3sg', '3pl']))
  })

  it('in the vocative, draws no verb', () => {
    const drawn = draws(casesTicked('voc'))
    expect(drawn.length).toBe(300)
    for (const draw of drawn) expect(draw.verb).toBeUndefined()
  })

  it('draws nothing when the filter has nothing ticked, only forms no noun has, or only cases that no governing verb is followed by', () => {
    expect(drawSentence(nouns, adjectives, verbs, new Set(), undefined, seeded(1))).toBeUndefined()
    expect(drawSentence([dveře], adjectives, verbs, new Set(['gen-sg', 'ins-sg']), undefined, seeded(1))).toBeUndefined()
    expect(drawSentence(nouns, adjectives, [být], casesTicked('dat', 'ins'), undefined, seeded(1))).toBeUndefined()
    expect(drawSentence([], adjectives, verbs, all, undefined, seeded(1))).toBeUndefined()
  })
})
