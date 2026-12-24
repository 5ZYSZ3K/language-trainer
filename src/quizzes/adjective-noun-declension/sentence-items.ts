import type { Cell, Variant } from '../../core/cell'
import { isRecord } from '../../core/is-record'
import { checkVariants } from '../../core/variants'
import { nounCellId, nounDeclensionCellIds, partsOf, type CaseId, type GrammaticalNumber } from '../noun-declension/cells'
import {
  explanationProblems,
  hasSharedExplanation,
  NOUN_REMARK_CODES,
  nounRemarkCodeOf,
  remarkCodesOf,
  remarksProblem,
  SET_PHRASE,
  SET_PHRASE_WITH_ITS_PREPOSITION,
  type NounExplanation,
  type NounRemarkCode,
} from '../noun-declension/remarks'
import { categoriesProblems, fitCategoriesProblems, type Category } from './categories'

// What the items of every sentence quiz share: a noun with its gender and cells, and the governing verbs, which frame a
// round and are never asked about; and the checks of their contracts.

/** The persons a governing verb's form can be in: the cell ids of the verb dataset. */
export const PERSONS = ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'] as const
export type Person = (typeof PERSONS)[number]

/** The cases a governing verb can be followed by: every case but the vocative, whose sentence has no verb. */
export const GOVERNING_CASES = ['nom', 'gen', 'dat', 'acc', 'loc', 'ins'] as const satisfies readonly CaseId[]
export type GoverningCase = (typeof GOVERNING_CASES)[number]

/** Whether some governing verb can be followed by `caseId`: false for the vocative, and for anything that is not a case. */
export const isGoverningCase = (caseId: unknown): caseId is GoverningCase => (GOVERNING_CASES as readonly unknown[]).includes(caseId)

/**
 * The cells a noun may have in a sentence quiz whose first blank's word has no vocative (demonstratives with nouns,
 * personal pronouns): the noun quiz's, in their order, without the vocative ones.
 */
export const GOVERNING_CASE_CELL_IDS: readonly string[] = nounDeclensionCellIds.filter((id) => isGoverningCase(partsOf(id)!.caseId))

/**
 * A noun of a sentence quiz: what a round asks about. Its cells are those of the noun dataset that the quiz asks,
 * without the variants that are right in no sentence of it, those a noun has only before another noun or in a set phrase
 * with no preposition; the others keep their remarks (see isSentenceNounRemark). A word that agrees with a dual form
 * (`nohama`) has its own dual form (`malýma nohama`). Its categories say which governing verbs and adjectives fit it (see
 * categories.ts).
 */
export interface SentenceNounItem {
  kind: 'noun'
  /** The noun's dictionary form, as in the noun dataset. */
  prompt: string
  /** As the noun dataset words it (`m. živ.`, `m. neživ.`, `ž.`, `s.`). The page never shows it. */
  gender: string
  /** The gender its plural agrees in, where it differs from `gender` (`dítě` is neuter, `děti` feminine). */
  pluralGender?: string
  /** What kind of thing it names, in the noun list's order and each once: none for a noun with no category. The page never shows them. */
  categories: Category[]
  /** The noun's own note on its variants, as the noun dataset has it, only where a variant needs it (see needsOwnExplanation). */
  explanation?: NounExplanation
  cells: Cell[]
}

/** A governing verb, with the form for each person that its sentences show. It frames a round and is never asked about. */
export interface GoverningVerbItem {
  kind: 'verb'
  /** A prompt of the verb dataset. */
  verb: string
  /** A word before the verb form (`to`), which puts the form in the third person. */
  subject?: string
  /** At most one, as the governing verbs keep it: the page picks its form for each sentence (see PrepositionRule). */
  preposition?: string
  case: GoverningCase
  /** The categories it fits, each once, where its governing verb names any: without them it fits every noun (see verbFitsNoun). */
  categories?: Category[]
  forms: Record<Person, string>
}

/** The noun's cell of `caseId` and `number`, which a round asks only of a noun that has it. */
export const nounCell = (noun: SentenceNounItem, caseId: CaseId, number: GrammaticalNumber): Cell =>
  noun.cells.find((cell) => cell.id === nounCellId(caseId, number))!

export const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== ''

/** The check of the items of one kind: every problem with `value`, an item of that kind. */
export type ItemCheck = (value: Record<string, unknown>) => string[]

/**
 * The checks of a sentence quiz's items, by kind, but the governing verb's, which every sentence quiz has (see
 * governingVerbProblems): a noun's and, where the dataset holds the words of the first blank, theirs (`adjective`).
 */
export interface SentenceItemChecks {
  readonly noun: ItemCheck
  readonly [kind: string]: ItemCheck
}

/**
 * What every sentence quiz's contract asks of an item: it is an object of one of the quiz's kinds, and the check of its
 * kind finds no problem with it. The kinds are those of `checks`, in their order, then the governing verb (`kind:
 * 'verb'`), and a problem with the kind names them so: `kind must be noun or verb`, `kind must be noun, adjective or
 * verb`.
 */
export function sentenceItemProblems(value: unknown, checks: SentenceItemChecks): string[] {
  if (!isRecord(value)) return ['item must be an object']
  const byKind: Readonly<Record<string, ItemCheck>> = { ...checks, verb: governingVerbProblems }
  const { kind } = value
  if (typeof kind === 'string' && Object.hasOwn(byKind, kind)) return byKind[kind]!(value)
  const kinds = Object.keys(byKind)
  return [`kind must be ${kinds.slice(0, -1).join(', ')} or ${kinds.at(-1)}, found ${JSON.stringify(kind)}`]
}

/** What makes two items of a sentence quiz the same: a noun's prompt (`noun:<prompt>`), a verb with its preposition. */
export const sentenceItemKey = (item: SentenceNounItem | GoverningVerbItem): string =>
  item.kind === 'noun' ? `noun:${item.prompt}` : `verb:${item.verb}${item.preposition === undefined ? '' : `+${item.preposition}`}`

/**
 * A noun: a non-empty `prompt` and `gender`, an optional non-empty `pluralGender`, `categories`, a list of categories
 * (see categoriesProblems), `cells` with ids among `cellIds` (see nounCellsProblems), and an optional `explanation`, a
 * non-empty text per UI language, only on a noun with a variant that needs it (see needsOwnExplanation).
 */
export function nounProblems(value: Record<string, unknown>, cellIds: readonly string[]): string[] {
  const cellProblems = nounCellsProblems(value.cells, cellIds)
  const problems = [...nounPartsProblems(value), ...cellProblems]
  if (value.explanation === undefined) return problems
  problems.push(...explanationProblems(value.explanation))
  // Whether a variant needs it can only be told once the cells can be read.
  if (cellProblems.length === 0 && !needsOwnExplanation(value.cells as Cell[])) {
    problems.push(`the noun has an explanation, but no variant with the remark ${OWN_EXPLANATION_REMARKS.join(' or ')}`)
  }
  return problems
}

/** A noun's `prompt`, `gender`, `pluralGender` and `categories` (see nounProblems). */
function nounPartsProblems(value: Record<string, unknown>): string[] {
  const problems: string[] = []
  if (!isText(value.prompt)) problems.push('missing prompt')
  if (!isText(value.gender)) problems.push('gender must be text')
  if (value.pluralGender !== undefined && !isText(value.pluralGender)) problems.push('pluralGender must be text')
  return [...problems, ...categoriesProblems(value.categories)]
}

/**
 * The remark of a dual form of the noun, which a word that agrees with it has its own form for; in a quiz of two fields,
 * also that word's remark, where its dual form is not also its plain one (see TwoFieldSentencePage).
 */
export const DUAL = 'dual' satisfies NounRemarkCode

/**
 * The remarks, as the noun dataset writes them, of the variants that are right in no sentence: `non-final` (the noun
 * always ends the phrase) and a `set-phrase` with no preposition (no sentence is the phrase). A sentence quiz keeps every
 * other remark of a noun, `set-phrase:z` too.
 */
const DROPPED_REMARKS = ['non-final', SET_PHRASE] as const satisfies readonly NounRemarkCode[]
const isDroppedRemark = (remark: string): boolean => (DROPPED_REMARKS as readonly string[]).includes(remark)

/** The remark codes a noun's variant may have in a sentence quiz: `set-phrase` is one, for a phrase with its preposition. */
export type SentenceNounRemark = Exclude<NounRemarkCode, (typeof DROPPED_REMARKS)[number]> | typeof SET_PHRASE

/** The remarks a noun's variant may have in a sentence quiz, as a problem names them. */
const SENTENCE_NOUN_REMARKS = [...NOUN_REMARK_CODES, SET_PHRASE_WITH_ITS_PREPOSITION].filter((remark) => !isDroppedRemark(remark))

/** The code of `remark`, as the noun dataset writes it, if a sentence quiz keeps it (see DROPPED_REMARKS). */
const sentenceNounRemarkOf = (remark: string): SentenceNounRemark | undefined =>
  isDroppedRemark(remark) ? undefined : (nounRemarkCodeOf(remark) as SentenceNounRemark | undefined)

/** Whether a variant with `remark`, as the noun dataset writes it, may be right in a sentence (see DROPPED_REMARKS). */
export const isSentenceNounRemark = (remark: string): boolean => sentenceNounRemarkOf(remark) !== undefined

/** The codes of the remarks of a noun's variant of a sentence quiz. */
export const sentenceNounRemarksOf = ({ remarks = [] }: Variant): SentenceNounRemark[] =>
  remarks.flatMap((remark) => sentenceNounRemarkOf(remark) ?? [])

/** The remarks of a sentence quiz that only the noun's own explanation explains, as a problem names them. */
const OWN_EXPLANATION_REMARKS = ['meaning', SET_PHRASE_WITH_ITS_PREPOSITION]

/** Whether a noun with these cells needs its own explanation: a variant has a remark that only it explains (`meaning`, `set-phrase:z`). */
export const needsOwnExplanation = (cells: readonly Cell[]): boolean =>
  cells.some((cell) => cell.acceptedForms.some((variant) => remarkCodesOf(variant).some((code) => !hasSharedExplanation(code))))

/**
 * A noun's `cells`: at least one, with ids among `cellIds` (the noun quiz's, or those of the cases the quiz asks), in
 * their order and without repeats, each with at least one variant, whose remarks, if it has any, are a list of those a
 * sentence quiz keeps (see isSentenceNounRemark), not empty, each once.
 */
function nounCellsProblems(cells: unknown, cellIds: readonly string[]): string[] {
  if (!Array.isArray(cells)) return ['cells must be a list']
  if (cells.length === 0) return ['no cells']

  const problems: string[] = []
  const ids = cells.map((cell: unknown) => (isRecord(cell) ? cell.id : undefined))
  const positions = ids.map((id) => (typeof id === 'string' ? cellIds.indexOf(id) : -1))
  const found = ids.map(String).join(', ')
  if (positions.includes(-1)) problems.push(`cell ids must be among ${cellIds.join(', ')}, found ${found}`)
  else if (positions.some((position, i) => i > 0 && position <= positions[i - 1]!)) {
    problems.push(`cell ids must come in the order ${cellIds.join(', ')}, without repeats, found ${found}`)
  }

  cells.forEach((cell: unknown, i) => {
    const id = isRecord(cell) && typeof cell.id === 'string' ? cell.id : `#${i + 1}`
    const checked = checkVariants(id, isRecord(cell) ? cell.acceptedForms : undefined)
    if ('problem' in checked) return void problems.push(checked.problem)
    problems.push(...checked.variants.flatMap(({ remarks }) => remarksProblem(id, remarks, droppedRemark) ?? []))
  })
  return problems
}

/** What is wrong with a remark that no sentence quiz keeps (see isSentenceNounRemark), for remarksProblem. */
const droppedRemark = (remark: string): string | undefined =>
  isSentenceNounRemark(remark) ? undefined : `the remark ${remark}, which this quiz type does not keep (it keeps ${SENTENCE_NOUN_REMARKS.join(', ')})`

/**
 * A governing verb: a non-empty `verb`, an optional non-empty `subject` and `preposition`, a `case` among
 * `GOVERNING_CASES`, optional `categories`, a non-empty list of categories (see fitCategoriesProblems), and `forms`, a
 * non-empty text for each of `PERSONS`. Other properties are ignored.
 */
export function governingVerbProblems(value: Record<string, unknown>): string[] {
  const problems: string[] = []
  if (!isText(value.verb)) problems.push('missing verb')
  if (value.subject !== undefined && !isText(value.subject)) problems.push('subject must be text')
  if (value.preposition !== undefined && !isText(value.preposition)) problems.push('preposition must be text')
  if (!isGoverningCase(value.case)) {
    problems.push(`case must be one of ${GOVERNING_CASES.join(', ')}, found ${JSON.stringify(value.case)}`)
  }
  if (value.categories !== undefined) problems.push(...fitCategoriesProblems(value.categories))
  const forms = value.forms
  if (!isRecord(forms)) return [...problems, `forms must be an object with a form per person (${PERSONS.join(', ')})`]
  for (const person of PERSONS) if (!isText(forms[person])) problems.push(`forms has no text for ${person}`)
  return problems
}
