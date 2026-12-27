import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../../i18n'
import { uiTexts } from '../../ui'
import { QUIZ_TYPES } from '../index'
import { OUT_OF_USE } from '../word/out-of-use'
import { wordFromDefinitions, wordFromDefinitionsContract } from './index'
import { REFLEXIVE } from './items'

describe('wordFromDefinitions', () => {
  it('has the permanent id word-from-definitions, which names its data file and its scores', () => {
    expect(wordFromDefinitions.id).toBe('word-from-definitions')
  })

  it('is a registered quiz type, after those there were, with its own contract', () => {
    expect(QUIZ_TYPES.indexOf(wordFromDefinitions)).toBe(7)
    expect(wordFromDefinitions.contract).toBe(wordFromDefinitionsContract)
  })

  it('has one meter, the words correct', () => {
    expect(wordFromDefinitions.meters).toEqual([{ id: 'words', label: 'meter.words' }])
    expect(UI_LANGUAGES.map((language) => wordFromDefinitions.texts[language]['meter.words'])).toEqual(['Words correct', 'Správná slova'])
  })
})

describe('the texts of wordFromDefinitions', () => {
  const texts = wordFromDefinitions.texts

  it('title the page without naming a learned language, in both UI languages', () => {
    expect(UI_LANGUAGES.map((language) => texts[language].title)).toEqual(['Word trainer: definitions', 'Trénink slov: definice'])
  })

  it('name the quiz in the menu in both UI languages', () => {
    expect(UI_LANGUAGES.map((language) => texts[language].name)).toEqual(['Words from definitions', 'Slova podle definic'])
  })

  it('say of each near answer, in both UI languages, what is close about the word typed', () => {
    for (const language of UI_LANGUAGES) {
      const replies = (['synonym', 'aspect-partner', 'missing-particle', 'missing-definite-article', 'other-form'] as const).map((kind) => texts[language][`near.${kind}`])
      expect(new Set(replies).size, language).toBe(5)
      for (const reply of replies) expect(reply, language).toContain('{word}')
    }
  })

  it('have a mark for each way a meaning can be out of use, all different, in both UI languages', () => {
    for (const language of UI_LANGUAGES) {
      expect(new Set(OUT_OF_USE.map((kind) => texts[language][`out-of-use.${kind}`])).size, language).toBe(OUT_OF_USE.length)
    }
    expect(texts.en['out-of-use.archaic']).toBe('archaic')
  })

  it('say of each mark of a reflexive meaning what it stands for, in both UI languages', () => {
    expect(UI_LANGUAGES.map((language) => REFLEXIVE.map((kind) => texts[language][`reflexive.${kind}`]))).toEqual([
      ['only reflexive', 'reflexive or not'],
      ['jen zvratné', 'zvratné i nezvratné'],
    ])
  })

  it('say in the info of the German quiz alone, in both UI languages, that a noun is typed with its definite article', () => {
    expect(['de', 'cs', 'qq'].map((language) => wordFromDefinitions.introNotes?.(language))).toEqual([['intro.definite-article'], [], []])
    expect(UI_LANGUAGES.map((language) => texts[language]['intro.definite-article'])).toEqual([
      'Type a noun with its definite article.',
      'Podstatné jméno pište s jeho určitým členem.',
    ])
  })

  it('say of a noun that it has no singular, in both UI languages', () => {
    expect(UI_LANGUAGES.map((language) => texts[language]['noun.no-singular'])).toEqual(['plural only', 'jen množné číslo'])
  })

  it('do not reuse a key of the shared type-in texts, which the area is filled in together with', () => {
    for (const language of UI_LANGUAGES) {
      const shared = Object.keys(uiTexts[language])
      expect(Object.keys(texts[language]).filter((key) => shared.includes(key)), language).toEqual([])
    }
  })
})
