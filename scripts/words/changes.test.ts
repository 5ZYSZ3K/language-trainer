import { describe, expect, it } from 'vitest'
import { changesMark, parseChanges, type WordChanges } from './changes'

const EMPTY: WordChanges = { excludedWords: [], excludedFromDefinitions: [], excludedFromSentences: [], excludedSentences: [], synonyms: [] }
const problems = (change: Record<string, unknown>) => {
  const parsed = parseChanges(JSON.stringify({ ...EMPTY, ...change }))
  return 'problems' in parsed ? parsed.problems : []
}

describe('parseChanges', () => {
  it('reads every kind of change', () => {
    const changes = {
      excludedWords: ['být'],
      excludedFromDefinitions: ['přání'],
      excludedFromSentences: ['kout'],
      excludedSentences: [338163],
      synonyms: [{ word: 'maminka', add: ['matka'] }],
    }
    expect(parseChanges(JSON.stringify(changes))).toEqual({ changes })
  })

  it('refuses a file that is not a JSON object, a missing list and an unknown one', () => {
    expect(parseChanges('{')).toEqual({ problems: ['not valid JSON'] })
    expect(parseChanges('[]')).toEqual({ problems: ['must be an object with excludedWords, excludedFromDefinitions, excludedFromSentences, excludedSentences, synonyms'] })
    expect(problems({ synonyms: undefined, synonym: [] })).toEqual([
      'synonym is not one of excludedWords, excludedFromDefinitions, excludedFromSentences, excludedSentences, synonyms',
      'synonyms must be a list, empty if there is nothing in it',
    ])
  })

  it('refuses the corrections to meanings and blanks that it once had', () => {
    expect(problems({ excludedMeanings: [], censoring: [] })).toHaveLength(2)
  })

  it.each([
    ['excludedWords', ''],
    ['excludedFromDefinitions', 3],
    ['excludedFromSentences', ' pes'],
    ['excludedSentences', '338163'],
    ['synonyms', { word: 'maminka', add: ['maminka'] }],
    ['synonyms', { word: 'maminka', add: [] }],
  ])('refuses an entry of %s that it cannot use: %j', (key, entry) => {
    expect(problems({ [key]: [entry] })).toEqual([expect.stringMatching(new RegExp(`^${key}, entry 1: must be `))])
  })

  it('refuses a repeated entry', () => {
    expect(problems({ excludedWords: ['být', 'být'] })).toEqual(['excludedWords, entry 2: repeats "být"'])
    expect(problems({ synonyms: [{ word: 'muž', add: ['člověk'] }, { word: 'muž', add: ['chlap'] }] })).toEqual(['synonyms, entry 2: repeats muž'])
  })
})

describe('changesMark', () => {
  it('changes with every kind of change, whichever quiz it is for', () => {
    const changes: Partial<WordChanges>[] = [
      { excludedWords: ['být'] },
      { excludedFromDefinitions: ['být'] },
      { excludedFromSentences: ['být'] },
      { excludedSentences: [1] },
      { synonyms: [{ word: 'maminka', add: ['matka'] }] },
    ]
    const marks = [{}, ...changes].map((change) => changesMark({ ...EMPTY, ...change }))
    expect(new Set(marks).size).toBe(marks.length)
  })

  it('is the same however an entry is written', () => {
    expect(changesMark({ ...EMPTY, synonyms: [{ add: ['a'], word: 'b' }] })).toBe(changesMark({ ...EMPTY, synonyms: [{ word: 'b', add: ['a'] }] }))
  })
})
