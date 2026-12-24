import { describe, expect, it } from 'vitest'
import { KNOWN_CATEGORIES } from '../adjective-noun-declension/test-support'
import { demonstrativeNounContract } from './items'

const noun = {
  kind: 'noun',
  prompt: 'dítě',
  gender: 's.',
  pluralGender: 'ž.',
  categories: ['person'],
  cells: [
    { id: 'nom-sg', acceptedForms: [{ value: 'dítě' }] },
    { id: 'dat-sg', acceptedForms: [{ value: 'dítěti' }] },
    { id: 'nom-pl', acceptedForms: [{ value: 'děti' }] },
  ],
}
const forms = { '1sg': 'mluvím', '2sg': 'mluvíš', '3sg': 'mluví', '1pl': 'mluvíme', '2pl': 'mluvíte', '3pl': 'mluví' }
const verb = { kind: 'verb', verb: 'mluvit', preposition: 'o', case: 'loc', forms }
const check = (value: unknown) => demonstrativeNounContract.validateItem(value)

describe('demonstrativeNounContract', () => {
  it('accepts a noun with its gender and cells, and a governing verb with its forms, with or without the optional parts', () => {
    expect(check(noun)).toEqual([])
    expect(check(verb)).toEqual([])
    const { pluralGender: _pluralGender, ...plainNoun } = noun
    const { preposition: _preposition, ...plainVerb } = verb
    expect(check(plainNoun)).toEqual([])
    expect(check(plainVerb)).toEqual([])
    expect(check({ ...verb, subject: 'to' })).toEqual([])
  })

  it('refuses anything that is neither a noun nor a verb', () => {
    expect(check(null)).toEqual(['item must be an object'])
    expect(check({ ...noun, kind: 'adjective' })).toEqual(['kind must be noun or verb, found "adjective"'])
  })

  it('refuses a noun without a prompt or a gender, or with a plural gender that is not text', () => {
    expect(check({ ...noun, prompt: ' ' })).toEqual(['missing prompt'])
    expect(check({ ...noun, gender: undefined })).toEqual(['gender must be text'])
    expect(check({ ...noun, pluralGender: 3 })).toEqual(['pluralGender must be text'])
  })

  it('accepts a noun with several categories, and one with no category', () => {
    expect(check({ ...noun, categories: ['group', 'building'] })).toEqual([])
    expect(check({ ...noun, categories: [] })).toEqual([])
  })

  it('refuses a noun without its categories, or with categories that are not a list', () => {
    const { categories: _categories, ...withoutCategories } = noun
    expect(check(withoutCategories)).toEqual(['categories must be a list of category ids'])
    expect(check({ ...noun, categories: 'person' })).toEqual(['categories must be a list of category ids'])
  })

  it('refuses a noun with an id that is not a category, naming it and the categories, or with a category twice', () => {
    expect(check({ ...noun, categories: ['person', 'human', 7] })).toEqual([
      `"human" is not a category (${KNOWN_CATEGORIES})`,
      `7 is not a category (${KNOWN_CATEGORIES})`,
    ])
    expect(check({ ...noun, categories: ['person', 'animal', 'person', 'person'] })).toEqual(['the category "person" is there twice'])
  })

  it('refuses a vocative cell, which this quiz never asks', () => {
    const vocative = { id: 'voc-sg', acceptedForms: [{ value: 'dítě' }] }
    expect(check({ ...noun, cells: [noun.cells[0], vocative] })).toEqual([
      'cell ids must be among nom-sg, gen-sg, dat-sg, acc-sg, loc-sg, ins-sg, nom-pl, gen-pl, dat-pl, acc-pl, loc-pl, ins-pl, found nom-sg, voc-sg',
    ])
  })

  it('refuses a noun whose cells are out of order, are missing a form, or have a remark no sentence quiz keeps', () => {
    expect(check({ ...noun, cells: [] })).toEqual(['no cells'])
    expect(check({ ...noun, cells: [noun.cells[1], noun.cells[0]] })[0]).toMatch(/^cell ids must come in the order nom-sg, gen-sg/)
    expect(check({ ...noun, cells: [{ id: 'nom-sg', acceptedForms: [] }] })).toEqual(['no form found for nom-sg'])
    expect(check({ ...noun, cells: [{ id: 'dat-sg', acceptedForms: [{ value: 'dítěti', remarks: ['non-final'] }] }] })).toEqual([
      'cell dat-sg has a variant with the remark non-final, which this quiz type does not keep (it keeps dual, meaning, bookish, colloquial, expressive, archaic, less-commonly-used, set-phrase:<preposition>)',
    ])
  })

  it('accepts the other remarks a noun keeps in a sentence quiz, and its explanation, as adjectives with nouns does', () => {
    const sen = {
      ...noun,
      explanation: { en: 'After <em>ze</em> only.', cs: 'Jen po <em>ze</em>.' },
      cells: [
        { id: 'nom-sg', acceptedForms: [{ value: 'sen', remarks: ['bookish'] }] },
        { id: 'gen-sg', acceptedForms: [{ value: 'sna', remarks: ['set-phrase:z'] }, { value: 'snu' }] },
      ],
    }
    expect(check(sen)).toEqual([])
    expect(check({ ...sen, cells: sen.cells.slice(0, 1) })).toEqual([
      'the noun has an explanation, but no variant with the remark meaning or set-phrase:<preposition>',
    ])
  })

  it('accepts a noun variant with the dual remark, as adjectives with nouns does', () => {
    expect(
      check({
        ...noun,
        prompt: 'noha',
        gender: 'ž.',
        cells: [
          { id: 'nom-sg', acceptedForms: [{ value: 'noha' }] },
          { id: 'ins-pl', acceptedForms: [{ value: 'nohama', remarks: ['dual'] }, { value: 'nohami' }] },
        ],
      }),
    ).toEqual([])
  })

  it('accepts a verb with the categories it fits', () => {
    expect(check({ ...verb, categories: ['person', 'animal'] })).toEqual([])
  })

  it('refuses a verb whose categories are empty, not a list, hold an id that is not a category, or hold one twice', () => {
    expect(check({ ...verb, categories: [] })).toEqual(['categories must not be empty (leave it out instead)'])
    expect(check({ ...verb, categories: 'person' })).toEqual(['categories must be a list of category ids'])
    expect(check({ ...verb, categories: ['person', 'human'] })).toEqual([`"human" is not a category (${KNOWN_CATEGORIES})`])
    expect(check({ ...verb, categories: ['person', 'person'] })).toEqual(['the category "person" is there twice'])
  })

  it('refuses a verb as adjectives with nouns does: no verb, or the vocative', () => {
    expect(check({ ...verb, verb: '' })).toEqual(['missing verb'])
    expect(check({ ...verb, case: 'voc' })).toEqual(['case must be one of nom, gen, dat, acc, loc, ins, found "voc"'])
  })

  it("keeps a noun's key apart from a verb's, and a verb's with and without a preposition", () => {
    const keyOf = demonstrativeNounContract.keyOf
    const keys = [
      keyOf({ ...noun, kind: 'noun', prompt: 'jít' } as never),
      keyOf({ ...verb, kind: 'verb', verb: 'jít', preposition: undefined } as never),
      keyOf({ ...verb, kind: 'verb', verb: 'jít', preposition: 'do' } as never),
    ]
    expect(new Set(keys).size).toBe(3)
  })
})
