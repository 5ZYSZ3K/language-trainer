import { describe, expect, it } from 'vitest'
import { czechGoverningVerbs } from './governing-verbs.cs'

describe('the Czech governing verbs', () => {
  it('have each verb, or verb with its preposition, once', () => {
    const keys = czechGoverningVerbs.map(({ verb, preposition }) => `${verb} ${preposition ?? ''}`)
    expect(keys.filter((key, i) => keys.indexOf(key) !== i)).toEqual([])
  })

  it('have the syllabic prepositions před, nad, pod, bez, od and přes, each verb in the one case the owner judged it takes with it', () => {
    const withSyllabic = czechGoverningVerbs.filter(({ preposition }) => preposition !== undefined && ['před', 'nad', 'pod', 'bez', 'od', 'přes'].includes(preposition))
    expect(withSyllabic).toEqual([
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
    expect(withNonSyllabic).toEqual([
      { verb: 'jít', preposition: 'z', case: 'gen' },
      { verb: 'vrátit se', preposition: 'z', case: 'gen' },
      { verb: 'jít', preposition: 'k', case: 'dat' },
      { verb: 'přijít', preposition: 'k', case: 'dat' },
      { verb: 'bydlet', preposition: 'v', case: 'loc' },
      { verb: 'pracovat', preposition: 'v', case: 'loc' },
      { verb: 'mluvit', preposition: 's', case: 'ins' },
      { verb: 'souhlasit', preposition: 's', case: 'ins' },
    ])
  })

  it('frame the nominative as to je / to jsou: být after to, which alone takes only the nominative, showing je, not jest', () => {
    expect(czechGoverningVerbs.filter((entry) => entry.case === 'nom')).toEqual([{ verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } }])
  })
})
