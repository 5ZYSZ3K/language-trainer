import { describe, expect, it } from 'vitest'
import { nounCaseIds } from '../noun-declension/cells'
import { KNOWN_CATEGORIES } from '../sentence/test-support-items'
import { verbPresentCellIds } from '../verb-present-tense'
import { adjectiveNounContract, GOVERNING_CASES, isGoverningCase, PERSONS } from './items'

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
const adjective = { kind: 'adjective', adjective: 'hodný', categories: ['person', 'animal'], nouns: ['pes', 'zdraví'] }
const check = (value: unknown) => adjectiveNounContract.validateItem(value)

describe('the persons and cases of a governing verb', () => {
  it('are the verb dataset cell ids, and every case but the vocative', () => {
    expect(PERSONS).toEqual(verbPresentCellIds)
    expect(GOVERNING_CASES).toEqual(['nom', 'gen', 'dat', 'acc', 'loc', 'ins'])
  })

  it('leave only the vocative without a governing verb', () => {
    expect(nounCaseIds.filter((caseId) => !isGoverningCase(caseId))).toEqual(['voc'])
    expect(isGoverningCase('dat')).toBe(true)
    expect(isGoverningCase('dat-sg')).toBe(false)
  })
})

describe('adjectiveNounContract', () => {
  it('accepts a noun with its cells, and a verb with its forms, with or without the optional parts', () => {
    expect(check(noun)).toEqual([])
    expect(check(verb)).toEqual([])
    const { pluralGender: _pluralGender, ...plainNoun } = noun
    const { preposition: _preposition, ...plainVerb } = verb
    expect(check(plainNoun)).toEqual([])
    expect(check(plainVerb)).toEqual([])
    expect(check({ ...verb, subject: 'to' })).toEqual([])
  })

  it('accepts an adjective with the categories it fits, the nouns it names, or both', () => {
    expect(check(adjective)).toEqual([])
    expect(check({ kind: 'adjective', adjective: 'hodný', categories: ['person'] })).toEqual([])
    expect(check({ kind: 'adjective', adjective: 'hodný', nouns: ['pes'] })).toEqual([])
  })

  it('refuses anything that is not a noun, an adjective or a verb', () => {
    expect(check(null)).toEqual(['item must be an object'])
    expect(check({ ...noun, kind: 'pronoun' })).toEqual(['kind must be noun, adjective or verb, found "pronoun"'])
    expect(check({ ...verb, kind: undefined })).toEqual(['kind must be noun, adjective or verb, found undefined'])
  })

  it('refuses an adjective without its base form, or with neither categories nor nouns', () => {
    expect(check({ ...adjective, adjective: ' ' })).toEqual(['missing adjective'])
    expect(check({ kind: 'adjective', adjective: 'hodný' })).toEqual(['must have categories, nouns or both'])
  })

  it('refuses an adjective whose categories are empty, not a list, hold an id that is not a category, or hold one twice', () => {
    expect(check({ ...adjective, categories: [] })).toEqual(['categories must not be empty (leave it out instead)'])
    expect(check({ ...adjective, categories: 'person' })).toEqual(['categories must be a list of category ids'])
    expect(check({ ...adjective, categories: ['person', 'human'] })).toEqual([`"human" is not a category (${KNOWN_CATEGORIES})`])
    expect(check({ ...adjective, categories: ['person', 'person'] })).toEqual(['the category "person" is there twice'])
  })

  it('refuses an adjective whose nouns are empty, not a list of text, or hold a noun twice', () => {
    expect(check({ ...adjective, nouns: [] })).toEqual(['nouns must not be empty (leave it out instead)'])
    expect(check({ ...adjective, nouns: 'pes' })).toEqual(['nouns must be a list of text'])
    expect(check({ ...adjective, nouns: ['pes', ''] })).toEqual(['nouns must be a list of text'])
    expect(check({ ...adjective, nouns: ['pes', 'zdraví', 'pes'] })).toEqual(['the noun "pes" is there twice'])
  })

  it('lists both problems of nouns that are not all text and hold a noun twice, as it does for categories', () => {
    expect(check({ ...adjective, nouns: ['pes', 7, 'pes'] })).toEqual(['nouns must be a list of text', 'the noun "pes" is there twice'])
    expect(check({ ...adjective, categories: ['person', 7, 'person'] })).toEqual([`7 is not a category (${KNOWN_CATEGORIES})`, 'the category "person" is there twice'])
    // What is not text is no noun, so it is not a noun that is there twice.
    expect(check({ ...adjective, nouns: ['pes', 7, 7, ''] })).toEqual(['nouns must be a list of text'])
  })

  it('lists every problem of an adjective, its categories before its nouns', () => {
    expect(check({ kind: 'adjective', adjective: '', categories: ['human'], nouns: ['pes', 'pes'] })).toEqual([
      'missing adjective',
      `"human" is not a category (${KNOWN_CATEGORIES})`,
      'the noun "pes" is there twice',
    ])
  })

  it('refuses a noun without a prompt or a gender, or with a plural gender that is not text', () => {
    expect(check({ ...noun, prompt: ' ' })).toEqual(['missing prompt'])
    expect(check({ ...noun, gender: undefined })).toEqual(['gender must be text'])
    expect(check({ ...noun, pluralGender: 3 })).toEqual(['pluralGender must be text'])
  })

  it('accepts a noun with several categories or with no category, and a verb with the categories it fits', () => {
    expect(check({ ...noun, categories: ['group', 'building'] })).toEqual([])
    expect(check({ ...noun, categories: [] })).toEqual([])
    expect(check({ ...verb, categories: ['person', 'animal'] })).toEqual([])
  })

  it('refuses a noun whose categories are missing, not a list, hold an id that is not a category, or hold one twice', () => {
    const { categories: _categories, ...withoutCategories } = noun
    expect(check(withoutCategories)).toEqual(['categories must be a list of category ids'])
    expect(check({ ...noun, categories: 'person' })).toEqual(['categories must be a list of category ids'])
    expect(check({ ...noun, categories: ['person', 'human'] })).toEqual([`"human" is not a category (${KNOWN_CATEGORIES})`])
    expect(check({ ...noun, categories: ['person', 'animal', 'person'] })).toEqual(['the category "person" is there twice'])
  })

  it('refuses a verb whose categories are empty, not a list, hold an id that is not a category, or hold one twice', () => {
    expect(check({ ...verb, categories: [] })).toEqual(['categories must not be empty (leave it out instead)'])
    expect(check({ ...verb, categories: 'person' })).toEqual(['categories must be a list of category ids'])
    expect(check({ ...verb, categories: ['person', 'human'] })).toEqual([`"human" is not a category (${KNOWN_CATEGORIES})`])
    expect(check({ ...verb, categories: ['person', 'person'] })).toEqual(['the category "person" is there twice'])
  })

  it('refuses a noun whose cells are not noun cells in order, or are missing a form', () => {
    expect(check({ ...noun, cells: [] })).toEqual(['no cells'])
    expect(check({ ...noun, cells: 'x' })).toEqual(['cells must be a list'])
    expect(check({ ...noun, cells: [noun.cells[1], noun.cells[0]] })[0]).toMatch(/^cell ids must come in the order nom-sg, gen-sg/)
    expect(check({ ...noun, cells: [{ id: '1sg', acceptedForms: [{ value: 'x' }] }] })[0]).toMatch(/^cell ids must be among nom-sg/)
    expect(check({ ...noun, cells: [{ id: 'nom-sg', acceptedForms: [] }] })).toEqual(['no form found for nom-sg'])
  })

  const explanation = { en: 'After <em>ze</em> only.', cs: 'Jen po <em>ze</em>.', de: 'Nur nach <em>ze</em>.' }

  it('accepts a noun variant with the dual remark, in any cell', () => {
    const noha = {
      ...noun,
      prompt: 'noha',
      gender: 'ž.',
      cells: [
        { id: 'nom-sg', acceptedForms: [{ value: 'noha' }] },
        { id: 'gen-pl', acceptedForms: [{ value: 'noh' }, { value: 'nohou', remarks: ['dual'] }] },
        { id: 'ins-pl', acceptedForms: [{ value: 'nohama', remarks: ['dual'] }, { value: 'nohami' }] },
      ],
    }
    expect(check(noha)).toEqual([])
  })

  it('accepts every remark that says something of a form right in some sentence, a set phrase with its preposition among them, in any cell', () => {
    const remarked = (...remarks: string[]) => ({ ...noun, cells: [{ id: 'nom-sg', acceptedForms: [{ value: 'dítě', remarks }] }, { id: 'nom-pl', acceptedForms: [{ value: 'děti' }] }] })
    for (const remark of ['dual', 'bookish', 'colloquial', 'expressive', 'archaic', 'less-commonly-used']) expect(check(remarked(remark)), remark).toEqual([])
    for (const remark of ['meaning', 'set-phrase:z']) expect(check({ ...remarked(remark, 'archaic'), explanation }), remark).toEqual([])
  })

  it('accepts a noun’s own explanation, with a text in every UI language, only beside a meaning or a set phrase with its preposition', () => {
    const phrase = { ...noun, cells: [{ id: 'gen-sg', acceptedForms: [{ value: 'sna', remarks: ['set-phrase:z'] }, { value: 'snu' }] }] }
    expect(check({ ...phrase, explanation: { en: 'x', de: 'x' } })).toEqual(['explanation has no cs text'])
    expect(check({ ...phrase, explanation: 'x' })).toEqual(['explanation must be an object with a text per UI language (en, cs, de)'])
    const idle = 'the noun has an explanation, but no variant with the remark meaning or set-phrase:<preposition>'
    expect(check({ ...noun, explanation })).toEqual([idle])
    expect(check({ ...noun, explanation, cells: [{ id: 'ins-pl', acceptedForms: [{ value: 'nohama', remarks: ['dual'] }] }] })).toEqual([idle])
  })

  it('refuses a noun variant with any other remark, with an empty list of them, with dual twice, or whose remarks are not a list of codes', () => {
    const datSg = (remarks: unknown) => ({ ...noun, cells: [{ id: 'dat-sg', acceptedForms: [{ value: 'dítěti', remarks }] }] })
    expect(check(datSg(['non-final']))).toEqual([
      'cell dat-sg has a variant with the remark non-final, which this quiz type does not keep (it keeps dual, meaning, bookish, colloquial, expressive, archaic, less-commonly-used, set-phrase:<preposition>)',
    ])
    // A set phrase with no preposition is right in none of the sentences: the joins drop it.
    for (const remark of ['set-phrase', 'spoken']) {
      expect(check(datSg(['dual', remark])), remark).toEqual([
        `cell dat-sg has a variant with the remark ${remark}, which this quiz type does not keep (it keeps dual, meaning, bookish, colloquial, expressive, archaic, less-commonly-used, set-phrase:<preposition>)`,
      ])
    }
    expect(check(datSg([]))).toEqual(['cell dat-sg has a variant with an empty list of remarks'])
    expect(check(datSg(['dual', 'dual']))).toEqual(['cell dat-sg has a variant with the remark dual twice'])
    expect(check(datSg('dual'))).toEqual(['cell dat-sg has a variant whose remarks are not a list of codes'])
    expect(check(datSg([7]))).toEqual(['cell dat-sg has a variant whose remarks are not a list of codes'])
  })

  it('refuses a verb without a verb, with a subject or a preposition that is not text, or with the vocative or no case', () => {
    expect(check({ ...verb, verb: '' })).toEqual(['missing verb'])
    expect(check({ ...verb, subject: '' })).toEqual(['subject must be text'])
    expect(check({ ...verb, preposition: '' })).toEqual(['preposition must be text'])
    expect(check({ ...verb, case: 'voc' })).toEqual(['case must be one of nom, gen, dat, acc, loc, ins, found "voc"'])
    expect(check({ ...verb, case: undefined })).toEqual(['case must be one of nom, gen, dat, acc, loc, ins, found undefined'])
  })

  it('refuses a verb whose forms lack a person or are not text', () => {
    const { '2pl': _missing, ...five } = forms
    expect(check({ ...verb, forms: five })).toEqual(['forms has no text for 2pl'])
    expect(check({ ...verb, forms: { ...forms, '1sg': ' ' } })).toEqual(['forms has no text for 1sg'])
    expect(check({ ...verb, forms: [] })).toEqual(['forms must be an object with a form per person (1sg, 2sg, 3sg, 1pl, 2pl, 3pl)'])
  })

  it('keeps a noun, an adjective, a verb and a verb with a preposition apart by key', () => {
    const keyOf = adjectiveNounContract.keyOf
    expect(keyOf({ kind: 'adjective', adjective: 'hodný', nouns: ['pes'] })).toBe('adjective:hodný')
    const keys = [
      keyOf({ ...noun, kind: 'noun', prompt: 'jít' } as never),
      keyOf({ kind: 'adjective', adjective: 'jít', nouns: ['pes'] }),
      keyOf({ ...verb, kind: 'verb', verb: 'jít', preposition: undefined } as never),
      keyOf({ ...verb, kind: 'verb', verb: 'jít', preposition: 'do' } as never),
      keyOf({ ...verb, kind: 'verb', verb: 'jít', preposition: 'za' } as never),
    ]
    expect(new Set(keys).size).toBe(5)
    expect(keyOf({ ...verb, kind: 'verb', verb: 'jít', preposition: 'do' } as never)).toBe(keyOf({ ...verb, kind: 'verb', verb: 'jít', preposition: 'do', case: 'dat' } as never))
  })
})
