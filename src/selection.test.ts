import { describe, expect, it } from 'vitest'
import { choose, defaultPool, select, type Registries } from './selection'
import type { Source } from './sources'
import { testLanguage as language, testCredits, testQuizType as quiz, testSource as source } from './test-support'

const registries = (sources: Source[], languages = ['cs', 'de'], quizTypes = ['verbs', 'nouns']): Registries => ({
  languages: languages.map(language),
  sources,
  quizTypes: quizTypes.map((id) => quiz(id)),
})

const ids = (list: readonly { id: string }[] | undefined) => list?.map((item) => item.id)
const quizIds = (quizzes: readonly { quizType: { id: string } }[] | undefined) => quizzes?.map((q) => q.quizType.id)

describe('select: languages', () => {
  it('lists the languages that at least one source provides something for, in registry order', () => {
    const r = registries([source('a', 'trusted', [['de', 'verbs']]), source('b', 'trusted', [['cs', 'verbs']])], ['cs', 'de', 'fr'])
    expect(ids(select(r, { language: 'cs', includeOtherSources: false }).languages)).toEqual(['cs', 'de'])
  })

  it('does not list a language nothing is provided for, nor one a source names but the registry lacks', () => {
    const r = registries([source('a', 'trusted', [['cs', 'verbs'], ['xx', 'verbs']])], ['cs', 'de'])
    expect(ids(select(r, { language: 'cs', includeOtherSources: false }).languages)).toEqual(['cs'])
  })

  it('offers nothing for a language that is not available', () => {
    const r = registries([source('a', 'trusted', [['cs', 'verbs']])])
    const view = select(r, { language: 'de', includeOtherSources: true })
    expect(view.language).toBeUndefined()
    expect(view.sources).toEqual([])
    expect(view.selected).toBeUndefined()
    expect(view.others).toEqual([])
  })

  it('reports the chosen language', () => {
    const r = registries([source('a', 'trusted', [['cs', 'verbs'], ['de', 'verbs']])])
    expect(select(r, { language: 'de', includeOtherSources: false }).language?.id).toBe('de')
  })
})

describe('select: sources', () => {
  const r = registries([
    source('s-z', 'trusted', [['cs', 'verbs']], 'Zeta'),
    source('s-u', 'unverified', [['cs', 'verbs']], 'Alpha'),
    source('s-a', 'trusted', [['cs', 'nouns']], 'Beta'),
    source('s-de', 'trusted', [['de', 'verbs']], 'Aardvark'),
  ])
  const state = { language: 'cs', includeOtherSources: false }

  it('lists every source with something for the language: trusted first, then by name', () => {
    expect(ids(select(r, state).sources.map((s) => s.source))).toEqual(['s-a', 's-z', 's-u'])
  })

  it('lists untrusted sources rather than hiding them', () => {
    expect(select(r, state).sources.find((s) => s.source.id === 's-u')?.source.trust).toBe('unverified')
  })

  it('selects the first trusted source of the list when none is chosen', () => {
    expect(select(r, state).selected?.source.id).toBe('s-a')
  })

  it('selects the source that was chosen, trusted or not', () => {
    expect(select(r, { ...state, sourceId: 's-u' }).selected?.source.id).toBe('s-u')
    expect(select(r, { ...state, sourceId: 's-z' }).selected?.source.id).toBe('s-z')
  })

  it('falls back to the default when the chosen source has nothing for the language', () => {
    expect(select(r, { ...state, sourceId: 's-de' }).selected?.source.id).toBe('s-a')
    expect(select(r, { ...state, sourceId: 'nope' }).selected?.source.id).toBe('s-a')
  })

  it('selects the first one when no source is trusted, unless another is chosen', () => {
    const untrusted = registries([source('x', 'unverified', [['cs', 'verbs']]), source('y', 'unverified', [['cs', 'nouns']])])
    const view = select(untrusted, state)
    expect(ids(view.sources.map((s) => s.source))).toEqual(['x', 'y'])
    expect(view.selected?.source.id).toBe('x')
    expect(select(untrusted, { ...state, sourceId: 'y' }).selected?.source.id).toBe('y')
  })

  it('changes the quizzes with the source', () => {
    expect(quizIds(select(r, { ...state, sourceId: 's-z' }).selected?.quizzes)).toEqual(['verbs'])
    expect(quizIds(select(r, { ...state, sourceId: 's-a' }).selected?.quizzes)).toEqual(['nouns'])
  })
})

describe('select: quizzes', () => {
  it('offers exactly the quiz types the source provides for the language, in registry order', () => {
    const r = registries([source('a', 'trusted', [['cs', 'nouns'], ['cs', 'verbs'], ['de', 'nouns']])], ['cs', 'de'], ['verbs', 'nouns', 'cases'])
    expect(quizIds(select(r, { language: 'cs', includeOtherSources: false }).selected?.quizzes)).toEqual(['verbs', 'nouns'])
    expect(quizIds(select(r, { language: 'de', includeOtherSources: false }).selected?.quizzes)).toEqual(['nouns'])
  })

  it('skips a quiz type the registry does not know', () => {
    const r = registries([source('a', 'trusted', [['cs', 'verbs'], ['cs', 'ghost']])])
    expect(quizIds(select(r, { language: 'cs', includeOtherSources: false }).selected?.quizzes)).toEqual(['verbs'])
  })

  it('describes each quiz as a pool of one source', () => {
    const r = registries([source('a', 'trusted', [['cs', 'verbs']])])
    expect(select(r, { language: 'cs', includeOtherSources: false }).selected?.quizzes).toEqual([
      expect.objectContaining({ pool: { language: 'cs', source: 'a', quizType: 'verbs' } }),
    ])
  })
})

describe('the credits of a quiz', () => {
  it('are those of its own pool: of its source, language and quiz type', () => {
    const r = registries([source('a', 'trusted', [['de', 'nouns'], ['cs', 'verbs'], ['cs', 'nouns']]), source('b', 'trusted', [['cs', 'nouns']])])
    expect(choose(r, { language: 'cs', source: 'a', quizType: 'nouns' })?.quiz.credits).toEqual(testCredits('a', 'cs', 'nouns'))
    expect(choose(r, { language: 'cs', source: 'b', quizType: 'nouns' })?.quiz.credits).toEqual(testCredits('b', 'cs', 'nouns'))
    expect(choose(r, { language: 'de' })?.quiz.credits).toEqual(testCredits('a', 'de', 'nouns'))
  })
})

describe('select: other sources', () => {
  const r = registries([
    source('main', 'trusted', [['cs', 'verbs']], 'Main'),
    source('extra', 'unverified', [['cs', 'verbs'], ['cs', 'nouns']], 'Extra'),
    source('other', 'trusted', [['cs', 'nouns']], 'Other'),
    source('foreign', 'trusted', [['de', 'verbs']], 'Foreign'),
  ])
  const state = { language: 'cs', sourceId: 'main', includeOtherSources: false }

  it('shows none by default', () => {
    expect(select(r, state).others).toEqual([])
  })

  it('when opted in, adds the other sources grouped by source, trusted first, never the selected one', () => {
    const { others } = select(r, { ...state, includeOtherSources: true })
    expect(others.map((group) => group.source.id)).toEqual(['other', 'extra'])
    expect(others.map((group) => quizIds(group.quizzes))).toEqual([['nouns'], ['verbs', 'nouns']])
  })

  it('keeps every entry a single-source pool, also for the same quiz type from another source', () => {
    const { selected, others } = select(r, { ...state, includeOtherSources: true })
    const pools = [selected, ...others].flatMap((group) => group!.quizzes.map((q) => q.pool))
    const verbPools = pools.filter((pool) => pool.quizType === 'verbs')
    expect(verbPools).toEqual([
      { language: 'cs', source: 'main', quizType: 'verbs' },
      { language: 'cs', source: 'extra', quizType: 'verbs' },
    ])
    for (const group of [selected!, ...others]) {
      expect(new Set(group.quizzes.map((q) => q.pool.source))).toEqual(new Set([group.source.id]))
    }
  })

  it('lists the others also when no source is trusted', () => {
    const untrusted = registries([source('x', 'unverified', [['cs', 'verbs']]), source('y', 'unverified', [['cs', 'nouns']])])
    const view = select(untrusted, { language: 'cs', includeOtherSources: true })
    expect(view.others.map((group) => group.source.id)).toEqual(['y'])
  })
})

describe('defaultPool', () => {
  it("is the first available language's default source's first quiz", () => {
    const r = registries(
      [
        source('late', 'trusted', [['de', 'nouns']], 'Zed'),
        source('prime', 'trusted', [['cs', 'nouns'], ['cs', 'verbs']], 'Prime'),
        source('shady', 'unverified', [['cs', 'verbs']], 'Aaa'),
      ],
      ['de', 'cs'],
    )
    expect(defaultPool(r)).toEqual({ language: 'de', source: 'late', quizType: 'nouns' })
    expect(defaultPool({ ...r, languages: [language('cs'), language('de')] })).toEqual({ language: 'cs', source: 'prime', quizType: 'verbs' })
  })

  it('is of an unverified source when the language has no trusted one, and undefined when nothing is provided', () => {
    expect(defaultPool(registries([source('x', 'unverified', [['cs', 'verbs']])]))).toEqual({ language: 'cs', source: 'x', quizType: 'verbs' })
    expect(defaultPool(registries([]))).toBeUndefined()
  })
})

describe('choose', () => {
  const r = registries(
    [
      source('main', 'trusted', [['cs', 'verbs'], ['cs', 'nouns'], ['de', 'verbs']], 'Main'),
      source('extra', 'unverified', [['cs', 'nouns'], ['de', 'nouns']], 'Extra'),
    ],
    ['cs', 'de'],
  )

  it('opens on the default pool when nothing was chosen before', () => {
    expect(choose(r)?.quiz.pool).toEqual({ language: 'cs', source: 'main', quizType: 'verbs' })
    expect(choose(r)?.quiz.pool).toEqual(defaultPool(r))
  })

  it('keeps a saved choice that is still on offer, down to the quiz', () => {
    expect(choose(r, { language: 'cs', source: 'extra', quizType: 'nouns' })?.quiz.pool).toEqual({
      language: 'cs',
      source: 'extra',
      quizType: 'nouns',
    })
  })

  it('keeps what is still on offer and falls back below the first level that is not', () => {
    // The quiz type is gone from the source: its first quiz instead.
    expect(choose(r, { language: 'cs', source: 'main', quizType: 'ghost' })?.quiz.pool.quizType).toBe('verbs')
    // The source has nothing for the language: the default source of the language, and the quiz kept where that source has it.
    expect(choose(r, { language: 'de', source: 'ghost', quizType: 'nouns' })?.quiz.pool).toEqual({ language: 'de', source: 'main', quizType: 'verbs' })
    expect(choose(r, { language: 'de', source: 'extra', quizType: 'nouns' })?.quiz.pool).toEqual({ language: 'de', source: 'extra', quizType: 'nouns' })
    // The source and the quiz type are both gone, as after a quiz type is removed with its only source: the default pool.
    expect(choose(r, { language: 'cs', source: 'ghost', quizType: 'ghost' })?.quiz.pool).toEqual(defaultPool(r))
    // The language is gone: the first one.
    expect(choose(r, { language: 'xx', source: 'extra', quizType: 'nouns' })?.quiz.pool).toEqual({ language: 'cs', source: 'extra', quizType: 'nouns' })
  })

  it('follows a change of one part and keeps the others where it can, as the menu uses it', () => {
    const current = { language: 'cs', source: 'main', quizType: 'nouns' }
    expect(choose(r, { ...current, language: 'de' })?.quiz.pool).toEqual({ language: 'de', source: 'main', quizType: 'verbs' })
    expect(choose(r, { ...current, source: 'extra' })?.quiz.pool).toEqual({ language: 'cs', source: 'extra', quizType: 'nouns' })
    expect(choose(r, { ...current, quizType: 'verbs' })?.quiz.pool.quizType).toBe('verbs')
  })

  it('reports the chosen language, source and quiz, and what else is on offer around them', () => {
    const choice = choose(r, { language: 'cs', source: 'main', quizType: 'nouns' })!
    expect(choice.language.id).toBe('cs')
    expect(choice.source.source.id).toBe('main')
    expect(choice.quiz.quizType.id).toBe('nouns')
    expect(ids(choice.selection.languages)).toEqual(['cs', 'de'])
    expect(ids(choice.selection.sources.map((s) => s.source))).toEqual(['main', 'extra'])
    expect(quizIds(choice.source.quizzes)).toEqual(['verbs', 'nouns'])
  })

  it('opens a language that only unverified sources have, as the menu does when the learner changes the language', () => {
    const second = registries([source('main', 'trusted', [['cs', 'verbs']]), source('extra', 'unverified', [['de', 'nouns']])])
    expect(choose(second, { language: 'de', source: 'main', quizType: 'verbs' })?.quiz.pool).toEqual({ language: 'de', source: 'extra', quizType: 'nouns' })
  })

  it('is undefined when nothing is provided', () => {
    expect(choose(registries([]))).toBeUndefined()
  })

  it('keeps an unverified source that the learner picked', () => {
    const untrusted = registries([source('x', 'unverified', [['cs', 'verbs']])])
    expect(choose(untrusted, { source: 'x' })?.quiz.pool.source).toBe('x')
  })
})
