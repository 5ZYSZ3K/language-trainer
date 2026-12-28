import { describe, expect, it } from 'vitest'
import { czechWordsFromSentences } from '../../src/quizzes/word-from-sentences/join.cs'
import { germanWordsFromSentences } from '../../src/quizzes/word-from-sentences/join.de'
import { bátSe, vůz } from '../../src/quizzes/word-from-sentences/test-support'
import { sentencesCheck } from './word-from-sentences'

const factsOf = ({ sentences: _sentences, synonymAndPartnerForms: _forms, commonness: _commonness, ...facts }: typeof vůz) => facts
const sentencesOf = ({ prompt, sentences }: typeof vůz) => ({ prompt, sentences })
/** The facts of a word that no sentence asks for here, as words from definitions may. */
const auto = { ...factsOf(vůz), prompt: 'auto', forms: ['auta', 'autem'], synonyms: [] }
const obávatSe = { prompt: 'obávat se', forms: ['obávám'] }

const FACTS = 'data/cs/wiktionary/word-facts.json'
const OTHER_FORMS = 'data/cs/wiktionary/other-forms.json'
const LISTS = { 'cs/vocabulary/nouns.txt': ['vůz'], 'cs/vocabulary/verbs.txt': ['bát se'], 'cs/vocabulary/adjectives.txt': [], 'cs/vocabulary/adverbs.txt': [] }
const check = ({ sentences = [vůz, bátSe].map(sentencesOf), facts = [auto, factsOf(bátSe), factsOf(vůz)], otherForms = [obávatSe], lists = LISTS }: { sentences?: unknown[]; facts?: unknown[]; otherForms?: unknown[]; lists?: Record<string, string[]> } = {}) =>
  sentencesCheck(czechWordsFromSentences).check({ datasets: { 'cs/tatoeba/example-sentences': sentences, 'cs/wiktionary/word-facts': facts, 'cs/wiktionary/other-forms': otherForms }, lists })

describe('the check of words from sentences', () => {
  it('gives each word its facts and its sentences, with the forms of its synonyms from the facts or the other forms', () => {
    expect(check()).toEqual({ items: [vůz, bátSe], problems: [], warnings: [] })
  })

  it('gives each word its commonness among the words with sentences, and refuses one that is not there', () => {
    const lists = { ...LISTS, 'cs/vocabulary/nouns.txt': ['čas', 'auto', 'bát se', 'vůz', 'zub'] }
    // Neither `čas` nor `auto` has a sentence here, though `auto` has facts.
    expect(check({ lists }).items).toEqual([{ ...vůz, commonness: 1 }, bátSe])
    expect(check({ lists: { ...LISTS, 'cs/vocabulary/nouns.txt': [] } }).problems).toEqual(['none of lists/cs/vocabulary/nouns.txt, lists/cs/vocabulary/verbs.txt, lists/cs/vocabulary/adjectives.txt, lists/cs/vocabulary/adverbs.txt has "vůz", which data/cs/tatoeba/example-sentences.json has'])
  })

  it('leaves out a synonym or an aspect partner without forms, wherever it is', () => {
    const { items } = check({ facts: [{ ...auto, forms: [] }, factsOf(bátSe), factsOf(vůz)] })
    expect(items).toMatchObject([{ prompt: 'vůz', synonyms: ['auto', 'vozidlo'], synonymAndPartnerForms: {} }, bátSe])
  })

  it('refuses a word with sentences that has no facts, but not one with facts that has no sentences', () => {
    expect(check({ facts: [auto, factsOf(vůz)] }).problems).toEqual([`${FACTS} has no facts of "bát se", which data/cs/tatoeba/example-sentences.json has`])
  })

  it('refuses a word given twice in a file, or in the facts and the other forms, and an item without one', () => {
    expect(check({ sentences: [vůz, vůz, bátSe].map(sentencesOf) }).problems).toEqual(['data/cs/tatoeba/example-sentences.json: item 2 repeats "vůz"'])
    expect(check({ facts: [auto, auto, ...[vůz, bátSe].map(factsOf)] }).problems).toEqual([`${FACTS}: item 2 repeats "auto"`])
    expect(check({ otherForms: [obávatSe, obávatSe] }).problems).toEqual([`${OTHER_FORMS}: item 2 repeats "obávat se"`])
    expect(check({ otherForms: [obávatSe, { prompt: 'auto', forms: ['auta'] }] }).problems).toEqual([`${OTHER_FORMS} has "auto", which ${FACTS} has too`])
    expect(check({ facts: [auto, ...[vůz, bátSe].map(factsOf), 3] }).problems).toEqual([`${FACTS}: item 4 has no prompt`])
  })

  it('refuses other forms that cannot be used, or that no word with sentences needs', () => {
    expect(check({ otherForms: [{ prompt: 'obávat se', forms: [] }] }).problems).toEqual([`${OTHER_FORMS}: "obávat se" must have a non-empty list of forms`])
    expect(check({ otherForms: [obávatSe, { prompt: 'dům', forms: ['domu'] }] }).problems).toEqual([
      `${OTHER_FORMS} has "dům", which is neither a synonym nor an aspect partner of a word with sentences`,
    ])
  })

  it('refuses a sentence that has no form of the word to blank', () => {
    const [first, ...others] = vůz.sentences
    const { items, problems } = check({ sentences: [{ prompt: 'vůz', sentences: [{ ...first, text: 'Nic tu není.' }, ...others] }, sentencesOf(bátSe)] })
    expect({ items, problems }).toEqual({ items: [], problems: ['"vůz": sentence 1 has no form of the word to blank'] })
  })

  it('refuses an inflection that says nothing, or that no word with sentences needs', () => {
    const facts = { prompt: 'rufen', sourceUrl: 'https://de.wiktionary.org/wiki/rufen', partsOfSpeech: ['verb'], forms: ['ruft'], furtherForms: [], synonyms: ['anrufen'], aspectPartners: [] }
    const sentences = [1, 2, 3].map((id) => ({ id, author: 'uwe', text: 'Wer ruft da so laut?' }))
    const anrufen = { prompt: 'anrufen', separable: { prefix: 'an', forms: ['ruft'] } }
    const checkGerman = (inflection: unknown[]) =>
      sentencesCheck(germanWordsFromSentences).check({
        datasets: { 'de/tatoeba/example-sentences': [{ prompt: 'rufen', sentences }], 'de/dewiktionary/word-facts': [facts], 'de/dewiktionary/other-forms': [], 'de/dewiktionary/inflection': inflection },
        lists: { 'de/vocabulary/nouns.txt': [], 'de/vocabulary/verbs.txt': ['rufen'], 'de/vocabulary/adjectives.txt': [], 'de/vocabulary/adverbs.txt': [] },
      })
    expect(checkGerman([anrufen])).toMatchObject({ items: [{ prompt: 'rufen', synonymAndPartnerForms: { anrufen: ['ruft an'] } }], problems: [] })
    expect(checkGerman([{ prompt: 'anrufen' }]).problems).toEqual(['data/de/dewiktionary/inflection.json: "anrufen": inflection says nothing'])
    // A form that the export's table has with a label is no word.
    expect(checkGerman([{ ...anrufen, separable: { prefix: 'an', forms: ['ruft', 'selten:'] } }]).problems).toHaveLength(1)
    expect(checkGerman([anrufen, { ...anrufen, prompt: 'ausrufen' }]).problems).toEqual(['data/de/dewiktionary/inflection.json has "ausrufen", which is neither a word with sentences nor a synonym of one'])
  })

  it('refuses facts that cannot be read, and an item that breaks the contract', () => {
    expect(check({ facts: [auto, factsOf(bátSe), { ...factsOf(vůz), synonyms: undefined }] }).problems).toEqual([`${FACTS}: "vůz": synonyms must be a list of words`])
    expect(check({ sentences: [{ prompt: 'vůz', sentences: vůz.sentences.slice(0, 2) }, sentencesOf(bátSe)] })).toEqual({ items: [], problems: ['"vůz": needs 3 to 12 sentences'], warnings: [] })
  })
})
