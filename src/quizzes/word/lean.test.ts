import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../../i18n'
import { leanLine, shareOfHalfTheWords } from './lean'
import { wordTexts } from './texts'

describe('the share of the words that half the rounds take', () => {
  // The table of #80, in whole percent. It has 11 for 11.5.
  it.each([[0, 50], [2, 28], [4, 17], [6, 11], [8, 9]])('is, at a lean of %i, %i in 100, of the rarest words below 0', (lean, percent) => {
    expect(Math.abs(shareOfHalfTheWords(lean) * 100 - percent)).toBeLessThan(0.52)
    expect(shareOfHalfTheWords(-lean)).toBe(shareOfHalfTheWords(lean))
  })
})

describe('the line under the slider', () => {
  const line = (lean: number, language: (typeof UI_LANGUAGES)[number] = 'en') => leanLine(lean, (key) => wordTexts[language][key])

  it('says what the lean means', () => {
    expect([0, 4, -4, 8].map((lean) => line(lean))).toEqual([
      'All words come up equally often',
      'Half the words come from the most common 17%',
      'Half the words come from the rarest 17%',
      'Half the words come from the most common 9%',
    ])
  })

  it('has the share, and another wording on each side, in every UI language', () => {
    for (const language of UI_LANGUAGES) {
      expect([line(4, language), line(-4, language)], language).toEqual([expect.stringContaining('17'), expect.stringContaining('17')])
      expect(new Set([-4, 0, 4].map((lean) => line(lean, language))).size, language).toBe(3)
    }
  })
})
