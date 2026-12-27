import { describe, expect, it } from 'vitest'
import { withReferences } from './references'

/** `text` with only the references of `numbers`, each as the number given there. */
const shown = (text: string, numbers: Record<number, number> = {}) => withReferences(text, (position) => numbers[position])

describe('withReferences', () => {
  it('writes each reference as its new number, however long either is', () => {
    expect(shown('innerhalb eines unter [2] beschriebenen Gebäudes, wie [10]', { 2: 12, 10: 1 })).toBe('innerhalb eines unter [12] beschriebenen Gebäudes, wie [1]')
  })

  it('leaves a text without references as it is, its spaces and other brackets too', () => {
    for (const text of ['místo  v rohu ( místnosti )', 'Laut [ʃ], Jahr (1990)', ' a , b ']) expect(shown(text)).toBe(text)
  })

  it.each([
    ['eines unter [2] beschriebenen Gebäudes', 'eines unter beschriebenen Gebäudes'],
    ['in Folge von [2]', 'in Folge von'],
    ['eine Varietät von [2], fachlich bedingt', 'eine Varietät von, fachlich bedingt'],
    ['[1] als einzelnes Individuum', 'als einzelnes Individuum'],
    ['[1]; etwas, das man überlegt hat', 'etwas, das man überlegt hat'],
    ['laufen (im Sinne von [1]) und mehr', 'laufen (im Sinne von) und mehr'],
    ['ein Tier ([1]) im Wald', 'ein Tier im Wald'],
    ['([1]) ein Tier', 'ein Tier'],
    ['Hilfsverb:\n[3] zur Futurbildung', 'Hilfsverb:\nzur Futurbildung'],
    ['[1]', ''],
  ])('removes a reference to a meaning that is not there, and tidies the spaces: %s', (text, tidied) => {
    expect(shown(text)).toBe(tidied)
  })

  it('removes some of several references together with the word or comma that joined them', () => {
    const text = 'alles von [1], [2] und [3] zusammen'
    expect(shown(text, { 1: 1, 2: 2 })).toBe('alles von [1], [2] zusammen')
    expect(shown(text, { 3: 1 })).toBe('alles von [1] zusammen')
    expect(shown(text, { 1: 1, 3: 2 })).toBe('alles von [1] und [2] zusammen')
    expect(shown(text)).toBe('alles von zusammen')
  })
})
