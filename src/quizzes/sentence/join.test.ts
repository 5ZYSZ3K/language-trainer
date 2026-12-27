import { describe, expect, it } from 'vitest'
import type { Variant } from '../../core/cell'
import type { GoverningVerb } from './governing-verbs'
import { joinSentenceItems, type AdjectiveListEntry, type SentenceInputs } from './join'
import { advokát, advokátEntry, cell, dítěEntry, governingVerbs, noha, sentenceInputs } from './test-support'

const itemsOf = (change: Partial<SentenceInputs> = {}) => joinSentenceItems(sentenceInputs(change))
const verbItem = (name: string, change: Partial<SentenceInputs> = {}) => itemsOf(change).find((item) => item.kind === 'verb' && item.verb === name)
const nounListWith = (...nounList: SentenceInputs['nounList']) => ({ nounList })

describe('the join of the sentence quizzes', () => {
  it('makes the nouns in noun list order, then the governing verbs in module order', () => {
    expect(itemsOf().map((item) => (item.kind === 'noun' ? item.prompt : item.kind === 'verb' && item.verb))).toEqual([
      'advokát', 'dítě', 'být', 'bát se', 'pomáhat', 'vidět', 'mluvit', 'hýbat',
    ])
  })

  it('makes the adjectives in adjective list order between them, where the quiz has an adjective list, each with the categories and the nouns of its entry', () => {
    const adjectiveList = [
      { nouns: ['dítě'], adjective: 'hodný', categories: ['person', 'animal'], note: 'the join reads nothing else of an entry' },
      { adjective: 'chytrý', categories: ['thing', 'person'] },
      { adjective: 'dobrý', nouns: ['dítě', 'advokát'] },
    ] as AdjectiveListEntry[]
    const items = itemsOf({ adjectiveList })
    expect(items.map((item) => item.kind)).toEqual(['noun', 'noun', 'adjective', 'adjective', 'adjective', 'verb', 'verb', 'verb', 'verb', 'verb', 'verb'])
    expect(items.slice(2, 5)).toEqual([
      { kind: 'adjective', adjective: 'hodný', categories: ['person', 'animal'], nouns: ['dítě'] },
      { kind: 'adjective', adjective: 'chytrý', categories: ['thing', 'person'] },
      { kind: 'adjective', adjective: 'dobrý', nouns: ['dítě', 'advokát'] },
    ])
  })

  it('gives a noun its gender, its plural gender only when the noun list gives one, its categories in their order, and its cells, the vocative ones too', () => {
    const [advokátItem, dítěItem] = itemsOf(nounListWith({ ...advokátEntry, categories: ['work', 'person'] }, dítěEntry))
    expect(advokátItem).toMatchObject({ prompt: 'advokát', categories: ['work', 'person'] })
    expect(advokátItem).not.toHaveProperty('pluralGender')
    expect(dítěItem).toEqual({
      kind: 'noun',
      prompt: 'dítě',
      gender: 's.',
      pluralGender: 'ž.',
      categories: ['person'],
      cells: [cell('nom-sg', 'dítě'), cell('voc-sg', 'dítě'), cell('nom-pl', 'děti')],
    })
  })

  it('reads nothing of a noun list entry but its noun, its genders and its categories', () => {
    const [item] = itemsOf(nounListWith({ ...advokátEntry, note: ['dítě', 3] } as SentenceInputs['nounList'][number]))
    expect(Object.keys(item!)).toEqual(['kind', 'prompt', 'gender', 'categories', 'cells'])
  })

  const explanation = { en: '<em>Sna</em> only after <em>ze</em>.', cs: '<em>Sna</em> jen po <em>ze</em>.', de: '<em>Sna</em> nur nach <em>ze</em>.' }
  const remarked = (value: string, ...remarks: string[]): Variant => ({ value, remarks })
  /** The join's item for a noun with these `cells` and an explanation. */
  const joinedNoun = (...cells: ReturnType<typeof cell>[]) =>
    itemsOf({ ...nounListWith(advokátEntry), nouns: { name: 'n', items: [{ ...advokát, explanation, cells }] } })[0]

  it('drops the variants that no sentence takes, non-final ones and those of a set phrase with no preposition, and keeps every other one in its place with its remarks', () => {
    expect(
      joinedNoun(
        cell('nom-sg', 'sen', remarked('b', 'bookish')),
        cell('gen-sg', remarked('sna', 'set-phrase:z'), 'snu', remarked('m', 'meaning', 'archaic')),
        cell('dat-sg', remarked('n', 'non-final'), remarked('c', 'colloquial'), 'snu'),
        cell('voc-sg', remarked('e', 'expressive'), 'sne'),
        cell('ins-sg', 'snem', remarked('p', 'set-phrase')),
        cell('nom-pl', remarked('l', 'less-commonly-used'), 'sny'),
        cell('ins-pl', remarked('d', 'dual', 'colloquial'), 'sny'),
      ),
    ).toMatchObject({
      explanation,
      cells: [
        cell('nom-sg', 'sen', remarked('b', 'bookish')),
        cell('gen-sg', remarked('sna', 'set-phrase:z'), 'snu', remarked('m', 'meaning', 'archaic')),
        cell('dat-sg', remarked('c', 'colloquial'), 'snu'),
        cell('voc-sg', remarked('e', 'expressive'), 'sne'),
        cell('ins-sg', 'snem'),
        cell('nom-pl', remarked('l', 'less-commonly-used'), 'sny'),
        cell('ins-pl', remarked('d', 'dual', 'colloquial'), 'sny'),
      ],
    })
    expect(itemsOf(nounListWith({ noun: 'noha', gender: 'ž.', categories: [] }))[0]).toMatchObject({ categories: [], cells: noha.cells })
  })

  it('keeps a noun’s explanation only when the noun keeps a variant with a meaning or a set phrase with its preposition', () => {
    for (const remark of ['meaning', 'set-phrase:z']) {
      expect(joinedNoun(cell('nom-sg', 'sen'), cell('voc-sg', remarked('sna', remark), 'snu')), remark).toHaveProperty('explanation', explanation)
    }
    for (const remark of ['set-phrase', 'non-final', 'dual', 'bookish']) {
      expect(joinedNoun(cell('nom-sg', 'sen'), cell('gen-sg', remarked('sna', remark), 'snu')), remark).not.toHaveProperty('explanation')
    }
  })

  it('gives a verb its subject and its preposition when it has them, its case, and the first variant of each person unless the entry names another', () => {
    expect(verbItem('být')).toEqual({
      kind: 'verb',
      verb: 'být',
      subject: 'to',
      case: 'nom',
      forms: { '1sg': 'jsem', '2sg': 'jsi', '3sg': 'je', '1pl': 'jsme', '2pl': 'jste', '3pl': 'jsou' },
    })
    expect(verbItem('být', { governingVerbs: [{ verb: 'být', case: 'nom' }] })).toMatchObject({ forms: { '3sg': 'jest' } })
    expect(verbItem('mluvit')).toEqual({
      kind: 'verb',
      verb: 'mluvit',
      preposition: 'o',
      case: 'loc',
      forms: { '1sg': 'mluvím', '2sg': 'mluvíš', '3sg': 'mluví', '1pl': 'mluvíme', '2pl': 'mluvíte', '3pl': 'mluví' },
    })
  })

  it("keeps a reflexive verb's particle in its forms, as the verb dataset has them", () => {
    expect(verbItem('bát se')).toEqual({
      kind: 'verb',
      verb: 'bát se',
      case: 'gen',
      forms: { '1sg': 'bojím se', '2sg': 'bojíš se', '3sg': 'bojí se', '1pl': 'bojíme se', '2pl': 'bojíte se', '3pl': 'bojí se' },
    })
  })

  it('gives a verb the categories of its governing verb, and none where the governing verb has none', () => {
    const withCategories = governingVerbs.map((entry): GoverningVerb => (entry.verb === 'pomáhat' ? { ...entry, categories: ['person', 'animal'] } : entry))
    const verbs = itemsOf({ governingVerbs: withCategories }).filter((item) => item.kind === 'verb')
    expect(verbs.filter((item) => 'categories' in item)).toMatchObject([{ verb: 'pomáhat', case: 'dat', categories: ['person', 'animal'] }])
  })

  it('never skips a listed noun or a governing verb that its dataset lacks: it throws, naming it', () => {
    expect(() => itemsOf(nounListWith(advokátEntry, { noun: 'pes', gender: 'm. živ.', categories: ['animal'] }))).toThrow('noun "pes" is not a noun of cs/prirucka/noun-declension')
    expect(() => itemsOf({ governingVerbs: [...governingVerbs, { verb: 'pomoct', preposition: 's', case: 'ins' }] })).toThrow(
      'governing verb "pomoct s" is not a verb of cs/prirucka/verb-present-tense',
    )
  })
})
