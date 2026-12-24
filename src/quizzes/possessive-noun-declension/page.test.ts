import { describe, expect, it } from 'vitest'
import { PREPOSITION_RULES } from '../adjective-noun-declension/prepositions'
import type { GoverningVerbItem } from '../adjective-noun-declension/sentence-items'
import { answerLineOf } from '../adjective-noun-declension/sentence-page'
import type { CaseId } from '../noun-declension/cells'
import { cellsOfCase } from '../noun-declension/filter'
import type { PossessiveNounItem } from './items'
import { PossessivePage, possessiveRules } from './page'
import { POSSESSIVE_TABLES } from './tables'
import { advokát, bydletV, být, dítě, jítK, jítZ, mluvitS, noha, otherVerbs, pomáhat, zdraví } from './test-support'

// The page without its DOM: the shared sentence mount draws what this model says and hands it every key press and click.

/** The 12 forms the quiz offers: every case but the vocative, singular and plural. */
const TWELVE = ['nom-sg', 'gen-sg', 'dat-sg', 'acc-sg', 'loc-sg', 'ins-sg', 'nom-pl', 'gen-pl', 'dat-pl', 'acc-pl', 'loc-pl', 'ins-pl']

/** `random` of 0 takes the first choice of every draw, 0.5 the middle one of three and 0.99 the last one. */
const MŮJ = () => 0
const TVŮJ = () => 0.5
const SVŮJ = () => 0.99

/**
 * A page over `items` with `saved` settings. `random` is 0 unless given, so every draw takes the first choice there is:
 * the first noun (other than the one before), the first case with a ticked form, singular if it is ticked and the noun
 * has it, the first pronoun (`můj`), the first verb of the case, the 1st person singular. A `random` of 0.5 takes the
 * second of the three pronouns (`tvůj`) and the 1st person plural, and one of 0.99 the third (`svůj`) and the 3rd person
 * plural, outside the nominative; both also take the plural when it is ticked too.
 */
function pageOf(items: readonly PossessiveNounItem[], saved?: unknown, random = MŮJ) {
  const records: [string, boolean][] = []
  let settings = saved
  const page = new PossessivePage({
    items,
    table: POSSESSIVE_TABLES.cs!,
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
/** What the page saves for a filter with only the singular of `caseId` ticked. */
const singular = (caseId: CaseId) => ({ cells: [`${caseId}-sg`] })
const dative = saved('dat')
const nominativePlural = { cells: ['nom-pl'] }

describe('a sentence', () => {
  it('shows the drawn pronoun and the noun in their base forms, the case and the number, and the verb form, capitalised', () => {
    const sentence = { noun: 'advokát', caseId: 'dat', number: 'sg', end: '.' }
    expect(pageOf([advokát, pomáhat], dative).page.sentence).toEqual({ ...sentence, pronoun: 'můj', lead: 'Pomáhám' })
    expect(pageOf([advokát, pomáhat], singular('dat'), SVŮJ).page.sentence).toEqual({ ...sentence, pronoun: 'svůj', lead: 'Pomáhají' })
  })

  it('has two open fields, the pronoun and the noun, whose accepted forms come from the table and the noun’s cell', () => {
    const { page } = pageOf([advokát, pomáhat], singular('dat'), TVŮJ)
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'open'])
    page.checkAll(['', ''])
    expect(page.fields).toEqual([
      { state: 'wrong', acceptedForms: ['tvému'] },
      { state: 'wrong', acceptedForms: ['advokátovi'] },
    ])
  })

  it('declines the pronoun in the plural by the noun’s plural gender, and accepts both of its variants: To jsou mé / moje děti', () => {
    const { page } = pageOf([dítě, být], nominativePlural)
    expect(page.sentence).toEqual({ pronoun: 'můj', noun: 'dítě', caseId: 'nom', number: 'pl', lead: 'To jsou', end: '.' })
    page.enter(0, 'má')
    expect(page.fields[0]).toEqual({ state: 'wrong', acceptedForms: ['mé', 'moje'] })
    for (const form of ['mé', 'moje']) {
      const other = pageOf([dítě, být], nominativePlural).page
      other.enter(0, form)
      expect(other.fields[0]?.state, form).toBe('correct')
    }
  })

  it('puts a non-syllabic preposition in the form the pronoun’s first form needs: s mým, s tvým, se svým, v(e) tvém', () => {
    const leadOf = (verb: GoverningVerbItem, random: () => number) => pageOf([advokát, verb], singular(verb.case), random).page.sentence?.lead
    expect([MŮJ, TVŮJ, SVŮJ].map((random) => leadOf(mluvitS, random))).toEqual(['Mluvím s', 'Mluvíme s', 'Mluví se'])
    expect([MŮJ, TVŮJ, SVŮJ].map((random) => leadOf(bydletV, random))).toEqual(['Bydlím v', 'Bydlíme v(e)', 'Bydlí ve'])
    expect([MŮJ, TVŮJ, SVŮJ].map((random) => leadOf(jítK, random))).toEqual(['Jdu k', 'Jdeme k(e)', 'Jdou ke'])
    expect([MŮJ, TVŮJ, SVŮJ].map((random) => leadOf(jítZ, random))).toEqual(['Jdu z', 'Jdeme z', 'Jdou ze'])
  })
})

describe('a wrong field’s answer line', () => {
  it('shows every accepted form in the table’s order, with a chip after mí and after tví, the less common forms', () => {
    const lineOf = (random: () => number) => {
      const { page } = pageOf([advokát, být], nominativePlural, random)
      page.checkAll(['', ''])
      return page.answerParts
    }
    expect(lineOf(MŮJ)).toEqual([
      [{ kind: 'form', value: 'mí' }, { kind: 'remark', code: 'less-commonly-used' }, { kind: 'form', value: 'moji' }],
      [{ kind: 'form', value: 'advokáti' }],
    ])
    expect(lineOf(TVŮJ)[0]).toEqual([{ kind: 'form', value: 'tví' }, { kind: 'remark', code: 'less-commonly-used' }, { kind: 'form', value: 'tvoji' }])
  })

  it('has the chip after sví too, though no sentence asks it: svůj is never in the nominative', () => {
    const variants = possessiveRules(POSSESSIVE_TABLES.cs!).acceptedForms('svůj', { caseId: 'nom', number: 'pl', gender: 'm. živ.' })
    expect(answerLineOf(variants)).toEqual([{ kind: 'form', value: 'sví' }, { kind: 'remark', code: 'less-commonly-used' }, { kind: 'form', value: 'svoji' }])
  })

  it('has no chip anywhere else: mé / moje děti, mému advokátovi', () => {
    const children = pageOf([dítě, být], nominativePlural).page
    children.checkAll(['', ''])
    expect(children.answerParts[0]).toEqual([
      { kind: 'form', value: 'mé' },
      { kind: 'form', value: 'moje' },
    ])
    const lawyer = pageOf([advokát, pomáhat], dative).page
    lawyer.checkAll(['', ''])
    expect(lawyer.answerParts).toEqual([[{ kind: 'form', value: 'mému' }], [{ kind: 'form', value: 'advokátovi' }]])
  })

  it('shows nothing while a field is open, or once it is right with a form without remarks', () => {
    const { page } = pageOf([advokát, být], nominativePlural)
    expect(page.answerParts).toEqual([[], []])
    page.enter(0, 'moji')
    expect(page.answerParts).toEqual([[], []])
  })
})

describe('a right field', () => {
  it('shows the chip of the pronoun typed, with no ⓘ, and the noun’s chips with one: mí hosti', () => {
    const host: PossessiveNounItem = {
      ...advokát,
      prompt: 'host',
      cells: [{ id: 'nom-pl', acceptedForms: [{ value: 'hosté' }, { value: 'hosti', remarks: ['less-commonly-used'] }] }],
    }
    const { page } = pageOf([host, být], nominativePlural)
    page.checkAll(['Mí', 'hosti'])
    expect(page.fields.map((field) => field.state)).toEqual(['correct', 'correct'])
    // The same remark on both: only the noun's has an explanation.
    expect(page.answerParts).toEqual([
      [{ kind: 'remark', code: 'less-commonly-used' }],
      [
        { kind: 'remark', code: 'less-commonly-used' },
        { kind: 'explain', variant: { value: 'hosti', remarks: ['less-commonly-used'] } },
      ],
    ])
  })
})

describe('a noun with a dual form and a plain one: noha, nohama / nohami in the instrumental plural', () => {
  const instrumentalPlural = { cells: ['ins-pl'] }

  it('pairs mýma with nohama and mými with nohami, never a mix, and puts the preposition before the dual form: s mýma, se svýma', () => {
    const { page } = pageOf([noha, mluvitS], instrumentalPlural)
    expect(page.sentence).toMatchObject({ pronoun: 'můj', lead: 'Mluvím s' })
    page.enter(1, 'nohami')
    page.enter(0, 'mýma')
    expect(page.fields).toEqual([
      { state: 'wrong', acceptedForms: ['mými'] },
      { state: 'correct', acceptedForms: ['nohama', 'nohami'] },
    ])
    expect(page.answerParts).toEqual([[{ kind: 'form', value: 'mými' }], []])
    expect(pageOf([noha, mluvitS], instrumentalPlural, SVŮJ).page.sentence).toMatchObject({ pronoun: 'svůj', lead: 'Mluví se' })
  })

  it('has a dual chip and an ⓘ after mýma, tvýma and svýma, and the noun’s nohama', () => {
    const lineOf = (random: () => number) => {
      const { page } = pageOf([noha, mluvitS], instrumentalPlural, random)
      page.checkAll(['', ''])
      return page.answerParts
    }
    const dual = (value: string) => [
      { kind: 'form', value },
      { kind: 'remark', code: 'dual' },
      { kind: 'explain', variant: { value, remarks: ['dual'] } },
    ]
    expect(lineOf(MŮJ)).toEqual([
      [...dual('mýma'), { kind: 'form', value: 'mými' }],
      [...dual('nohama'), { kind: 'form', value: 'nohami' }],
    ])
    expect(lineOf(TVŮJ)[0]).toEqual([...dual('tvýma'), { kind: 'form', value: 'tvými' }])
    expect(lineOf(SVŮJ)[0]).toEqual([...dual('svýma'), { kind: 'form', value: 'svými' }])
  })
})

describe('Enter', () => {
  it('checks the field it is in and moves to the next open one; once both are checked, it starts the next sentence', () => {
    const { page } = pageOf([advokát, zdraví, pomáhat], dative)
    expect(page.enter(0, 'Mému ')).toBe(1)
    expect(page.fields[0]?.state).toBe('correct')
    expect(page.complete).toBe(false)

    expect(page.enter(1, 'advokátu')).toBeUndefined()
    expect(page.fields[1]).toEqual({ state: 'wrong', acceptedForms: ['advokátovi'] })
    expect(page.complete).toBe(true)

    expect(page.enter(1, 'advokátu')).toBe(0)
    expect(page.sentence?.noun).toBe('zdraví')
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'open'])
  })

  it('in an empty field checks nothing and moves on; in the noun field first, checks it and goes back to the pronoun', () => {
    const { page, records } = pageOf([advokát, pomáhat], dative)
    expect(page.enter(0, '')).toBe(1)
    expect(page.fields[0]?.state).toBe('open')
    expect(page.enter(1, 'advokátovi')).toBe(0)
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'correct'])
    expect(records).toEqual([['nouns', true]])
  })
})

describe('the meters', () => {
  it('count each checked pronoun and noun field, and each completed sentence, fully correct or not', () => {
    const { page, records } = pageOf([advokát, zdraví, pomáhat], dative)
    page.enter(0, 'mému')
    page.enter(1, 'advokátu')
    expect(records).toEqual([
      ['pronouns', true],
      ['nouns', false],
      ['sentences', false],
    ])
    page.start()
    page.checkAll(['mému', 'zdraví'])
    expect(records.slice(3)).toEqual([
      ['pronouns', true],
      ['nouns', true],
      ['sentences', true],
    ])
  })

  it('count only what a skipped sentence checked, and never complete it', () => {
    const { page, records } = pageOf([advokát, zdraví, pomáhat], dative)
    page.enter(0, 'mého')
    page.start()
    expect(records).toEqual([['pronouns', false]])
    expect(page.sentence?.noun).toBe('zdraví')
    expect(page.fields.map((field) => field.state)).toEqual(['open', 'open'])
  })
})

describe('the filter dialog', () => {
  it('ticks the 12 forms at first, every case but the vocative, singular and plural', () => {
    const { page } = pageOf([advokát, pomáhat])
    expect(page.filter).toEqual(new Set(TWELVE))
    page.openFilter()
    expect(page.filterDraft.ticked).toEqual(new Set(TWELVE))
  })

  it('offers the 12 forms: Select all ticks them, a column heading switches its 6, the vocative is not one of them', () => {
    const { page, saved } = pageOf([advokát, pomáhat, ...otherVerbs], dative)
    page.openFilter()
    page.filterDraft.selectAll()
    expect(page.filterDraft.ticked).toEqual(new Set(TWELVE))
    page.filterDraft.clearAll()
    page.filterDraft.toggleNumber('pl')
    expect(page.closeFilter()).toBe(true)
    expect(saved()).toEqual({ cells: ['nom-pl', 'gen-pl', 'dat-pl', 'acc-pl', 'loc-pl', 'ins-pl'] })
    expect(page.sentence).toMatchObject({ noun: 'advokát', caseId: 'gen', number: 'pl' })
  })

  it('applies the choice when it closes, saves it for the pool and starts a new sentence, if anything changed', () => {
    const { page, saved } = pageOf([advokát, zdraví, pomáhat, ...otherVerbs], dative)
    page.openFilter()
    page.filterDraft.toggleCase('dat')
    page.filterDraft.set('ins-sg', true)
    expect(page.closeFilter()).toBe(true)
    expect(saved()).toEqual({ cells: ['ins-sg'] })
    expect(page.sentence).toMatchObject({ noun: 'zdraví', caseId: 'ins', number: 'sg' })
  })

  it('reads back only the 12 forms of what was saved', () => {
    expect(pageOf([advokát, pomáhat], { cells: ['voc-sg', 'dat-pl'] }).page.filter).toEqual(new Set(['dat-pl']))
  })

  it('with nothing ticked, leaves nothing to ask for: no sentence, Check all disabled, Next sentence highlighted, nothing scored', () => {
    const { page, records, saved } = pageOf([advokát, pomáhat], dative)
    page.openFilter()
    page.filterDraft.clearAll()
    expect(page.closeFilter()).toBe(true)
    expect(saved()).toEqual({ cells: [] })
    expect(page.sentence).toBeUndefined()
    expect(page.fields).toEqual([])
    expect(page.answerParts).toEqual([])
    expect(page.complete).toBe(true)

    page.checkAll([])
    expect(page.enter(0, 'mému')).toBeUndefined()
    expect(page.sentence).toBeUndefined()
    expect(records).toEqual([])
  })
})
