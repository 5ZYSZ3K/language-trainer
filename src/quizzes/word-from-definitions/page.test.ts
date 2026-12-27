import { describe, expect, it } from 'vitest'
import type { PartOfSpeech } from '../word/word-facts'
import { czechWordRules } from '../word/word-rules.cs'
import type { DefinedWord } from './items'
import { DefinitionsPage } from './page'
import { hlava, kout, maminka } from './test-support'

/** A page over `items`, started, on the first word the filter lets through. */
function pageOf(items: readonly DefinedWord[], ...ticked: PartOfSpeech[]) {
  const page = new DefinitionsPage({
    items,
    settings: { get: () => (ticked.length > 0 ? { partsOfSpeech: ticked } : undefined), set: () => {} },
    record: () => {},
    random: () => 0,
    rules: czechWordRules,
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
    expect(page.applyFilter(new Set(['verb']))).toBe(false)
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
