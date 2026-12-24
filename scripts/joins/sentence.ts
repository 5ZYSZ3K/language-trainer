import type { Cell, Item } from '../../src/core/cell'
import type { Contract } from '../../src/core/contract'
import { isRecord } from '../../src/core/is-record'
import { datasetPath, poolKey, type Pool } from '../../src/datasets/pool'
import { categoriesProblems, fitCategoriesProblems, type Category } from '../../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { czechGoverningVerbs } from '../../src/quizzes/adjective-noun-declension/governing-verbs.cs'
import {
  GOVERNING_CASES,
  isGoverningCase,
  isSentenceNounRemark,
  needsOwnExplanation,
  PERSONS,
  type GoverningCase,
  type GoverningVerbItem,
  type Person,
  type SentenceNounItem,
} from '../../src/quizzes/adjective-noun-declension/sentence-items'
import { agreementOf, agreementsOf, type AgreementForm } from '../../src/quizzes/adjective-noun-declension/sentence-page'
import { nounDeclensionContract, partsOf, type NounItem } from '../../src/quizzes/noun-declension'
import type { CaseId } from '../../src/quizzes/noun-declension/cells'
import { setPhrasePrepositionOf } from '../../src/quizzes/noun-declension/remarks'
import { verbPresentTenseContract } from '../../src/quizzes/verb-present-tense'
import { verbGaps, verbGapWarning } from './gaps'
import { parseInput, type Join, type JoinResult } from './join'
import { faultyEntryProblem, listEntries } from './list-entries'

// What the joins of the sentence quizzes share: they read the same noun list, noun and verb datasets and governing
// verbs, and make the same governing verb items; each makes its nouns its own way (see SentenceNounRules), and
// adjectives with nouns makes its adjectives too (see SentenceWordRules).

/** A dataset the join reads: its name (the pool key), for the messages, and its items, as parsed. */
export interface InputDataset {
  readonly name: string
  readonly items: readonly unknown[]
}

/** What every sentence quiz's join reads. */
export interface SentenceJoinInputs {
  /** The noun list, as parsed: `[{ "noun", "gender", "plural-gender"?, "categories" }, ...]`. */
  readonly nounList: unknown
  /** The noun dataset: the cells and gender of each noun of the noun list. */
  readonly nouns: InputDataset
  /** The verb dataset: the forms of the governing verbs. */
  readonly verbs: InputDataset
  readonly governingVerbs: readonly GoverningVerb[]
}

/** How one sentence quiz makes its nouns from the noun list, beyond what they all share. */
export interface SentenceNounRules<Noun extends SentenceNounItem> {
  /** The genders a `plural-gender` may be: those the quiz's generator or table declines by. */
  readonly genders: readonly string[]
  /** The quiz's item for a noun, from what every sentence quiz has of it. */
  make(noun: SentenceNounItem): Noun
  /** Every problem with the item made (`noun` names it in the messages): a cell its first blank's word has no form in. */
  problems(item: Noun, noun: string): string[]
}

/** How one sentence quiz makes its governing verb items from what they all share (see GoverningVerbItem). */
export interface SentenceVerbRules<Verb extends GoverningVerbItem> {
  /** The quiz's item for a governing verb, adding every problem with it to `problems` (`verb` names it in the messages). */
  make(item: GoverningVerbItem, verb: string, problems: string[]): Verb
  /**
   * What the quiz warns about its verbs, beyond the gaps of the cases, which every sentence quiz warns about: the gaps of
   * the positions of personal pronouns. It is given the nouns and the verbs of the dataset, once the join has made it.
   */
  warnings?(nouns: readonly SentenceNounItem[], verbs: readonly Verb[]): string[]
}

/**
 * How a sentence quiz makes the items of its first blank's words, where its dataset holds them: the adjectives of
 * adjectives with nouns. The other quizzes have none: a table of the page declines their pronoun.
 */
export interface SentenceWordRules<Noun extends SentenceNounItem, Word> {
  /**
   * The quiz's items for the words, in dataset order, adding every problem with them to `problems`. `nouns` are the nouns
   * the join made: those of the noun list that have no problem.
   */
  make(nouns: readonly Noun[], problems: string[]): Word[]
  /** What names an item where it breaks the contract: `adjective "hodný"`. */
  name(item: Word): string
  /** What the quiz warns about its words. It is given the nouns and the words of the dataset, once the join has made it. */
  warnings?(nouns: readonly Noun[], words: readonly Word[]): string[]
}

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
 * A noun's cell `cellId` as a join's problem names it for `form`, a form of the first blank's word that agrees with the
 * cell: the cell id, followed by `(dual)` for a form that agrees with a dual form (`ins-pl (dual)`).
 */
const agreementCellName = (cellId: string, form: Pick<AgreementForm, 'dual'>): string => (form.dual ? `${cellId} (dual)` : cellId)

/**
 * The nouns of a sentence quiz whose first blank's word has no vocative (demonstratives with nouns, personal pronouns,
 * possessives with nouns): each without its vocative cells, which the quiz never asks. A noun is refused at the first of
 * its cells where `lookups`, given a form the word takes there (see firstFormProblem), throws or gives a lookup with no
 * form but blanks; `word` names the word in the message (`the demonstrative pronoun`).
 */
export function nounsWithoutVocative(genders: readonly string[], word: string, lookups: WordLookups): SentenceNounRules<SentenceNounItem> {
  return {
    genders,
    make: ({ cells, ...noun }) => ({ ...noun, cells: cells.filter((cell) => isGoverningCase(partsOf(cell.id)?.caseId)) }),
    problems(item, noun) {
      const problem = formProblem(item, lookups)
      return problem === undefined ? [] : [`${noun}: ${word} has no form in ${problem}`]
    },
  }
}

/**
 * Where, and why, the first blank's word has no form for `noun` (see nounsWithoutVocative): the first of its forms (see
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
 * The first problem with the forms the first blank's word takes in `noun`'s cells of `cases`, as a join checks them: in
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

/** The governing verb items as they are: what adjectives with nouns and demonstratives with nouns make. */
export const VERBS_AS_THEY_ARE: SentenceVerbRules<GoverningVerbItem> = { make: (item) => item }

/**
 * The dataset of a sentence quiz, joined from the noun list, the noun and verb datasets and the governing verbs: the
 * nouns in noun list order (each made by `rules`, from its noun dataset cells without the variants that no sentence
 * takes, see sentenceCell, with the noun list's categories, and with its explanation if a variant it keeps needs it,
 * see needsOwnExplanation), then the items of the first blank's words, if the quiz has any (made by `wordRules`), then
 * the verbs in module order (each made by `verbRules` from its GoverningVerbItem). A verb's forms are the first variant
 * of each person, unless the entry names another.
 * Nothing is made, and every problem is listed, if a noun of the noun list is not in the noun dataset or its gender
 * differs there, a plural gender is not one of `rules.genders`, a noun's `categories` are missing or not a list of
 * categories, each once (an empty list is a noun with no category), a cell it asks is left with no variant for every
 * sentence (see cellLeftWithoutVariant), the quiz's own checks fail (`rules.problems`, `wordRules.make`,
 * `verbRules.make`), a governing verb is not in the verb dataset or names a variant it lacks, a governing verb's
 * `categories` are empty or not a list of categories, each once, a case other than the vocative has no governing verb,
 * or an item made breaks `contract`. A verb item has `categories` only when its governing verb does.
 *
 * With the dataset made, it warns, one line per governing case, about the nouns that are never asked in the case: they
 * have a form in it, but no governing verb of the case fits them (see verbGaps). That is a gap, not a mistake. Then come
 * the quiz's own warnings, about its words (`wordRules.warnings`) and about its verbs (`verbRules.warnings`).
 */
export function joinSentenceQuiz<Noun extends SentenceNounItem, Verb extends GoverningVerbItem, Word = never>(
  inputs: SentenceJoinInputs,
  rules: SentenceNounRules<Noun>,
  contract: Contract<Noun | Word | Verb>,
  verbRules: SentenceVerbRules<Verb>,
  wordRules?: SentenceWordRules<Noun, Word>,
): JoinResult<Noun | Word | Verb> {
  const problems: string[] = []
  const nouns = joinNouns(inputs, rules, problems)
  const words = wordRules?.make(nouns, problems) ?? []
  const verbs = joinVerbs(inputs, verbRules, problems)

  for (const caseId of GOVERNING_CASES) {
    if (!inputs.governingVerbs.some((entry) => entry.case === caseId)) problems.push(`no governing verb is followed by the case ${caseId}`)
  }

  // Whatever the join makes must satisfy the quiz's contract: a dataset holds only valid items.
  const check = <Made extends Noun | Word | Verb>(made: readonly Made[], name: (item: Made) => string): void => {
    for (const item of made) for (const problem of contract.validateItem(item)) problems.push(`${name(item)}: ${problem}`)
  }
  check(nouns, (noun) => `noun ${JSON.stringify(noun.prompt)}`)
  if (wordRules) check(words, (word) => wordRules.name(word))
  check(verbs, (verb) => `governing verb ${JSON.stringify(verbName(verb))}`)
  if (problems.length > 0) return { items: [], problems, warnings: [] }
  const warnings = [...verbGaps(nouns, verbs).map(verbGapWarning), ...(wordRules?.warnings?.(nouns, words) ?? []), ...(verbRules.warnings?.(nouns, verbs) ?? [])]
  return { items: [...nouns, ...words, ...verbs], problems, warnings }
}

const verbName = ({ verb, preposition }: { verb: string; preposition?: string }) => (preposition === undefined ? verb : `${verb} ${preposition}`)

/** The valid items of a dataset by prompt, and the prompts of the invalid ones (check-data says what is wrong with them). */
function byPrompt<T extends Item>(dataset: InputDataset, validate: (value: unknown) => string[]): { valid: Map<string, T>; invalid: Set<string> } {
  const valid = new Map<string, T>()
  const invalid = new Set<string>()
  for (const item of dataset.items) {
    const prompt = isRecord(item) ? item.prompt : undefined
    if (typeof prompt !== 'string') continue
    if (validate(item).length === 0) valid.set(prompt, item as T)
    else invalid.add(prompt)
  }
  return { valid, invalid }
}

function joinNouns<Noun extends SentenceNounItem>({ nounList, nouns }: SentenceJoinInputs, rules: SentenceNounRules<Noun>, problems: string[]): Noun[] {
  if (!Array.isArray(nounList)) {
    problems.push('the noun list must be a list of nouns')
    return []
  }
  const { valid, invalid } = byPrompt<NounItem>(nouns, (value) => nounDeclensionContract.validateItem(value))
  const joined: Noun[] = []

  for (const listed of listEntries(nounList, 'noun')) {
    if (listed.fault !== undefined) {
      problems.push(faultyEntryProblem(listed, 'noun', 'a noun, its gender and its categories'))
      continue
    }
    const { entry, name: prompt } = listed
    const noun = `noun ${JSON.stringify(prompt)}`

    // Every problem of this noun is listed: a check is left out only where it cannot run.
    const before = problems.length
    const item = valid.get(prompt)
    if (!item) {
      problems.push(invalid.has(prompt) ? `${noun} is not a valid item of ${nouns.name} (npm run check-data says why)` : `${noun} is not a noun of ${nouns.name}`)
    } else if (item.gender === undefined) {
      problems.push(`${noun} has no gender in ${nouns.name}`)
    } else if (entry.gender !== item.gender) {
      problems.push(`${noun} is ${JSON.stringify(entry.gender)} in the noun list but ${JSON.stringify(item.gender)} in ${nouns.name}`)
    }

    const pluralGender = entry['plural-gender']
    const knownPluralGender = pluralGender === undefined || (typeof pluralGender === 'string' && rules.genders.includes(pluralGender))
    if (!knownPluralGender) {
      problems.push(`${noun} has the plural gender ${JSON.stringify(pluralGender)}, which is not one of ${rules.genders.join(', ')}`)
    }

    const categories = categoriesOf(entry, noun, problems)

    // Without the noun there are no cells to look at.
    if (!item) continue

    // The first blank's word is declined only by a gender the two agree on and a plural gender the quiz knows: by any
    // other, every cell would fail for the gender, not for the word. It is declined whatever the categories are: a noun
    // whose categories cannot be used is made without any, to list its other problems, and is not joined.
    if (item.gender === undefined || entry.gender !== item.gender || !knownPluralGender) continue
    const made = rules.make({
      kind: 'noun',
      prompt,
      gender: item.gender,
      ...(typeof pluralGender === 'string' ? { pluralGender } : {}),
      categories: categories ?? [],
      ...(item.explanation === undefined ? {} : { explanation: item.explanation }),
      cells: item.cells.map(sentenceCell),
    })
    if (!needsOwnExplanation(made.cells)) delete made.explanation
    for (const { id } of made.cells.filter(cellLeftWithoutVariant)) {
      problems.push(`${noun}: no variant of its ${id} is left: each is right only before another noun or in a set phrase`)
    }
    problems.push(...rules.problems(made, noun))
    if (problems.length === before) joined.push(made)
  }
  return joined
}

/**
 * The categories of a noun list entry, as they are: in the entry's order, none for a noun with no category. Undefined,
 * with every problem, if the entry has no `categories` or they are not a list of categories, each once.
 */
function categoriesOf(entry: Record<string, unknown>, noun: string, problems: string[]): Category[] | undefined {
  if (entry.categories === undefined) {
    problems.push(`${noun} has no categories (an empty list is a noun with no category)`)
    return undefined
  }
  const found = categoriesProblems(entry.categories)
  problems.push(...found.map((problem) => `${noun}: ${problem}`))
  return found.length > 0 ? undefined : (entry.categories as Category[])
}

/**
 * A noun dataset cell as a sentence quiz asks it: without the variants that are right in no sentence of it, those only for
 * before another noun or for a set phrase with no preposition, each other one in its place with its remarks (see
 * isSentenceNounRemark).
 */
const sentenceCell = (cell: Cell): Cell => ({
  id: cell.id,
  acceptedForms: cell.acceptedForms
    .filter(({ remarks = [] }) => remarks.every(isSentenceNounRemark))
    .map(({ value, remarks }) => (remarks === undefined ? { value } : { value, remarks: [...remarks] })),
})

/**
 * Whether a sentence cell has no variant that every sentence takes: none at all, or only those of a set phrase, which a
 * sentence without its preposition refuses.
 */
const cellLeftWithoutVariant = (cell: Cell): boolean =>
  cell.acceptedForms.every(({ remarks = [] }) => remarks.some((remark) => setPhrasePrepositionOf(remark) !== undefined))

function joinVerbs<Verb extends GoverningVerbItem>({ verbs, governingVerbs }: SentenceJoinInputs, rules: SentenceVerbRules<Verb>, problems: string[]): Verb[] {
  const { valid, invalid } = byPrompt<Item>(verbs, (value) => verbPresentTenseContract.validateItem(value))

  return governingVerbs.flatMap((entry): Verb[] => {
    const what = `governing verb ${JSON.stringify(verbName(entry))}`
    // Listed after the verb's other problems, whatever they are: the categories do not need the verb's forms.
    const categoryProblems = entry.categories === undefined ? [] : fitCategoriesProblems(entry.categories).map((problem) => `${what}: ${problem}`)
    const item = valid.get(entry.verb)
    if (!item) {
      problems.push(invalid.has(entry.verb) ? `${what} is not a valid item of ${verbs.name} (npm run check-data says why)` : `${what} is not a verb of ${verbs.name}`)
      problems.push(...categoryProblems)
      return []
    }
    const before = problems.length
    const forms = Object.fromEntries(
      PERSONS.map((person) => {
        const variants = item.cells.find((cell) => cell.id === person)!.acceptedForms.map((variant) => variant.value)
        const shown = entry.show?.[person]
        if (shown !== undefined && !variants.includes(shown)) {
          problems.push(`${what} shows ${JSON.stringify(shown)} for ${person}, which is not a variant of its ${person} (${variants.join(', ')})`)
        }
        return [person, shown ?? variants[0]!]
      }),
    ) as Record<Person, string>
    problems.push(...categoryProblems)
    if (problems.length > before) return []
    const made: GoverningVerbItem = {
      kind: 'verb',
      verb: entry.verb,
      ...(entry.subject === undefined ? {} : { subject: entry.subject }),
      ...(entry.preposition === undefined ? {} : { preposition: entry.preposition }),
      case: entry.case,
      ...(entry.categories === undefined ? {} : { categories: [...entry.categories] }),
      forms,
    }
    return [rules.make(made, what, problems)]
  })
}

/** The Czech noun dataset, which every Czech sentence quiz takes its nouns' cells and genders from. */
export const CZECH_NOUNS: Pool = { language: 'cs', source: 'prirucka', quizType: 'noun-declension' }
/** The Czech verb dataset, which every Czech sentence quiz takes its governing verbs' forms from. */
export const CZECH_VERBS: Pool = { language: 'cs', source: 'prirucka', quizType: 'verb-present-tense' }
/** The Czech noun list, below lists/: the nouns of every Czech sentence quiz, each with its genders and its categories. */
export const CZECH_NOUN_LIST = 'cs/sentence-nouns.json'

/** What makes the join of a Czech sentence quiz: its dataset and npm script, and how it joins its inputs. */
export interface CzechSentenceJoin<Declension> {
  /** The quiz type of the dataset it makes, `cs/language-trainer/<quizType>`. */
  readonly quizType: string
  /** The npm script that writes it. */
  readonly command: string
  /** The lists it reads besides the noun list, by path below lists/: the adjective list of adjectives with nouns. */
  readonly lists?: readonly string[]
  /** What declines the quiz's first blank's word, by language id: its generators or its tables. */
  readonly declensions: Readonly<Partial<Record<string, Declension>>>
  /** What `declensions` holds, as the problem names it when there is none for Czech (`demonstrative pronoun table`). */
  readonly declensionName: string
  /** The dataset, from the inputs every Czech sentence quiz reads, the Czech generator or table, and its own `lists`, as parsed, by path. */
  join(inputs: SentenceJoinInputs, declension: Declension, lists: Readonly<Record<string, unknown>>): JoinResult
}

/**
 * The join of a Czech sentence quiz: from `lists/cs/sentence-nouns.json`, `cs/prirucka/noun-declension`,
 * `cs/prirucka/verb-present-tense`, the Czech governing verbs, the Czech one of `declensions` and the quiz's own
 * `lists`. Nothing is made, and every problem is listed, if an input cannot be read or there is no Czech one.
 */
export function czechSentenceJoin<Declension>({ quizType, command, lists: ownLists = [], declensions, declensionName, join }: CzechSentenceJoin<Declension>): Join {
  return {
    pool: { language: 'cs', source: 'language-trainer', quizType },
    command,
    datasets: [CZECH_NOUNS, CZECH_VERBS],
    lists: [CZECH_NOUN_LIST, ...ownLists],
    make({ data, lists }) {
      const problems: string[] = []
      const inputs = czechSentenceInputs(data, lists, problems)
      const own = Object.fromEntries(ownLists.map((path) => [path, parseInput(`lists/${path}`, lists[path], problems)]))
      const declension = declensions.cs
      if (!declension) problems.push(`there is no Czech ${declensionName}`)
      if (problems.length > 0 || !inputs || !declension) return { items: [], problems, warnings: [] }
      return join({ ...inputs, governingVerbs: czechGoverningVerbs }, declension, own)
    },
  }
}

/** The noun list, the noun dataset and the verb dataset of a Czech sentence quiz, as read; undefined, with every problem, if one cannot be read. */
function czechSentenceInputs(
  data: Readonly<Record<string, string>>,
  lists: Readonly<Record<string, string>>,
  problems: string[],
): Omit<SentenceJoinInputs, 'governingVerbs'> | undefined {
  const nounList = parseInput(`lists/${CZECH_NOUN_LIST}`, lists[CZECH_NOUN_LIST], problems)
  const nouns = datasetOf(CZECH_NOUNS, data, problems)
  const verbs = datasetOf(CZECH_VERBS, data, problems)
  return problems.length > 0 || !nouns || !verbs ? undefined : { nounList, nouns, verbs }
}

/**
 * The items of a dataset a join reads, or the report does (scripts/report-sentences.ts), from the files of data/ as text,
 * by path; undefined, with the reason, if its file is missing, is not valid JSON or has no item list.
 */
export function datasetOf(pool: Pool, data: Readonly<Record<string, string>>, problems: string[]): InputDataset | undefined {
  const where = `data/${datasetPath(pool)}`
  const parsed = parseInput(where, data[datasetPath(pool)], problems)
  if (parsed === undefined) return undefined
  if (!isRecord(parsed) || !Array.isArray(parsed.items)) {
    problems.push(`${where} has no item list`)
    return undefined
  }
  return { name: poolKey(pool), items: parsed.items }
}
