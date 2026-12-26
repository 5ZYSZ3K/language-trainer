import { afterEach, describe, expect, it, vi } from 'vitest'
import { poolKey } from '../../src/datasets/pool'
import type { GoverningVerb } from '../../src/quizzes/sentence/governing-verbs'
import { CZECH_ADJECTIVE_LIST, CZECH_NOUN_LIST, CZECH_NOUNS, CZECH_VERBS } from '../../src/quizzes/sentence/joins.cs'
import { advokátEntry, dítěEntry, governingVerbs, sentenceInputs } from '../../src/quizzes/sentence/test-support'
import { JOIN_CHECKS } from './index'

// The checks of the sentence quizzes as check-data runs them: each with its own quiz's contract and its own table or generator. What they
// share is tested with sentence.ts, and what each adds with its own module.

// The Czech joins read the governing verbs from their module, not from their inputs, so the tests stand in for it.
const module = vi.hoisted(() => ({ verbs: [] as readonly GoverningVerb[] }))
vi.mock('../../src/quizzes/sentence/governing-verbs.cs', () => ({
  get czechGoverningVerbs() {
    return module.verbs
  },
}))
afterEach(() => {
  module.verbs = []
})

describe.each(JOIN_CHECKS.filter((entry) => entry.join.lists.includes(CZECH_NOUN_LIST)).map((entry) => ({ quizType: entry.join.pool.quizType, check: entry.check })))('the registered check of $quizType', ({ check }) => {
  /** What it gives for the small inputs of the joins' tests, with this noun list and these governing verbs. */
  const run = (nounList: unknown[] = [advokátEntry, dítěEntry], verbs: readonly GoverningVerb[] = governingVerbs) => {
    module.verbs = verbs
    const { nouns, verbs: verbDataset } = sentenceInputs()
    return check({
      datasets: { [poolKey(CZECH_NOUNS)]: nouns.items, [poolKey(CZECH_VERBS)]: verbDataset.items },
      lists: { [CZECH_NOUN_LIST]: nounList, [CZECH_ADJECTIVE_LIST]: [{ adjective: 'lidský', categories: ['person'] }] },
    })
  }

  it('finds nothing wrong with inputs the quiz can use, and gives its items', () => {
    const { items, problems, warnings } = run()
    expect({ problems, warnings }).toEqual({ problems: [], warnings: [] })
    expect(items).not.toEqual([])
  })

  it('refuses an item made that breaks the contract of the quiz', () => {
    const vocativeVerb = { verb: 'pomáhat', preposition: 'k', case: 'voc' } as unknown as GoverningVerb
    expect(run(undefined, [...governingVerbs, vocativeVerb])).toEqual({
      items: [],
      problems: ['governing verb "pomáhat k": case must be one of nom, gen, dat, acc, loc, ins, found "voc"'],
      warnings: [],
    })
  })

  it('refuses a plural gender that the quiz does not decline by', () => {
    expect(run([advokátEntry, { ...dítěEntry, 'plural-gender': 'f.' }])).toEqual({
      items: [],
      problems: ['noun "dítě" has the plural gender "f.", which is not one of m. živ., m. neživ., ž., s.'],
      warnings: [],
    })
  })
})
