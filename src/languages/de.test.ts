import { describe, expect, it } from 'vitest'
import { isCorrect } from '../core/matching'
import { applyShortcut } from '../core/shortcuts'
import { de } from './de'
import { LANGUAGES } from './index'

const typed = (text: string) => applyShortcut(text, text.length, de.shortcuts).value

describe('German', () => {
  it('is the language de, written with the html lang de, and can be learned', () => {
    expect(de.id).toBe('de')
    expect(de.htmlLang).toBe('de')
    expect(LANGUAGES).toContain(de)
  })

  it('offers the special characters of the letter tiles, in display order', () => {
    expect(de.specialChars.join('')).toBe('äöüß')
  })

  it("turns ' after a, o, u or s into the letter of its own, a capital into a capital", () => {
    expect(["a'", "o'", "u'", "s'"].map(typed)).toEqual(['ä', 'ö', 'ü', 'ß'])
    expect(["A'", "O'", "U'"].map(typed)).toEqual(['Ä', 'Ö', 'Ü'])
  })

  it("turns S' into the one capital ẞ, never SS, which would be wrong for a word with ß", () => {
    expect(typed("S'")).toBe('ẞ')
    expect(isCorrect(typed("GROS'"), ['groß'])).toBe(true)
    expect(isCorrect('GROSS', ['groß'])).toBe(false)
  })

  it('does not turn other pairs into letters', () => {
    expect(["e'", "t'", 'a^', 'u@'].map(typed)).toEqual(["e'", "t'", 'a^', 'u@'])
  })

  it('names itself in every UI language and lists its one shortcut in each', () => {
    expect(de.texts.en).toEqual({ name: 'German', shortcutHelp: ["' after a, o, u or s gives ä, ö, ü or ß"] })
    expect(de.texts.cs).toEqual({ name: 'němčina', shortcutHelp: ["' po a, o, u nebo s dá ä, ö, ü nebo ß"] })
    expect(de.texts.de).toEqual({ name: 'Deutsch', shortcutHelp: ["' nach a, o, u oder s ergibt ä, ö, ü oder ß"] })
  })
})
