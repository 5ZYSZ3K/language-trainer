import { describe, expect, it } from 'vitest'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { vůz } from '../../src/quizzes/word-from-sentences/test-support'
import { czechWordRules } from '../../src/quizzes/word/word-rules.cs'
import { germanSentenceRules } from '../../src/quizzes/word-from-sentences/sentence-rules.de'
import { germanWordRules } from '../../src/quizzes/word/word-rules.de'
import { drawItems, reviewOf as reviewBy, type MadeQuizzes } from './review'

const reviewOf = (made: MadeQuizzes) => reviewBy(made, czechWordRules)

const item = (prompt: string, change: Partial<DefinedWord> = {}): DefinedWord => ({
  prompt,
  sourceUrl: `https://cs.wiktionary.org/wiki/${prompt}`,
  partsOfSpeech: ['noun'],
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  commonness: 0,
  meanings: [{ partOfSpeech: 'noun', text: 'nějaká věc' }],
  ...change,
})

describe('drawItems', () => {
  const numbers = Array.from({ length: 200 }, (_, i) => i)

  it('draws 50 different items, the same ones every time', () => {
    const drawn = drawItems(numbers)
    expect(new Set(drawn).size).toBe(50)
    expect(drawItems(numbers)).toEqual(drawn)
    expect(drawItems(numbers, 50, 1)).not.toEqual(drawn)
  })

  it('draws all of them if there are fewer', () => {
    expect(drawItems([1, 2, 3]).sort()).toEqual([1, 2, 3])
  })
})

describe('reviewOf', () => {
  const made: MadeQuizzes = { definitions: { items: [], leftOut: [] }, sentences: { items: [], leftOut: [] } }

  it('has a part for each quiz', () => {
    expect(reviewOf(made).match(/^## .*$/gm)).toEqual(['## Words from definitions', '## Words from sentences'])
  })

  it('gives the counts of words from definitions by reason, and each item with its meanings as shown and in full', () => {
    const meanings: DefinedWord['meanings'] = [
      { partOfSpeech: 'noun', note: '(pes | mn.)', text: 'psí druh, pes' },
      { partOfSpeech: 'noun', text: 'hodně zlý člověk' },
    ]
    const report = reviewOf({ ...made, definitions: { items: [item('pes', { meanings, furtherForms: ['psí'] })], leftOut: [{ word: 'být', reason: 'excluded' }] } })
    expect(report).toContain('| kept | 1 |\n| left out: excluded by hand | 1 |\n')
    expect(report).toContain('| all | 2 |')
    expect(report).toContain(
      '| [pes](https://cs.wiktionary.org/wiki/pes) | 1. \\_\\_\\_ druh, \\_\\_\\_<br>2. hodně zlý člověk | 1. (pes \\| mn.) psí druh, pes<br>2. hodně zlý člověk |',
    )
  })

  it('gives the counts of words from sentences by reason, and each word with three of its sentences, the same ones every time', () => {
    const asked: MadeQuizzes = { ...made, sentences: { items: [vůz], leftOut: [{ word: 'být', reason: 'excluded' }, { word: 'pravý', reason: 'shared' }] } }
    const report = reviewOf(asked)
    expect(report).toContain('| kept | 1 |\n| left out: excluded by hand | 1 |\n')
    expect(report).toContain('| left out: fewer than three with a form that no other word has | 1 |')
    expect(report).toMatch(/\| \[vůz\]\(https:\S+\) \| (\[10\d\]\(https:\/\/tatoeba\.org\/en\/sentences\/show\/10\d\) [^|<]+(<br>)?){3} \|/)
    expect(reviewOf(asked)).toBe(report)
  })

  it('gives split sentences with the verb each was given to, for a language that has any', () => {
    const texts = ['Ich rufe dich an.', 'Er hat mich angerufen.', 'Ruf mich an!']
    const anrufen = { ...vůz, prompt: 'anrufen', forms: ['angerufen'], inflection: { separable: { prefix: 'an', forms: ['rufe', 'ruf'] } }, sentences: texts.map((text, i) => ({ id: i + 1, author: 'jana', text })) }
    const report = reviewBy({ ...made, sentences: { items: [anrufen], leftOut: [] } }, germanWordRules, germanSentenceRules)
    expect(report).toContain('## Split sentences\n\n2 in all. 2 random items')
    expect(report).toContain('| rufe an | [1](https://tatoeba.org/en/sentences/show/1) Ich rufe dich an. |')
    expect(report).not.toContain('| angerufen |')
    expect(reviewOf({ ...made, sentences: { items: [vůz], leftOut: [] } })).not.toContain('Split')
  })
})
