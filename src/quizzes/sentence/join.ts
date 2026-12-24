import type { Cell, Item } from '../../core/cell'
import type { Join, JoinInputs } from '../../datasets/join'
import type { AdjectiveToFit, Category } from '../adjective-noun-declension/categories'
import type { GoverningVerb } from '../adjective-noun-declension/governing-verbs'
import type { AdjectiveItem, AdjectiveNounItem } from '../adjective-noun-declension/items'
import {
  isSentenceNounRemark,
  needsOwnExplanation,
  PERSONS,
  type GoverningVerbItem,
  type Person,
  type SentenceNounItem,
} from '../adjective-noun-declension/sentence-items'
import type { NounItem } from '../noun-declension'

// The join of the sentence quizzes: they have the same nouns and governing verbs, so one join makes every one's items,
// and adjectives with nouns gives it its adjectives too. The page runs it when a sentence quiz opens and trusts its
// inputs; check-data runs it too, and checks them (scripts/joins).

/** An entry of the noun list, as the list writes it. */
export interface NounListEntry {
  readonly noun: string
  readonly gender: string
  /** The gender the plural agrees in, where it differs. */
  readonly 'plural-gender'?: string
  readonly categories: readonly Category[]
}

/** An entry of the adjective list, as the list writes it. */
export interface AdjectiveListEntry extends AdjectiveToFit {
  readonly adjective: string
}

/** A dataset the join reads: its name (the pool key), for the messages, and its items. */
export interface InputDataset<Read> {
  readonly name: string
  readonly items: readonly Read[]
}

/** What the join of a sentence quiz reads. */
export interface SentenceInputs {
  /** The noun list, which alone decides which nouns the quiz has. */
  readonly nounList: readonly NounListEntry[]
  /** The adjective list, in adjectives with nouns only. */
  readonly adjectiveList?: readonly AdjectiveListEntry[]
  /** The noun dataset: the cells of each noun of the noun list. */
  readonly nouns: InputDataset<NounItem>
  /** The verb dataset: the forms of the governing verbs. */
  readonly verbs: InputDataset<Item>
  readonly governingVerbs: readonly GoverningVerb[]
}

/** The join of a sentence quiz (see joinSentenceItems), which also says what its inputs are, for what checks them. */
export interface SentenceJoin extends Join {
  /** What the join reads, from the datasets and lists it names and the governing verbs. The inputs are taken as they are. */
  read(inputs: JoinInputs): SentenceInputs
}

/**
 * The items of a sentence quiz: the nouns in noun list order, then the adjectives, if the quiz has an adjective list, in
 * its order, then the governing verbs in module order. Throws, naming it, if a listed noun or a governing verb is not in
 * its dataset: neither is ever skipped quietly.
 */
export function joinSentenceItems({ nounList, adjectiveList = [], nouns, verbs, governingVerbs }: SentenceInputs): AdjectiveNounItem[] {
  const nounOf = byPrompt(nouns)
  const verbOf = byPrompt(verbs)
  return [
    ...nounList.map((entry) => sentenceNoun(entry, nounOf(entry.noun, nounName(entry.noun), 'noun'))),
    ...adjectiveList.map(sentenceAdjective),
    ...governingVerbs.map((entry) => sentenceVerb(entry, verbOf(entry.verb, governingVerbName(entry), 'verb'))),
  ]
}

/** How a problem names a noun: `noun "pes"`. */
export const nounName = (noun: string): string => `noun ${JSON.stringify(noun)}`

/** How a problem names a governing verb, by its verb and its preposition: `governing verb "jít do"`. */
export const governingVerbName = ({ verb, preposition }: Pick<GoverningVerb, 'verb' | 'preposition'>): string =>
  `governing verb ${JSON.stringify(preposition === undefined ? verb : `${verb} ${preposition}`)}`

/** Looks up an item of `dataset` by its prompt; without one, throws that `what` is not a `kind` of the dataset. */
function byPrompt<Read extends Item>({ name, items }: InputDataset<Read>): (prompt: string, what: string, kind: string) => Read {
  const found = new Map(items.map((item) => [item.prompt, item]))
  return (prompt, what, kind) => {
    const item = found.get(prompt)
    if (!item) throw new Error(`${what} is not a ${kind} of ${name}`)
    return item
  }
}

/**
 * The noun of a noun list entry: the entry's genders and categories, and the cells of `item`, its item of the noun
 * dataset, without the variants no sentence takes (see sentenceCell), with its explanation only if a variant it keeps
 * needs it (see needsOwnExplanation).
 */
function sentenceNoun(entry: NounListEntry, item: NounItem): SentenceNounItem {
  const cells = item.cells.map(sentenceCell)
  const pluralGender = entry['plural-gender']
  return {
    kind: 'noun',
    prompt: entry.noun,
    gender: entry.gender,
    ...(pluralGender === undefined ? {} : { pluralGender }),
    categories: [...entry.categories],
    ...(item.explanation !== undefined && needsOwnExplanation(cells) ? { explanation: item.explanation } : {}),
    cells,
  }
}

/**
 * A noun dataset cell as a sentence quiz asks it: without the variants that are right in no sentence of it, those only for
 * before another noun or for a set phrase with no preposition, each other one in its place with its remarks (see
 * isSentenceNounRemark).
 */
const sentenceCell = (cell: Cell): Cell => ({
  id: cell.id,
  acceptedForms: cell.acceptedForms.filter(({ remarks = [] }) => remarks.every(isSentenceNounRemark)),
})

/** The adjective of an adjective list entry: the categories it fits and the nouns it names, whichever the entry has. */
const sentenceAdjective = ({ adjective, categories, nouns }: AdjectiveListEntry): AdjectiveItem => ({
  kind: 'adjective',
  adjective,
  ...(categories === undefined ? {} : { categories: [...categories] }),
  ...(nouns === undefined ? {} : { nouns: [...nouns] }),
})

/**
 * A governing verb with its forms from `item`, its item of the verb dataset: the first variant of each person, unless the
 * entry names another. A reflexive verb's forms have its particle, as there (`bojím se`).
 */
function sentenceVerb({ verb, subject, preposition, case: caseId, categories, show }: GoverningVerb, item: Item): GoverningVerbItem {
  const formOf = (person: Person) => show?.[person] ?? item.cells.find((cell) => cell.id === person)!.acceptedForms[0]!.value
  return {
    kind: 'verb',
    verb,
    ...(subject === undefined ? {} : { subject }),
    ...(preposition === undefined ? {} : { preposition }),
    case: caseId,
    ...(categories === undefined ? {} : { categories: [...categories] }),
    forms: Object.fromEntries(PERSONS.map((person) => [person, formOf(person)])) as Record<Person, string>,
  }
}
