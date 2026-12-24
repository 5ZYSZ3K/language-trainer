import type { Cell, Item } from '../../src/core/cell'
import type { Contract } from '../../src/core/contract'
import { isRecord } from '../../src/core/is-record'
import { categoriesProblems, fitCategoriesProblems } from '../../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import type { AdjectiveItem, AdjectiveNounItem } from '../../src/quizzes/adjective-noun-declension/items'
import { GOVERNING_CASES, PERSONS, type GoverningCase, type GoverningVerbItem, type SentenceNounItem } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import { agreementOf, agreementsOf, type AgreementForm } from '../../src/quizzes/adjective-noun-declension/sentence-page'
import { nounDeclensionContract, partsOf, type NounItem } from '../../src/quizzes/noun-declension'
import type { CaseId } from '../../src/quizzes/noun-declension/cells'
import { setPhrasePrepositionOf } from '../../src/quizzes/noun-declension/remarks'
import { governingVerbName, joinSentenceItems, nounName, type AdjectiveListEntry, type InputDataset, type NounListEntry, type SentenceInputs } from '../../src/quizzes/sentence/join'
import type { SentenceJoin } from '../../src/quizzes/sentence/joins.cs'
import { verbPresentTenseContract } from '../../src/quizzes/verb-present-tense'
import { contractProblems, type JoinCheck, type JoinCheckResult } from './check'
import { verbGaps, verbGapWarning } from './gaps'
import { faultyEntryProblem, listEntries } from './list-entries'

// What check-data checks of the join of every sentence quiz (src/quizzes/sentence/join.ts), which trusts its inputs. Each
// quiz adds what only it can say (see SentenceChecks): whether its table or generator has a form for every cell it asks.

/** What the check of one sentence quiz adds to what they all share. */
export interface SentenceChecks {
  /** The quiz's contract, which every item made must satisfy. */
  readonly contract: Contract<AdjectiveNounItem>
  /** The genders a `plural-gender` may be: those the quiz's generator or table declines by. */
  readonly genders: readonly string[]
  /** What it checks of its adjective list, where it has one: adjectives with nouns only. */
  readonly adjectives?: AdjectiveChecks
  /** Every problem with a noun made (`name` names it): a cell its first blank's word has no form in. */
  nounProblems?(noun: SentenceNounItem, name: string): string[]
  /** What the quiz warns about, beyond the gaps of the cases, which every sentence quiz warns about. It is given the items made, by kind. */
  warnings?(made: MadeItems): string[]
}

/** What adjectives with nouns checks of its adjective list. */
export interface AdjectiveChecks {
  /** The entries without a problem of their own, which the join can use. */
  readonly usable: readonly AdjectiveListEntry[]
  /** Every problem of the entries, read on their own and against the noun list. */
  readonly problems: readonly string[]
  /** Every problem of the entries with `nouns`, the nouns made that have no problem. */
  problemsWith(nouns: readonly SentenceNounItem[]): string[]
}

/** The items of a sentence quiz by kind, each in dataset order. */
export interface MadeItems {
  readonly nouns: readonly SentenceNounItem[]
  readonly adjectives: readonly AdjectiveItem[]
  readonly verbs: readonly GoverningVerbItem[]
}

/**
 * Checks the join of a sentence quiz: its inputs, which may be anything that is JSON, and the items it makes of them. The
 * join itself runs on the part of the inputs it can use, all of them when nothing is wrong, so that a problem of one
 * entry does not hide another's.
 *
 * Every problem is listed: a noun of the noun list that is not in the noun dataset, or whose gender differs there; a
 * plural gender that is not one of `genders`; a noun's `categories` that are missing or not a list of categories, each
 * once (an empty list is a noun with no category); a governing verb that is not in the verb dataset or names a variant it
 * lacks, or whose `categories` are empty or not a list of categories, each once; a case other than the vocative with no
 * governing verb; a cell left with no variant for every sentence (see cellLeftWithoutVariant); what the quiz's own checks
 * find; and an item made that breaks the quiz's contract or repeats the key of an earlier one.
 *
 * With no problem, it warns, one line per governing case, about the nouns that are never asked in the case: they have a
 * form in it, but no governing verb of the case fits them (see verbGaps). That is a gap, not a mistake. Then come the
 * quiz's own warnings.
 */
export function checkSentenceJoin(inputs: SentenceInputs, { contract, genders, adjectives, nounProblems, warnings }: SentenceChecks): JoinCheckResult {
  const problems: string[] = []
  const nounDataset = validItems<NounItem>(inputs.nouns, (item) => nounDeclensionContract.validateItem(item))
  const verbDataset = validItems<Item>(inputs.verbs, (item) => verbPresentTenseContract.validateItem(item))
  const { usable: nounList, faulty } = checkNounList(inputs, nounDataset, genders, problems)
  if (adjectives) problems.push(...adjectives.problems)
  const governingVerbs = checkGoverningVerbs(inputs, verbDataset, problems)

  const items = joinSentenceItems({
    nounList,
    ...(adjectives && { adjectiveList: adjectives.usable }),
    nouns: { name: inputs.nouns.name, items: [...nounDataset.valid.values()] },
    verbs: { name: inputs.verbs.name, items: [...verbDataset.valid.values()] },
    governingVerbs,
  })
  const made: MadeItems = {
    nouns: items.filter((item) => item.kind === 'noun'),
    adjectives: items.filter((item) => item.kind === 'adjective'),
    verbs: items.filter((item) => item.kind === 'verb'),
  }

  for (const noun of made.nouns) {
    const name = nounName(noun.prompt)
    const left = noun.cells.filter(cellLeftWithoutVariant).map(({ id }) => `${name}: no variant of its ${id} is left: each is right only before another noun or in a set phrase`)
    const found = [...left, ...(nounProblems?.(noun, name) ?? [])]
    if (found.length > 0) faulty.add(noun.prompt)
    problems.push(...found)
  }
  const isFaulty = (item: AdjectiveNounItem) => item.kind === 'noun' && faulty.has(item.prompt)
  if (adjectives) problems.push(...adjectives.problemsWith(made.nouns.filter((noun) => !isFaulty(noun))))

  // Whatever the join makes must satisfy the quiz's contract; a noun with a problem of its own has said enough.
  problems.push(...contractProblems(contract, items.filter((item) => !isFaulty(item)), itemName))

  if (problems.length > 0) return { items: [], problems, warnings: [] }
  return { items, problems, warnings: [...verbGaps(made.nouns, made.verbs).map(verbGapWarning), ...(warnings?.(made) ?? [])] }
}

/** How a problem names an adjective: `adjective "hodný"`. */
export const adjectiveName = (adjective: string): string => `adjective ${JSON.stringify(adjective)}`

const itemName = (item: AdjectiveNounItem): string =>
  item.kind === 'noun' ? nounName(item.prompt) : item.kind === 'adjective' ? adjectiveName(item.adjective) : governingVerbName(item)

/** The valid items of a dataset by prompt, and the prompts of the invalid ones (checkData says what is wrong with them). */
interface ValidItems<Read> {
  readonly valid: ReadonlyMap<string, Read>
  readonly invalid: ReadonlySet<string>
}

function validItems<Read>({ items }: InputDataset<Read>, validate: (item: unknown) => string[]): ValidItems<Read> {
  const valid = new Map<string, Read>()
  const invalid = new Set<string>()
  for (const item of items) {
    const prompt = isRecord(item) ? item.prompt : undefined
    if (typeof prompt !== 'string') continue
    if (validate(item).length === 0) valid.set(prompt, item)
    else invalid.add(prompt)
  }
  return { valid, invalid }
}

/** Why a noun or a verb (`kind`) that the join needs cannot be taken from its dataset. */
const notThere = (what: string, prompt: string, kind: string, dataset: string, { invalid }: ValidItems<unknown>): string =>
  invalid.has(prompt) ? `${what} is not a valid item of ${dataset} (its problems are listed with that dataset's)` : `${what} is not a ${kind} of ${dataset}`

/**
 * Checks the entries of the noun list against the noun dataset, and gives those the join can use: a noun of the dataset
 * whose gender the two agree on and whose plural gender the quiz knows. By any other gender, the first blank's word would
 * fail in every cell for the gender, not for the word. A noun whose categories cannot be used is given without any, to
 * find its other problems, and is among the `faulty`.
 */
function checkNounList(
  inputs: SentenceInputs,
  dataset: ValidItems<NounItem>,
  genders: readonly string[],
  problems: string[],
): { usable: NounListEntry[]; faulty: Set<string> } {
  const usable: NounListEntry[] = []
  const faulty = new Set<string>()
  const nounList: unknown = inputs.nounList
  if (!Array.isArray(nounList)) {
    problems.push('the noun list must be a list of nouns')
    return { usable, faulty }
  }
  for (const listed of listEntries(nounList, 'noun')) {
    if (listed.fault !== undefined) {
      problems.push(faultyEntryProblem(listed, 'noun', 'a noun, its gender and its categories'))
      continue
    }
    const { entry, name: prompt } = listed
    const noun = nounName(prompt)

    // Every problem of this noun is listed: a check is left out only where it cannot run.
    const item = dataset.valid.get(prompt)
    const sameGender = item?.gender !== undefined && entry.gender === item.gender
    if (!item) problems.push(notThere(noun, prompt, 'noun', inputs.nouns.name, dataset))
    else if (item.gender === undefined) problems.push(`${noun} has no gender in ${inputs.nouns.name}`)
    else if (!sameGender) problems.push(`${noun} is ${JSON.stringify(entry.gender)} in the noun list but ${JSON.stringify(item.gender)} in ${inputs.nouns.name}`)

    const pluralGender = entry['plural-gender']
    const knownPluralGender = pluralGender === undefined || (typeof pluralGender === 'string' && genders.includes(pluralGender))
    if (!knownPluralGender) problems.push(`${noun} has the plural gender ${JSON.stringify(pluralGender)}, which is not one of ${genders.join(', ')}`)

    const wrongCategories =
      entry.categories === undefined
        ? [`${noun} has no categories (an empty list is a noun with no category)`]
        : categoriesProblems(entry.categories).map((problem) => `${noun}: ${problem}`)
    problems.push(...wrongCategories)

    if (!sameGender || !knownPluralGender) continue
    if (wrongCategories.length > 0) faulty.add(prompt)
    usable.push((wrongCategories.length > 0 ? { ...entry, categories: [] } : entry) as unknown as NounListEntry)
  }
  return { usable, faulty }
}

/** Checks the governing verbs against the verb dataset, and that every governing case has one; gives those the join can use. */
function checkGoverningVerbs({ verbs, governingVerbs }: SentenceInputs, dataset: ValidItems<Item>, problems: string[]): GoverningVerb[] {
  const usable = governingVerbs.filter((entry) => {
    const what = governingVerbName(entry)
    const item = dataset.valid.get(entry.verb)
    const found = item ? shownVariantProblems(entry, item).map((problem) => `${what} ${problem}`) : [notThere(what, entry.verb, 'verb', verbs.name, dataset)]
    if (entry.categories !== undefined) found.push(...fitCategoriesProblems(entry.categories).map((problem) => `${what}: ${problem}`))
    problems.push(...found)
    return found.length === 0
  })
  for (const caseId of GOVERNING_CASES) {
    if (!governingVerbs.some((entry) => entry.case === caseId)) problems.push(`no governing verb is followed by the case ${caseId}`)
  }
  return usable
}

/** Every person for which a governing verb names a variant (`show`) that its verb does not have. */
const shownVariantProblems = ({ show }: GoverningVerb, item: Item): string[] =>
  PERSONS.flatMap((person) => {
    const shown = show?.[person]
    const variants = item.cells.find((cell) => cell.id === person)!.acceptedForms.map((variant) => variant.value)
    if (shown === undefined || variants.includes(shown)) return []
    return [`shows ${JSON.stringify(shown)} for ${person}, which is not a variant of its ${person} (${variants.join(', ')})`]
  })

/**
 * Whether a sentence cell has no variant that every sentence takes: none at all, or only those of a set phrase, which a
 * sentence without its preposition refuses.
 */
const cellLeftWithoutVariant = (cell: Cell): boolean =>
  cell.acceptedForms.every(({ remarks = [] }) => remarks.some((remark) => setPhrasePrepositionOf(remark) !== undefined))

/**
 * One lookup of the first blank's word in a form, as a quiz's table gives it: the values of its variants, and, where the
 * word has more than one lookup in a form, which one this is, as a problem names it after the cell (`for svůj`, `after
 * the verb`).
 */
export interface WordLookup {
  readonly values: readonly string[]
  readonly where?: string
}

/** The lookups of the first blank's word in `form`, the form it takes in one cell of a noun (see WordLookup). */
export type WordLookups = (form: AgreementForm<GoverningCase>) => readonly WordLookup[]

/**
 * A noun's cell `cellId` as a problem names it for `form`, a form of the first blank's word that agrees with the
 * cell: the cell id, followed by `(dual)` for a form that agrees with a dual form (`ins-pl (dual)`).
 */
const agreementCellName = (cellId: string, form: Pick<AgreementForm, 'dual'>): string => (form.dual ? `${cellId} (dual)` : cellId)

/**
 * The `nounProblems` of a sentence quiz whose first blank's word is a pronoun, which has no vocative (demonstratives with
 * nouns, personal pronouns, possessives with nouns): a noun is refused at the first of its cells, the vocative ones aside,
 * where `lookups`, given a form the word takes there (see firstFormProblem), throws or gives a lookup with no form but
 * blanks; `word` names the word in the message (`the demonstrative pronoun`).
 */
export const pronounProblems =
  (word: string, lookups: WordLookups): Required<SentenceChecks>['nounProblems'] =>
  (noun, name) => {
    const problem = formProblem(noun, lookups)
    return problem === undefined ? [] : [`${name}: ${word} has no form in ${problem}`]
  }

/**
 * Where, and why, the first blank's word has no form for `noun` (see pronounProblems): the first of its forms (see
 * firstFormProblem) where `lookups` throws, with its message, or gives a lookup with no form but blanks, with which one
 * it is.
 */
function formProblem(noun: SentenceNounItem, lookups: WordLookups): string | undefined {
  return firstFormProblem(noun, GOVERNING_CASES, (form, where) => {
    const empty = lookups(form).find(({ values }) => values.every((value) => value.trim() === ''))
    if (empty) return empty.where === undefined ? where : `${where} ${empty.where}`
    return undefined
  })
}

/**
 * The first problem with the forms the first blank's word takes in `noun`'s cells of `cases`, as the checks go through them: in
 * cell order, every agreement of a cell (see agreementsOf), and its plain one too where the cell has only dual forms
 * (`rukama`). Every page declines the word in its plain form: personal pronouns' in it alone, a quiz of two fields to
 * tell the word's dual form from its plain one (`malýma` has the `dual` remark, `malých` has none).
 *
 * `problemIn` gives the problem with one form, if it has one, given where it is: its cell as agreementCellName names it
 * (`ins-pl (dual)`), followed by `of` if there is one (`of the noun "noha"`). If it throws, the problem is where, with
 * the message.
 */
export function firstFormProblem<C extends CaseId>(
  noun: SentenceNounItem,
  cases: readonly C[],
  problemIn: (form: AgreementForm<C>, where: string) => string | undefined,
  of?: string,
): string | undefined {
  const asked = (caseId: CaseId): caseId is C => (cases as readonly CaseId[]).includes(caseId)
  for (const cell of noun.cells) {
    const parts = partsOf(cell.id)
    if (!parts || !asked(parts.caseId)) continue
    const agreements = agreementsOf(noun, parts.caseId, parts.number)
    const forms = agreements.some((form) => !form.dual) ? agreements : [...agreements, agreementOf(noun, parts.caseId, parts.number)]
    for (const form of forms) {
      const where = of === undefined ? agreementCellName(cell.id, form) : `${agreementCellName(cell.id, form)} ${of}`
      try {
        const problem = problemIn(form, where)
        if (problem !== undefined) return problem
      } catch (error) {
        return `${where}: ${error instanceof Error ? error.message : String(error)}`
      }
    }
  }
  return undefined
}

/** What makes the check of a Czech sentence quiz's join: its npm script, and how it checks the join's inputs. */
export interface CzechSentenceCheck<Declension> {
  readonly join: SentenceJoin
  /** The npm script that writes the dataset. */
  readonly command: string
  /** What declines the quiz's first blank's word, by language id: its generators or its tables. */
  readonly declensions: Readonly<Partial<Record<string, Declension>>>
  /** What `declensions` holds, as the problem names it when there is none for Czech (`demonstrative pronoun table`). */
  readonly declensionName: string
  /** Checks what the join reads, with the Czech generator or table. */
  check(inputs: SentenceInputs, declension: Declension): JoinCheckResult
}

/** The check of a Czech sentence quiz's join, with the Czech one of `declensions`; that there is none is a problem. */
export function czechSentenceCheck<Declension>({ join, command, declensions, declensionName, check }: CzechSentenceCheck<Declension>): JoinCheck {
  return {
    join,
    command,
    check(inputs) {
      const declension = declensions.cs
      if (!declension) return { items: [], problems: [`there is no Czech ${declensionName}`], warnings: [] }
      return check(join.read(inputs), declension)
    },
  }
}
