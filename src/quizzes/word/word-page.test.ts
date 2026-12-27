import { describe, expect, it } from 'vitest'
import type { QuizWord } from './commonness'
import type { PartOfSpeech } from './word-facts'
import { WordRoundPage } from './word-page'
import { czechWordRules } from './word-rules.cs'

// The round without its DOM: the shared mount draws what this model says and hands it every key press and click.

const word = (prompt: string, partsOfSpeech: PartOfSpeech[] = ['noun'], facts: Partial<QuizWord> = {}): QuizWord => ({
  prompt,
  sourceUrl: `https://cs.wiktionary.org/wiki/${prompt}`,
  partsOfSpeech,
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  commonness: 0,
  ...facts,
})
const maminka = word('maminka', ['noun'], { forms: ['maminky'], synonyms: ['matka'] })
const kout = word('kout', ['noun', 'verb'])
const malý = word('malý', ['adjective'])

/** A page over `items`, started; `random` is 0 unless given, so each draw takes the first word it may. */
function pageOf(items: readonly QuizWord[], saved?: unknown, random = () => 0) {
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
    class AnyForm extends WordRoundPage<QuizWord> {
      protected override rightAnswers({ prompt, forms }: QuizWord): readonly string[] {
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

describe('the draw', () => {
  /** 1001 nouns, evenly spread from the most common to the rarest, named by their place, and as many verbs. */
  const places = Array.from({ length: 1001 }, (_, i) => i / 1000)
  const nouns = places.map((commonness) => word(`n${commonness}`, ['noun'], { commonness }))
  const verbs = places.map((commonness) => word(`v${commonness}`, ['verb'], { commonness }))

  /** The words of 10,000 first rounds, which `random` spreads evenly over all it may give. */
  function drawnBy(lean: number, items: readonly QuizWord[] = nouns, partsOfSpeech: PartOfSpeech[] = ['noun', 'verb']): QuizWord[] {
    let round = 0
    return Array.from({ length: 10_000 }, () => {
      const first = pageOf(items, { partsOfSpeech, lean }, () => (round++ + 0.5) / 10_000).page
      first.check('')
      return first.answer!
    })
  }
  /** Which part of the rounds, in percent, has a word that `is` finds. */
  const percent = (rounds: readonly QuizWord[], is: (word: QuizWord) => boolean) => (rounds.filter(is).length / rounds.length) * 100

  it('gives every word the same chance in the middle', () => {
    const rounds = drawnBy(0, nouns.slice(0, 100))
    for (const { prompt } of nouns.slice(0, 100)) expect(rounds.filter((drawn) => drawn.prompt === prompt)).toHaveLength(100)
  })

  // Half the words come from the most common share, and the rarest tenth gets this part of the rounds (the table of #80).
  it.each([
    [2, 28, 3.5],
    [4, 17, 0.9],
    [6, 11, 0.2],
    [8, 9, 0.04],
  ])('at %i gives half the rounds to the most common %i in 100 words and %d in 100 rounds to the rarest tenth, and the mirror image below 0', (lean, share, rarest) => {
    const digits = rarest < 0.1 ? 2 : 1
    const common = drawnBy(lean)
    expect(Math.abs(percent(common, ({ commonness }) => commonness <= share / 100) - 50)).toBeLessThan(2)
    expect(percent(common, ({ commonness }) => commonness > 0.9)).toBeCloseTo(rarest, digits)
    const rare = drawnBy(-lean)
    expect(Math.abs(percent(rare, ({ commonness }) => commonness >= 1 - share / 100) - 50)).toBeLessThan(2)
    expect(percent(rare, ({ commonness }) => commonness < 0.1)).toBeCloseTo(rarest, digits)
  })

  it('leaves each part of speech its share of the rounds, whatever the lean', () => {
    const few = verbs.filter((_, i) => i % 4 === 0)
    for (const lean of [-8, 0, 8]) expect(Math.abs(percent(drawnBy(lean, [...nouns, ...few]), ({ partsOfSpeech }) => partsOfSpeech.includes('verb')) - 20)).toBeLessThan(1)
  })

  it('leans among the words that the filter lets through, and draws no other', () => {
    const rounds = drawnBy(4, [...nouns, ...verbs], ['verb'])
    expect(percent(rounds, ({ partsOfSpeech }) => partsOfSpeech.includes('verb'))).toBe(100)
    expect(Math.abs(percent(rounds, ({ commonness }) => commonness <= 0.17) - 50)).toBeLessThan(2)
  })

  it('still never gives the same word twice in a row, unless there is no other', () => {
    const [common, rare] = [word('být', ['verb']), word('žold', ['noun'], { commonness: 1 })]
    const { page } = pageOf([common, rare], { lean: 8 })
    const answers = [1, 2, 3].map(() => {
      page.check('')
      const { prompt } = page.answer!
      page.start()
      return prompt
    })
    expect(answers).toEqual(['být', 'žold', 'být'])
  })
})

describe('the filter', () => {
  const nouns = new Set<PartOfSpeech>(['noun'])
  const verbs = new Set<PartOfSpeech>(['verb'])

  it('is read from the settings, and only words with a ticked part of speech are drawn', () => {
    const { page } = pageOf([maminka, malý, kout], { partsOfSpeech: ['verb'] })
    expect([...page.settings.filter]).toEqual(['verb'])
    page.check('')
    expect(page.answer).toBe(kout)
  })

  it('is saved when it changes', () => {
    const { page, saved } = pageOf([maminka, kout])
    page.applySettings({ ...page.settings, filter: verbs })
    expect(saved()).toEqual({ partsOfSpeech: ['verb'], lean: 0 })
  })

  it('draws another word if the change leaves out the one on the page', () => {
    const { page, records } = pageOf([maminka, kout])
    expect(page.applySettings({ ...page.settings, filter: verbs })).toBe(true)
    page.check('kout')
    expect(page.state).toBe('correct')
    expect(records).toHaveLength(1)
  })

  it('keeps the round if the word on the page stays in', () => {
    const { page } = pageOf([kout, maminka])
    page.check('')
    expect(page.applySettings({ ...page.settings, filter: nouns })).toBe(false)
    expect(page).toMatchObject({ state: 'wrong', answer: kout })
  })

  it('leaves nothing to ask when nothing is ticked: nothing to check, and the choice is remembered', () => {
    const { page, records, saved } = pageOf([maminka, kout])
    expect(page.applySettings({ ...page.settings, filter: new Set() })).toBe(true)
    expect(page).toMatchObject({ asking: false, complete: true, state: 'open', answer: undefined })
    page.check('maminka')
    page.start()
    expect(records).toEqual([])
    expect(page.asking).toBe(false)
    expect(saved()).toEqual({ partsOfSpeech: [], lean: 0 })
  })

  it('asks again once something is ticked, and not the word from before', () => {
    const { page } = pageOf([maminka, kout])
    page.applySettings({ ...page.settings, filter: new Set() })
    expect(page.applySettings({ ...page.settings, filter: nouns })).toBe(true)
    page.check('kout')
    expect(page).toMatchObject({ asking: true, state: 'correct' })
  })

  it('leaves nothing to ask when no word has a ticked part of speech', () => {
    expect(pageOf([maminka], { partsOfSpeech: ['adverb'] }).page.asking).toBe(false)
  })
})

describe('the lean', () => {
  const být = word('být', ['verb'])
  const žold = word('žold', ['noun'], { commonness: 1 })
  const both = new Set<PartOfSpeech>(['noun', 'verb'])

  it('is in the middle at first, and is read from the settings', () => {
    expect(pageOf([být]).page.settings.lean).toBe(0)
    expect(pageOf([být], { partsOfSpeech: ['verb'], lean: -3 }).page.settings.lean).toBe(-3)
  })

  it('keeps the word on the page when it alone changes, is saved, and applies from the next word', () => {
    const { page, saved } = pageOf([maminka, být, žold], undefined, () => 0.4)
    page.check('')
    const { answer } = page
    expect(page.applySettings({ filter: both, lean: -8 })).toBe(false)
    expect(page).toMatchObject({ answer, state: 'wrong', settings: { lean: -8 } })
    expect(saved()).toEqual({ partsOfSpeech: ['noun', 'verb'], lean: -8 })
    // Of two equally likely words, 0.4 gives the first, maminka.
    page.start()
    page.check('')
    expect(page.answer).toBe(žold)
  })

  it('applies at once to the word that a changed filter draws', () => {
    const { page } = pageOf([být, maminka, žold], undefined, () => 0.4)
    expect(page.answer).toBeUndefined()
    page.applySettings({ ...page.settings, filter: new Set(['verb']) })
    expect(page.applySettings({ filter: new Set(['noun']), lean: -8 })).toBe(true)
    page.check('')
    expect(page.answer).toBe(žold)
  })

  it('stays as it is when only the filter changes', () => {
    const { page, saved } = pageOf([být, žold], { partsOfSpeech: ['noun', 'verb'], lean: 5 })
    page.applySettings({ ...page.settings, filter: new Set(['noun']) })
    expect(saved()).toEqual({ partsOfSpeech: ['noun'], lean: 5 })
  })
})
