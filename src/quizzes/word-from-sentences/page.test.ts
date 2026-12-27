import { describe, expect, it } from 'vitest'
import type { PartOfSpeech } from '../word/word-facts'
import { czechWordRules } from '../word/word-rules.cs'
import type { SentenceWord } from './items'
import { SentencesPage } from './page'
import { bátSe, koupit, vůz } from './test-support'

/** A page over `items`, started on the first one, with its first three sentences unless `random` says otherwise. */
function pageOf(items: readonly SentenceWord[], random = () => 0) {
  const records: boolean[] = []
  const page = new SentencesPage({ items, settings: { get: () => undefined, set: () => {} }, record: (_meter, correct) => void records.push(correct), random, rules: czechWordRules })
  page.start()
  return { page, records }
}
/** The sentences on the page as one reads them, a filled-in blank in brackets. */
const shown = (page: SentencesPage) => page.sentences.map(({ pieces }) => pieces.map(({ text, isAnswer }) => (isAnswer ? `[${text}]` : text)).join(''))
/** What the page makes of `typed` in a round on `word` with its first three sentences. */
const check = (word: SentenceWord, typed: string) => {
  const { page } = pageOf([word])
  page.check(typed)
  return page.near?.kind ?? page.state
}

describe('the clue', () => {
  it('is three of the word’s sentences with every form of it blanked, each with its author', () => {
    const { page } = pageOf([vůz])
    expect(shown(page)).toEqual(['[___] stojí před domem.', 'Vedle [___] stojí další [___].', 'Přijel svým novým [___].'])
    expect(page.sentences.map(({ author }) => author)).toEqual(['autor1', 'autor2', 'autor3'])
  })

  it('is drawn at random each round, never a sentence twice', () => {
    const random = [0.99, 0, 0.99, 0.5, 0.99, 0]
    const { page } = pageOf([vůz], () => random.shift() ?? 0)
    // One number is for the word, then one for each sentence.
    expect(shown(page)).toEqual(['[___] stojí před domem.', 'Do [___] nastoupili lidé.', 'Přijel svým novým [___].'])
    for (let round = 0; round < 50; round++) {
      const { page: other } = pageOf([vůz], Math.random)
      expect(new Set(shown(other)).size).toBe(3)
    }
  })

  it('leaves a reflexive verb’s particle in view', () => {
    expect(shown(pageOf([bátSe]).page)).toEqual(['Pes se [___] hromu.', 'Vždycky jsem se [___] tmy.', 'Nemusíš se vůbec [___].'])
  })

  it('stays the same while the round goes on: read again, after a near answer, and after a filter change that keeps the word', () => {
    const { page } = pageOf([vůz, koupit], Math.random)
    page.applySettings({ ...page.settings, filter: new Set<PartOfSpeech>(['noun']) })
    const before = shown(page)
    page.check('auto')
    page.applySettings({ ...page.settings, filter: new Set<PartOfSpeech>(['noun', 'verb']) })
    expect(shown(page)).toEqual(before)
  })

  it('is new when the filter draws another word, and empty when it leaves none', () => {
    const { page } = pageOf([vůz, koupit])
    page.applySettings({ ...page.settings, filter: new Set<PartOfSpeech>(['verb']) })
    expect(shown(page)[0]).toBe('Chci si [___] kolo.')
    page.applySettings({ ...page.settings, filter: new Set() })
    expect(page.sentences).toEqual([])
  })

  it('has neither the word nor the id of a sentence before the check', () => {
    const { page } = pageOf([vůz])
    expect(page.sentences.every(({ id }) => id === undefined)).toBe(true)
    expect(JSON.stringify(page.sentences)).not.toMatch(/v[ůo]z/i)
  })
})

describe('a right answer', () => {
  it('is the dictionary form, or any form that fills a blank on the page', () => {
    for (const typed of ['vůz', 'Vozu', 'vozy', ' vozem ']) expect(check(vůz, typed), typed).toBe('correct')
  })

  it('is not a form that only another of the word’s sentences has', () => {
    expect(check(vůz, 'voze')).toBe('other-form')
    expect(check(vůz, 'vozů')).toBe('other-form')
  })

  it('is a reflexive verb with or without its particle', () => {
    for (const typed of ['bát', 'bát se', 'bál', 'bál se', 'bojí', 'bojí se']) expect(check(bátSe, typed), typed).toBe('correct')
    expect(check(bátSe, 'bál si')).toBe('wrong')
  })
})

describe('a near answer', () => {
  it('is another form of the word, a reflexive verb’s with or without its particle', () => {
    expect(check(bátSe, 'bála')).toBe('other-form')
    expect(check(bátSe, 'bojím se')).toBe('other-form')
  })

  it('is a synonym, in any of its forms', () => {
    for (const typed of ['auto', 'auta', 'autem', 'vozidlo']) expect(check(vůz, typed), typed).toBe('synonym')
    for (const typed of ['obávat se', 'obávat', 'obávám', 'obávám se']) expect(check(bátSe, typed), typed).toBe('synonym')
  })

  it('is the aspect partner, in any of its forms', () => {
    for (const typed of ['kupovat', 'kupuji', 'Kupoval']) expect(check(koupit, typed), typed).toBe('aspect-partner')
  })

  it('is not one of a synonym whose forms are not known', () => {
    expect(check(vůz, 'vozidla')).toBe('wrong')
  })

  it('is not scored, and the learner tries again', () => {
    const { page, records } = pageOf([vůz])
    page.check('auta')
    page.check('voze')
    expect(records).toEqual([])
    expect(shown(page)[0]).toBe('[___] stojí před domem.')
    page.check('vozu')
    expect(records).toEqual([true])
  })

  it('is said of the word itself first, where a form is a synonym’s too', () => {
    expect(check({ ...vůz, synonymAndPartnerForms: { auto: ['voze'] } }, 'voze')).toBe('other-form')
  })
})

describe('the check', () => {
  it.each([['a right answer', 'vozu', 'correct'], ['a wrong one', 'kolo', 'wrong'], ['an empty field', '', 'wrong']])(
    'shows the answer after %s, and the same sentences in full, with the word marked and their ids',
    (_what, typed, state) => {
      const { page } = pageOf([vůz])
      page.check(typed)
      expect(page.state).toBe(state)
      expect(page.answer?.prompt).toBe('vůz')
      expect(shown(page)).toEqual(['[Vůz] stojí před domem.', 'Vedle [vozu] stojí další [vozy].', 'Přijel svým novým [vozem].'])
      expect(page.sentences.map(({ id }) => id)).toEqual([101, 102, 103])
    },
  )
})
