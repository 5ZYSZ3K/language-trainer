import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import {
  isText,
  nounProblems,
  PERSONS,
  sentenceItemKey,
  sentenceItemProblems,
  type GoverningVerbItem,
  type SentenceNounItem,
} from '../adjective-noun-declension/sentence-items'

/** The reflexive particles: the last word of a reflexive verb's prompt (`bát se`, `všimnout si`). */
export const REFLEXIVE_PARTICLES = ['se', 'si'] as const
export type ReflexiveParticle = (typeof REFLEXIVE_PARTICLES)[number]

/** The reflexive particle of `verb`, a verb's prompt: its last word, if that is `se` or `si`. */
export function reflexiveOf(verb: string): ReflexiveParticle | undefined {
  const last = verb.trim().split(/\s+/).at(-1)
  return (REFLEXIVE_PARTICLES as readonly (string | undefined)[]).includes(last) ? (last as ReflexiveParticle) : undefined
}

/** `form`, a form of a reflexive verb, without the particle it ends with: `bojím se` → `bojím`. */
export const withoutParticle = (form: string, particle: ReflexiveParticle): string => form.slice(0, -` ${particle}`.length)

/** A noun (`SentenceNounItem`; the quiz never asks its vocative cells) or a governing verb. */
export type PersonalPronounItem = SentenceNounItem | GoverningVerbItem

/**
 * What the quiz needs of an item: a noun (`kind: 'noun'`) or a governing verb (`kind: 'verb'`).
 *
 * A noun is as in demonstratives with nouns: a non-empty `prompt` and `gender`, an optional non-empty `pluralGender`,
 * `categories` (a list of ids of `CATEGORIES`, none twice, empty for a noun with no category), and `cells`: at least
 * one, with ids among the noun quiz's cell ids, in their order and without repeats, each with at least one variant,
 * whose remarks are those that every sentence quiz keeps (see isSentenceNounRemark). It may have an `explanation`, a
 * non-empty text per UI language, if a variant needs it (see needsOwnExplanation). This page shows none of them.
 *
 * A verb is as in the other sentence quizzes: a non-empty `verb`, an optional non-empty `subject` and `preposition`, a
 * `case` among `GOVERNING_CASES`, optional `categories` (then a non-empty list of ids of `CATEGORIES`, none twice) and
 * `forms`, a non-empty text for each person. Every form of a reflexive verb, one whose last word is `se` or `si`, ends
 * with that particle (`bojím se`), so that a sentence can split it off (see withoutParticle). Other properties are
 * ignored.
 */
export const personalPronounContract: Contract<PersonalPronounItem> = {
  validateItem: (value) => sentenceItemProblems(value, { noun: nounProblems }).concat(reflexiveProblems(value)),
  keyOf: sentenceItemKey,
}

/** Every form of a reflexive verb that does not end with its particle. A form that is no text is governingVerbProblems' to say. */
function reflexiveProblems(value: unknown): string[] {
  if (!isRecord(value) || value.kind !== 'verb' || !isText(value.verb) || !isRecord(value.forms)) return []
  const particle = reflexiveOf(value.verb)
  if (particle === undefined) return []
  const { forms } = value
  return PERSONS.flatMap((person) => {
    const form = forms[person]
    if (!isText(form) || form.endsWith(` ${particle}`)) return []
    return [`its ${person}, ${JSON.stringify(form)}, does not end with its reflexive particle ${JSON.stringify(particle)}`]
  })
}
