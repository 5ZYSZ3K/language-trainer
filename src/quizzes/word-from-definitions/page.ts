import { withBlanks } from '../word/blank'
import { WordRoundPage } from '../word/word-page'
import type { DefinedWord, Meaning } from './items'

/** How many meanings the clue shows before "Show all". */
const VISIBLE_MEANINGS = 5

/** A meaning in full, as the page shows it after the check. */
export type FullMeaning = Pick<Meaning, 'note' | 'text'>

/**
 * The page of words from definitions without its DOM: the word quizzes' page (see WordRoundPage), whose clue is the
 * word's meanings of the ticked parts of speech, censored.
 */
export class DefinitionsPage extends WordRoundPage<DefinedWord> {
  private showsAll = false

  override start(): void {
    this.showsAll = false
    super.start()
  }

  /**
   * The meanings the clue shows, as text: those of the ticked parts of speech, in the word's order, without their notes
   * and with their censored parts blanked; the first five until "Show all". None when there is nothing to ask.
   */
  get clue(): readonly string[] {
    const shown = this.showsAll ? this.ticked : this.ticked.slice(0, VISIBLE_MEANINGS)
    return shown.map(({ text, censored }) => withBlanks(text, censored))
  }

  /** How many meanings the clue has, those behind "Show all" too. */
  get clueCount(): number {
    return this.ticked.length
  }

  /** Whether the clue needs "Show all". */
  get hasMore(): boolean {
    return this.clueCount > VISIBLE_MEANINGS
  }

  /** Whether "Show all" is on. */
  get expanded(): boolean {
    return this.showsAll
  }

  toggleAll(): void {
    this.showsAll = !this.showsAll
  }

  /** Every meaning of the word in full, whatever the filter, once the round is checked; none before. */
  get meanings(): readonly FullMeaning[] {
    return (this.answer?.meanings ?? []).map(({ note, text }) => (note === undefined ? { text } : { note, text }))
  }

  private get ticked(): readonly Meaning[] {
    return (this.word?.meanings ?? []).filter(({ partOfSpeech }) => this.filter.has(partOfSpeech))
  }
}
