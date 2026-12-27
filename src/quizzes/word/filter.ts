import { isRecord } from '../../core/is-record'
import { isLean } from './lean'
import { PARTS_OF_SPEECH, type PartOfSpeech, type WordFacts } from './word-facts'

/** The parts of speech the learner wants to be asked for. */
export type PartFilter = ReadonlySet<PartOfSpeech>

export const allParts = (): Set<PartOfSpeech> => new Set(PARTS_OF_SPEECH)

/** Whether `word` may be drawn: whether one of its parts of speech is ticked. */
export const hasTickedPart = (word: { readonly partsOfSpeech: Readonly<WordFacts['partsOfSpeech']> }, filter: PartFilter): boolean =>
  word.partsOfSpeech.some((part) => filter.has(part))

/** What a word quiz remembers about a pool, as its page uses it: the filter and the lean, which are set in one dialog. */
export interface WordSettings {
  readonly filter: PartFilter
  /** How strongly the draw prefers common words, or rare ones below 0 (see lean.ts). */
  readonly lean: number
}

/** What gets saved for a pool: `{ partsOfSpeech: [...ids in the filter's order], lean }`. */
export const saveSettings = ({ filter, lean }: WordSettings): { partsOfSpeech: PartOfSpeech[]; lean: number } => ({
  partsOfSpeech: PARTS_OF_SPEECH.filter((part) => filter.has(part)),
  lean,
})

/**
 * The settings a saved value stands for, each of the two read on its own.
 * The filter: nothing saved, or a value that is not what `saveSettings` makes, ticks everything. A saved empty list is a
 * real choice, "ask for nothing", and stays that way. Ids this build does not know are dropped.
 * The lean: the middle, 0, if the value has none, as older builds saved it, or none that is valid.
 */
export function readSettings(saved: unknown): WordSettings {
  const { partsOfSpeech, lean } = isRecord(saved) ? saved : {}
  const listed: readonly unknown[] | undefined = Array.isArray(partsOfSpeech) ? partsOfSpeech : undefined
  return {
    filter: listed ? new Set(PARTS_OF_SPEECH.filter((part) => listed.includes(part))) : allParts(),
    lean: isLean(lean) ? lean : 0,
  }
}
