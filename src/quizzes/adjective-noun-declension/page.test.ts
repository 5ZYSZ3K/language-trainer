import { describe, expect, it } from 'vitest'
import type { CaseId } from '../noun-declension/cells'
import { allCells, cellsOfCase } from '../noun-declension/filter'
import { PREPOSITION_RULES } from '../sentence/prepositions'
import { advokát, bydletV, být, dívatSeNa, dveře, jítZ, mluvitS, noha, otherVerbs, pomáhat, ruka, zdraví } from '../sentence/test-support-items'
import { ADJECTIVE_DECLENSION_GENERATORS } from './generators'
import type { AdjectiveItem, AdjectiveNounItem, GoverningVerbItem, SentenceNounItem } from './items'
import { SentencePage } from './page'
import { adjectiveFor, dobrý, dřevěný, žítBez } from './test-support'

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
    expect(page.answerParts).toEqual([[], [{ kind: 'form', value: 'nohami' }]])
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
    expect(page.answerParts).toEqual([
      [
        { kind: 'form', value: 'malýma' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', variant: { value: 'malýma', remarks: ['dual'] } },
      ],
      [
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', variant: { value: 'nohama', remarks: ['dual'] } },
      ],
    ])
  })

  it('after a wrong adjective, which decides nothing, takes either noun form: malých ✗, with malýma / malými, then nohama ✓ or nohami ✓', () => {
    for (const nohy of ['nohama', 'nohami']) {
      const { page, records } = nohaPage()
      page.enter(0, 'malých')
      expect(page.answerParts[0], nohy).toEqual([
        { kind: 'form', value: 'malýma' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', variant: { value: 'malýma', remarks: ['dual'] } },
        { kind: 'form', value: 'malými' },
      ])
      expect(page.fields[1], nohy).toEqual({ state: 'open', acceptedForms: ['nohama', 'nohami'] })
      page.enter(1, nohy)
      expect(page.fields[1]?.state, nohy).toBe('correct')
      // The noun was checked second: it decides nothing, and the adjective's answer line stays as it was.
      expect(page.answerParts[0], nohy).toHaveLength(4)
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
    expect(page.answerParts).toEqual([
      [
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', variant: { value: 'malýma', remarks: ['dual'] } },
      ],
      [
        { kind: 'form', value: 'nohama' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', variant: { value: 'nohama', remarks: ['dual'] } },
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
    expect(page.answerParts).toEqual([
      [],
      [
        { kind: 'form', value: 'noh' },
        { kind: 'form', value: 'nohou' },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', variant: { value: 'nohou', remarks: ['dual'] } },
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
    expect(wrong.answerParts[0]).toEqual([{ kind: 'form', value: 'malých' }])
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
    expect(page.answerParts).toEqual(
      ['malýma', 'rukama'].map((value) => [
        { kind: 'form', value },
        { kind: 'remark', code: 'dual' },
        { kind: 'explain', variant: { value, remarks: ['dual'] } },
      ]),
    )
  })
})

/** A noun with these cells, whose variants with remarks are `[value, ...remarks]`. */
const nounWith = (noun: Omit<SentenceNounItem, 'kind' | 'categories' | 'cells'>, cells: Record<string, (string | string[])[]>): SentenceNounItem => ({
  kind: 'noun',
  ...noun,
  categories: [],
  cells: Object.entries(cells).map(([id, variants]) => ({
    id,
    acceptedForms: variants.map((variant) => {
      const [value, ...remarks] = [variant].flat()
      return { value: value!, ...(remarks.length > 0 && { remarks }) }
    }),
  })),
})
const chip = (code: string) => ({ kind: 'remark', code })
const form = (value: string) => ({ kind: 'form', value })

describe('the noun’s remarks', () => {
  const člověk = nounWith({ prompt: 'člověk', gender: 'm. živ.' }, { 'nom-pl': ['lidé', ['lidi', 'colloquial']] })
  const good = (noun: SentenceNounItem, verb: GoverningVerbItem, cell: string) => pageOf([noun, adjectiveFor('dobrý', noun), verb], { cells: [cell] }).page
  const lidi = [chip('colloquial'), { kind: 'explain', variant: { value: 'lidi', remarks: ['colloquial'] } }]

  it('follow a right form, after its ✓, with their chips and an ⓘ: To jsou dobří lidi gives colloquial', () => {
    const page = good(člověk, být, 'nom-pl')
    expect(page.sentence?.lead).toBe('To jsou')
    page.checkAll(['dobří', ' Lidi'])
    expect(page.fields.map((field) => field.state)).toEqual(['correct', 'correct'])
    expect(page.answerParts).toEqual([[], lidi])
  })

  it('do not follow a right form that has none, whatever the cell’s other variants have: lidé', () => {
    const page = good(člověk, být, 'nom-pl')
    page.checkAll(['dobří', 'lidé'])
    expect(page.answerParts).toEqual([[], []])
  })

  it('follow their form in a wrong field’s answer line: dobří lid gives lidé / lidi colloquial', () => {
    const page = good(člověk, být, 'nom-pl')
    page.checkAll(['dobří', 'lid'])
    expect(page.answerParts).toEqual([[], [form('lidé'), form('lidi'), ...lidi]])
  })

  it('have a chip each and one ⓘ, with the noun’s own explanation when the dataset has it', () => {
    const explanation = { en: 'A shop window.', cs: 'Výloha.', de: 'Ein Schaufenster.' }
    const výklad = nounWith({ prompt: 'výklad', gender: 'm. neživ.', explanation }, { 'loc-sg': [['výkladě', 'meaning', 'bookish'], 'výkladu'] })
    const line = [chip('meaning'), chip('bookish'), { kind: 'explain', variant: { value: 'výkladě', remarks: ['meaning', 'bookish'] }, explanation }]
    const wrong = good(výklad, bydletV, 'loc-sg')
    wrong.checkAll(['dobrém', ''])
    expect(wrong.answerParts[1]).toEqual([form('výkladě'), ...line, form('výkladu')])
    const right = good(výklad, bydletV, 'loc-sg')
    right.checkAll(['dobrém', 'výkladě'])
    expect(right.answerParts[1]).toEqual(line)
  })

  it('never put the noun’s own explanation behind the adjective’s ⓘ: malýma is explained by the dual alone', () => {
    const explained = { ...noha, explanation: { en: 'Legs.', cs: 'Nohy.', de: 'Beine.' } }
    const { page } = pageOf([explained, malý, mluvitS], { cells: ['ins-pl'] })
    page.checkAll(['malýma', 'nohama'])
    expect(page.answerParts).toEqual([
      [chip('dual'), { kind: 'explain', variant: { value: 'malýma', remarks: ['dual'] } }],
      [chip('dual'), { kind: 'explain', variant: { value: 'nohama', remarks: ['dual'] }, explanation: explained.explanation }],
    ])
  })

  it('show in the nominative, the noun quiz’s given cell: To je dobré rámě gives bookish', () => {
    const rameno = nounWith({ prompt: 'rameno', gender: 's.' }, { 'nom-sg': ['rameno', ['rámě', 'bookish']] })
    const page = good(rameno, být, 'nom-sg')
    expect(page.sentence?.lead).toBe('To je')
    page.checkAll(['dobré', 'rámě'])
    expect(page.answerParts[1]).toEqual([chip('bookish'), { kind: 'explain', variant: { value: 'rámě', remarks: ['bookish'] } }])
  })
})

describe('a form of a set phrase with a preposition: sna, right only after z', () => {
  const explanation = { en: 'After <em>ze</em> only.', cs: 'Jen po <em>ze</em>.', de: 'Nur nach <em>ze</em>.' }
  const sen = nounWith(
    { prompt: 'sen', gender: 'm. neživ.', explanation },
    { 'gen-sg': [['sna', 'set-phrase:z'], 'snu'], 'voc-sg': [['sna', 'set-phrase:z'], 'sne'] },
  )
  const genitive = (verb: GoverningVerbItem) => pageOf([sen, adjectiveFor('krásný', sen), verb], { cells: ['gen-sg'] }).page
  const sna = [chip('set-phrase'), { kind: 'explain', variant: { value: 'sna', remarks: ['set-phrase'] }, explanation }]

  it('is right after its preposition, and so is the cell’s other variant: z krásného sna, z krásného snu', () => {
    const page = genitive(jítZ)
    page.checkAll(['krásného', 'sna'])
    expect(page.fields[1]).toEqual({ state: 'correct', acceptedForms: ['sna', 'snu'] })
    expect(page.answerParts[1]).toEqual(sna)
    const other = genitive(jítZ)
    other.checkAll(['krásného', 'snu'])
    expect(other.fields[1]?.state).toBe('correct')
    expect(other.answerParts[1]).toEqual([])
    const wrong = genitive(jítZ)
    wrong.checkAll(['krásného', 'sen'])
    expect(wrong.answerParts[1]).toEqual([form('sna'), ...sna, form('snu')])
  })

  it('is right after the preposition’s other form too: ze zlého sna, ze zlého snu', () => {
    for (const typed of ['sna', 'snu']) {
      const { page } = pageOf([sen, adjectiveFor('zlý', sen), jítZ], { cells: ['gen-sg'] })
      expect(page.sentence?.lead).toBe('Jdu ze')
      page.checkAll(['zlého', typed])
      expect(page.fields, typed).toEqual([
        { state: 'correct', acceptedForms: ['zlého'] },
        { state: 'correct', acceptedForms: ['sna', 'snu'] },
      ])
    }
  })

  it('is refused after any other preposition and after none, and is not in the answer line', () => {
    const bátSe: GoverningVerbItem = { ...jítZ, verb: 'bát se', preposition: undefined }
    for (const verb of [žítBez, bátSe]) {
      const page = genitive(verb)
      page.checkAll(['krásného', 'sna'])
      expect(page.fields[1], verb.verb).toEqual({ state: 'wrong', acceptedForms: ['snu'] })
      expect(page.answerParts[1], verb.verb).toEqual([form('snu')])
    }
  })

  it('is refused in the vocative, whose sentence has no verb', () => {
    const { page } = pageOf([sen, adjectiveFor('krásný', sen), jítZ], { cells: ['voc-sg'] })
    page.checkAll(['krásný', 'sna'])
    expect(page.fields[1]).toEqual({ state: 'wrong', acceptedForms: ['sne'] })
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

  it('with nothing ticked, leaves nothing to ask for: no sentence, only Next sentence left, nothing scored', () => {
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
