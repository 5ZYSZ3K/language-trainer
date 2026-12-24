import type { Cell, Variant } from '../../core/cell'
import { isRecord } from '../../core/is-record'
import type { CellState } from '../../core/round'
import { UI_LANGUAGES, type UiLanguage } from '../../i18n'
import { nounDeclensionTexts } from './texts'
import type { NounDeclensionTextKey } from './texts.en'

/**
 * The remark codes a noun variant may have, each with a label in the quiz's texts (`remark.<code>`). Unlike numerals'
 * remarks, a code has no part of the word in front of it; `set-phrase` alone may have something after it, the phrase's
 * preposition (see nounRemarkCodeOf). Adding one is one more code here plus its texts.
 */
export const NOUN_REMARK_CODES = [
  'dual',
  'non-final',
  'meaning',
  'set-phrase',
  'bookish',
  'colloquial',
  'expressive',
  'archaic',
  'less-commonly-used',
] as const
export type NounRemarkCode = (typeof NOUN_REMARK_CODES)[number]

/**
 * The codes without a shared explanation: what they mean differs from noun to noun, so only the noun's own explanation
 * can say it (`meaning`: only the noun can say which meaning is which; `set-phrase`: which phrase). A variant with one
 * needs a noun that has an explanation. Every other code has a shared explanation in the texts (`remark-explanation.<code>`).
 */
const WITHOUT_SHARED_EXPLANATION = ['meaning', 'set-phrase'] as const satisfies readonly NounRemarkCode[]
type SharedExplanationCode = Exclude<NounRemarkCode, (typeof WITHOUT_SHARED_EXPLANATION)[number]>

const isNounRemarkCode = (code: unknown): code is NounRemarkCode => (NOUN_REMARK_CODES as readonly unknown[]).includes(code)

export const SET_PHRASE = 'set-phrase' satisfies NounRemarkCode
/** A set phrase's remark with its preposition, as a problem names it. */
export const SET_PHRASE_WITH_ITS_PREPOSITION = `${SET_PHRASE}:<preposition>`
/** A set phrase with its preposition, one word in lowercase and in its base form, as a governing verb writes its own: `set-phrase:z`. */
const SET_PHRASE_WITH_PREPOSITION = new RegExp(`^${SET_PHRASE}:(\\p{Ll}+)$`, 'u')

/** The preposition of the set phrase `remark` names (`z` for `set-phrase:z`); undefined if it names none, or no set phrase. */
export const setPhrasePrepositionOf = (remark: string): string | undefined => SET_PHRASE_WITH_PREPOSITION.exec(remark)?.[1]

/** The code of `remark`, as the data writes it: itself, or `set-phrase` for `set-phrase:<preposition>`; undefined if it is no remark of a noun. */
export const nounRemarkCodeOf = (remark: string): NounRemarkCode | undefined => {
  if (isNounRemarkCode(remark)) return remark
  return setPhrasePrepositionOf(remark) === undefined ? undefined : SET_PHRASE
}

/**
 * A variant's remarks as the codes they are (see nounRemarkCodeOf), for a variant whose remarks are known to be good (the
 * contract lets only known ones through; this narrows them for the type) or that has none.
 */
export const remarkCodesOf = (variant: { readonly value: string; readonly remarks?: unknown }): NounRemarkCode[] =>
  Array.isArray(variant.remarks) ? variant.remarks.flatMap((remark: unknown) => (typeof remark === 'string' ? (nounRemarkCodeOf(remark) ?? []) : [])) : []

/**
 * The problem with the `remarks` of a variant of a noun's cell `cellId`, if it has them: they must be a list of text, not
 * empty, with no remark that `refusalOf` refuses (it gives what is wrong with one, to follow `has a variant with`) and no
 * code twice (`set-phrase:z` and `set-phrase` are one).
 */
export function remarksProblem(cellId: string, remarks: unknown, refusalOf: (remark: string) => string | undefined): string | undefined {
  if (remarks === undefined) return undefined
  const variant = `cell ${cellId} has a variant`
  if (!Array.isArray(remarks) || !remarks.every((remark): remark is string => typeof remark === 'string')) {
    return `${variant} whose remarks are not a list of codes`
  }
  if (remarks.length === 0) return `${variant} with an empty list of remarks`
  for (const remark of remarks) {
    const refusal = refusalOf(remark)
    if (refusal !== undefined) return `${variant} with ${refusal}`
  }
  const codes = remarks.map(nounRemarkCodeOf)
  const repeated = codes.find((code, i) => codes.indexOf(code) !== i)
  return repeated === undefined ? undefined : `${variant} with the remark ${repeated} twice`
}

export const hasSharedExplanation = (code: NounRemarkCode): code is SharedExplanationCode =>
  !(WITHOUT_SHARED_EXPLANATION as readonly string[]).includes(code)

/** The key of a code's label, on its chip: `remark.<code>`. Typed against the texts, so a code without one is a compile error. */
export const nounRemarkLabelKey = (code: NounRemarkCode): NounDeclensionTextKey => `remark.${code}`

/** The key of a code's shared explanation: `remark-explanation.<code>`. Typed the same way. */
const nounRemarkExplanationKey = (code: SharedExplanationCode): NounDeclensionTextKey => `remark-explanation.${code}`

/** A noun's own hand-written note on its special variants: HTML, in every UI language. */
export type NounExplanation = Record<UiLanguage, string>

/** The problems with a noun's `explanation`: it must be an object with a non-empty text for every UI language. */
export function explanationProblems(explanation: unknown): string[] {
  if (!isRecord(explanation)) return [`explanation must be an object with a text per UI language (${UI_LANGUAGES.join(', ')})`]
  return UI_LANGUAGES.filter((language) => {
    const text = explanation[language]
    return typeof text !== 'string' || text.trim() === ''
  }).map((language) => `explanation has no ${language} text`)
}

/** One piece of a cell's answer line: a variant's value, a chip for one of its remarks, or the ⓘ for all of them. */
export type AnswerPart =
  | { readonly kind: 'form'; readonly value: string }
  | { readonly kind: 'remark'; readonly code: NounRemarkCode }
  | { readonly kind: 'explain'; readonly variant: Variant }

/**
 * What a cell's answer line shows: nothing while the cell is open; once it is checked, right or wrong, every variant
 * in order, and right after each variant with remarks a chip per remark and one ⓘ. Plain variants get neither.
 */
export function answerLine(cell: Cell, state: CellState): AnswerPart[] {
  if (state === 'open') return []
  return cell.acceptedForms.flatMap((variant): AnswerPart[] => {
    const remarks = remarkCodesOf(variant)
    const form: AnswerPart = { kind: 'form', value: variant.value }
    if (remarks.length === 0) return [form]
    return [form, ...remarks.map((code): AnswerPart => ({ kind: 'remark', code })), { kind: 'explain', variant }]
  })
}

/**
 * What the dialog an ⓘ opens shows, as HTML in `uiLanguage`: the shared explanation of each of the variant's remarks
 * that has one, in the variant's order, then the noun's own explanation, if it has one.
 */
export function explanationOf(remarks: readonly NounRemarkCode[], explanation: NounExplanation | undefined, uiLanguage: UiLanguage): string[] {
  const texts = nounDeclensionTexts[uiLanguage]
  const shared = remarks.filter(hasSharedExplanation).map((code) => texts[nounRemarkExplanationKey(code)])
  return explanation === undefined ? shared : [...shared, explanation[uiLanguage]]
}
