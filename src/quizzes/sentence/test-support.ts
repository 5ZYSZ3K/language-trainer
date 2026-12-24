import type { Variant } from '../../core/cell'
import type { GoverningVerb } from '../adjective-noun-declension/governing-verbs'
import type { NounListEntry, SentenceInputs } from './join'

// Small inputs of the join of the sentence quizzes, for the tests of the join and of what check-data checks of it: a
// noun list, the noun and verb datasets it reads, and governing verbs, one for each case but the vocative.

export const cell = (id: string, ...values: (string | Variant)[]) => ({
  id,
  acceptedForms: values.map((value) => (typeof value === 'string' ? { value } : value)),
})

export const advokát = {
  prompt: 'advokát',
  gender: 'm. živ.',
  cells: [
    cell('nom-sg', 'advokát'),
    cell('dat-sg', 'advokátovi', { value: 'advokátu', remarks: ['non-final'] }),
    cell('voc-sg', 'advokáte'),
    cell('nom-pl', 'advokáti'),
    cell('voc-pl', 'advokáti'),
    cell('ins-pl', 'advokáty'),
  ],
}
export const dítě = { prompt: 'dítě', gender: 's.', cells: [cell('nom-sg', 'dítě'), cell('voc-sg', 'dítě'), cell('nom-pl', 'děti')] }
export const soudce = { prompt: 'soudce', gender: 'm. živ.', cells: [cell('nom-sg', 'soudce'), cell('gen-sg', 'soudce'), cell('nom-pl', 'soudci')] }
export const kufr = { prompt: 'kufr', gender: 'm. neživ.', cells: [cell('nom-sg', 'kufr'), cell('nom-pl', 'kufry')] }
/** With a dual form beside its plain one. */
export const noha = { prompt: 'noha', gender: 'ž.', cells: [cell('nom-sg', 'noha'), cell('ins-pl', { value: 'nohama', remarks: ['dual'] }, 'nohami')] }
/** With only a dual form. */
export const ruka = { prompt: 'ruka', gender: 'ž.', cells: [cell('nom-sg', 'ruka'), cell('ins-pl', { value: 'rukama', remarks: ['dual'] })] }
/** With no gender, as a noun scraped before it was kept. */
export const vedoucí = { prompt: 'vedoucí', cells: [cell('nom-sg', 'vedoucí'), cell('gen-sg', 'vedoucího')] }

export const advokátEntry: NounListEntry = { noun: 'advokát', gender: 'm. živ.', categories: ['person'] }
export const dítěEntry: NounListEntry = { noun: 'dítě', gender: 's.', 'plural-gender': 'ž.', categories: ['person'] }
export const nohaEntry: NounListEntry = { noun: 'noha', gender: 'ž.', categories: ['body-part'] }
export const rukaEntry: NounListEntry = { noun: 'ruka', gender: 'ž.', categories: ['body-part'] }
export const kufrEntry: NounListEntry = { noun: 'kufr', gender: 'm. neživ.', categories: ['thing'] }

/** An item of the verb dataset, with a form or a list of variants for each person. */
export const verb = (prompt: string, ...forms: (string | string[])[]) => ({
  prompt,
  cells: ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'].map((id, i) => cell(id, ...[forms[i]!].flat())),
})
export const verbs = [
  verb('být', 'jsem', 'jsi', ['jest', 'je'], 'jsme', 'jste', 'jsou'),
  verb('bát se', 'bojím se', 'bojíš se', 'bojí se', 'bojíme se', 'bojíte se', 'bojí se'),
  verb('pomáhat', 'pomáhám', 'pomáháš', 'pomáhá', 'pomáháme', 'pomáháte', 'pomáhají'),
  verb('vidět', 'vidím', 'vidíš', 'vidí', 'vidíme', 'vidíte', 'vidí'),
  verb('mluvit', 'mluvím', 'mluvíš', 'mluví', 'mluvíme', 'mluvíte', 'mluví'),
  verb('hýbat', 'hýbu', 'hýbeš', 'hýbe', 'hýbeme', 'hýbete', 'hýbou'),
]
export const governingVerbs: GoverningVerb[] = [
  { verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } },
  { verb: 'bát se', case: 'gen' },
  { verb: 'pomáhat', case: 'dat' },
  { verb: 'vidět', case: 'acc' },
  { verb: 'mluvit', preposition: 'o', case: 'loc' },
  { verb: 'hýbat', case: 'ins' },
]

/** The inputs of a quiz without an adjective list, `advokát` and `dítě` on its noun list, some of them changed. */
export const sentenceInputs = (change: Partial<SentenceInputs> = {}): SentenceInputs => ({
  nounList: [advokátEntry, dítěEntry],
  nouns: { name: 'cs/prirucka/noun-declension', items: [dítě, advokát, soudce, noha, ruka, vedoucí, kufr] },
  verbs: { name: 'cs/prirucka/verb-present-tense', items: verbs },
  governingVerbs,
  ...change,
})
