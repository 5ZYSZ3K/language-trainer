import { describe, expect, it } from 'vitest'
import type { PartOfSpeech, WordFacts } from './word-facts'
import { WordRoundPage } from './word-page'
import { czechWordRules } from './word-rules.cs'

// The round without its DOM: the shared mount draws what this model says and hands it every key press and click.

const word = (prompt: string, partsOfSpeech: PartOfSpeech[] = ['noun'], facts: Partial<WordFacts> = {}): WordFacts => ({
  prompt,
  sourceUrl: `https://cs.wiktionary.org/wiki/${prompt}`,
  partsOfSpeech,
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  ...facts,
})
const maminka = word('maminka', ['noun'], { forms: ['maminky'], synonyms: ['matka'] })
const kout = word('kout', ['noun', 'verb'])
const malý = word('malý', ['adjective'])

/** A page over `items`, started; `random` is 0 unless given, so each draw takes the first word it may. */
function pageOf(items: readonly WordFacts[], saved?: unknown, random = () => 0) {
  const records: [string, boolean][] = []
  let settings = saved
  const page = new WordRoundPage({
    items,
    settings: { get: () => settings, set: (value) => (settings = value) },
    record: (meterId, correct) => void records.push([meterId, correct]),
    random,
    rules: czechWordRules,
  })
  page.start()
  return { page, records, saved: () => settings }
}

describe('a round', () => {
  it('starts open, and does not hand out the answer', () => {
    const { page } = pageOf([maminka])
    expect(page).toMatchObject({ state: 'open', complete: false, answer: undefined, near: undefined })
  })

  it('is right with the word, by the matching rules, and then shows it', () => {
    const { page, records } = pageOf([maminka])
    page.check(' Maminka ')
    expect(page).toMatchObject({ state: 'correct', complete: true, answer: maminka })
    expect(records).toEqual([['words', true]])
  })

  it.each([['anything else', 'pes'], ['an empty field', '']])('is over at once with %s, which is wrong, and then shows the word', (_what, typed) => {
    const { page, records } = pageOf([maminka])
    page.check(typed)
    expect(page).toMatchObject({ state: 'wrong', complete: true, answer: maminka })
    expect(records).toEqual([['words', false]])
  })

  it('has one try: a check after it changes nothing', () => {
    const { page, records } = pageOf([maminka])
    page.check('pes')
    page.check('maminka')
    expect(page.state).toBe('wrong')
    expect(records).toHaveLength(1)
  })

  it('stays open after a near answer, not scored, as many times as needed', () => {
    const { page, records } = pageOf([maminka])
    page.check('matka')
    expect(page).toMatchObject({ state: 'open', near: { kind: 'synonym', typed: 'matka' }, answer: undefined })
    page.check(' maminky ')
    expect(page).toMatchObject({ state: 'open', near: { kind: 'other-form', typed: 'maminky' }, answer: undefined })
    page.check('matka')
    expect(records).toEqual([])
    page.check('maminka')
    expect(page).toMatchObject({ state: 'correct', near: undefined })
    expect(records).toEqual([['words', true]])
  })

  it('may still be lost after a near answer', () => {
    const { page, records } = pageOf([maminka])
    page.check('matka')
    page.check('pes')
    expect(page).toMatchObject({ state: 'wrong', near: undefined })
    expect(records).toEqual([['words', false]])
  })

  it('takes the word as right even if it is something near as well', () => {
    const { page } = pageOf([word('ráno', ['noun'], { forms: ['Ráno'], synonyms: ['RÁNO'] })])
    page.check('ráno')
    expect(page.state).toBe('correct')
  })

  it('is the quiz’s to say what is right: a form it takes is not a near answer', () => {
    class AnyForm extends WordRoundPage<WordFacts> {
      protected override rightAnswers({ prompt, forms }: WordFacts): readonly string[] {
        return [prompt, ...forms]
      }
    }
    const page = new AnyForm({ items: [maminka], settings: { get: () => undefined, set: () => {} }, record: () => {}, random: () => 0, rules: czechWordRules })
    page.start()
    page.check('maminky')
    expect(page.state).toBe('correct')
  })
})

describe('the next word', () => {
  it('is never the same twice in a row, skipped or checked, and a skipped one is not scored', () => {
    const { page, records } = pageOf([maminka, malý])
    page.start()
    page.check('malý')
    expect(page.answer).toBe(malý)
    page.start()
    expect(page).toMatchObject({ state: 'open', near: undefined, answer: undefined })
    page.check('')
    expect(page.answer).toBe(maminka)
    expect(records).toEqual([['words', true], ['words', false]])
  })

  it('is the same one if there is no other', () => {
    const { page } = pageOf([maminka])
    page.start()
    page.check('maminka')
    expect(page.state).toBe('correct')
  })
})

describe('the filter', () => {
  const nouns = new Set<PartOfSpeech>(['noun'])
  const verbs = new Set<PartOfSpeech>(['verb'])

  it('is read from the settings, and only words with a ticked part of speech are drawn', () => {
    const { page } = pageOf([maminka, malý, kout], { partsOfSpeech: ['verb'] })
    expect([...page.filter]).toEqual(['verb'])
    page.check('')
    expect(page.answer).toBe(kout)
  })

  it('is saved when it changes', () => {
    const { page, saved } = pageOf([maminka, kout])
    page.applyFilter(verbs)
    expect(saved()).toEqual({ partsOfSpeech: ['verb'] })
  })

  it('draws another word if the change leaves out the one on the page', () => {
    const { page, records } = pageOf([maminka, kout])
    expect(page.applyFilter(verbs)).toBe(true)
    page.check('kout')
    expect(page.state).toBe('correct')
    expect(records).toHaveLength(1)
  })

  it('keeps the round if the word on the page stays in', () => {
    const { page } = pageOf([kout, maminka])
    page.check('')
    expect(page.applyFilter(nouns)).toBe(false)
    expect(page).toMatchObject({ state: 'wrong', answer: kout })
  })

  it('leaves nothing to ask when nothing is ticked: nothing to check, and the choice is remembered', () => {
    const { page, records, saved } = pageOf([maminka, kout])
    expect(page.applyFilter(new Set())).toBe(true)
    expect(page).toMatchObject({ asking: false, complete: true, state: 'open', answer: undefined })
    page.check('maminka')
    page.start()
    expect(records).toEqual([])
    expect(page.asking).toBe(false)
    expect(saved()).toEqual({ partsOfSpeech: [] })
  })

  it('asks again once something is ticked, and not the word from before', () => {
    const { page } = pageOf([maminka, kout])
    page.applyFilter(new Set())
    expect(page.applyFilter(nouns)).toBe(true)
    page.check('kout')
    expect(page).toMatchObject({ asking: true, state: 'correct' })
  })

  it('leaves nothing to ask when no word has a ticked part of speech', () => {
    expect(pageOf([maminka], { partsOfSpeech: ['adverb'] }).page.asking).toBe(false)
  })
})
