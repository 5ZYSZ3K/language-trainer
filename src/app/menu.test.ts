import { describe, expect, it } from 'vitest'
import type { Language } from '../languages'
import { QUIZ_GROUPS, type QuizGroupId, type QuizType } from '../quizzes'
import { choose, type Registries } from '../selection'
import type { Source } from '../sources'
import { menuOf } from './menu'

const language = (id: string): Language => ({
  id,
  htmlLang: id,
  specialChars: [],
  shortcuts: {},
  texts: { en: { name: id, shortcutHelp: [] }, cs: { name: id, shortcutHelp: [] } },
})

const noTexts = { title: '', name: '', intro: '', empty: '' }
const quizType = (id: string, group: QuizGroupId): QuizType<unknown> => ({
  id,
  group,
  contract: { validateItem: () => [], keyOf: () => '' },
  meters: [{ id: 'answers', label: 'meter.answers' }],
  mainMeter: 'answers',
  texts: { en: noTexts, cs: noTexts },
  mount: () => ({ applyTexts: () => {} }),
})

const source = (id: string, trust: Source['trust'], pools: [language: string, quizType: string][]): Source => ({
  id,
  name: id,
  url: `https://${id}.example/`,
  trust,
  provides: pools.map(([lang, type]) => ({ language: lang, quizType: type, delivery: { kind: 'bundled' } })),
})

const registries = (sources: Source[]): Registries => ({
  languages: [language('cs'), language('de')],
  sources,
  // Not in the order of the groups, so that the menu has to put them in it.
  quizTypes: [quizType('words', 'vocabulary'), quizType('verbs', 'word-forms'), quizType('sentences', 'sentences'), quizType('nouns', 'word-forms')],
})

/** The menu while `pool` is on the page, as the ids it is made of. */
function menu(sources: Source[], pool: { language?: string; source?: string; quizType?: string } = {}) {
  const from = registries(sources)
  const { languages, groups } = menuOf(from, choose(from, pool)!)
  return {
    languages: languages.map(({ id }) => id),
    groups: groups.map(({ group, tiles }) => [group.id, tiles.map((tile) => `${tile.source.id}/${tile.quiz.quizType.id}`)]),
    current: groups.flatMap(({ tiles }) => tiles.filter((tile) => tile.current).map((tile) => tile.quiz.pool)),
    naming: groups.flatMap(({ tiles }) => tiles.filter((tile) => tile.namesSource).map((tile) => `${tile.source.id}/${tile.quiz.quizType.id}`)),
  }
}

describe('the languages in the menu', () => {
  it('are none with a single learned language: there is nothing to choose', () => {
    expect(menu([source('a', 'trusted', [['cs', 'verbs'], ['cs', 'nouns']])]).languages).toEqual([])
  })

  it('are all of them once a source provides something for a second one', () => {
    expect(menu([source('a', 'trusted', [['cs', 'verbs'], ['de', 'nouns']])]).languages).toEqual(['cs', 'de'])
  })
})

describe('the tiles in the menu', () => {
  it('are under their quiz groups, in the order of the groups and then of the registry, whatever source they come from', () => {
    const sources = [source('a', 'trusted', [['cs', 'nouns']]), source('b', 'unverified', [['cs', 'words'], ['cs', 'sentences'], ['cs', 'verbs']])]
    expect(menu(sources).groups).toEqual([
      ['word-forms', ['b/verbs', 'a/nouns']],
      ['sentences', ['b/sentences']],
      ['vocabulary', ['b/words']],
    ])
  })

  it('are those of the chosen language, without a heading for a group it has nothing in', () => {
    const sources = [source('a', 'trusted', [['cs', 'verbs'], ['cs', 'words'], ['de', 'nouns']])]
    expect(menu(sources, { language: 'de' }).groups).toEqual([['word-forms', ['a/nouns']]])
  })

  it('mark the pool on the page as the current one, and it alone', () => {
    const sources = [source('a', 'trusted', [['cs', 'verbs'], ['cs', 'nouns']]), source('b', 'unverified', [['cs', 'nouns']])]
    const pool = { language: 'cs', source: 'b', quizType: 'nouns' }
    expect(menu(sources, pool).current).toEqual([pool])
  })

  it('name their sources where two of them provide the same quiz type for the language, trusted first, and nowhere else', () => {
    const sources = [source('b', 'unverified', [['cs', 'nouns'], ['de', 'verbs']]), source('a', 'trusted', [['cs', 'verbs'], ['cs', 'nouns']])]
    expect(menu(sources).groups).toEqual([['word-forms', ['a/verbs', 'a/nouns', 'b/nouns']]])
    expect(menu(sources).naming).toEqual(['a/nouns', 'b/nouns'])
  })
})

describe('the quiz groups', () => {
  it('are word forms, sentences and vocabulary, in that order, named in both UI languages', () => {
    expect(QUIZ_GROUPS.map(({ id }) => id)).toEqual(['word-forms', 'sentences', 'vocabulary'])
    expect(QUIZ_GROUPS.map(({ texts }) => texts.en.name)).toEqual(['Word forms', 'Sentences', 'Vocabulary'])
    for (const { id, texts } of QUIZ_GROUPS) expect(texts.cs.name.trim(), id).not.toBe('')
  })
})
