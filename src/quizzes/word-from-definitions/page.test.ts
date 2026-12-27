import { describe, expect, it } from 'vitest'
import type { PartOfSpeech } from '../word/word-facts'
import type { WordRules } from '../word/word-rules'
import { czechWordRules } from '../word/word-rules.cs'
import { germanWordRules } from '../word/word-rules.de'
import type { DefinedWord } from './items'
import { DefinitionsPage } from './page'
import { bau, freuen, haus, hlava, keks, kout, maminka } from './test-support'

/** A page over `items`, started, on the first word the filter lets through. */
const pageOf = (items: readonly DefinedWord[], ...ticked: PartOfSpeech[]) => pageBy(czechWordRules, items, ticked)
const germanPageOf = (items: readonly DefinedWord[], ...ticked: PartOfSpeech[]) => pageBy(germanWordRules, items, ticked)

function pageBy(rules: WordRules, items: readonly DefinedWord[], ticked: readonly PartOfSpeech[]) {
  const page = new DefinitionsPage({
    items,
    settings: { get: () => (ticked.length > 0 ? { partsOfSpeech: ticked } : undefined), set: () => {} },
    record: () => {},
    random: () => 0,
    rules,
  })
  page.start()
  return page
}

/** The meanings on the page, by their text. */
const textsOf = (page: DefinitionsPage) => page.meanings.map(({ text }) => text)

describe('the clue', () => {
  it('is the word’s meanings in their order, the censored parts blanked and the notes left out', () => {
    const page = pageOf([kout])
    expect(textsOf(page)).toEqual(['místo, kde se stýkají dvě stěny', 'tvarovat žhavý kov ___', 'odlehlá krajina'])
    expect(page.meaningCount).toBe(3)
    expect(page.meanings.every(({ note }) => note === undefined)).toBe(true)
  })

  it('says of a meaning that it is out of use, before the check too', () => {
    expect(pageOf([kout]).meanings.map(({ outOfUse }) => outOfUse)).toEqual([undefined, undefined, ['archaic']])
  })

  it('is only the meanings of the ticked parts of speech: with only nouns ticked, kout is the corner and not the forging', () => {
    expect(textsOf(pageOf([kout], 'noun'))).toEqual(['místo, kde se stýkají dvě stěny', 'odlehlá krajina'])
    expect(textsOf(pageOf([kout], 'verb', 'adverb'))).toEqual(['tvarovat žhavý kov ___'])
  })

  it('follows a filter change that keeps the word, in the same round', () => {
    const page = pageOf([kout, maminka])
    expect(page.applySettings({ ...page.settings, filter: new Set(['verb']) })).toBe(false)
    expect(textsOf(page)).toEqual(['tvarovat žhavý kov ___'])
    page.check('kout')
    expect(page.state).toBe('correct')
  })

  it('is the first five of more meanings, and all of them after "Show all"', () => {
    const page = pageOf([hlava])
    expect(textsOf(page)).toEqual(['část těla', 'přední konec', 'vedoucí osoba', 'rozum', 'část knihy'])
    expect(page).toMatchObject({ meaningCount: 7, hasMore: true, expanded: false })
    page.toggleAll()
    expect(page.meanings).toHaveLength(7)
    expect(page.expanded).toBe(true)
    page.toggleAll()
    expect(page.meanings).toHaveLength(5)
  })

  it('has no "Show all" for five meanings or fewer', () => {
    expect(pageOf([kout]).hasMore).toBe(false)
    expect(pageOf([{ ...hlava, meanings: hlava.meanings.slice(0, 5) }]).hasMore).toBe(false)
  })

  it('starts each round with the first five', () => {
    const page = pageOf([hlava])
    page.toggleAll()
    page.start()
    expect(page.expanded).toBe(false)
  })

  it('is empty when the filter leaves nothing to ask', () => {
    expect(pageOf([kout], 'adverb')).toMatchObject({ asking: false, meanings: [], meaningCount: 0, hasMore: false })
  })
})

describe('the check', () => {
  it('fills in the blanks and adds the notes, right or wrong, and leaves the meanings where they are', () => {
    for (const typed of ['kout', 'x', '']) {
      const page = pageOf([kout])
      page.check(typed)
      expect(page.meanings, typed).toEqual([
        { text: 'místo, kde se stýkají dvě stěny' },
        { note: '(kout + akuzativ)', text: 'tvarovat žhavý kov kováním' },
        { text: 'odlehlá krajina', outOfUse: ['archaic'] },
      ])
      expect(page.hasMore).toBe(false)
    }
  })

  it('leaves the blanks after a near answer', () => {
    const page = pageOf([kout])
    page.check('koutu')
    expect(textsOf(page)).toContain('tvarovat žhavý kov ___')
  })

  it('keeps the sixth meaning behind "Show all"', () => {
    const page = pageOf([hlava])
    page.check('hlava')
    expect(page.meanings).toHaveLength(5)
    expect(page).toMatchObject({ meaningCount: 7, hasMore: true, expanded: false })
  })

  it('puts the meanings of the parts of speech not ticked behind "Show all"', () => {
    const page = pageOf([kout], 'noun')
    expect(page.hasMore).toBe(false)
    page.check('kout')
    expect(textsOf(page)).toEqual(['místo, kde se stýkají dvě stěny', 'odlehlá krajina'])
    expect(page).toMatchObject({ meaningCount: 3, hasMore: true })
    page.toggleAll()
    expect(textsOf(page)).toEqual(['místo, kde se stýkají dvě stěny', 'tvarovat žhavý kov kováním', 'odlehlá krajina'])
  })
})

describe('the references between meanings', () => {
  it('have the numbers of the list on the page, and one to a meaning not in it is removed', () => {
    expect(textsOf(germanPageOf([bau], 'noun'))).toEqual([
      'Ergebnis von, ein ___ wie [2]',
      'Teil des unter [1] beschriebenen ___',
      'Höhle eines Tiers',
      'Gegenstück zu [6]',
      'Haft in der Kaserne',
    ])
  })

  it('to a meaning behind "Show all" keep the number it has there', () => {
    const page = germanPageOf([bau])
    expect(textsOf(page)).toContain('Gegenstück zu [7]')
    page.toggleAll()
    expect(textsOf(page)).toContain('Gegenstück zu [7]')
    expect(textsOf(page)).toContain('Art, wie [2] gemacht ist')
  })

  it('follow the list after the check, which has the meanings of every part of speech behind "Show all"', () => {
    const page = germanPageOf([bau], 'noun')
    page.check('Bau')
    // [1] would be read as the first meaning on the page, not as the verb's behind "Show all".
    expect(textsOf(page).slice(0, 4)).toEqual(['Ergebnis von, ein Bau wie [2]', 'Teil des unter [1] beschriebenen Baus', 'Höhle eines Tiers', 'Gegenstück zu [7]'])
    page.toggleAll()
    expect(textsOf(page)).toEqual(bau.meanings.map(({ text }) => text))
  })
})

describe('a reflexive verb whose pronoun stands before it', () => {
  const checked = (typed: string, word = freuen, ...ticked: PartOfSpeech[]) => {
    const page = germanPageOf([word], ...ticked)
    page.check(typed)
    return page.near?.kind ?? page.state
  }

  it('is right with its pronoun and without it', () => {
    expect(['freuen', 'sich freuen', ' Sich  Freuen'].map((typed) => checked(typed))).toEqual(['correct', 'correct', 'correct'])
    expect(['mich freuen', 'freuen sich', 'sich'].map((typed) => checked(typed))).toEqual(['wrong', 'wrong', 'wrong'])
    expect(checked('freut')).toBe('other-form')
  })

  it('is right with its pronoun if only a meaning that is not ticked is reflexive', () => {
    const both: DefinedWord = { ...freuen, partsOfSpeech: ['noun', 'verb'], meanings: [{ partOfSpeech: 'noun', text: 'das Lachen' }, ...freuen.meanings] }
    expect(checked('sich freuen', both, 'noun')).toBe('correct')
  })

  it('is wrong with the pronoun, with no reply, if no meaning is reflexive', () => {
    expect(checked('sich freuen', { ...freuen, meanings: freuen.meanings.slice(2) })).toBe('wrong')
  })

  it('has its reflexive meanings marked only after the check, since the mark says that it is a verb', () => {
    const page = germanPageOf([freuen])
    expect(page.meanings.map(({ reflexive }) => reflexive)).toEqual([undefined, undefined, undefined])
    page.check('freuen')
    expect(page.meanings.map(({ reflexive }) => reflexive)).toEqual([{ kind: 'only', mark: 'sich' }, { kind: 'optional', mark: '(sich)' }, undefined])
  })
})

describe('a German noun', () => {
  it('is typed with its definite article, and shown with it', () => {
    const page = germanPageOf([haus])
    page.check('Haus')
    expect(page).toMatchObject({ state: 'open', near: { kind: 'missing-definite-article', typed: 'Haus' }, answerLine: undefined })
    page.check('das Haus')
    expect(page).toMatchObject({ state: 'correct', answerLine: { text: 'das Haus' } })
  })

  it('has its meanings marked with their definite articles only after the check, and only if its entries have different genders', () => {
    const page = germanPageOf([keks])
    expect(page.meanings.map(({ definiteArticle }) => definiteArticle)).toEqual([undefined, undefined])
    page.check('ein Keks')
    expect(page.meanings.map(({ definiteArticle }) => definiteArticle)).toEqual([undefined, undefined])
    page.check('die Keks')
    expect(page.meanings.map(({ definiteArticle }) => definiteArticle)).toEqual(['der (auch das)', 'der'])

    const single = germanPageOf([haus])
    single.check('')
    expect(single.meanings).toEqual([{ text: 'ein Gebäude zum Wohnen' }])
  })
})
