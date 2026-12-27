import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../../i18n'
import { SOURCES } from '../../sources'
import { DefinitionsPage } from '../word-from-definitions/page'
import { definitionsJoin } from '../word-from-definitions/join'
import type { DefinedWord } from '../word-from-definitions/items'
import { SentencesPage } from '../word-from-sentences/page'
import { sentencesJoin } from '../word-from-sentences/join'
import type { SentenceWord } from '../word-from-sentences/items'
import { madeUpRules } from './test-support'
import { wordTexts } from './texts'
import { definiteArticlesNamed, introNotesBy, WORD_RULES, wordRulesOf } from './word-rules'

const file = (name: string) => ({ language: 'qq', source: 'made-up', file: name })
const facts = file('word-facts')
const definitions = definitionsJoin({ language: 'qq', source: 'made-up', facts, definitions: file('definitions') }, madeUpRules)
const sentences = sentencesJoin({ language: 'qq', source: 'made-up', facts, otherForms: file('other-forms'), sentences: file('example-sentences') }, madeUpRules)

const lomiKa = { prompt: 'lomi ka', sourceUrl: 'https://words.test/lomi_ka', partsOfSpeech: ['verb'], forms: ['lomas'], furtherForms: [], synonyms: ['rompi ka'], aspectPartners: [] }
const inputs = {
  datasets: {
    'qq/made-up/word-facts': [lomiKa],
    'qq/made-up/definitions': [{ prompt: 'lomi ka', meanings: [{ partOfSpeech: 'verb', text: 'lomi aŭ lomas ion se tute' }] }],
    'qq/made-up/other-forms': [{ prompt: 'rompi ka', forms: ['rompas'] }],
    'qq/made-up/example-sentences': [{ prompt: 'lomi ka', sentences: ['Li lomas ka.', 'Mi volas lomi ka.', 'Lomas ka ŝi.'].map((text, i) => ({ id: i + 1, author: 'a', text })) }],
  },
  lists: { 'qq/vocabulary/nouns.txt': [], 'qq/vocabulary/verbs.txt': ['lomi ka'], 'qq/vocabulary/adjectives.txt': [], 'qq/vocabulary/adverbs.txt': [] },
}
const deps = { settings: { get: () => undefined, set: () => {} }, record: () => {}, random: () => 0, rules: madeUpRules }

describe('a second learned language in the word quizzes', () => {
  const check = (page: DefinitionsPage | SentencesPage, typed: string) => {
    page.start()
    page.check(typed)
    return page.near?.kind ?? page.state
  }

  it('has its words from definitions blanked, and its near answers known, by its own rules', () => {
    const page = new DefinitionsPage({ ...deps, items: definitions.make(inputs) as DefinedWord[] })
    page.start()
    expect(page.meanings.map(({ text }) => text)).toEqual(['___ aŭ ___ ion se tute'])
    expect(['lomi ka', 'lomi', 'lomas ka', 'lomas', 'rompi ka', 'lomi se'].map((typed) => check(page, typed))).toEqual([
      'correct', 'missing-particle', 'other-form', 'other-form', 'synonym', 'wrong',
    ])
  })

  it('has its words from sentences blanked and answered by its own rules', () => {
    const page = new SentencesPage({ ...deps, items: sentences.make(inputs) as SentenceWord[] })
    page.start()
    expect(page.sentences.map(({ pieces }) => pieces.map(({ text }) => text).join(''))).toEqual(['Li ___ ka.', 'Mi volas ___ ka.', '___ ka ŝi.'])
    expect(['lomi', 'lomas ka', 'rompas ka', 'lomas se'].map((typed) => check(page, typed))).toEqual(['correct', 'correct', 'synonym', 'wrong'])
  })
})

describe('the rules of the learned languages', () => {
  it('are there for every provided pool of a word quiz', () => {
    const provided = SOURCES.flatMap((source) => source.provides).filter(({ quizType }) => quizType.startsWith('word-from-'))
    expect(provided).not.toEqual([])
    for (const { language } of provided) expect(WORD_RULES[language], language).toBeDefined()
    expect(() => wordRulesOf('qq')).toThrow('qq')
  })

  it('name the particles that the reply to a missing one leaves room for, in every UI language', () => {
    expect(WORD_RULES.cs!.particles).toBe('se / si')
    for (const language of UI_LANGUAGES) expect(wordTexts[language]['near.missing-particle'], language).toContain('({particles})')
  })

  it('add the note on the definite article to the intro of any learned language that has one, and of no other', () => {
    expect(introNotesBy(madeUpRules)).toEqual([])
    expect(introNotesBy({ ...madeUpRules, articles: WORD_RULES.de!.articles! })).toEqual(['intro.definite-article'])
  })

  it('name the definite articles that the reply to a missing one leaves room for, in every UI language', () => {
    expect([definiteArticlesNamed(WORD_RULES.de!), definiteArticlesNamed(WORD_RULES.cs!)]).toEqual(['der / die / das', ''])
    for (const language of UI_LANGUAGES) expect(wordTexts[language]['near.missing-definite-article'], language).toContain('({definite-articles})')
  })
})
