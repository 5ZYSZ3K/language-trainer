import { describe, expect, it } from 'vitest'
import { bátSe, vůz } from '../../src/quizzes/word-from-sentences/test-support'
import { czechWordsFromSentencesCheck } from './word-from-sentences'

const factsOf = ({ sentences: _sentences, ...facts }: typeof vůz) => facts
const sentencesOf = ({ prompt, sentences }: typeof vůz) => ({ prompt, sentences })
const check = (sentences: unknown[] = [vůz, bátSe].map(sentencesOf), facts: unknown[] = [bátSe, vůz].map(factsOf)) =>
  czechWordsFromSentencesCheck.check({ datasets: { 'cs/tatoeba/example-sentences': sentences, 'cs/wiktionary/example-sentence-words': facts }, lists: {} })

describe('the check of words from sentences', () => {
  it('gives each word its facts and its sentences, whatever their order', () => {
    expect(check()).toEqual({ items: [vůz, bátSe], problems: [], warnings: [] })
  })

  it('refuses a word that only one of the files has', () => {
    expect(check(undefined, [factsOf(vůz)]).problems).toEqual(['data/cs/wiktionary/example-sentence-words.json has no facts of "bát se", which has sentences'])
    expect(check([sentencesOf(vůz)]).problems).toEqual(['data/cs/tatoeba/example-sentences.json has no sentences of "bát se", which has facts'])
  })

  it('refuses a word given twice, and an item without one', () => {
    expect(check([vůz, vůz, bátSe].map(sentencesOf)).problems).toEqual(['data/cs/tatoeba/example-sentences.json: item 2 repeats "vůz"'])
    expect(check(undefined, [...[vůz, bátSe].map(factsOf), 3]).problems).toEqual(['data/cs/wiktionary/example-sentence-words.json: item 3 has no prompt'])
  })

  it('refuses an item that breaks the contract', () => {
    expect(check([{ prompt: 'vůz', sentences: vůz.sentences.slice(0, 2) }, sentencesOf(bátSe)])).toEqual({ items: [], problems: ['"vůz": needs 3 to 12 sentences'], warnings: [] })
  })
})
