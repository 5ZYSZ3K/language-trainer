import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../../i18n'
import { uiTexts } from '../../ui'
import { translationContract, translationFromPolish } from './index'

describe('translation from Polish', () => {
  it('has the permanent id translation-from-polish, which names its data file and its scores', () => {
    expect(translationFromPolish.id).toBe('translation-from-polish')
  })

  it('uses the translation contract', () => {
    expect(translationFromPolish.contract).toBe(translationContract)
  })

  it('counts words', () => {
    expect(translationFromPolish.meters).toEqual([{ id: 'words', label: 'meter.words' }])
  })
})

describe('the texts of translation from Polish', () => {
  const texts = translationFromPolish.texts

  it('names the quiz in the selector in both UI languages', () => {
    expect(texts.en.name).toBe('Words from Polish')
    expect(texts.cs.name).toBe('Slovíčka z polštiny')
  })

  it('does not reuse a key of the shared type-in texts, which its area is filled in together with', () => {
    for (const language of UI_LANGUAGES) {
      const shared = Object.keys(uiTexts[language])
      expect(Object.keys(texts[language]).filter((key) => shared.includes(key)), language).toEqual([])
    }
  })
})
