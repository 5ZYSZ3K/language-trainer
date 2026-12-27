import { describe, expect, it } from 'vitest'
import { entry, makeQuizzes, type MadeOf } from './test-support'

const auto = entry('auto', 'noun', { senses: ['vozidlo se čtyřmi koly'], forms: ['auta', 'autem'], synonyms: ['vůz', 'taxík', 'kára', 'fára'] })
const vůz = entry('vůz', 'noun', { forms: ['vozu', 'vozy'], synonyms: ['auto', 'kára'] })
const kára = entry('kára', 'noun', { forms: ['káry'] })
const taxík = entry('taxík', 'noun', { forms: ['taxíku'], synonyms: ['drožka'] })
const drožka = entry('drožka', 'noun', { forms: ['drožky'] })
const kout = [entry('kout', 'noun', { senses: ['místo v rohu místnosti'], synonyms: ['roh'] }), entry('kout', 'verb', { forms: ['kuji'] })]
const roh = entry('roh', 'noun', { forms: ['rohu'] })
const entries = [auto, vůz, kára, taxík, drožka, ...kout, roh]

const ask = (word: string, from: number) => [`To je ${word} pro nás.`, `Ten ${word} se mi líbí.`, `Kde stojí ${word} tvého bratra?`].map((text, i) => ({ id: from + i, author: 'jana', text }))
const sentences = [...ask('auto', 1), ...ask('vůz', 4)]
const words = ['kout', 'taxík', 'vůz', 'auto']
const make = (given: MadeOf = {}) => makeQuizzes(words, entries, { sentences, ...given })

describe('the data of the word quizzes', () => {
  it('has the facts of each word that a quiz asks once, in the order of the vocabulary, and each quiz’s words apart', () => {
    const { data } = make()
    expect(data.facts.map(({ prompt }) => prompt)).toEqual(['kout', 'vůz', 'auto'])
    expect(data.definitions.map((word) => [word.prompt, Object.keys(word)])).toEqual([['kout', ['prompt', 'meanings']], ['auto', ['prompt', 'meanings']]])
    expect(data.sentences.map((word) => [word.prompt, Object.keys(word)])).toEqual([['vůz', ['prompt', 'sentences']], ['auto', ['prompt', 'sentences']]])
  })

  it('has every part of speech in the facts, though words from definitions asks only for those with a meaning', () => {
    const { data, definitions } = make()
    expect(data.facts[0]!.partsOfSpeech).toEqual(['noun', 'verb'])
    expect(definitions.items[0]).toMatchObject({ prompt: 'kout', partsOfSpeech: ['noun'], forms: ['kuji'] })
  })

  it('has the forms of the other words that words from sentences needs, once each, and only of those without facts', () => {
    const { data, sentences: asked } = make()
    // `auto` and `vůz` have facts, `fára` has no known forms, and only words from definitions knows of `roh`.
    expect(data.otherForms).toEqual([{ prompt: 'kára', forms: ['káry'] }, { prompt: 'taxík', forms: ['taxíku'] }])
    expect(asked.items).toMatchObject([
      { prompt: 'vůz', synonymAndPartnerForms: { auto: ['auta', 'autem'], kára: ['káry'] } },
      { prompt: 'auto', synonymAndPartnerForms: { vůz: ['vozu', 'vozy'], taxík: ['taxíku'], kára: ['káry'] } },
    ])
  })

  it('keeps a word that one quiz excludes for the other', () => {
    const { data } = make({ changes: { excludedFromDefinitions: ['auto'], excludedFromSentences: ['vůz'] } })
    expect(data.facts.map(({ prompt }) => prompt)).toEqual(['kout', 'auto'])
    expect([data.definitions, data.sentences].map((own) => own.map(({ prompt }) => prompt))).toEqual([['kout'], ['auto']])
  })

  it('takes synonyms for a word that either quiz asks, and reports those for one that neither asks', () => {
    const synonyms = [{ word: 'kout', add: ['kraj'] }, { word: 'vůz', add: ['povoz'] }]
    const { data, unmatched } = make({ changes: { synonyms } })
    expect(unmatched).toEqual([])
    expect(data.facts).toMatchObject([{ synonyms: ['roh', 'kraj'] }, { synonyms: ['auto', 'kára', 'povoz'] }, {}])
    expect(make({ changes: { synonyms: [{ word: 'taxík', add: ['vůz'] }] } }).unmatched).toEqual(['synonyms: taxík is not a word that a word quiz has'])
  })

  it('knows no genders of a language without a definite article, and reports one given by hand', () => {
    const { data, unmatched } = make({ changes: { genders: [{ word: 'auto', gender: 'neuter' }] } })
    expect(unmatched).toEqual(['genders: the language has no definite article'])
    for (const word of data.facts) expect(word).not.toHaveProperty('nouns')
  })

  it('reports the changes of both quizzes that match nothing, each once', () => {
    const changes = {
      excludedWords: ['bít'],
      excludedFromDefinitions: ['mít'],
      excludedFromSentences: ['pít'],
      excludedSentences: [99],
      synonyms: [{ word: 'myš', add: ['myška'] }],
    }
    expect(make({ changes }).unmatched).toEqual([
      'excludedWords: bít is not a word of the vocabulary',
      'synonyms: myš is not a word of the vocabulary',
      'excludedFromDefinitions: mít is not a word of the vocabulary',
      'excludedFromSentences: pít is not a word of the vocabulary',
      'excludedSentences: no word would have the sentence 99',
    ])
  })
})
