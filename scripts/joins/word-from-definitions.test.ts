import { describe, expect, it } from 'vitest'
import { czechWordsFromDefinitions } from '../../src/quizzes/word-from-definitions/join.cs'
import { germanWordsFromDefinitions } from '../../src/quizzes/word-from-definitions/join.de'
import { kout, maminka } from '../../src/quizzes/word-from-definitions/test-support'
import { definitionsCheck } from './word-from-definitions'

const factsOf = ({ meanings: _meanings, commonness: _commonness, ...facts }: typeof kout) => facts
const meaningsOf = ({ prompt, meanings }: typeof kout) => ({ prompt, meanings })

const FACTS = 'data/cs/wiktionary/word-facts.json'
const DEFINITIONS = 'data/cs/wiktionary/definitions.json'
/** The four lists of a vocabulary, each empty unless it is given. */
const vocabulary = (language: string, words: { nouns?: string[]; verbs?: string[]; adjectives?: string[]; adverbs?: string[] }) =>
  Object.fromEntries((['nouns', 'verbs', 'adjectives', 'adverbs'] as const).map((part) => [`${language}/vocabulary/${part}.txt`, words[part] ?? []]))
const WORDS = { nouns: ['kout', 'maminka'], verbs: ['být', 'kout'] }
const check = ({ definitions = [kout, maminka].map(meaningsOf), facts = [maminka, kout].map(factsOf), words = WORDS }: { definitions?: unknown[]; facts?: unknown[]; words?: Parameters<typeof vocabulary>[1] } = {}) =>
  definitionsCheck(czechWordsFromDefinitions).check({ datasets: { 'cs/wiktionary/definitions': definitions, 'cs/wiktionary/word-facts': facts }, lists: vocabulary('cs', words) })

describe('the check of words from definitions', () => {
  it('gives each word its facts and its meanings, in the order of the definitions', () => {
    expect(check()).toEqual({ items: [kout, { ...maminka, commonness: 1 }], problems: [], warnings: [] })
  })

  /** The commonness of `kout`, `maminka` and the nouns `others`, the words that the quiz asks, by the vocabulary `words`. */
  function commonnessIn(words: Parameters<typeof vocabulary>[1], others: string[] = []) {
    const asked = [kout, maminka, ...others.map((prompt) => ({ ...maminka, prompt }))]
    const items = check({ definitions: asked.map(meaningsOf), facts: asked.map(factsOf), words }).items as (typeof kout)[]
    return Object.fromEntries(items.map(({ prompt, commonness }) => [prompt, commonness]))
  }

  it('gives each word its place among the words of its file that the quiz asks, from 0 to 1, without the others', () => {
    expect(commonnessIn({ nouns: ['čas', 'kout', 'rok', 'maminka', 'zub'] })).toEqual({ kout: 0, maminka: 1 })
    expect(commonnessIn({ nouns: ['čas', 'kout', 'rok', 'maminka', 'zub'] }, ['čas', 'zub'])).toEqual({ čas: 0, kout: 1 / 3, maminka: 2 / 3, zub: 1 })
    expect(commonnessIn({ nouns: ['čas', 'kout'], adverbs: ['jak', 'maminka'] })).toEqual({ kout: 0, maminka: 0 })
  })

  it('gives a word that is in several files the most common of its places', () => {
    const others = ['čas', 'být', 'vykat']
    expect(commonnessIn({ nouns: ['čas', 'maminka', 'kout'], verbs: ['být', 'kout', 'vykat'] }, others)).toMatchObject({ kout: 0.5, maminka: 0.5 })
    expect(commonnessIn({ nouns: ['čas', 'kout', 'maminka'], verbs: ['být', 'vykat', 'kout'] }, others)).toMatchObject({ kout: 0.5, maminka: 1 })
  })

  it('refuses a word that no file of the vocabulary has', () => {
    expect(check({ words: { nouns: ['maminka'] } }).problems).toEqual([`none of lists/cs/vocabulary/nouns.txt, lists/cs/vocabulary/verbs.txt, lists/cs/vocabulary/adjectives.txt, lists/cs/vocabulary/adverbs.txt has "kout", which ${DEFINITIONS} has`])
  })

  it('gives a word the parts of speech of its meanings only, though its facts have more', () => {
    const meanings = kout.meanings.filter(({ partOfSpeech }) => partOfSpeech === 'verb')
    expect(check({ definitions: [{ prompt: 'kout', meanings }] }).items).toEqual([{ ...kout, partsOfSpeech: ['verb'], meanings }])
  })

  it('refuses a word that has no facts, but not one with facts that has no meanings', () => {
    expect(check({ facts: [factsOf(kout)] }).problems).toEqual([`${FACTS} has no facts of "maminka", which ${DEFINITIONS} has`])
    expect(check({ definitions: [meaningsOf(kout)] })).toEqual({ items: [kout], problems: [], warnings: [] })
  })

  it('refuses a noun without its genders if the language has definite articles, and any word with them if it has none', () => {
    const noun = { ...factsOf(maminka), prompt: 'Haus', sourceUrl: 'https://de.wiktionary.org/wiki/Haus' }
    const german = (facts: unknown) =>
      definitionsCheck(germanWordsFromDefinitions).check({ datasets: { 'de/dewiktionary/definitions': [{ prompt: 'Haus', meanings: maminka.meanings }], 'de/dewiktionary/word-facts': [facts] }, lists: vocabulary('de', { nouns: ['Haus'] }) }).problems
    expect(german({ ...noun, nouns: [{ genders: ['neuter'] }] })).toEqual([])
    expect(german(noun)).toEqual(['data/de/dewiktionary/word-facts.json: "Haus": a noun must have nouns, with its genders'])
    expect(check({ facts: [factsOf(kout), { ...factsOf(maminka), nouns: [{ genders: ['feminine'] }] }] }).problems).toEqual([`${FACTS}: "maminka": nouns are for a noun of a language with a definite article`])
  })

  it('refuses a word given twice, and an item without one', () => {
    expect(check({ definitions: [kout, kout].map(meaningsOf) }).problems).toEqual([`${DEFINITIONS}: item 2 repeats "kout"`])
    expect(check({ facts: [kout, maminka, kout].map(factsOf) }).problems).toEqual([`${FACTS}: item 3 repeats "kout"`])
    expect(check({ definitions: [{ meanings: [] }] }).problems).toEqual([`${DEFINITIONS}: item 1 has no prompt`])
  })

  it('has no item, and no problem, of a word whose every meaning is weak, and does not count it for the commonness of the others', () => {
    const weak = { prompt: 'kout', meanings: [{ partOfSpeech: 'noun', text: 'druh koutu' }] }
    expect(check({ definitions: [weak, meaningsOf(maminka)] })).toEqual({ items: [{ ...maminka, commonness: 0 }], problems: [], warnings: [] })
  })

  it('refuses meanings and facts that cannot be read, and an item that breaks the contract', () => {
    for (const meanings of [undefined, [], [null], [{ partOfSpeech: 'noun' }]]) {
      expect(check({ definitions: [{ prompt: 'kout', meanings }] }).problems).toEqual([`${DEFINITIONS}: "kout" must have a non-empty list of meanings, each with a text`])
    }
    expect(check({ facts: [{ ...factsOf(kout), furtherForms: undefined }, factsOf(maminka)] }).problems).toEqual([`${FACTS}: "kout": furtherForms must be a list of words`])
    const outOfUse = { prompt: 'kout', meanings: [{ partOfSpeech: 'noun', text: 'roh', outOfUse: [] }] }
    expect(check({ definitions: [outOfUse] })).toEqual({ items: [], problems: [expect.stringContaining('"kout": meaning 1: outOfUse must be')], warnings: [] })
  })
})
