import { isRecord } from '../../src/core/is-record'
import { adjectiveFitsNoun, isCategory, type AdjectiveToFit, type Category, type NamedNounToFit } from '../../src/quizzes/adjective-noun-declension/categories'
import { splitItems } from '../../src/quizzes/adjective-noun-declension/draw'
import { ADJECTIVE_DECLENSION_GENERATORS, type AdjectiveDeclensionGenerator } from '../../src/quizzes/adjective-noun-declension/generators'
import {
  adjectiveNounContract,
  adjectivePartsProblems,
  type AdjectiveItem,
  type AdjectiveNounItem,
  type SentenceNounItem,
} from '../../src/quizzes/adjective-noun-declension/items'
import { isText } from '../../src/quizzes/adjective-noun-declension/sentence-items'
import { agreementOf } from '../../src/quizzes/adjective-noun-declension/sentence-page'
import { partsOf } from '../../src/quizzes/noun-declension'
import type { Join, JoinResult } from './join'
import { czechSentenceJoin, joinSentenceQuiz, VERBS_AS_THEY_ARE, type SentenceJoinInputs, type SentenceNounRules, type SentenceWordRules } from './sentence'

export interface AdjectiveNounJoinInputs extends SentenceJoinInputs {
  /** The adjective list, as parsed: `[{ "adjective", "categories"?, "nouns"? }, ...]`. */
  readonly adjectiveList: unknown
  /** The learned language's adjective declension generator, which every adjective must decline with. */
  readonly generator: AdjectiveDeclensionGenerator
  /**
   * The command that removes from the adjective list the nouns an adjective names that its categories already fit (the
   * report's `--prune`), which the warning about them names.
   */
  readonly pruneCommand: string
}

/**
 * The dataset of adjectives with nouns, joined from the noun list, the adjective list, the noun and verb datasets and
 * the governing verbs (see joinSentenceQuiz): the nouns in noun list order, each with every case, then the adjectives in
 * adjective list order, each with the categories it fits and the nouns it names as its entry has them, then the verbs in
 * module order (see `SentenceNounItem`, `AdjectiveItem`, `GoverningVerbItem`). Besides what every sentence quiz's join
 * refuses, nothing is made, and every problem is listed, if a plural gender is not one the generator knows, the
 * adjective list or one of its adjectives cannot be used (see adjectiveRules), or no adjective fits a noun.
 *
 * Besides what every sentence quiz's join warns about, it warns about an adjective that fits no noun, and about one
 * that names nouns its categories already fit (see adjectiveWarnings).
 */
export function joinAdjectivesWithNouns({ generator, adjectiveList, pruneCommand, ...inputs }: AdjectiveNounJoinInputs): JoinResult<AdjectiveNounItem> {
  // A noun is every sentence quiz's, with all its cells: what an adjective makes of it is checked with the adjectives.
  const nouns: SentenceNounRules<SentenceNounItem> = { genders: generator.genders, make: (noun) => noun, problems: () => [] }
  const joined = joinSentenceQuiz(inputs, nouns, adjectiveNounContract, VERBS_AS_THEY_ARE, adjectiveRules(adjectiveList, inputs.nounList, generator))
  if (joined.problems.length > 0) return joined
  const made = splitItems(joined.items)
  return { ...joined, warnings: [...joined.warnings, ...adjectiveWarnings(made.nouns, made.adjectives, pruneCommand)] }
}

const adjectiveName = (adjective: string): string => `adjective ${JSON.stringify(adjective)}`

/**
 * The nouns `adjective` names that its `categories` already fit, in the order it names them: those of `nouns` that are
 * among its `nouns` and share a category with it (see adjectiveFitsNoun). Naming them changes nothing, so the join warns
 * about them and the report's `--prune` removes them. None for an adjective without `categories` or without `nouns`.
 */
export function namedNounsAlreadyFitted(adjective: AdjectiveToFit, nouns: readonly NamedNounToFit[]): string[] {
  if (adjective.categories === undefined || adjective.nouns === undefined) return []
  const byCategories: AdjectiveToFit = { categories: adjective.categories }
  const fitted = new Set(nouns.filter((noun) => adjectiveFitsNoun(byCategories, noun)).map((noun) => noun.prompt))
  return adjective.nouns.filter((noun) => fitted.has(noun))
}

/**
 * What the join warns about its adjectives, one line each: first, in adjective list order, every adjective that fits no
 * noun (it names none, since a noun it names is in the noun list, so no noun has one of its categories); then, in the
 * same order, every adjective that names nouns its categories already fit, with how many they are and `pruneCommand`,
 * the command that removes them (see namedNounsAlreadyFitted). Neither is a mistake: the first is never drawn, and the
 * names of the second change nothing.
 */
function adjectiveWarnings(nouns: readonly SentenceNounItem[], adjectives: readonly AdjectiveItem[], pruneCommand: string): string[] {
  const unused = adjectives.filter((adjective) => !nouns.some((noun) => adjectiveFitsNoun(adjective, noun)))
  return [
    ...unused.map(
      ({ adjective, categories = [] }) => `${adjectiveName(adjective)} fits no noun: it names none, and no noun has a category it fits (${categories.join(', ')})`,
    ),
    ...adjectives.flatMap((adjective) => {
      const fitted = namedNounsAlreadyFitted(adjective, nouns).length
      return fitted === 0 ? [] : [`${adjectiveName(adjective.adjective)} names ${fitted} ${fitted === 1 ? 'noun' : 'nouns'} that its categories already fit. Run: ${pruneCommand}`]
    }),
  ]
}

/**
 * The adjectives of adjectives with nouns: an item for each entry of the adjective list, in its order. A problem is
 * listed, and nothing is made, if the adjective list is not a list; an entry is not an object, has no `adjective`, or
 * has one that an earlier entry has; an adjective has neither `categories` nor `nouns`, or one of them is empty, is not a
 * list of text, holds a value twice or, for `categories`, holds an id that is not a category (see adjectivePartsProblems);
 * an adjective names a noun that is not in the noun list; an adjective cannot be declined in some form of a noun it fits
 * (see declensionProblem); or no adjective fits a noun the join made.
 *
 * Every problem of an adjective is listed: one whose `categories` or `nouns` have a problem is still checked against the
 * nouns, by what can be read of them (see readable).
 */
function adjectiveRules(adjectiveList: unknown, nounList: unknown, generator: AdjectiveDeclensionGenerator): SentenceWordRules<SentenceNounItem, AdjectiveItem> {
  return {
    name: (item) => adjectiveName(item.adjective),
    make(nouns, problems) {
      if (!Array.isArray(adjectiveList)) {
        problems.push('the adjective list must be a list of adjectives')
        return []
      }
      const listed = nounsListed(nounList)
      const seen = new Set<string>()
      const read: AdjectiveToFit[] = []
      const joined: AdjectiveItem[] = []

      for (const [i, entry] of adjectiveList.entries()) {
        if (!isRecord(entry)) {
          problems.push(`adjective list entry ${i + 1} must be an object with an adjective and the categories it fits, the nouns it names or both`)
          continue
        }
        const adjective = entry.adjective
        if (!isText(adjective)) {
          problems.push(`adjective list entry ${i + 1} has no adjective`)
          continue
        }
        const what = adjectiveName(adjective)
        if (seen.has(adjective)) {
          problems.push(`${what} is in the adjective list twice`)
          continue
        }
        seen.add(adjective)

        const before = problems.length
        problems.push(...adjectivePartsProblems(entry).map((problem) => `${what}: ${problem}`))
        const fit = readable(entry)
        read.push(fit)
        for (const noun of fit.nouns) {
          // Without a noun list there is nothing to look a name up in, and the join has said so.
          if (listed && !listed.has(noun)) problems.push(`${what} names the noun ${JSON.stringify(noun)}, which is not in the noun list`)
        }
        const problem = declensionProblem(generator, adjective, nouns.filter((noun) => adjectiveFitsNoun(fit, noun)))
        if (problem !== undefined) problems.push(`${what} cannot be declined in ${problem}`)

        if (problems.length > before) continue
        const { categories, nouns: named } = entry as { categories?: Category[]; nouns?: string[] }
        joined.push({ kind: 'adjective', adjective, ...(categories === undefined ? {} : { categories: [...categories] }), ...(named === undefined ? {} : { nouns: [...named] }) })
      }

      for (const noun of nouns) {
        if (!read.some((adjective) => adjectiveFitsNoun(adjective, noun))) problems.push(`noun ${JSON.stringify(noun.prompt)} has no adjective that fits it`)
      }
      return joined
    },
  }
}

/**
 * The nouns of the noun list, by the name an adjective names them by, whether or not the join could make them (a noun
 * with a problem of its own is still in the noun list); undefined if the noun list is not a list.
 */
function nounsListed(nounList: unknown): Set<string> | undefined {
  if (!Array.isArray(nounList)) return undefined
  return new Set(nounList.flatMap((entry: unknown) => (isRecord(entry) && typeof entry.noun === 'string' ? [entry.noun] : [])))
}

/**
 * What can be read of an adjective list entry, whatever is wrong with it: the categories its `categories` hold and the
 * texts its `nouns` hold, each once. For an entry without a problem that is the entry's own.
 */
const readable = (entry: Record<string, unknown>): { categories: Category[]; nouns: string[] } => ({
  categories: Array.isArray(entry.categories) ? [...new Set(entry.categories.filter(isCategory))] : [],
  nouns: Array.isArray(entry.nouns) ? [...new Set(entry.nouns.filter(isText))] : [],
})

/**
 * Where, and why, `adjective` does not decline with `nouns`, the nouns it fits: the first form it throws in or gives no
 * form for, named by its cell and the first noun that has it. A form is a case, a number, a gender and a plural gender,
 * and the adjective is declined once in each, however many of the nouns have it.
 */
function declensionProblem(generator: AdjectiveDeclensionGenerator, adjective: string, nouns: readonly SentenceNounItem[]): string | undefined {
  const declined = new Set<string>()
  for (const noun of nouns) {
    for (const cell of noun.cells) {
      const parts = partsOf(cell.id)
      if (!parts) continue
      const form = agreementOf(noun, parts.caseId, parts.number)
      const key = [cell.id, form.gender, form.pluralGender].join('|')
      if (declined.has(key)) continue
      declined.add(key)
      const where = `${cell.id} of the noun ${JSON.stringify(noun.prompt)}`
      try {
        const forms = generator.decline(adjective, form)
        if (!forms.some((value) => value.trim() !== '')) return `${where}: it gives no form`
      } catch (error) {
        return `${where}: ${error instanceof Error ? error.message : String(error)}`
      }
    }
  }
  return undefined
}

/** The Czech adjective list, below lists/: the adjectives of the Czech adjectives with nouns, each with the categories it fits, the nouns it names or both. */
export const CZECH_ADJECTIVE_LIST = 'cs/sentence-adjectives.json'
/** The command that removes from the Czech adjective list the nouns an adjective names that its categories already fit (scripts/report-sentences.ts). */
export const CZECH_PRUNE = 'npm run report:cs:sentences -- --prune'

/**
 * `npm run join:cs:adjectives`: the Czech adjectives with nouns, from `lists/cs/sentence-nouns.json`,
 * `lists/cs/sentence-adjectives.json`, `cs/prirucka/noun-declension`, `cs/prirucka/verb-present-tense` and the Czech
 * governing verbs.
 */
export const czechAdjectivesWithNouns: Join = czechSentenceJoin({
  quizType: 'adjective-noun-declension',
  command: 'npm run join:cs:adjectives',
  lists: [CZECH_ADJECTIVE_LIST],
  declensions: ADJECTIVE_DECLENSION_GENERATORS,
  declensionName: 'adjective declension generator',
  join: (inputs, generator, lists) => joinAdjectivesWithNouns({ ...inputs, adjectiveList: lists[CZECH_ADJECTIVE_LIST], generator, pruneCommand: CZECH_PRUNE }),
})
