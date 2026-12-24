import type { GoverningCase, GoverningVerbItem, SentenceNounItem } from '../adjective-noun-declension/sentence-items'

// Small items of personal pronouns, as the join makes them, for the tests of the draw and the page: the nouns of
// demonstratives with nouns' tests, and governing verbs of every kind the position needs: with a subject, with a
// preposition, reflexive (its particle in its forms, as in the verb dataset), and plain.

export { advokát, dítě, dveře, seeded, zdraví } from '../demonstrative-noun-declension/test-support'

const verb = (name: string, caseId: GoverningCase, forms: string[], parts: Partial<GoverningVerbItem> = {}): GoverningVerbItem => ({
  kind: 'verb',
  verb: name,
  ...parts,
  case: caseId,
  forms: { '1sg': forms[0]!, '2sg': forms[1]!, '3sg': forms[2]!, '1pl': forms[3]!, '2pl': forms[4]!, '3pl': forms[5]! },
})

/** The nominative's verb: after `to`, so always in the third person, and never with the noun at the start. */
export const být = verb('být', 'nom', ['jsem', 'jsi', 'je', 'jsme', 'jste', 'jsou'], { subject: 'to' })
export const bátSe = verb('bát se', 'gen', ['bojím se', 'bojíš se', 'bojí se', 'bojíme se', 'bojíte se', 'bojí se'])
/** The other reflexive particle. It is not among `verbs`. */
export const všimnoutSi = verb('všimnout si', 'gen', ['všimnu si', 'všimneš si', 'všimne si', 'všimneme si', 'všimnete si', 'všimnou si'])
export const bydletU = verb('bydlet', 'gen', ['bydlím', 'bydlíš', 'bydlí', 'bydlíme', 'bydlíte', 'bydlí'], { preposition: 'u' })
export const pomáhat = verb('pomáhat', 'dat', ['pomáhám', 'pomáháš', 'pomáhá', 'pomáháme', 'pomáháte', 'pomáhají'])
export const věřit = verb('věřit', 'dat', ['věřím', 'věříš', 'věří', 'věříme', 'věříte', 'věří'])
export const děkovat = verb('děkovat', 'dat', ['děkuji', 'děkuješ', 'děkuje', 'děkujeme', 'děkujete', 'děkují'])
export const bojovatProti = verb('bojovat', 'dat', ['bojuji', 'bojuješ', 'bojuje', 'bojujeme', 'bojujete', 'bojují'], { preposition: 'proti' })
export const vidět = verb('vidět', 'acc', ['vidím', 'vidíš', 'vidí', 'vidíme', 'vidíte', 'vidí'])
export const dívatSeNa = verb('dívat se', 'acc', ['dívám se', 'díváš se', 'dívá se', 'díváme se', 'díváte se', 'dívají se'], { preposition: 'na' })
/** The locative's only verbs have a preposition. */
export const mluvitO = verb('mluvit', 'loc', ['mluvím', 'mluvíš', 'mluví', 'mluvíme', 'mluvíte', 'mluví'], { preposition: 'o' })
/** Here, the instrumental's only verb has neither a preposition nor a subject. */
export const hýbat = verb('hýbat', 'ins', ['hýbu', 'hýbeš', 'hýbe', 'hýbeme', 'hýbete', 'hýbou'])

/**
 * Verbs with a non-syllabic preposition, whose form each sentence picks for itself: `Jdu ke klíči.`, then `Jdu k ___.`
 * (`němu`). They are not among `verbs`.
 */
export const jítK = verb('jít', 'dat', ['jdu', 'jdeš', 'jde', 'jdeme', 'jdete', 'jdou'], { preposition: 'k' })
export const bydletV = verb('bydlet', 'loc', ['bydlím', 'bydlíš', 'bydlí', 'bydlíme', 'bydlíte', 'bydlí'], { preposition: 'v' })
export const mluvitS = verb('mluvit', 'ins', ['mluvím', 'mluvíš', 'mluví', 'mluvíme', 'mluvíte', 'mluví'], { preposition: 's' })

/**
 * Verbs with a syllabic preposition, whose form each sentence picks for itself by the table: `Vrátím se ode dne.`, then
 * `Vrátím se od ___.`. They are not among `verbs`.
 */
export const vrátitSeOd = verb('vrátit se', 'gen', ['vrátím se', 'vrátíš se', 'vrátí se', 'vrátíme se', 'vrátíte se', 'vrátí se'], { preposition: 'od' })
export const státPřed = verb('stát', 'ins', ['stojím', 'stojíš', 'stojí', 'stojíme', 'stojíte', 'stojí'], { preposition: 'před' })

/** Inanimate masculine, with its dative singular only: `ke klíči`. */
export const klíč: SentenceNounItem = {
  kind: 'noun',
  prompt: 'klíč',
  gender: 'm. neživ.',
  categories: ['thing'],
  cells: [{ id: 'dat-sg', acceptedForms: [{ value: 'klíči' }] }],
}

/** Inanimate masculine, with its genitive singular only: `ode dne`, the form with e alone. */
export const den: SentenceNounItem = {
  kind: 'noun',
  prompt: 'den',
  gender: 'm. neživ.',
  categories: ['time'],
  cells: [{ id: 'gen-sg', acceptedForms: [{ value: 'dne' }] }],
}

/** Feminine, with its locative singular only: `v(e) hmotě`, both forms (8 | 26 in SYN2020). */
export const hmota: SentenceNounItem = {
  kind: 'noun',
  prompt: 'hmota',
  gender: 'ž.',
  categories: ['substance'],
  cells: [{ id: 'loc-sg', acceptedForms: [{ value: 'hmotě' }] }],
}

/** A governing verb of every case, as the Czech module has them. */
export const verbs: GoverningVerbItem[] = [být, bátSe, bydletU, pomáhat, věřit, děkovat, bojovatProti, vidět, dívatSeNa, mluvitO, hýbat]
