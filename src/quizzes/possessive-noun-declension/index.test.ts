import { describe, expect, it } from 'vitest'
import { UI_LANGUAGES } from '../../i18n'
import { SOURCES } from '../../sources'
import { uiTexts } from '../../ui'
import { QUIZ_TYPES } from '../index'
import { nounCaseLabelKey } from '../noun-declension/cells'
import { nounDeclension } from '../noun-declension/index'
import { PREPOSITION_RULES } from '../sentence/prepositions'
import { caseLabelKey, formText, remarkLabelKey } from '../sentence/sentence-texts'
import { POSSESSIVE_REMARKS, POSSESSIVE_TABLES, possessiveNounContract, possessiveNounDeclension } from './index'

const providedPools = () => SOURCES.flatMap((source) => source.provides.filter(({ quizType }) => quizType === possessiveNounDeclension.id))

describe('possessiveNounDeclension', () => {
  it('has the permanent id possessive-noun-declension, which names its data file and its scores', () => {
    expect(possessiveNounDeclension.id).toBe('possessive-noun-declension')
  })

  it('is a registered quiz type, with its own contract', () => {
    expect(QUIZ_TYPES).toContain(possessiveNounDeclension)
    expect(possessiveNounDeclension.contract).toBe(possessiveNounContract)
  })

  it('counts pronoun forms, noun forms and sentences, in that order', () => {
    expect(possessiveNounDeclension.meters).toEqual([
      { id: 'pronouns', label: 'meter.pronouns' },
      { id: 'nouns', label: 'meter.nouns' },
      { id: 'sentences', label: 'meter.sentences' },
    ])
  })

  it('has a possessive pronoun table for the language of every pool a source provides', () => {
    expect(providedPools().length).toBeGreaterThan(0)
    for (const { language } of providedPools()) expect(POSSESSIVE_TABLES[language], language).toBeDefined()
  })

  it('has a preposition rule for the language of every pool a source provides', () => {
    expect(providedPools().length).toBeGreaterThan(0)
    for (const { language } of providedPools()) expect(PREPOSITION_RULES[language], language).toBeDefined()
  })

  it('is provided for Czech by the site’s own rules, which are unverified, by hand: no adapter makes it', () => {
    const [source, ...others] = SOURCES.filter((candidate) => candidate.provides.some(({ quizType }) => quizType === possessiveNounDeclension.id))
    expect(others).toEqual([])
    expect(source).toMatchObject({ id: 'language-trainer', trust: 'unverified' })
    expect(source!.provides.find(({ quizType }) => quizType === possessiveNounDeclension.id)).toEqual({
      language: 'cs',
      quizType: 'possessive-noun-declension',
      delivery: { kind: 'joined' },
      manual: true,
      credits: expect.anything(),
    })
  })
})

describe('the texts of possessiveNounDeclension', () => {
  const texts = possessiveNounDeclension.texts

  it('names the quiz in the menu, and its pronoun field, in every UI language', () => {
    expect(texts.en.name).toBe('Possessives with nouns')
    expect(texts.cs.name).toBe('Přivlastňovací zájmena s podstatnými jmény')
    expect(texts.de.name).toBe('Possessivpronomen mit Substantiven')
    expect(texts.en['field.pronoun']).toBe('The possessive pronoun')
    expect(texts.cs['field.pronoun']).toBe('Přivlastňovací zájmeno')
    expect(texts.de['field.pronoun']).toBe('Das Possessivpronomen')
  })

  it('labels the chip of each remark as personal pronouns does: less common', () => {
    expect(POSSESSIVE_REMARKS.map((code) => texts.en[remarkLabelKey(code)])).toEqual(['less common'])
    expect(POSSESSIVE_REMARKS.map((code) => texts.cs[remarkLabelKey(code)])).toEqual(['méně časté'])
  })

  it('names every case it offers as the noun quiz does, numbered the way Czech does, and has no vocative', () => {
    for (const language of UI_LANGUAGES) {
      for (const id of ['nom', 'gen', 'dat', 'acc', 'loc', 'ins'] as const) {
        expect(texts[language][caseLabelKey(id)], `${language} ${id}`).toBe(nounDeclension.texts[language][nounCaseLabelKey(id)])
      }
      expect(texts[language]['case.voc'], language).toBeUndefined()
    }
  })

  it('words the case and number of a sentence, e.g. 3. dative, singular, from the two labels', () => {
    expect(formText((key) => texts.en[key]!, 'dat', 'sg')).toBe('3. dative, singular')
    expect(formText((key) => texts.cs[key]!, 'ins', 'pl')).toBe('7. pád – instrumentál, množné číslo')
    expect(formText((key) => texts.de[key]!, 'dat', 'sg')).toBe('3. Dativ, Singular')
  })

  it('words each chip of a noun, the label of the ⓘ and the Close of its dialog as the noun quiz does, in each UI language', () => {
    for (const language of UI_LANGUAGES) {
      const chips = (['dual', 'meaning', 'set-phrase', 'bookish', 'colloquial', 'expressive', 'archaic', 'less-commonly-used'] as const).map(
        (code) => `remark.${code}` as const,
      )
      for (const key of [...chips, 'explanation.open', 'explanation.close'] as const) {
        expect(texts[language][key], `${language} ${key}`).toBe(nounDeclension.texts[language][key])
      }
    }
  })

  it('does not reuse a key of the shared type-in texts, which its area is filled in together with', () => {
    for (const language of UI_LANGUAGES) {
      const shared = Object.keys(uiTexts[language])
      expect(Object.keys(texts[language]).filter((key) => shared.includes(key)), language).toEqual([])
    }
  })
})
