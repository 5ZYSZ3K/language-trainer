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
  /** The quizzes whose mark a change moves, so that their data has to be made again. */
  const asked = { definitions: ['maminka', 'pošta'], sentences: ['maminka', 'taxík'] }
  const moved = (change: Partial<WordChanges>) =>
    (['definitions', 'sentences'] as const).filter((quiz) => changesMark(quiz, { ...EMPTY, ...change }, asked[quiz]) !== changesMark(quiz, EMPTY, asked[quiz]))

  it('changes with a change for every word quiz', () => {
    expect(moved({ excludedWords: ['být'] })).toEqual(['definitions', 'sentences'])
    expect(moved({ synonyms: [{ word: 'maminka', add: ['matka'] }] })).toEqual(['definitions', 'sentences'])
  })

  it('does not change with a change for the other quiz only', () => {
    expect(moved({ excludedFromDefinitions: ['přání'] })).toEqual(['definitions'])
    expect(moved({ excludedMeanings: [{ word: 'kout', meaning: 'místo' }] })).toEqual(['definitions'])
    expect(moved({ censoring: [{ word: 'pošta', keep: ['dům'] }] })).toEqual(['definitions'])
    expect(moved({ excludedFromSentences: ['kout'] })).toEqual(['sentences'])
    expect(moved({ excludedSentences: [1] })).toEqual(['sentences'])
    expect(moved({ synonyms: [{ word: 'pošta', add: ['balík'] }] })).toEqual(['definitions'])
    expect(moved({ synonyms: [{ word: 'taxík', add: ['drožka'] }] })).toEqual(['sentences'])
  })

  it('is the same however an entry is written', () => {
    expect(changesMark('definitions', { ...EMPTY, censoring: [{ keep: ['a'], word: 'b' }] }, [])).toBe(
      changesMark('definitions', { ...EMPTY, censoring: [{ word: 'b', censor: [], keep: ['a'] }] }, []),
    )
  })
})
