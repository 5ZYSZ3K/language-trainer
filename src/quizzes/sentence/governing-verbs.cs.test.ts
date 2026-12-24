import { describe, expect, it } from 'vitest'
import type { Category } from './categories'
import type { GoverningVerb } from './governing-verbs'
import { czechGoverningVerbs } from './governing-verbs.cs'
import type { GoverningCase } from './sentence-items'

/** A verb as #32 lists it: the verb, then its preposition if it has one. */
const nameOf = ({ verb, preposition }: { verb: string; preposition?: string }) => (preposition === undefined ? verb : `${verb} ${preposition}`)

/** What #32 decided for each verb: its case, and the categories it fits, `undefined` for a verb that fits every noun. */
const DECIDED: Readonly<Record<string, readonly [GoverningCase, readonly Category[] | undefined]>> = {
  být: ['nom', undefined],

  'bát se': ['gen', undefined],
  'všimnout si': ['gen', undefined],
  'žít bez': ['gen', undefined],
  'ptát se': ['gen', ['person', 'group']],
  'účastnit se': ['gen', ['event']],
  'jít do': ['gen', ['building', 'area']],
  'bydlet u': ['gen', ['person', 'building', 'area', 'site', 'water']],
  'jít z': ['gen', ['building', 'area', 'site', 'event']],
  'vrátit se z': ['gen', ['building', 'area', 'site', 'event']],
  'vrátit se od': ['gen', ['person', 'water']],

  pomáhat: ['dat', ['person', 'animal', 'group']],
  věřit: ['dat', ['person', 'group']],
  děkovat: ['dat', ['person', 'group']],
  telefonovat: ['dat', ['person', 'group']],
  rozumět: ['dat', ['person', 'animal', 'language', 'field', 'term', 'work', 'idea']],
  'smát se': ['dat', undefined],
  'plakat kvůli': ['dat', undefined],
  'bojovat proti': ['dat', ['person', 'animal', 'group', 'trouble']],
  'jít k': ['dat', ['person', 'animal', 'plant', 'thing', 'vehicle', 'building', 'area', 'site', 'water']],
  'přijít k': ['dat', ['person', 'animal', 'plant', 'thing', 'vehicle', 'building', 'area', 'site', 'water']],
  'divit se': ['dat', undefined],

  vidět: ['acc', ['person', 'animal', 'group', 'plant', 'body-part', 'thing', 'vehicle', 'clothing', 'food', 'drink', 'substance', 'building', 'area', 'site', 'water', 'event', 'work', 'phenomenon']],
  'dívat se na': ['acc', ['person', 'animal', 'group', 'plant', 'body-part', 'thing', 'vehicle', 'clothing', 'food', 'drink', 'substance', 'building', 'area', 'site', 'water', 'event', 'work', 'phenomenon']],
  mít: ['acc', undefined],
  hledat: ['acc', undefined],
  potřebovat: ['acc', undefined],
  znát: ['acc', undefined],
  milovat: ['acc', undefined],
  'myslet na': ['acc', undefined],
  'zajímat se o': ['acc', undefined],
  navštěvovat: ['acc', ['person', 'group', 'building', 'area', 'site']],
  'jít přes': ['acc', ['area', 'site', 'water']],
  jíst: ['acc', ['food']],
  pít: ['acc', ['drink']],
  studovat: ['acc', ['field', 'language']],
  poslouchat: ['acc', ['person', 'animal', 'group', 'sound']],

  'mluvit o': ['loc', undefined],
  'vědět o': ['loc', undefined],
  'slyšet o': ['loc', undefined],
  'číst o': ['loc', undefined],
  'trvat na': ['loc', ['idea', 'event', 'work', 'time', 'measure']],
  'pracovat na': ['loc', ['site', 'work']],
  'bydlet v': ['loc', ['building', 'area']],
  'pracovat v': ['loc', ['building', 'area']],

  hýbat: ['ins', ['thing', 'body-part', 'vehicle']],
  pohybovat: ['ins', ['thing', 'body-part', 'vehicle']],
  'mluvit s': ['ins', ['person', 'group']],
  'souhlasit s': ['ins', ['person', 'group', 'idea']],
  'stát před': ['ins', ['person', 'animal', 'plant', 'thing', 'vehicle', 'building', 'area', 'site', 'water']],
  'zvítězit nad': ['ins', ['person', 'animal', 'group', 'trouble']],
  'ležet pod': ['ins', ['thing', 'vehicle', 'plant']],
  'zabývat se': ['ins', undefined],
  'počítat s': ['ins', undefined],
  jet: ['ins', ['vehicle']],
}

/** An entry without the categories it fits, which the table above pins. */
const withoutCategories = ({ categories: _, ...entry }: GoverningVerb) => entry

describe('the Czech governing verbs', () => {
  it('are the 55 verbs of #32, each in its case and fitting exactly the categories the owner gave it, or every noun', () => {
    expect(czechGoverningVerbs).toHaveLength(55)
    expect(Object.fromEntries(czechGoverningVerbs.map((entry) => [nameOf(entry), [entry.case, entry.categories]]))).toEqual(DECIDED)
  })

  it('never put time with bydlet v or pracovat v: with a day, v takes the accusative (pracuji v pondělí)', () => {
    const inLocative = czechGoverningVerbs.filter((entry) => entry.preposition === 'v' && entry.case === 'loc')
    expect(inLocative.map(nameOf)).toEqual(['bydlet v', 'pracovat v'])
    expect(inLocative.filter(({ categories }) => categories === undefined || categories.includes('time')).map(nameOf)).toEqual([])
  })

  it('have each verb, or verb with its preposition, once', () => {
    const keys = czechGoverningVerbs.map(nameOf)
    expect(keys.filter((key, i) => keys.indexOf(key) !== i)).toEqual([])
  })

  it('have the syllabic prepositions před, nad, pod, bez, od and přes, each verb in the one case the owner judged it takes with it', () => {
    const withSyllabic = czechGoverningVerbs.filter(({ preposition }) => preposition !== undefined && ['před', 'nad', 'pod', 'bez', 'od', 'přes'].includes(preposition))
    expect(withSyllabic.map(withoutCategories)).toEqual([
      { verb: 'žít', preposition: 'bez', case: 'gen' },
      { verb: 'vrátit se', preposition: 'od', case: 'gen' },
      { verb: 'jít', preposition: 'přes', case: 'acc' },
      { verb: 'stát', preposition: 'před', case: 'ins' },
      { verb: 'zvítězit', preposition: 'nad', case: 'ins' },
      { verb: 'ležet', preposition: 'pod', case: 'ins' },
    ])
  })

  it('have the non-syllabic prepositions v, s, k and z, each verb in the one case the owner judged it takes with it', () => {
    const withNonSyllabic = czechGoverningVerbs.filter(({ preposition }) => preposition !== undefined && ['v', 's', 'k', 'z'].includes(preposition))
    expect(withNonSyllabic.map(withoutCategories)).toEqual([
      { verb: 'jít', preposition: 'z', case: 'gen' },
      { verb: 'vrátit se', preposition: 'z', case: 'gen' },
      { verb: 'jít', preposition: 'k', case: 'dat' },
      { verb: 'přijít', preposition: 'k', case: 'dat' },
      { verb: 'bydlet', preposition: 'v', case: 'loc' },
      { verb: 'pracovat', preposition: 'v', case: 'loc' },
      { verb: 'mluvit', preposition: 's', case: 'ins' },
      { verb: 'souhlasit', preposition: 's', case: 'ins' },
      { verb: 'počítat', preposition: 's', case: 'ins' },
    ])
  })

  it('frame the nominative as to je / to jsou: být after to, which alone takes only the nominative, showing je, not jest', () => {
    expect(czechGoverningVerbs.filter((entry) => entry.case === 'nom')).toEqual([{ verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } }])
  })
})
