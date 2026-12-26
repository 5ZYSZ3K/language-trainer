import { describe, expect, it } from 'vitest'
import type { DefinedWord } from '../../src/quizzes/word-from-definitions/items'
import { changesMark, type WordChanges } from './changes'
import { WORD_CHECKS } from './check'

const CHANGES: WordChanges = {
  excludedWords: ['být'],
  excludedFromDefinitions: ['přání'],
  excludedFromSentences: ['kout'],
  excludedMeanings: [{ word: 'pošta', meaning: 'velký kus látky' }],
  excludedSentences: [7],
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

const DEFINITIONS = 'cs/wiktionary/word-from-definitions.json'
const definitionsFile = (items: DefinedWord[], made: WordChanges) => JSON.stringify({ items, changes: changesMark('definitions', made, items.map(({ prompt }) => prompt)) })

/** What the check finds with these items, made with `made`, once the file written by hand holds `changes`. */
function check(items: DefinedWord[], { changes = CHANGES, made = changes }: { changes?: WordChanges; made?: WordChanges } = {}) {
  const lists: Record<string, string> = {
    'cs/vocabulary/nouns.txt': 'maminka, pošta, přání, kout',
    'cs/vocabulary/verbs.txt': 'být',
    'cs/vocabulary/adjectives.txt': '',
    'cs/vocabulary/adverbs.txt': '',
    'cs/vocabulary/word-quiz-changes.json': JSON.stringify(changes),
    'cs/vocabulary/word-quiz-crude-words.txt': '',
  }
  const data = { [DEFINITIONS]: definitionsFile(items, made) }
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
    expect(run({ data: {}, lists: {} })).toHaveLength(6)
    expect(check([], { changes: { ...CHANGES, synonyms: undefined as never }, made: CHANGES })).toEqual([`${FILE}: synonyms must be a list, empty if there is nothing in it`])
  })
})

describe('the check of words from sentences', () => {
  const SENTENCES = 'cs/tatoeba/example-sentences.json'
  const WORDS = 'cs/wiktionary/example-sentence-words.json'
  /** What the check finds with these items, their files made with `made`, once the file written by hand holds `changes`. */
  function checkFiles(
    sentences: { prompt: string; sentences?: { id: number }[] }[],
    words: { prompt: string; synonyms?: string[] }[],
    { changes = CHANGES, made = changes, defined }: { changes?: WordChanges; made?: WordChanges; defined?: DefinedWord[] } = {},
  ) {
    const lists = {
      'cs/vocabulary/nouns.txt': 'maminka, pošta, přání, kout',
      'cs/vocabulary/verbs.txt': 'být',
      'cs/vocabulary/adjectives.txt': '',
      'cs/vocabulary/adverbs.txt': '',
      'cs/vocabulary/word-quiz-changes.json': JSON.stringify(changes),
      'cs/vocabulary/word-quiz-crude-words.txt': '',
    }
    const file = (items: { prompt: string }[]) => JSON.stringify({ items, changes: changesMark('sentences', made, items.map(({ prompt }) => prompt)) })
    const data = { [SENTENCES]: file(sentences), [WORDS]: file(words), ...(defined && { [DEFINITIONS]: definitionsFile(defined, made) }) }
    return WORD_CHECKS.flatMap((entry) => entry.check({ data, lists }))
  }
  const of = (prompt: string, ...ids: number[]) => ({ prompt, sentences: ids.map((id) => ({ id })) })

  it('has nothing to say of data that follows the changes, a word left out of words from definitions among it', () => {
    expect(checkFiles([of('maminka', 1), of('přání', 2)], [{ prompt: 'maminka', synonyms: ['matka'] }, { prompt: 'přání', synonyms: [] }])).toEqual([])
  })

  it('reports changes that the data was not made with, but not those for words from definitions only', () => {
    expect(checkFiles([], [], { made: { ...CHANGES, excludedFromDefinitions: [], excludedMeanings: [], censoring: [] } })).toEqual([])
    expect(checkFiles([], [], { made: { ...CHANGES, excludedSentences: [] } })).toEqual([SENTENCES, WORDS].map((path) => `${FILE}: has changed since data/${path} was made. Run: npm run make:cs:word-from-sentences`))
  })

  it('reports data that does not follow the changes', () => {
    expect(checkFiles([of('být', 1), of('kout', 2), of('maminka', 7, 8)], [{ prompt: 'maminka', synonyms: [] }]).map((problem) => problem.replace(/^data\/\S+ (.*)\. Run: .*$/, '$1'))).toEqual([
      'být is an item, but it is excluded',
      'kout is an item, but it is excluded',
      'maminka has the sentence 7, but it is excluded',
      'maminka lacks the synonym matka',
    ])
  })

  describe('of synonyms given to a word', () => {
    const synonyms = [...CHANGES.synonyms, { word: 'přání', add: ['touha'] }]
    const changes = { ...CHANGES, excludedFromDefinitions: [], synonyms }
    const both = (words: { prompt: string; synonyms: string[] }[]) => [words.map(({ prompt }, i) => of(prompt, i + 1)), words] as const
    const maminkaWord = { prompt: 'maminka', synonyms: ['matka'] }

    it('has nothing to say if only words from sentences asks it, and wants only its data made again', () => {
      const made = { ...changes, synonyms: CHANGES.synonyms }
      expect(checkFiles(...both([maminkaWord, { prompt: 'přání', synonyms: ['touha'] }]), { changes, defined: [maminka] })).toEqual([])
      expect(checkFiles(...both([maminkaWord, { prompt: 'přání', synonyms: [] }]), { changes, made, defined: [maminka] })).toEqual(
        [SENTENCES, WORDS].map((path) => `${FILE}: has changed since data/${path} was made. Run: npm run make:cs:word-from-sentences`),
      )
    })

    it('has nothing to say if only words from definitions asks it, and wants only its data made again', () => {
      const made = { ...changes, synonyms: CHANGES.synonyms }
      expect(checkFiles(...both([maminkaWord]), { changes, defined: [maminka, item('přání', { synonyms: ['touha'] })] })).toEqual([])
      expect(checkFiles(...both([maminkaWord]), { changes, made, defined: [maminka, item('přání', {})] })).toEqual([
        `${FILE}: has changed since data/${DEFINITIONS} was made. Run: npm run make:cs:word-from-definitions`,
      ])
    })

    it('reports it if no quiz asks it', () => {
      expect(checkFiles(...both([maminkaWord]), { changes, defined: [maminka] })).toEqual([`${FILE}: synonyms: přání is not a word that a word quiz asks`])
    })
  })
})
