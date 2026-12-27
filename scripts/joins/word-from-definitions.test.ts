import { describe, expect, it } from 'vitest'
import { czechWordsFromDefinitions } from '../../src/quizzes/word-from-definitions/join.cs'
import { germanWordsFromDefinitions } from '../../src/quizzes/word-from-definitions/join.de'
import { kout, maminka } from '../../src/quizzes/word-from-definitions/test-support'
import { definitionsCheck } from './word-from-definitions'

const factsOf = ({ meanings: _meanings, ...facts }: typeof kout) => facts
const meaningsOf = ({ prompt, meanings }: typeof kout) => ({ prompt, meanings })

const FACTS = 'data/cs/wiktionary/word-facts.json'
const DEFINITIONS = 'data/cs/wiktionary/definitions.json'
const check = ({ definitions = [kout, maminka].map(meaningsOf), facts = [maminka, kout].map(factsOf) }: { definitions?: unknown[]; facts?: unknown[] } = {}) =>
  definitionsCheck(czechWordsFromDefinitions).check({ datasets: { 'cs/wiktionary/definitions': definitions, 'cs/wiktionary/word-facts': facts }, lists: {} })

describe('the check of words from definitions', () => {
  it('gives each word its facts and its meanings, in the order of the definitions', () => {
    expect(check()).toEqual({ items: [kout, maminka], problems: [], warnings: [] })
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
      definitionsCheck(germanWordsFromDefinitions).check({ datasets: { 'de/dewiktionary/definitions': [{ prompt: 'Haus', meanings: maminka.meanings }], 'de/dewiktionary/word-facts': [facts] }, lists: {} }).problems
    expect(german({ ...noun, nouns: [{ genders: ['neuter'] }] })).toEqual([])
    expect(german(noun)).toEqual(['data/de/dewiktionary/word-facts.json: "Haus": a noun must have nouns, with its genders'])
    expect(check({ facts: [factsOf(kout), { ...factsOf(maminka), nouns: [{ genders: ['feminine'] }] }] }).problems).toEqual([`${FACTS}: "maminka": nouns are for a noun of a language with a definite article`])
  })

  it('refuses a word given twice, and an item without one', () => {
    expect(check({ definitions: [kout, kout].map(meaningsOf) }).problems).toEqual([`${DEFINITIONS}: item 2 repeats "kout"`])
    expect(check({ facts: [kout, maminka, kout].map(factsOf) }).problems).toEqual([`${FACTS}: item 3 repeats "kout"`])
    expect(check({ definitions: [{ meanings: [] }] }).problems).toEqual([`${DEFINITIONS}: item 1 has no prompt`])
  })

  it('has no item, and no problem, of a word whose every meaning is weak', () => {
    const weak = { prompt: 'kout', meanings: [{ partOfSpeech: 'noun', text: 'druh koutu' }] }
    expect(check({ definitions: [weak, meaningsOf(maminka)] })).toEqual({ items: [maminka], problems: [], warnings: [] })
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
