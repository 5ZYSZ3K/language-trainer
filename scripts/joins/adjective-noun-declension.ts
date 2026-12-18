import { isRecord } from '../../src/core/is-record'
import { adjectiveFitsNoun, isCategory, type AdjectiveToFit, type Category } from '../../src/quizzes/adjective-noun-declension/categories'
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
}

/**
 * The dataset of adjectives with nouns, joined from the noun list, the adjective list, the noun and verb datasets and
 * the governing verbs (see joinSentenceQuiz): the nouns in noun list order, each with every case, then the adjectives in
 * adjective list order, each with the categories it fits and the nouns it names as its entry has them, then the verbs in
 * module order (see `SentenceNounItem`, `AdjectiveItem`, `GoverningVerbItem`). Besides what every sentence quiz's join
 * refuses, nothing is made, and every problem is listed, if a plural gender is not one the generator knows, the
 * adjective list or one of its adjectives cannot be used (see adjectives), or no adjective fits a noun.
 */
export function joinAdjectivesWithNouns({ generator, adjectiveList, ...inputs }: AdjectiveNounJoinInputs): JoinResult<AdjectiveNounItem> {
  // A noun is every sentence quiz's, with all its cells: what an adjective makes of it is checked with the adjectives.
  const nouns: SentenceNounRules<SentenceNounItem> = { genders: generator.genders, make: (noun) => noun, problems: () => [] }
  return joinSentenceQuiz(inputs, nouns, adjectiveNounContract, VERBS_AS_THEY_ARE, adjectives(adjectiveList, inputs.nounList, generator))
}

const adjectiveName = (adjective: string): string => `adjective ${JSON.stringify(adjective)}`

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
function adjectives(adjectiveList: unknown, nounList: unknown, generator: AdjectiveDeclensionGenerator): SentenceWordRules<SentenceNounItem, AdjectiveItem> {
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
  join: (inputs, generator, lists) => joinAdjectivesWithNouns({ ...inputs, adjectiveList: lists[CZECH_ADJECTIVE_LIST], generator }),
})
