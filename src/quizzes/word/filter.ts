import { isRecord } from '../../core/is-record'
import { PARTS_OF_SPEECH, type PartOfSpeech, type WordFacts } from './word-facts'

/** The parts of speech the learner wants to be asked for. */
export type PartFilter = ReadonlySet<PartOfSpeech>

export const allParts = (): Set<PartOfSpeech> => new Set(PARTS_OF_SPEECH)

/** Whether `word` may be drawn: whether one of its parts of speech is ticked. */
export const hasTickedPart = (word: { readonly partsOfSpeech: Readonly<WordFacts['partsOfSpeech']> }, filter: PartFilter): boolean =>
  word.partsOfSpeech.some((part) => filter.has(part))

/** What gets saved for a pool: `{ partsOfSpeech: [...ids in the filter's order] }`. */
export const saveFilter = (filter: PartFilter): { partsOfSpeech: PartOfSpeech[] } => ({
  partsOfSpeech: PARTS_OF_SPEECH.filter((part) => filter.has(part)),
})

/**
 * The filter a saved value stands for. Nothing saved, or a value that is not what `saveFilter` makes, ticks everything.
 * A saved empty list is a real choice, "ask for nothing", and stays that way. Ids this build does not know are dropped.
 */
export function readFilter(saved: unknown): Set<PartOfSpeech> {
  if (!isRecord(saved) || !Array.isArray(saved.partsOfSpeech)) return allParts()
  const listed: readonly unknown[] = saved.partsOfSpeech
  return new Set(PARTS_OF_SPEECH.filter((part) => listed.includes(part)))
}
