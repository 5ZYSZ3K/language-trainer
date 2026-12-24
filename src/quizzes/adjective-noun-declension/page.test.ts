import { describe, expect, it } from 'vitest'
import type { CaseId } from '../noun-declension/cells'
import { allCells, cellsOfCase } from '../noun-declension/filter'
import { ADJECTIVE_DECLENSION_GENERATORS } from './generators'
import type { AdjectiveItem, AdjectiveNounItem, GoverningVerbItem, SentenceNounItem } from './items'
import { SentencePage } from './page'
import { PREPOSITION_RULES } from './prepositions'
import { adjectiveFor, advokát, bydletV, být, dívatSeNa, dobrý, dřevěný, dveře, mluvitS, noha, otherVerbs, pomáhat, ruka, zdraví, žítBez } from './test-support'

// The page without its DOM: mount.ts draws what this model says and hands it every key press and click.

const czech = ADJECTIVE_DECLENSION_GENERATORS.cs!
const dítě: SentenceNounItem = {
  kind: 'noun',
  prompt: 'dítě',
  gender: 's.',
  pluralGender: 'ž.',
  categories: ['person'],
  cells: [{ id: 'nom-pl', acceptedForms: [{ value: 'děti' }] }],
}
const malý = adjectiveFor('malý', dítě, noha, ruka)

/**
 * A page over `items` with `saved` settings. `random` is 0 unless given, so every draw takes the first choice there is:
 * the first noun (other than the one before), the first adjective that fits it (`dobrý` names advokát and zdraví), the
 * first case with a ticked form, singular if it is ticked and the noun has it, the first verb of the case, the 1st
 * person.
 */
function pageOf(items: readonly AdjectiveNounItem[], saved?: unknown, random = () => 0) {
  const records: [string, boolean][] = []
  let settings = saved
  const page = new SentencePage({
    items,
    generator: czech,
    prepositionRule: PREPOSITION_RULES.cs!,
    settings: { get: () => settings, set: (value) => (settings = value) },
    record: (meterId, correct) => void records.push([meterId, correct]),
    random,
  })
  page.start()
  return { page, records, saved: () => settings }
}
/** What the page saves for a filter with both forms of each of `caseIds` ticked, and nothing else. */
const saved = (...caseIds: CaseId[]) => ({ cells: caseIds.flatMap(cellsOfCase) })
const dative = saved('dat')

describe('a sentence', () => {
  it('shows the adjective and the noun in their base forms, the case and the number, and the verb form, capitalised', () => {
    const { page } = pageOf([advokát, dobrý,pomáhat], dative)
    expect(page.sentence).toEqual({ adjective: 'dobrý', noun: 'advokát', caseId: 'dat', number: 'sg', lead: 'Pomáhám', end: '.' })
  })

  it('puts the preposition after the verb form, reflexive particle included', () => {
    const { page } = pageOf([advokát, dobrý,dívatSeNa], saved('acc'))
    expect(page.sentence?.lead).toBe('Dívám se na')
  })

  it('puts a non-syllabic preposition in the form the adjective needs, whatever the noun: Mluvím se strašným, s dobrým zdravím', () => {
    const leadOf = (adjective: string, noun: SentenceNounItem, verb: GoverningVerbItem) =>
      pageOf([noun, adjectiveFor(adjective, noun), verb], saved(verb.case)).page.sentence?.lead
    expect(leadOf('strašný', advokát, mluvitS)).toBe('Mluvím se')
    // zdravím alone would take se: the adjective after the preposition decides, not the noun.
    expect(leadOf('dobrý', zdraví, mluvitS)).toBe('Mluvím s')
    expect(leadOf('kvalitní', advokát, mluvitS)).toBe('Mluvím s')
    expect(leadOf('starý', advokát, bydletV)).toBe('Bydlím ve')
    // v druhém 960 | ve druhém 2,439 in SYN2020: both forms are right.
    expect(leadOf('druhý', advokát, bydletV)).toBe('Bydlím v(e)')
  })

  it('puts a syllabic preposition in its form without e before an adjective, which is never in the table: Žiji bez ___ ___. for starý', () => {
    const { page } = pageOf([advokát, adjectiveFor('starý', advokát), žítBez], saved('gen'))
    expect(page.sentence?.lead).toBe('Žiji bez')
  })

  it('in the nominative, puts to before být, which agrees with the noun: To je dobrý advokát, To jsou malé děti', () => {
    expect(pageOf([advokát, dobrý,být], saved('nom')).page.sentence?.lead).toBe('To je')
    const { page } = pageOf([dítě, malý, být], saved('nom'))
    expect(page.sentence).toMatchObject({ number: 'pl', lead: 'To jsou' })
    // děti agree in the feminine plural: malé, not malá.
    page.enter(0, 'malá')
    expect(page.fields[0]).toEqual({ state: 'wrong', acceptedForms: ['malé'] })
  })

  it('takes its adjective from the dataset’s adjective items: one that fits the noun, by one of its categories or by its name', () => {
    const hodný: AdjectiveItem = { kind: 'adjective', adjective: 'hodný', categories: ['animal', 'person'] }
    // dřevěný comes first in the dataset, but names only dveře; hodný fits a person.
    const { page } = pageOf([advokát, dveře, dřevěný, hodný, pomáhat], dative)
    expect(page.sentence).toMatchObject({ adjective: 'hodný', noun: 'advokát' })
    page.checkAll(['', ''])
    expect(page.fields[0]).toEqual({ state: 'wrong', acceptedForms: ['hodnému'] })
    // The next noun is dveře, which no category of hodný fits: the adjective that names it.
    page.start()
    expect(page.sentence).toMatchObject({ adjective: 'dřevěný', noun: 'dveře', number: 'pl' })
  })

  it('in the vocative, has no verb and ends with an exclamation mark', () => {
    const { page } = pageOf([advokát, dobrý,pomáhat], saved('voc'))
    expect(page.sentence).toMatchObject({ caseId: 'voc', lead: '', end: '!' })
  })

  it('has two open fields, the adjective and the noun, whose accepted forms come from the generator and the noun’s cell', () => {
    const { page } = pageOf([advokát, dobrý,pomáhat], dative)
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'open'])
    page.checkAll(['', ''])
    expect(page.fields).toEqual([
      { state: 'wrong', acceptedForms: ['dobrému'] },
      { state: 'wrong', acceptedForms: ['advokátovi'] },
    ])
  })
})

describe('a noun with a dual form and a plain one: noha, nohama / nohami in the instrumental plural', () => {
  // Mluvím s___ ___. with malý and noha in the instrumental plural: the dual pairs are malýma nohama and malými nohami,
  // never a mix.
  const nohaPage = () => pageOf([noha, malý, mluvitS], { cells: ['ins-pl'] })

  it('after a right adjective, takes only the noun form that pairs with it: malými ✓, then nohama ✗, with the answer line nohami', () => {
    const { page, records } = nohaPage()
    page.enter(0, 'malými')
    page.enter(1, 'nohama')
    expect(page.fields).toEqual([
      { state: 'correct', acceptedForms: ['malýma', 'malými'] },
      { state: 'wrong', acceptedForms: ['nohami'] },
    ])
    expect(page.answerLines).toEqual([[], [{ kind: 'form', value: 'nohami' }]])
    expect(records).toEqual([
      ['adjectives', true],
      ['nouns', false],
      ['sentences', false],
    ])
  })

  it('after a right noun checked first, takes only the adjective form that pairs with it: nohama ✓, then malými ✗, with malýma, its chip and an ⓘ', () => {
    const { page } = nohaPage()
    expect(page.enter(1, 'nohama')).toBe(0)
    page.enter(0, 'malými')
    expect(page.fields).toEqual([
      { state: 'wrong', acceptedForms: ['malýma'] },
      { state: 'correct', acceptedForms: ['nohama', 'nohami'] },
    ])
    expect(page.answerLines).toEqual([
      [
        { kind: 'form', value: 'malýma' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', value: 'malýma' },
      ],
      [],
    ])
  })

  it('after a wrong adjective, which decides nothing, takes either noun form: malých ✗, with malýma / malými, then nohama ✓ or nohami ✓', () => {
    for (const nohy of ['nohama', 'nohami']) {
      const { page, records } = nohaPage()
      page.enter(0, 'malých')
      expect(page.answerLines[0], nohy).toEqual([
        { kind: 'form', value: 'malýma' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', value: 'malýma' },
        { kind: 'form', value: 'malými' },
      ])
      expect(page.fields[1], nohy).toEqual({ state: 'open', acceptedForms: ['nohama', 'nohami'] })
      page.enter(1, nohy)
      expect(page.fields[1]?.state, nohy).toBe('correct')
      // The noun was checked second: it decides nothing, and the adjective's answer line stays as it was.
      expect(page.answerLines[0], nohy).toHaveLength(4)
      expect(records, nohy).toEqual([
        ['adjectives', false],
        ['nouns', true],
        ['sentences', false],
      ])
    }
  })

  it('with Check all, checks the fields in their order: malýma nohami gives the adjective ✓, then the noun ✗, with nohama', () => {
    const { page, records } = nohaPage()
    page.checkAll(['malýma', 'nohami'])
    expect(page.fields).toEqual([
      { state: 'correct', acceptedForms: ['malýma', 'malými'] },
      { state: 'wrong', acceptedForms: ['nohama'] },
    ])
    expect(page.answerLines).toEqual([
      [],
      [
        { kind: 'form', value: 'nohama' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', value: 'nohama' },
      ],
    ])
    expect(records).toEqual([
      ['adjectives', true],
      ['nouns', false],
      ['sentences', false],
    ])
  })

  it('puts the preposition in the form the dual form needs, first of the noun’s variants, and keeps it whatever is checked', () => {
    const { page } = nohaPage()
    expect(page.sentence?.lead).toBe('Mluvím s')
    page.enter(1, 'nohami')
    expect(page.sentence?.lead).toBe('Mluvím s')
    const zvláštní = adjectiveFor('zvláštní', noha)
    const strange = pageOf([noha, zvláštní, mluvitS], { cells: ['ins-pl'] }).page
    strange.checkAll(['', ''])
    expect(strange.fields[0]?.acceptedForms).toEqual(['zvláštníma', 'zvláštními'])
    expect(strange.sentence?.lead).toBe('Mluvím se')
  })

  it('pairs nothing where the adjective has one form for both: malých goes with noh and with nohou, the dual form with its chip and ⓘ', () => {
    const { page } = pageOf([noha, malý, žítBez], { cells: ['gen-pl'] })
    expect(page.sentence?.lead).toBe('Žiji bez')
    page.enter(0, 'malých')
    expect(page.fields[1]).toEqual({ state: 'open', acceptedForms: ['noh', 'nohou'] })
    page.enter(1, 'nohy')
    expect(page.answerLines).toEqual([
      [],
      [
        { kind: 'form', value: 'noh' },
        { kind: 'form', value: 'nohou' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', value: 'nohou' },
      ],
    ])
    for (const nohy of ['noh', 'nohou']) {
      const other = pageOf([noha, malý, žítBez], { cells: ['gen-pl'] }).page
      other.checkAll(['malých', nohy])
      const states = other.fields.map((field) => field.state)
      expect(states, nohy).toEqual(['correct', 'correct'])
    }
    // Nor does the noun pair anything: malých is the adjective's only form, and has no chip.
    const wrong = pageOf([noha, malý, žítBez], { cells: ['gen-pl'] }).page
    wrong.checkAll(['malé', 'nohou'])
    expect(wrong.answerLines[0]).toEqual([{ kind: 'form', value: 'malých' }])
  })
})

describe('a noun with only a dual form in the instrumental plural: ruka, rukama', () => {
  it('takes only the dual pair, malýma rukama, both forms with their chips and an ⓘ', () => {
    const { page } = pageOf([ruka, malý, mluvitS], { cells: ['ins-pl'] })
    page.checkAll(['malými', 'rukami'])
    expect(page.fields).toEqual([
      { state: 'wrong', acceptedForms: ['malýma'] },
      { state: 'wrong', acceptedForms: ['rukama'] },
    ])
    expect(page.answerLines).toEqual(
      ['malýma', 'rukama'].map((value) => [
        { kind: 'form', value },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', value },
      ]),
    )
  })
})

describe('Enter', () => {
  it('checks the field it is in and moves to the next open one; once both are checked, it starts the next sentence', () => {
    const { page } = pageOf([advokát, zdraví, dobrý, pomáhat], dative)
    expect(page.sentence?.noun).toBe('advokát')
    expect(page.enter(0, 'dobrému')).toBe(1)
    expect(page.fields[0]?.state).toBe('correct')
    expect(page.complete).toBe(false)

    expect(page.enter(1, 'advokátu')).toBeUndefined()
    expect(page.fields[1]).toEqual({ state: 'wrong', acceptedForms: ['advokátovi'] })
    expect(page.complete).toBe(true)

    expect(page.enter(1, 'advokátu')).toBe(0)
    expect(page.sentence?.noun).toBe('zdraví')
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'open'])
  })

  it('in an empty field checks nothing and moves on to the next open field, or stays when there is none', () => {
    const { page, records } = pageOf([advokát, dobrý,pomáhat], dative)
    expect(page.enter(0, '  ')).toBe(1)
    expect(page.fields[0]?.state).toBe('open')
    page.enter(0, 'dobrému')
    expect(page.enter(1, '')).toBe(1)
    expect(page.fields[1]?.state).toBe('open')
    expect(records).toEqual([['adjectives', true]])
  })

  it('in the noun field first, checks it and goes back to the adjective', () => {
    const { page } = pageOf([advokát, dobrý,pomáhat], dative)
    expect(page.enter(1, 'advokátovi')).toBe(0)
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'correct'])
  })
})

describe('the meters', () => {
  it('count each checked adjective and noun field, and each completed sentence, fully correct or not', () => {
    const { page, records } = pageOf([advokát, zdraví, dobrý, pomáhat], dative)
    page.enter(0, 'Dobrému ')
    page.enter(1, 'advokátu')
    expect(records).toEqual([
      ['adjectives', true],
      ['nouns', false],
      ['sentences', false],
    ])
    page.start()
    page.enter(0, 'dobrému')
    page.enter(1, 'zdraví')
    expect(records.slice(3)).toEqual([
      ['adjectives', true],
      ['nouns', true],
      ['sentences', true],
    ])
  })

  it('count both fields with Check all, which counts an empty one as wrong, and complete the sentence', () => {
    const { page, records } = pageOf([advokát, dobrý,pomáhat], dative)
    page.checkAll(['dobrému', ''])
    expect(records).toEqual([
      ['adjectives', true],
      ['nouns', false],
      ['sentences', false],
    ])
    expect(page.complete).toBe(true)
    page.checkAll(['dobrému', 'advokátovi'])
    expect(records).toHaveLength(3)
  })

  it('count only what a skipped sentence checked, and never complete it', () => {
    const { page, records } = pageOf([advokát, zdraví, dobrý, pomáhat], dative)
    page.enter(0, 'dobrého')
    page.start()
    expect(records).toEqual([['adjectives', false]])
    expect(page.sentence?.noun).toBe('zdraví')
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'open'])
  })
})

describe('the filter dialog', () => {
  it('opens on the saved filter of forms, a case and a number each', () => {
    const { page } = pageOf([advokát, dobrý,pomáhat], { cells: ['dat-pl', 'ins-sg'] })
    expect(page.filter).toEqual(new Set(['dat-pl', 'ins-sg']))
    page.openFilter()
    expect(page.filterDraft.ticked).toEqual(new Set(['dat-pl', 'ins-sg']))
  })

  it('ticks every form when nothing is saved, or what an older build saved (its filter of cases, never published)', () => {
    for (const value of [undefined, { cases: ['dat', 'ins'] }, { cases: [] }]) {
      const { page } = pageOf([advokát, dobrý,pomáhat], value)
      expect(page.filter, JSON.stringify(value)).toEqual(allCells())
      page.openFilter()
      expect(page.filterDraft.ticked, JSON.stringify(value)).toEqual(allCells())
    }
  })

  it('asks only for the number the filter ticks: with only the dative plural, Pomáhám dobrým advokátům', () => {
    const { page } = pageOf([advokát, dobrý,pomáhat], { cells: ['dat-pl'] })
    expect(page.sentence).toMatchObject({ caseId: 'dat', number: 'pl', lead: 'Pomáhám' })
    page.checkAll(['', ''])
    expect(page.fields.map((field) => field.acceptedForms)).toEqual([['dobrým'], ['advokátům']])
  })

  it('applies the choice when it closes, saves it for the pool and starts a new sentence, if anything changed', () => {
    const { page, saved } = pageOf([advokát, zdraví, dobrý, pomáhat, ...otherVerbs], dative)
    page.openFilter()
    page.filterDraft.toggleCase('dat')
    page.filterDraft.set('ins-sg', true)
    expect(page.closeFilter()).toBe(true)
    expect(saved()).toEqual({ cells: ['ins-sg'] })
    expect(page.sentence).toMatchObject({ noun: 'zdraví', caseId: 'ins', number: 'sg', lead: 'Ins1sg' })
  })

  it('saves a column the same way: the forms of a number, in display order', () => {
    const { page, saved } = pageOf([advokát, zdraví, dobrý, pomáhat, ...otherVerbs], dative)
    page.openFilter()
    page.filterDraft.clearAll()
    page.filterDraft.toggleNumber('pl')
    expect(page.closeFilter()).toBe(true)
    expect(saved()).toEqual({ cells: ['nom-pl', 'gen-pl', 'dat-pl', 'acc-pl', 'voc-pl', 'loc-pl', 'ins-pl'] })
    // zdraví has no plural, so only advokát is left to ask, in the genitive plural (no verb is followed by the nominative here).
    expect(page.sentence).toMatchObject({ noun: 'advokát', caseId: 'gen', number: 'pl' })
  })

  it('changes nothing when it closes with the same ticks', () => {
    const { page, saved } = pageOf([advokát, zdraví, dobrý, pomáhat], dative)
    page.enter(0, 'dobrému')
    page.openFilter()
    page.filterDraft.selectAll()
    page.filterDraft.clearAll()
    page.filterDraft.set('dat-pl', true)
    page.filterDraft.set('dat-sg', true)
    expect(page.closeFilter()).toBe(false)
    expect(saved()).toEqual(dative)
    expect(page.sentence?.noun).toBe('advokát')
    expect(page.fields[0]?.state).toBe('correct')
  })

  it('with nothing ticked, leaves nothing to ask for: no sentence, Check all disabled, Next sentence highlighted, nothing scored', () => {
    const { page, records, saved } = pageOf([advokát, dobrý,pomáhat], dative)
    page.openFilter()
    page.filterDraft.clearAll()
    expect(page.closeFilter()).toBe(true)
    expect(saved()).toEqual({ cells: [] })
    expect(page.sentence).toBeUndefined()
    expect(page.fields).toEqual([])
    expect(page.complete).toBe(true)

    page.checkAll([])
    expect(page.enter(0, 'dobrému')).toBeUndefined()
    page.start()
    expect(page.sentence).toBeUndefined()
    expect(records).toEqual([])
  })

  it('with only forms no noun has ticked, leaves nothing to ask for either, and scores nothing', () => {
    const { page, records } = pageOf([zdraví, dobrý, pomáhat], dative)
    page.openFilter()
    page.filterDraft.clearAll()
    page.filterDraft.toggleNumber('pl')
    expect(page.closeFilter()).toBe(true)
    expect(page.sentence).toBeUndefined()
    expect(page.complete).toBe(true)
    page.checkAll([])
    expect(records).toEqual([])
  })

  it('with nothing ticked saved for the pool, starts with nothing to ask for', () => {
    expect(pageOf([advokát, dobrý,pomáhat], { cells: [] }).page.sentence).toBeUndefined()
  })
})
