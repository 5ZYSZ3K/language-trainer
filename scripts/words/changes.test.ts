import { describe, expect, it } from 'vitest'
import { changesMark, parseChanges, type WordChanges } from './changes'

const EMPTY: WordChanges = { excludedWords: [], excludedFromDefinitions: [], excludedFromSentences: [], excludedMeanings: [], excludedSentences: [], censoring: [], synonyms: [] }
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
      excludedMeanings: [{ word: 'kout', meaning: 'místo, oblast' }],
      excludedSentences: [338163],
      censoring: [{ word: 'pošta', keep: ['poskytováním'] }, { word: 'kout', censor: ['roh'] }],
      synonyms: [{ word: 'maminka', add: ['matka'] }],
    }
    expect(parseChanges(JSON.stringify(changes))).toEqual({ changes })
  })

  it('refuses a file that is not a JSON object, a missing list and an unknown one', () => {
    expect(parseChanges('{')).toEqual({ problems: ['not valid JSON'] })
    expect(parseChanges('[]')).toEqual({ problems: ['must be an object with excludedWords, excludedFromDefinitions, excludedFromSentences, excludedMeanings, excludedSentences, censoring, synonyms'] })
    expect(problems({ synonyms: undefined, synonym: [] })).toEqual([
      'synonym is not one of excludedWords, excludedFromDefinitions, excludedFromSentences, excludedMeanings, excludedSentences, censoring, synonyms',
      'synonyms must be a list, empty if there is nothing in it',
    ])
  })

  it.each([
    ['excludedWords', ''],
    ['excludedFromDefinitions', 3],
    ['excludedFromSentences', ' pes'],
    ['excludedMeanings', { word: 'kout' }],
    ['excludedSentences', '338163'],
    ['censoring', { word: 'pošta' }],
    ['censoring', { word: 'pošta', censor: ['dům'], keep: ['dům'] }],
    ['censoring', { word: 'pošta', kept: ['dům'], keep: ['stůl'] }],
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
      { excludedMeanings: [{ word: 'kout', meaning: 'místo' }] },
      { excludedSentences: [1] },
      { censoring: [{ word: 'pošta', keep: ['dům'] }] },
      { censoring: [{ word: 'pošta', censor: ['dům'] }] },
      { synonyms: [{ word: 'maminka', add: ['matka'] }] },
    ]
    const marks = [{}, ...changes].map((change) => changesMark({ ...EMPTY, ...change }))
    expect(new Set(marks).size).toBe(marks.length)
  })

  it('is the same however an entry is written', () => {
    expect(changesMark({ ...EMPTY, censoring: [{ keep: ['a'], word: 'b' }] })).toBe(changesMark({ ...EMPTY, censoring: [{ word: 'b', censor: [], keep: ['a'] }] }))
  })
})
