import { describe, expect, it } from 'vitest'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { vůz } from '../../src/quizzes/word-from-sentences/test-support'
import { drawItems, reviewOf, sentencesReviewOf } from './review'
import type { MadeSentenceWords } from './sentences'

const item = (prompt: string, change: Partial<DefinedWord> = {}): DefinedWord => ({
  prompt,
  sourceUrl: `https://cs.wiktionary.org/wiki/${prompt}`,
  partsOfSpeech: ['noun'],
  forms: [],
  synonyms: [],
  aspectPartners: [],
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
  it('gives the counts by reason, and each item with its meanings as shown and in full', () => {
    const meanings: DefinedWord['meanings'] = [
      { partOfSpeech: 'noun', note: '(pes | mn.)', text: 'psí druh, pes', censored: [[0, 3], [10, 13]] },
      { partOfSpeech: 'noun', text: 'hodně zlý člověk' },
    ]
    const report = reviewOf({ items: [item('pes', { meanings })], leftOut: [{ word: 'být', reason: 'excluded' }], unmatched: [] })
    expect(report).toContain('| kept | 1 |\n| left out: excluded by hand | 1 |\n')
    expect(report).toContain('| all | 2 |')
    expect(report).toContain(
      '| [pes](https://cs.wiktionary.org/wiki/pes) | 1. \\_\\_\\_ druh, \\_\\_\\_<br>2. hodně zlý člověk | 1. (pes \\| mn.) psí druh, pes<br>2. hodně zlý člověk |',
    )
  })
})

describe('sentencesReviewOf', () => {
  it('gives the counts by reason, and each word with three of its sentences, the same ones every time', () => {
    const made: MadeSentenceWords = { items: [vůz], leftOut: [{ word: 'být', reason: 'excluded' }, { word: 'pravý', reason: 'shared' }], unmatched: [] }
    const report = sentencesReviewOf(made)
    expect(report).toContain('| kept | 1 |\n| left out: excluded by hand | 1 |\n')
    expect(report).toContain('| left out: fewer than three with a form that no other word has | 1 |')
    expect(report).toMatch(/\| \[vůz\]\(https:\S+\) \| (\[10\d\]\(https:\/\/tatoeba\.org\/en\/sentences\/show\/10\d\) [^|<]+(<br>)?){3} \|/)
    expect(sentencesReviewOf(made)).toBe(report)
  })
})
