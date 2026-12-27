import { describe, expect, it } from 'vitest'
import { QUIZ_GROUPS } from '../quizzes'
import { choose, type Registries } from '../selection'
import type { Source } from '../sources'
import { testLanguage as language, testQuizType as quizType, testSource as source } from '../test-support'
import { menuOf } from './menu'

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
  it('are word forms, sentences and vocabulary, in that order, named in every UI language', () => {
    expect(QUIZ_GROUPS.map(({ id }) => id)).toEqual(['word-forms', 'sentences', 'vocabulary'])
    expect(QUIZ_GROUPS.map(({ texts }) => texts.en.name)).toEqual(['Word forms', 'Sentences', 'Vocabulary'])
    expect(QUIZ_GROUPS.map(({ texts }) => texts.cs.name)).toEqual(['Tvary slov', 'Věty', 'Slovní zásoba'])
    expect(QUIZ_GROUPS.map(({ texts }) => texts.de.name)).toEqual(['Wortformen', 'Sätze', 'Wortschatz'])
  })
})
