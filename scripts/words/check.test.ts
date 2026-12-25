import { describe, expect, it } from 'vitest'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { changesMark, type WordChanges } from './changes'
import { WORD_CHECKS } from './check'

const CHANGES: WordChanges = {
  excludedWords: ['být'],
  excludedMeanings: [{ word: 'pošta', meaning: 'velký kus látky' }],
  excludedSentences: [],
  censoring: [{ word: 'pošta', censor: ['dopisů'], keep: ['poskytováním'] }],
  synonyms: [{ word: 'maminka', add: ['matka'] }],
}
const item = (prompt: string, change: Partial<DefinedWord>): DefinedWord => ({
  prompt,
  sourceUrl: 'https://cs.wiktionary.org/wiki/x',
  partsOfSpeech: ['noun'],
  forms: [],
  synonyms: [],
  aspectPartners: [],
  meanings: [{ partOfSpeech: 'noun', text: 'rodič ženského pohlaví' }],
  ...change,
})
const maminka = item('maminka', { synonyms: ['matka'] })
const text = 'budova s poskytováním služeb a dopisů'
const posta = item('pošta', { meanings: [{ partOfSpeech: 'noun', text, censored: [[31, 37]] }] })

/** What the check finds with these items, made with `made`, once the file written by hand holds `changes`. */
function check(items: DefinedWord[], { changes = CHANGES, made = changes }: { changes?: WordChanges; made?: WordChanges } = {}) {
  const lists: Record<string, string> = {
    'cs/vocabulary/nouns.txt': 'maminka, pošta',
    'cs/vocabulary/verbs.txt': 'být',
    'cs/vocabulary/adjectives.txt': '',
    'cs/vocabulary/adverbs.txt': '',
    'cs/vocabulary/word-quiz-changes.json': JSON.stringify(changes),
  }
  const data = { 'cs/wiktionary/word-from-definitions.json': JSON.stringify({ items, changes: changesMark(made) }) }
  return WORD_CHECKS.flatMap((entry) => entry.check({ data, lists }))
}
const FILE = 'lists/cs/vocabulary/word-quiz-changes.json'

describe('the check of the changes written by hand', () => {
  it('has nothing to say of a dataset made with them', () => {
    expect(check([maminka, posta])).toEqual([])
  })

  it('reports a change that matches no word of the vocabulary', () => {
    expect(check([maminka, posta], { changes: { ...CHANGES, excludedWords: ['bít'] } })).toEqual([`${FILE}: excludedWords: bít is not a word of the vocabulary`])
  })

  it('reports changes the dataset was not made with: only the command can say whether they match', () => {
    const changes = { ...CHANGES, excludedMeanings: [{ word: 'pošta', meaning: 'význam, který nikde není' }] }
    expect(check([maminka, posta], { changes, made: CHANGES })).toEqual([
      `${FILE}: has changed since data/cs/wiktionary/word-from-definitions.json was made. Run: npm run make:cs:word-from-definitions`,
    ])
  })

  it('reports items that do not follow the changes', () => {
    const wrong = [
      item('být', {}),
      item('maminka', {}),
      item('pošta', { meanings: [{ partOfSpeech: 'noun', text, censored: [[9, 21]] }, { partOfSpeech: 'noun', text: 'velký kus látky' }] }),
    ]
    expect(check(wrong).map((problem) => problem.replace(/^data\/\S+ (.*)\. Run: .*$/, '$1'))).toEqual([
      'být is an item, but it is excluded',
      'pošta has the meaning "velký kus látky", but it is excluded',
      'pošta shows dopisů, which is to be censored',
      'pošta has poskytováním censored, which is to be kept',
      'maminka lacks the synonym matka',
    ])
  })

  it('reports a file that is missing or cannot be read', () => {
    const [{ check: run }] = WORD_CHECKS as [(typeof WORD_CHECKS)[number]]
    expect(run({ data: {}, lists: {} })).toHaveLength(5)
    expect(check([], { changes: { ...CHANGES, synonyms: undefined as never }, made: CHANGES })).toEqual([`${FILE}: synonyms must be a list, empty if there is nothing in it`])
  })
})
