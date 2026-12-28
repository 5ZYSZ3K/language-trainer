import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../../i18n'
import { uiTexts } from '../../ui'
import { QUIZ_TYPES } from '../index'
import { wordFromSentences, wordFromSentencesContract } from './index'

describe('wordFromSentences', () => {
  it('has the permanent id word-from-sentences, which names its scores', () => {
    expect(wordFromSentences.id).toBe('word-from-sentences')
  })

  it('is a registered quiz type, after those there were, with its own contract', () => {
    expect(QUIZ_TYPES.indexOf(wordFromSentences)).toBe(8)
    expect(wordFromSentences.contract).toBe(wordFromSentencesContract)
  })

  it('has one meter, the words correct', () => {
    expect(wordFromSentences.meters).toEqual([{ id: 'words', label: 'meter.words' }])
    expect(UI_LANGUAGES.map((language) => wordFromSentences.texts[language]['meter.words'])).toEqual(['Words correct', 'Správná slova', 'Richtige Wörter'])
  })
})

describe('the texts of wordFromSentences', () => {
  const texts = wordFromSentences.texts

  it('title the page without naming a learned language, in every UI language', () => {
    expect(UI_LANGUAGES.map((language) => texts[language].title)).toEqual(['Word trainer: sentences', 'Trénink slov: věty', 'Wörter üben: Sätze'])
  })

  it('name the quiz in the menu in every UI language', () => {
    expect(UI_LANGUAGES.map((language) => texts[language].name)).toEqual(['Words from sentences', 'Slova podle vět', 'Wörter aus Sätzen'])
  })

  it('say of each near answer, in every UI language, what is close about the word typed', () => {
    for (const language of UI_LANGUAGES) {
      const replies = (['synonym', 'aspect-partner', 'missing-particle', 'missing-separable-prefix', 'other-form'] as const).map((kind) => texts[language][`near.${kind}`])
      expect(new Set(replies).size, language).toBe(5)
      for (const reply of replies) expect(reply, language).toContain('{word}')
    }
  })

  it('say in the info of the German quiz alone that the article is optional and that a verb may have two blanks', () => {
    const notes = wordFromSentences.introNotes?.('de') ?? []
    expect(notes).toEqual(['intro.article-optional', 'intro.two-blanks'])
    expect(['cs', 'qq'].map((language) => wordFromSentences.introNotes?.(language))).toEqual([[], []])
    for (const language of UI_LANGUAGES) for (const note of notes) expect(texts[language][note], `${language} ${note}`).toBeTruthy()
  })

  it('do not reuse a key of the shared type-in texts, which the area is filled in together with', () => {
    for (const language of UI_LANGUAGES) {
      const shared = Object.keys(uiTexts[language])
      expect(Object.keys(texts[language]).filter((key) => shared.includes(key)), language).toEqual([])
    }
  })
})
