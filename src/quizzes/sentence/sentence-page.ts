import type { Cell, Variant } from '../../core/cell'
import { isCorrect } from '../../core/matching'
import type { CellState } from '../../core/round'
import { nounCellId, type CaseId, type GrammaticalNumber } from '../noun-declension/cells'
import { readFilter, saveFilter, type CellFilter } from '../noun-declension/filter'
import { hasSharedExplanation, remarkCodesOf, setPhrasePrepositionOf, type NounExplanation, type NounRemarkCode } from '../noun-declension/remarks'
import type { QuizHost, QuizSettings } from '../quiz-type'
import { FilterDraft, restrictedTo } from './filter'
import { PREPOSITION_RULES, prepositionFormBefore, type PrepositionRule } from './prepositions'
import { drawSentenceOf, named, type SentenceDraw, type SentenceRules } from './sentence-draw'
import { DUAL, nounCell, sentenceNounRemarksOf, type GoverningVerbItem, type SentenceNounItem, type SentenceNounRemark } from './sentence-items'

/** Which form of the first blank's word is wanted: a case and a number, agreeing with a noun of `gender`. */
export interface AgreementForm<C extends CaseId = CaseId> {
  readonly caseId: C
  readonly number: GrammaticalNumber
  /** The noun's gender, worded as the noun dataset words it (`m. živ.`). */
  readonly gender: string
  /** The gender the noun's plural agrees in, where it differs from `gender` (`dítě` is neuter, `děti` feminine). */
  readonly pluralGender?: string
  /**
   * There when the word agrees with a dual form of the noun (`nohama`), and then always true: in the instrumental plural
   * it takes its own dual form (`malýma nohama`), in the other cases its plain one. Absent when it agrees with a plain
   * form, as with any noun.
   */
  readonly dual?: true
}

/**
 * The form in `caseId` and `number` of a word that agrees with `noun`: with its gender, and its plural gender if it has
 * one; with its dual forms if `dual`, otherwise with its plain ones.
 */
export const agreementOf = <C extends CaseId>(noun: SentenceNounItem, caseId: C, number: GrammaticalNumber, dual = false): AgreementForm<C> => ({
  caseId,
  number,
  gender: noun.gender,
  pluralGender: noun.pluralGender,
  ...(dual ? { dual } : {}),
})

type Dual = typeof DUAL

/** Whether a noun's variant is a dual form: whether it has the `dual` remark. */
export const isDualForm = (variant: { readonly value: string; readonly remarks?: readonly string[] }): boolean => variant.remarks?.includes(DUAL) ?? false

/**
 * The forms in `caseId` and `number` of a word that agree with `noun`'s cell of them, which it has (see agreementOf):
 * one for its plain forms, one for its dual forms, or both, as the cell has them, in the order of its variants
 * (`nohama / nohami` gives the dual one first, `rukama` only the dual one).
 */
export const agreementsOf = <C extends CaseId>(noun: SentenceNounItem, caseId: C, number: GrammaticalNumber): AgreementForm<C>[] =>
  [...new Set(nounCell(noun, caseId, number).acceptedForms.map(isDualForm))].map((dual) => agreementOf(noun, caseId, number, dual))

/** One variant of a word in a form: its value, an accepted form, and its remarks (`Remark`, the codes it may have), if it has any. */
export interface SentenceVariant<Remark extends string = never> {
  readonly value: string
  readonly remarks?: readonly Remark[]
}

/**
 * A variant as an owner's table writes it: its value alone, or its value with its remarks. An adapter that types the
 * table's variants by `Remark`, the codes its quiz has a chip for, does not compile while the table has a remark the quiz
 * has no chip for.
 */
export type TableVariant<Remark extends string> = string | { readonly value: string; readonly remarks: readonly Remark[] }

/** A variant as an owner's table writes it (see TableVariant), as the quiz's variant. */
export const variantOf = <Remark extends string>(variant: TableVariant<Remark>): SentenceVariant<Remark> =>
  typeof variant === 'string' ? { value: variant } : { value: variant.value, remarks: [...variant.remarks] }

/**
 * The ⓘ after a form's chips (in a quiz of two fields only): it explains `variant`, the form with the remarks its dialog
 * shows, by the noun's own explanation too, if there is one to show.
 */
export interface ExplainPart {
  readonly kind: 'explain'
  readonly variant: { readonly value: string; readonly remarks: NounRemarkCode[] }
  readonly explanation?: NounExplanation
}

/** One piece of what a checked field shows: an accepted form, the chip of one of its remarks, or the ⓘ after its chips. */
export type AnswerPart<Remark extends string = never> =
  { readonly kind: 'form'; readonly value: string } | { readonly kind: 'remark'; readonly code: Remark } | ExplainPart

/** The ⓘ of a variant, if it has one: a quiz whose remarks have no explanation gives none (see answerLineOf). */
export type ExplainOf<Remark extends string> = (variant: SentenceVariant<Remark>) => ExplainPart | undefined

/** What follows a form: a chip per remark, then its ⓘ, if `explainOf` gives one. */
function chipsOf<Remark extends string>(variant: SentenceVariant<Remark>, explainOf?: ExplainOf<Remark>): AnswerPart<Remark>[] {
  const explain = explainOf?.(variant)
  return [...(variant.remarks ?? []).map((code): AnswerPart<Remark> => ({ kind: 'remark', code })), ...(explain ? [explain] : [])]
}

/** The answer line of `variants`: every accepted form, in their order, each one with remarks followed by its chips (see chipsOf). */
export const answerLineOf = <Remark extends string>(variants: readonly SentenceVariant<Remark>[], explainOf?: ExplainOf<Remark>): AnswerPart<Remark>[] =>
  variants.flatMap((variant): AnswerPart<Remark>[] => [{ kind: 'form', value: variant.value }, ...chipsOf(variant, explainOf)])

/**
 * What fills the first blank of a quiz of two fields, and which cases it offers (see SentenceRules), with the forms it
 * accepts. `Remark` is the remarks its variants may have, each with a chip in the quiz's texts (`remark.<code>`); none
 * by default.
 */
export interface TwoFieldSentenceRules<
  Noun extends SentenceNounItem,
  Kind extends string,
  C extends CaseId,
  Remark extends string = never,
> extends SentenceRules<Noun, Kind, C> {
  /**
   * Every variant of the first blank's word, given by its base form, in `form`, in order: from a generator or a table.
   * Their values are the accepted forms.
   */
  acceptedForms(baseForm: string, form: AgreementForm<C>): readonly SentenceVariant<Remark>[]
}

/**
 * The meter of each field, in field order, and the meter of whole sentences, if the quiz has one: a quiz of one field
 * has none, since its field's meter already counts every sentence.
 */
export interface SentenceMeters {
  readonly fields: readonly string[]
  readonly sentence?: string
}

/**
 * What the page of every sentence quiz takes from outside: the saved settings, the meters, the randomness and the
 * learned language's preposition rule.
 */
export interface SentencePageHost {
  /** The quiz's saved settings for the pool: the filter, a case and a number each (the noun quiz's). */
  readonly settings: QuizSettings
  record(meterId: string, correct: boolean): void
  /** Returns [0, 1), like Math.random. */
  readonly random: () => number
  /** The learned language's preposition rule: the word after the verb's preposition decides its form. */
  readonly prepositionRule: PrepositionRule
}

/**
 * What a sentence quiz's page takes from the shell: the host's settings and recorder, Math.random and the preposition
 * rule of the host's learned language; undefined when that language has none, so there is no sentence to write.
 */
export const sentencePageHost = (host: QuizHost<unknown>): SentencePageHost | undefined => {
  const prepositionRule = PREPOSITION_RULES[host.language.id]
  return prepositionRule && { settings: host.settings, record: host.record, random: Math.random, prepositionRule }
}

/** What the page of every sentence quiz is handed, whatever its round holds. */
export interface SentenceRoundDeps<C extends CaseId> extends SentencePageHost {
  /** The cases the quiz offers, in case order: the filter shows only their forms. */
  readonly cases: readonly C[]
  readonly meters: SentenceMeters
}

/**
 * What the page of a sentence quiz of two fields is handed (see TwoFieldSentencePage): the dataset's nouns and its
 * governing verbs, each in dataset order, as the quiz's own page parts its items, once (see splitItems).
 */
export interface TwoFieldSentencePageDeps<
  Noun extends SentenceNounItem,
  Kind extends string,
  C extends CaseId,
  Remark extends string = never,
> extends SentencePageHost {
  readonly nouns: readonly Noun[]
  readonly verbs: readonly GoverningVerbItem[]
  readonly rules: TwoFieldSentenceRules<Noun, Kind, C, Remark>
  readonly meters: SentenceMeters
}

/** What the page shows of a round, above the fields and around them. */
export type Sentence<Kind extends string, C extends CaseId> = {
  /** The noun in its base form; the first blank's word is in its base form under its kind (`adjective`, `pronoun`). */
  readonly noun: string
  readonly caseId: C
  readonly number: GrammaticalNumber
  /**
   * Before the fields: the verb form, after its subject and with its preposition, capitalised (`To je`, `Dívám se na`);
   * empty in the vocative. The preposition is in the form the first blank's word needs, in its first accepted form
   * (`Mluvím se` before `strašným`, `Mluvím s` before `dobrým`).
   */
  readonly lead: string
  /** After the fields: a full stop, or an exclamation mark in the vocative (`___ ___!`). */
  readonly end: '.' | '!'
} & { readonly [K in Kind]: string }

/**
 * One of the round's fields: its state and every form it accepts, its variants' values in order: what it accepts as it
 * stands, which a field checked before it may narrow (see acceptedFormsOf). Its answer line is the page's.
 */
export interface Field {
  readonly state: CellState
  readonly acceptedForms: readonly string[]
}

/** A field once it is checked: which one it is, what it held, and whether that was right. */
export interface CheckedField {
  readonly index: number
  readonly input: string
  readonly correct: boolean
}

export const capitalised = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1)

/** The words before the fields (see Sentence.lead), with the preposition in the form `word`, the word after it, needs. */
function leadOf(verb: SentenceDraw<SentenceNounItem, string, CaseId>['verb'], word: string, prepositionRule: PrepositionRule): string {
  if (!verb) return ''
  const { subject, preposition, forms } = verb.item
  const prepositionForm = prepositionFormBefore(prepositionRule, preposition, word)
  return capitalised([subject, forms[verb.person], prepositionForm].filter((part) => part !== undefined).join(' '))
}

/**
 * The page of a sentence quiz without its DOM, whatever its round holds (`Draw`): the round on the page, what checking
 * does to its fields and the meters it records, and the filter with its dialog. What a round is, and which cells it
 * asks, is the quiz's (`drawRound`, `cellsOf`); so are the cases offered and the meters (`deps`). sentence-mount.ts draws
 * what this says, and hands it every Enter, click and closed dialog.
 */
export abstract class SentenceRoundPage<Draw, C extends CaseId> {
  private cellFilter: CellFilter
  private drawn: Draw | undefined
  /** The cells the round asks, in field order; none when there is nothing to ask. */
  private cells: Cell[] = []
  /** The round's fields checked so far, in the order they were checked. */
  private checked: CheckedField[] = []
  /** The ticks of the filter dialog while it is open, over the cases the quiz offers. */
  readonly filterDraft: FilterDraft

  constructor(private readonly roundDeps: SentenceRoundDeps<C>) {
    this.filterDraft = new FilterDraft(roundDeps.cases)
    // Saved settings may come from an older build: readFilter checks them (a filter of cases ticks every form). Only the
    // forms of the cases the quiz offers count.
    this.cellFilter = restrictedTo(readFilter(roundDeps.settings.get()), roundDeps.cases)
  }

  /** The cases the quiz offers, in case order. */
  get cases(): readonly C[] {
    return this.roundDeps.cases
  }

  get filter(): CellFilter {
    return this.cellFilter
  }

  /** What the page shows of the round on the page, or undefined when the filter leaves nothing to ask for. */
  abstract get sentence(): object | undefined

  /** The round's fields, in field order; none when there is nothing to ask. */
  get fields(): readonly Field[] {
    return this.cells.map((_, i) => ({ state: this.stateOf(i), acceptedForms: this.acceptedFormsOf(i, this.checkedBefore(i)) }))
  }

  /** True once every field is checked, and from the start when there is nothing to ask: then only a new sentence is left. */
  get complete(): boolean {
    return this.checked.length === this.cells.length
  }

  /** A new sentence, drawn at random (see drawRound). The one on the page is left as it is, unfinished if it was. */
  start(): void {
    this.drawn = this.drawRound(this.cellFilter, this.drawn, this.roundDeps.random)
    this.cells = this.drawn === undefined ? [] : this.cellsOf(this.drawn)
    // A round with nothing to ask is complete from the start, so nothing can be checked or recorded in it.
    this.checked = []
  }

  /**
   * Enter in field `index`, holding `input`: checks that field (an empty one is not checked) and gives the field to go
   * to, the next open one after it or else the first open one (undefined: none is open). Once every field is checked,
   * Enter starts the next sentence instead, and gives its first field.
   */
  enter(index: number, input: string): number | undefined {
    if (this.complete) {
      this.start()
      return this.cells.length > 0 ? 0 : undefined
    }
    this.checking(() => {
      if (input.trim() !== '') this.check(index, input)
    })
    const open = this.cells.map((_, i) => i).filter((i) => this.stateOf(i) === 'open')
    return open.find((i) => i > index) ?? open[0]
  }

  /** "Check all": checks every open field, in field order, an empty one as wrong; `inputs[i]` belongs to field i. */
  checkAll(inputs: readonly string[]): void {
    this.checking(() => this.cells.forEach((_, i) => this.check(i, inputs[i] ?? '')))
  }

  /** Opens the filter dialog's draft on the filter in use. */
  openFilter(): void {
    this.filterDraft.open(this.cellFilter)
  }

  /**
   * The filter dialog closed (Done, Esc or a click outside): applies its ticks, if they changed, saves them for the pool
   * and starts a new sentence. Says whether anything changed.
   */
  closeFilter(): boolean {
    const chosen = this.filterDraft.close()
    if (!chosen) return false
    this.cellFilter = chosen
    this.roundDeps.settings.set(saveFilter(chosen))
    this.start()
    return true
  }

  /** The round on the page, as drawn; undefined when the filter leaves nothing to ask for. */
  protected get draw(): Draw | undefined {
    return this.drawn
  }

  /** A new round, drawn at random after `previous` (the one on the page, if any); undefined when `filter` leaves nothing to ask. */
  protected abstract drawRound(filter: CellFilter, previous: Draw | undefined, random: () => number): Draw | undefined

  /**
   * The cells `draw` asks, one per field, in field order: each with every form its field accepts while no other field
   * has narrowed it (see acceptedFormsOf).
   */
  protected abstract cellsOf(draw: Draw): Cell[]

  /**
   * What field `index` accepts, its variants' values in order, once the fields of `before` were checked before it (see
   * checkedBefore): by default its cell's every variant, whatever they held. A quiz whose fields agree with each other
   * narrows it by them.
   */
  protected acceptedFormsOf(index: number, _before: readonly CheckedField[]): readonly string[] {
    return this.cells[index]!.acceptedForms.map((variant) => variant.value)
  }

  /** The fields checked before field `index`, in the order they were: all those checked so far while it is open. */
  protected checkedBefore(index: number): readonly CheckedField[] {
    const at = this.checked.findIndex((field) => field.index === index)
    return at === -1 ? this.checked : this.checked.slice(0, at)
  }

  /**
   * What field `index`, which accepts `variants`, shows beside its mark: nothing while it is open; once it is right, the
   * chips of the form typed (see chipsOf); once it is wrong, its answer line (see answerLineOf).
   */
  protected answerOf<Remark extends string>(
    index: number,
    variants: readonly SentenceVariant<Remark>[],
    explainOf?: ExplainOf<Remark>,
  ): readonly AnswerPart<Remark>[] {
    const field = this.checked.find((checked) => checked.index === index)
    if (!field) return []
    if (!field.correct) return answerLineOf(variants, explainOf)
    const typed = variants.find(({ value }) => isCorrect(field.input, [value]))
    return typed ? chipsOf(typed, explainOf) : []
  }

  private stateOf(index: number): CellState {
    const field = this.checked.find((checked) => checked.index === index)
    if (!field) return 'open'
    return field.correct ? 'correct' : 'wrong'
  }

  /** Checks field `index`, if it is one and still open, against what it accepts now, and locks it for the round. */
  private check(index: number, input: string): void {
    if (this.cells[index] === undefined || this.stateOf(index) !== 'open') return
    this.checked.push({ index, input, correct: isCorrect(input, this.acceptedFormsOf(index, this.checked)) })
  }

  /** Runs a check and records the meter of each field it checked, then the sentence's, if it completed the sentence. */
  private checking(check: () => void): void {
    if (this.complete) return
    const { fields, sentence } = this.roundDeps.meters
    const before = this.fields.map((field) => field.state)
    check()
    const after = this.fields.map((field) => field.state)
    after.forEach((state, i) => {
      if (before[i] === 'open' && state !== 'open') this.roundDeps.record(fields[i]!, state === 'correct')
    })
    if (this.complete && sentence !== undefined) this.roundDeps.record(sentence, after.every((state) => state === 'correct'))
  }
}

/**
 * A dual pair (see the glossary) of a sentence quiz of two fields, what its two fields accept together: a variant of the
 * noun's cell, with a variant of the first blank's word in the form that agrees with it (see agreementOf), its dual form
 * if the noun's is one (`malýma nohama`, `malými nohami`). The noun's variant has its remarks, as their codes; the word's
 * has its own, and `dual` too if it is a dual form that is not also the plain one (`malýma`, never `malých`).
 */
interface DualPair<Remark extends string> {
  readonly word: SentenceVariant<Remark | Dual>
  readonly noun: SentenceVariant<SentenceNounRemark>
}

/**
 * A round of a sentence quiz of two fields: as drawn (see drawSentenceOf), with its dual pairs, worked out once as it is
 * drawn: every variant of the noun's cell of the case and number that is right in the sentence (see fitsPreposition), in
 * order, each with every variant of the word that agrees with it, in the rules' order.
 */
type TwoFieldRound<Noun extends SentenceNounItem, Kind extends string, C extends CaseId, Remark extends string> = SentenceDraw<Noun, Kind, C> & {
  readonly dualPairs: readonly DualPair<Remark>[]
}

/** The ⓘ of a form of the first blank's word: only a dual form has one, which explains the dual. Its other remarks have no explanation. */
const explainWord = (variant: SentenceVariant<string>): ExplainPart | undefined =>
  isDualForm(variant) ? { kind: 'explain', variant: { value: variant.value, remarks: [DUAL] } } : undefined

/** The half of a dual pair each field takes, in field order: the word's field, then the noun's. */
const DUAL_PAIR_HALVES = ['word', 'noun'] as const
type DualPairHalf = (typeof DUAL_PAIR_HALVES)[number]

/** The half of a dual pair that field `index` takes (see DUAL_PAIR_HALVES). */
const halfOfField = (index: number): DualPairHalf => DUAL_PAIR_HALVES[index]!

/** The variants of `half` of `dualPairs`, in their order, each value once (`malých` for `noh` and for `nohou`). */
const variantsOfHalf = <Remark extends string>(dualPairs: readonly DualPair<Remark>[], half: DualPairHalf): SentenceVariant<Remark | SentenceNounRemark>[] => {
  const variants = dualPairs.map((dualPair) => dualPair[half])
  return variants.filter((variant, i) => variants.findIndex((other) => other.value === variant.value) === i)
}

/**
 * Whether a noun's variant is right in a sentence with `preposition`, a governing verb's in its base form, or with none: a
 * form of a set phrase only after the phrase's own (`sna` after `z`, in either form), every other one in any sentence.
 */
const fitsPreposition = (variant: Variant, preposition: string | undefined): boolean =>
  (variant.remarks ?? []).every((remark) => {
    const phrase = setPhrasePrepositionOf(remark)
    return phrase === undefined || phrase === preposition
  })

/**
 * The page of a sentence quiz of two fields without its DOM (see SentenceRoundPage): a word in the first blank and the
 * noun in the second, after the verb form. What fills the first blank, the cases offered and the meters are the quiz's
 * (`deps.rules`, `deps.meters`). The two fields agree: what they accept together is one of the round's dual pairs (see DualPair),
 * never a mix, and the first field checked decides what the other accepts (see acceptedVariants).
 */
export class TwoFieldSentencePage<
  Noun extends SentenceNounItem,
  Kind extends string,
  C extends CaseId,
  Remark extends string = never,
> extends SentenceRoundPage<TwoFieldRound<Noun, Kind, C, Remark>, C> {
  constructor(private readonly deps: TwoFieldSentencePageDeps<Noun, Kind, C, Remark>) {
    super({ ...deps, cases: deps.rules.cases })
  }

  /** What fills the first blank (`adjective`, `pronoun`). */
  get kind(): Kind {
    return this.deps.rules.kind
  }

  /**
   * The round on the page, or undefined when the filter leaves nothing to ask for. The preposition before the fields
   * takes the form the word's first variant needs, of all the round's, whatever a field has narrowed (`s malýma` for
   * `nohama / nohami`).
   */
  get sentence(): Sentence<Kind, C> | undefined {
    if (!this.draw) return undefined
    const { noun, caseId, number, verb, dualPairs } = this.draw
    const lead = leadOf(verb, dualPairs[0]!.word.value, this.deps.prepositionRule)
    return { ...named(this.kind, this.draw[this.kind]), noun: noun.prompt, caseId, number, lead, end: verb ? '.' : '!' }
  }

  /**
   * What each field shows beside its mark, in field order (see answerOf): nothing while it is open; once it is right, the
   * chips of the form typed; once it is wrong, the variants it accepts (see acceptedFormsOf), each with its chips. An ⓘ
   * follows the chips of a form with a remark that has an explanation: any of the noun's, and the word's `dual`, but none
   * of the word's own. None when there is nothing to ask.
   */
  get answerParts(): readonly (readonly AnswerPart<Remark | SentenceNounRemark>[])[] {
    return this.fields.map((_, i) =>
      this.answerOf(i, this.acceptedVariants(i, this.checkedBefore(i)), halfOfField(i) === 'noun' ? (variant) => this.explainNoun(variant) : explainWord),
    )
  }

  /** The ⓘ of a form of the round's noun: it has one if a remark has a shared explanation, or the noun its own. */
  private explainNoun({ value, remarks }: SentenceVariant<string>): ExplainPart | undefined {
    const codes = remarkCodesOf({ value, remarks })
    const explanation = this.draw?.noun.explanation
    if (codes.length === 0 || (explanation === undefined && !codes.some(hasSharedExplanation))) return undefined
    return { kind: 'explain', variant: { value, remarks: codes }, ...(explanation && { explanation }) }
  }

  /** A new round (see drawSentenceOf), with its dual pairs (see TwoFieldRound). */
  protected drawRound(
    filter: CellFilter,
    previous: TwoFieldRound<Noun, Kind, C, Remark> | undefined,
    random: () => number,
  ): TwoFieldRound<Noun, Kind, C, Remark> | undefined {
    const draw = drawSentenceOf(this.deps.rules, this.deps.nouns, this.deps.verbs, filter, previous?.noun, random)
    if (!draw) return undefined
    const { noun, caseId, number, verb } = draw
    const nounVariants = nounCell(noun, caseId, number).acceptedForms.filter((variant) => fitsPreposition(variant, verb?.item.preposition))
    const wordIn = (dual: boolean) => this.deps.rules.acceptedForms(draw[this.kind], agreementOf(noun, caseId, number, dual))
    const plainVariants = wordIn(false)
    // Only where the dual changes the word does its form have the remark: malýma, but malých as for any plural.
    const dualVariants = nounVariants.some(isDualForm)
      ? wordIn(true).map((variant): SentenceVariant<Remark | Dual> =>
          plainVariants.some(({ value }) => value === variant.value) ? variant : { ...variant, remarks: [...(variant.remarks ?? []), DUAL] },
        )
      : []
    const dualPairs = nounVariants.flatMap((variant): DualPair<Remark>[] =>
      (isDualForm(variant) ? dualVariants : plainVariants).map((word) => ({ word, noun: { value: variant.value, remarks: sentenceNounRemarksOf(variant) } })),
    )
    return { ...draw, dualPairs }
  }

  /** The first blank's cell and the noun's, each with every form of its half of the round's dual pairs. */
  protected cellsOf({ dualPairs, caseId, number }: TwoFieldRound<Noun, Kind, C, Remark>): Cell[] {
    const ids = [this.kind, nounCellId(caseId, number)]
    return DUAL_PAIR_HALVES.map((half, i) => ({ id: ids[i]!, acceptedForms: variantsOfHalf(dualPairs, half).map(({ value }) => ({ value })) }))
  }

  /** What field `index` accepts once `before` were checked before it: see acceptedVariants. */
  protected acceptedFormsOf(index: number, before: readonly CheckedField[]): readonly string[] {
    return this.acceptedVariants(index, before).map(({ value }) => value)
  }

  /**
   * The variants field `index` accepts, in the order of the noun's variants, once `before` were checked before it: the
   * first of the two fields to be checked decides. If it was right, the other accepts only what makes a dual pair with
   * it (`nohami` after `malými`); if it was wrong, or nothing was checked before, every variant of the round's dual pairs.
   */
  private acceptedVariants(index: number, before: readonly CheckedField[]): readonly SentenceVariant<Remark | SentenceNounRemark>[] {
    const dualPairs = this.draw?.dualPairs ?? []
    const first = before[0]
    const right = first?.correct ? dualPairs.filter((dualPair) => isCorrect(first.input, [dualPair[halfOfField(first.index)].value])) : dualPairs
    return variantsOfHalf(right, halfOfField(index))
  }
}
