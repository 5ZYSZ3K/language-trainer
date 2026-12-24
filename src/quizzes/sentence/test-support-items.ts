import type { Variant } from '../../core/cell'
import { CATEGORIES } from './categories'
import type { GoverningCase, GoverningVerbItem, SentenceNounItem } from './sentence-items'

// Small items of the sentence quizzes, nouns and governing verbs as the joins make them, for the tests of what the
// quizzes share and of each quiz's draw and page. The nouns have the categories the noun list gives them, and their
// vocative cells, which only adjectives with nouns asks. The inputs that the joins make items from are in
// test-support.ts.

/**
 * How a problem with a `categories` key names the categories there are, after a value that is not one (`"human" is not
 * a category (the categories are person, animal, …)`), for the tests of every contract and join that checks the key.
 * It is read from `CATEGORIES`, so that adding a category changes no test.
 */
export const KNOWN_CATEGORIES = `the categories are ${CATEGORIES.join(', ')}`

const cells = (forms: Record<string, string | (string | Variant)[]>) =>
  Object.entries(forms).map(([id, values]) => ({ id, acceptedForms: [values].flat().map((value) => (typeof value === 'string' ? { value } : value)) }))

/** A dual form, a variant with the `dual` remark, as the noun dataset marks it and the joins keep it. */
const dual = (value: string): Variant => ({ value, remarks: ['dual'] })

export const advokát: SentenceNounItem = {
  kind: 'noun',
  prompt: 'advokát',
  gender: 'm. živ.',
  categories: ['person'],
  cells: cells({
    'nom-sg': 'advokát',
    'gen-sg': 'advokáta',
    'dat-sg': 'advokátovi',
    'acc-sg': 'advokáta',
    'voc-sg': 'advokáte',
    'loc-sg': 'advokátovi',
    'ins-sg': 'advokátem',
    'nom-pl': 'advokáti',
    'gen-pl': 'advokátů',
    'dat-pl': 'advokátům',
    'acc-pl': 'advokáty',
    'voc-pl': 'advokáti',
    'loc-pl': 'advokátech',
    'ins-pl': 'advokáty',
  }),
}

/** Neuter, but its plural is feminine: to dítě, ty děti. */
export const dítě: SentenceNounItem = {
  kind: 'noun',
  prompt: 'dítě',
  gender: 's.',
  pluralGender: 'ž.',
  categories: ['person'],
  cells: [
    { id: 'nom-sg', acceptedForms: [{ value: 'dítě' }] },
    { id: 'dat-sg', acceptedForms: [{ value: 'dítěti' }] },
    { id: 'voc-sg', acceptedForms: [{ value: 'dítě' }] },
    { id: 'nom-pl', acceptedForms: [{ value: 'děti' }] },
    { id: 'dat-pl', acceptedForms: [{ value: 'dětem' }] },
    { id: 'voc-pl', acceptedForms: [{ value: 'děti' }] },
  ],
}

/** Plural only. */
export const dveře: SentenceNounItem = {
  kind: 'noun',
  prompt: 'dveře',
  gender: 'ž.',
  categories: ['thing'],
  cells: cells({ 'nom-pl': 'dveře', 'gen-pl': 'dveří', 'dat-pl': 'dveřím', 'acc-pl': 'dveře', 'voc-pl': 'dveře', 'loc-pl': 'dveřích', 'ins-pl': 'dveřmi' }),
}

/** Singular only, and a noun with no category: only an adjective that names it fits it. */
export const zdraví: SentenceNounItem = {
  kind: 'noun',
  prompt: 'zdraví',
  gender: 's.',
  categories: [],
  cells: cells({ 'nom-sg': 'zdraví', 'gen-sg': 'zdraví', 'dat-sg': 'zdraví', 'acc-sg': 'zdraví', 'voc-sg': 'zdraví', 'loc-sg': 'zdraví', 'ins-sg': 'zdravím' }),
}

/**
 * A paired part of the body, with dual forms beside its plain ones in the genitive, the locative and the instrumental
 * plural (`noh / nohou`, `nohama / nohami`), as the noun dataset has them.
 */
export const noha: SentenceNounItem = {
  kind: 'noun',
  prompt: 'noha',
  gender: 'ž.',
  categories: ['body-part'],
  cells: cells({
    'nom-sg': 'noha',
    'gen-sg': 'nohy',
    'dat-sg': 'noze',
    'acc-sg': 'nohu',
    'voc-sg': 'noho',
    'loc-sg': 'noze',
    'ins-sg': 'nohou',
    'nom-pl': 'nohy',
    'gen-pl': ['noh', dual('nohou')],
    'dat-pl': 'nohám',
    'acc-pl': 'nohy',
    'voc-pl': 'nohy',
    'loc-pl': ['nohách', dual('nohou')],
    'ins-pl': [dual('nohama'), 'nohami'],
  }),
}

/** Another, whose genitive and instrumental plural have only a dual form (`rukou`, `rukama`). */
export const ruka: SentenceNounItem = {
  kind: 'noun',
  prompt: 'ruka',
  gender: 'ž.',
  categories: ['body-part'],
  cells: cells({
    'nom-sg': 'ruka',
    'gen-sg': 'ruky',
    'dat-sg': 'ruce',
    'acc-sg': 'ruku',
    'voc-sg': 'ruko',
    'loc-sg': 'ruce',
    'ins-sg': 'rukou',
    'nom-pl': 'ruce',
    'gen-pl': [dual('rukou')],
    'dat-pl': 'rukám',
    'acc-pl': 'ruce',
    'voc-pl': 'ruce',
    'loc-pl': [dual('rukou'), 'rukách'],
    'ins-pl': [dual('rukama')],
  }),
}

const verb = (name: string, caseId: GoverningCase, stem: string, preposition?: string): GoverningVerbItem => ({
  kind: 'verb',
  verb: name,
  ...(preposition === undefined ? {} : { preposition }),
  case: caseId,
  forms: { '1sg': `${stem}1sg`, '2sg': `${stem}2sg`, '3sg': `${stem}3sg`, '1pl': `${stem}1pl`, '2pl': `${stem}2pl`, '3pl': `${stem}3pl` },
})

export const být: GoverningVerbItem = {
  kind: 'verb',
  verb: 'být',
  subject: 'to',
  case: 'nom',
  forms: { '1sg': 'jsem', '2sg': 'jsi', '3sg': 'je', '1pl': 'jsme', '2pl': 'jste', '3pl': 'jsou' },
}
export const pomáhat: GoverningVerbItem = {
  kind: 'verb',
  verb: 'pomáhat',
  case: 'dat',
  forms: { '1sg': 'pomáhám', '2sg': 'pomáháš', '3sg': 'pomáhá', '1pl': 'pomáháme', '2pl': 'pomáháte', '3pl': 'pomáhají' },
}
export const dívatSeNa: GoverningVerbItem = {
  kind: 'verb',
  verb: 'dívat se',
  preposition: 'na',
  case: 'acc',
  forms: { '1sg': 'dívám se', '2sg': 'díváš se', '3sg': 'dívá se', '1pl': 'díváme se', '2pl': 'díváte se', '3pl': 'dívají se' },
}
/** A governing verb with a non-syllabic preposition, whose form a sentence picks: `Mluvím s dobrým`, `Mluvím se strašným`. */
export const mluvitS: GoverningVerbItem = {
  kind: 'verb',
  verb: 'mluvit',
  preposition: 's',
  case: 'ins',
  forms: { '1sg': 'mluvím', '2sg': 'mluvíš', '3sg': 'mluví', '1pl': 'mluvíme', '2pl': 'mluvíte', '3pl': 'mluví' },
}
/** Another: `Bydlím v dobrém`, `Bydlím ve starém`, `Bydlím v(e) druhém`. */
export const bydletV: GoverningVerbItem = {
  kind: 'verb',
  verb: 'bydlet',
  preposition: 'v',
  case: 'loc',
  forms: { '1sg': 'bydlím', '2sg': 'bydlíš', '3sg': 'bydlí', '1pl': 'bydlíme', '2pl': 'bydlíte', '3pl': 'bydlí' },
}
const jít = { '1sg': 'jdu', '2sg': 'jdeš', '3sg': 'jde', '1pl': 'jdeme', '2pl': 'jdete', '3pl': 'jdou' }
/** Two more: `Jdu k dobrému`, `Jdu z dobrého`. */
export const jítK: GoverningVerbItem = { kind: 'verb', verb: 'jít', preposition: 'k', case: 'dat', forms: jít }
export const jítZ: GoverningVerbItem = { kind: 'verb', verb: 'jít', preposition: 'z', case: 'gen', forms: jít }
/** One more governing verb for each of the other cases, with made-up forms. */
export const otherVerbs: GoverningVerbItem[] = [verb('bát se', 'gen', 'gen'), verb('mluvit', 'loc', 'loc', 'o'), verb('stát se', 'ins', 'ins'), verb('vidět', 'acc', 'acc')]

/** A repeatable stand-in for Math.random: the same seed gives the same numbers in [0, 1). */
export function seeded(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
