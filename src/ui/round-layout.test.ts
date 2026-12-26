import { describe, expect, it } from 'vitest'
import { roundLayout } from './round-layout'

/** What the layout has, top to bottom: the ids of its parts and the text keys of its buttons and lines. */
const partsOf = (html: string) => [...html.matchAll(/(?:id|data-i18n)="([^"]*)"/g)].map((match) => match[1])

describe('the layout of a round', () => {
  it('has the round, the letter tiles, then the buttons: Skip before Check, and the next one after them', () => {
    expect(partsOf(roundLayout({ round: '<p id="prompt"></p>', checkKey: 'check' }))).toEqual([
      'exercise',
      'prompt',
      'chars',
      'actions',
      'skip',
      'skip',
      'check',
      'check',
      'next',
      'next',
    ])
  })

  it('names the check button as the quiz asks', () => {
    expect(partsOf(roundLayout({ round: '', checkKey: 'checkAll' }))).toContain('checkAll')
  })

  it('with filters, has Filters first in the row, and the line for a round they leave nothing to ask', () => {
    const parts = partsOf(roundLayout({ round: '<p id="prompt"></p>', checkKey: 'check', filters: true }))
    expect(parts.slice(1, 8)).toEqual(['prompt', 'nothing', 'nothing', 'chars', 'actions', 'filters', 'filters.open'])
  })

  it('has the line to go to a word last, below the buttons, where the quiz has it', () => {
    expect(partsOf(roundLayout({ round: '', checkKey: 'checkAll', goTo: true })).at(-1)).toBe('go-to')
  })
})
