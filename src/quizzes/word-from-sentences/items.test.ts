import { describe, expect, it } from 'vitest'
import { withBlanks } from '../word/blank'
import { formsInText, wordFromSentencesContract } from './items'
import { bátSe, vůz } from './test-support'

const problems = (change: Record<string, unknown>) => wordFromSentencesContract.validateItem({ ...vůz, ...change })
/** What is wrong once the first sentence is changed so. */
const withSentence = (change: Record<string, unknown>) => problems({ sentences: [{ ...vůz.sentences[0], ...change }, ...vůz.sentences.slice(1)] })

describe('wordFromSentencesContract', () => {
  it('accepts a word with its facts and its sentences, known by its prompt', () => {
    expect(problems({})).toEqual([])
    expect(wordFromSentencesContract.keyOf(vůz)).toBe('vůz')
  })

  it('checks the facts every word quiz needs', () => {
    expect(problems({ sourceUrl: undefined })).toEqual(['sourceUrl must be an https address'])
  })

  it('wants 3 to 12 sentences', () => {
    const many = (count: number) => Array.from({ length: count }, (_, i) => ({ id: i + 1, author: 'autor', text: 'Ten vůz je nový.' }))
    expect(problems({ sentences: many(3) })).toEqual([])
    expect(problems({ sentences: many(12) })).toEqual([])
    for (const wrong of [undefined, many(2), many(13)]) expect(problems({ sentences: wrong })).toEqual(['needs 3 to 12 sentences'])
  })

  it('wants an id, an author, a text and a form to blank in each sentence, and no sentence twice', () => {
    expect(withSentence({ id: undefined })).toEqual(['sentence 1 has no id'])
    expect(withSentence({ id: 102 })).toEqual(['sentence 2 repeats the id 102'])
    expect(withSentence({ author: '' })).toEqual(['sentence 1 has no author'])
    expect(withSentence({ text: ' ' })).toEqual(['sentence 1 has no text'])
    expect(withSentence({ text: 'Nic tu není.' })).toEqual(['sentence 1 has no form of the word to blank'])
  })

  it('wants the forms of its synonyms and aspect partners, and of no other word', () => {
    expect(problems({ synonymAndPartnerForms: undefined })).toEqual(['synonymAndPartnerForms must be an object of lists of forms by word'])
    expect(problems({ synonymAndPartnerForms: { kolo: ['kola'] } })).toEqual(['synonymAndPartnerForms has kolo, which is neither a synonym nor an aspect partner'])
    expect(problems({ synonymAndPartnerForms: { auto: [] } })).toEqual(['synonymAndPartnerForms: auto must have a non-empty list of forms'])
  })
})

describe('the forms in a sentence', () => {
  it('are all of the word’s, and never a reflexive verb’s particle', () => {
    expect(withBlanks('Vedle vozu stojí další vozy.', formsInText(vůz, 'Vedle vozu stojí další vozy.'))).toBe('Vedle ___ stojí další ___.')
    expect(withBlanks('Bát se nemusíš.', formsInText(bátSe, 'Bát se nemusíš.'))).toBe('___ se nemusíš.')
  })
})
