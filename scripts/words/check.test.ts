import { describe, expect, it } from 'vitest'
import { changesMark, type WordChanges } from './changes'
import { WORD_CHECKS } from './check'
import { NO_CHANGES } from './test-support'

const CHANGES: WordChanges = {
  excludedWords: ['být'],
  excludedFromDefinitions: ['přání'],
  excludedFromSentences: ['kout'],
  excludedMeanings: [{ word: 'pošta', meaning: 'velký kus látky' }],
  excludedSentences: [7],
  censoring: [{ word: 'pošta', censor: ['dopisů'], keep: ['poskytováním'] }],
  synonyms: [{ word: 'maminka', add: ['matka'] }],
}

const FACTS = 'cs/wiktionary/word-facts.json'
const DEFINITIONS = 'cs/wiktionary/definitions.json'
const OTHER_FORMS = 'cs/wiktionary/other-forms.json'
const SENTENCES = 'cs/tatoeba/example-sentences.json'
const FILE = 'lists/cs/vocabulary/word-quiz-changes.json'
const RUN = 'Run: npm run make:cs:word-quizzes'

const facts = (prompt: string, synonyms: string[] = []) => ({ prompt, sourceUrl: 'https://cs.wiktionary.org/wiki/x', partsOfSpeech: ['noun'], forms: [], synonyms, aspectPartners: [] })
const meaning = (text: string, ...censored: [number, number][]) => ({ partOfSpeech: 'noun', text, ...(censored.length > 0 && { censored }) })
const defined = (prompt: string, ...meanings: ReturnType<typeof meaning>[]) => ({ prompt, meanings: meanings.length > 0 ? meanings : [meaning('nějaká jiná věc')] })
const withSentences = (prompt: string, ...ids: number[]) => ({ prompt, sentences: ids.map((id) => ({ id, author: 'jana', text: `To je ${prompt} pro nás.` })) })
const text = 'budova s poskytováním služeb a dopisů'

/** The data of the two quizzes, which follows the changes. */
const DATA: Record<string, unknown[]> = {
  [FACTS]: [facts('maminka', ['matka']), facts('pošta'), facts('přání')],
  [DEFINITIONS]: [defined('maminka'), defined('pošta', meaning(text, [31, 37]))],
  [OTHER_FORMS]: [],
  [SENTENCES]: [withSentences('maminka', 1, 2, 3), withSentences('přání', 4, 5, 6)],
}

interface Given {
  /** The items of the files that differ from `DATA`, by path; a file that is `undefined` is not there. */
  data?: Record<string, unknown[] | undefined>
  /** What the file written by hand holds. */
  changes?: WordChanges
  /** The changes each file is made with, by path, where they are others; `undefined` for a file without a mark. */
  made?: Record<string, WordChanges | undefined>
}
function check({ data, changes = CHANGES, made = {} }: Given = {}) {
  const lists: Record<string, string> = {
    'cs/vocabulary/nouns.txt': 'maminka, pošta, přání, kout',
    'cs/vocabulary/verbs.txt': 'být',
    'cs/vocabulary/adjectives.txt': '',
    'cs/vocabulary/adverbs.txt': '',
    'cs/vocabulary/word-quiz-changes.json': JSON.stringify(changes),
    'cs/vocabulary/word-quiz-crude-words.txt': '',
  }
  const files = Object.entries({ ...DATA, ...data }).filter(([, items]) => items !== undefined)
  const texts = files.map(([path, items]) => [path, JSON.stringify({ items, changes: path in made ? made[path] && changesMark(made[path]) : changesMark(changes) })])
  return WORD_CHECKS.flatMap((entry) => entry.check({ data: Object.fromEntries(texts) as Record<string, string>, lists }))
}

describe('the check of the word quizzes', () => {
  it('has nothing to say of data that follows the changes', () => {
    expect(check()).toEqual([])
  })

  it('reports a change that names no word of the vocabulary', () => {
    expect(check({ changes: { ...CHANGES, excludedWords: ['bít'] } })).toEqual([`${FILE}: excludedWords: bít is not a word of the vocabulary`])
  })

  it('reports each file that was not made with these changes, whichever quiz they are for: only the command can say whether they match', () => {
    for (const path of Object.keys(DATA)) expect(check({ made: { [path]: { ...CHANGES, excludedSentences: [] } } })).toEqual([`${FILE}: has changed since data/${path} was made. ${RUN}`])
    const made = Object.fromEntries(Object.keys(DATA).map((path) => [path, NO_CHANGES]))
    expect(check({ made })).toHaveLength(4)
  })

  it('reports a file without a mark of its changes, which the command did not make', () => {
    expect(check({ made: { [FACTS]: undefined } })).toEqual([`${FILE}: has changed since data/${FACTS} was made. ${RUN}`])
  })

  it('reports items that do not follow the changes', () => {
    const data = {
      [FACTS]: ['maminka', 'pošta', 'přání', 'být', 'kout'].map((word) => facts(word)),
      [DEFINITIONS]: [defined('být'), defined('přání'), defined('maminka'), defined('pošta', meaning(text, [9, 21]), meaning('velký kus látky'))],
      [SENTENCES]: [withSentences('být', 1, 2, 3), withSentences('kout', 4, 5, 6), withSentences('maminka', 7, 8, 9)],
    }
    expect(check({ data })).toEqual(
      [
        `data/${DEFINITIONS}: být is an item, but it is excluded`,
        `data/${DEFINITIONS}: přání is an item, but it is excluded`,
        `data/${DEFINITIONS}: pošta has the meaning "velký kus látky", but it is excluded`,
        `data/${DEFINITIONS}: pošta shows dopisů, which is to be censored`,
        `data/${DEFINITIONS}: pošta has poskytováním censored, which is to be kept`,
        `data/${SENTENCES}: být is an item, but it is excluded`,
        `data/${SENTENCES}: kout is an item, but it is excluded`,
        `data/${SENTENCES}: maminka has the sentence 7, but it is excluded`,
        `data/${FACTS}: maminka lacks the synonym matka`,
      ].map((problem) => `${problem}. ${RUN}`),
    )
  })

  it('reports a word with facts that neither quiz asks', () => {
    expect(check({ data: { [FACTS]: [...DATA[FACTS]!, facts('kout')] } })).toEqual([`data/${FACTS}: no word quiz asks kout. ${RUN}`])
  })

  it('leaves data that is missing or cannot be read to the checks of the joins', () => {
    for (const path of Object.keys(DATA)) expect(check({ data: { [path]: undefined } }), path).toEqual([])
    for (const path of Object.keys(DATA)) expect(check({ data: { [path]: [...DATA[path]!, null, { prompt: 'přání' }] } }), path).toEqual([])
  })

  it('reports a file written by hand that is missing or cannot be read', () => {
    const [{ check: run }] = WORD_CHECKS as [(typeof WORD_CHECKS)[number]]
    expect(run({ data: {}, lists: {} })).toHaveLength(6)
    expect(check({ changes: { ...CHANGES, synonyms: undefined as never }, made: Object.fromEntries(Object.keys(DATA).map((path) => [path, CHANGES])) })).toEqual([`${FILE}: synonyms must be a list, empty if there is nothing in it`])
  })
})
