import type { Item } from '../../core/cell'
import type { Join, JoinInputs } from '../../datasets/join'
import { poolKey, type Pool } from '../../datasets/pool'
import { czechGoverningVerbs } from '../adjective-noun-declension/governing-verbs.cs'
import type { NounItem } from '../noun-declension'
import { joinSentenceItems, type AdjectiveListEntry, type InputDataset, type NounListEntry, type SentenceInputs } from './join'

/** The Czech noun dataset, which every Czech sentence quiz takes its nouns' cells from. */
export const CZECH_NOUNS: Pool = { language: 'cs', source: 'prirucka', quizType: 'noun-declension' }
/** The Czech verb dataset, which every Czech sentence quiz takes its governing verbs' forms from. */
export const CZECH_VERBS: Pool = { language: 'cs', source: 'prirucka', quizType: 'verb-present-tense' }
/** The Czech noun list, below lists/: the nouns of every Czech sentence quiz, each with its genders and its categories. */
export const CZECH_NOUN_LIST = 'cs/sentence-nouns.json'
/** The Czech adjective list, below lists/: the adjectives of the Czech adjectives with nouns, each with the categories it fits, the nouns it names or both. */
export const CZECH_ADJECTIVE_LIST = 'cs/sentence-adjectives.json'

/** The join of a sentence quiz (see joinSentenceItems), which also says what its inputs are, for what checks them. */
export interface SentenceJoin extends Join {
  /** What the join reads, from the datasets and lists it names and the governing verbs. The inputs are taken as they are. */
  read(inputs: JoinInputs): SentenceInputs
}

/**
 * The join of the Czech sentence quiz `quizType`: from the Czech noun and verb datasets, the Czech noun list and governing
 * verbs and, for a quiz with adjectives, `adjectiveList`, its list by path below lists/.
 */
function czechSentenceJoin(quizType: string, adjectiveList?: string): SentenceJoin {
  const read = ({ datasets, lists }: JoinInputs): SentenceInputs => {
    const dataset = <Read>(pool: Pool) => ({ name: poolKey(pool), items: datasets[poolKey(pool)] }) as InputDataset<Read>
    return {
      nounList: lists[CZECH_NOUN_LIST] as NounListEntry[],
      ...(adjectiveList === undefined ? {} : { adjectiveList: lists[adjectiveList] as AdjectiveListEntry[] }),
      nouns: dataset<NounItem>(CZECH_NOUNS),
      verbs: dataset<Item>(CZECH_VERBS),
      governingVerbs: czechGoverningVerbs,
    }
  }
  return {
    pool: { language: 'cs', source: 'language-trainer', quizType },
    datasets: [CZECH_NOUNS, CZECH_VERBS],
    lists: [CZECH_NOUN_LIST, ...(adjectiveList === undefined ? [] : [adjectiveList])],
    read,
    make: (inputs) => joinSentenceItems(read(inputs)),
  }
}

export const czechAdjectivesWithNouns = czechSentenceJoin('adjective-noun-declension', CZECH_ADJECTIVE_LIST)
export const czechDemonstrativesWithNouns = czechSentenceJoin('demonstrative-noun-declension')
export const czechPersonalPronouns = czechSentenceJoin('personal-pronoun-declension')
export const czechPossessivesWithNouns = czechSentenceJoin('possessive-noun-declension')
