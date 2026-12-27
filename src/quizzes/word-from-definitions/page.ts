import { withBlanks } from '../word/blank'
import { WordRoundPage } from '../word/word-page'
import { blanksIn, type DefinedWord, type Meaning } from './items'

/** How many meanings the page shows before "Show all". */
const VISIBLE_MEANINGS = 5

/** A meaning as the page shows it: censored and without its note until the check, in full after it; out of use or not from the start. */
export type ShownMeaning = Pick<Meaning, 'note' | 'text' | 'outOfUse'>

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
   * The meanings on the page, in the word's order: the first five of the ticked parts of speech until "Show all". The
   * check changes none of that, so that nothing on the page moves; it only fills in the censored parts and adds the
   * notes. None when there is nothing to ask.
   */
  get meanings(): readonly ShownMeaning[] {
    const { word } = this
    if (!word) return []
    const checked = this.answer !== undefined
    return (this.showsAll ? this.all : this.ticked.slice(0, VISIBLE_MEANINGS)).map(({ note, text, outOfUse }) => ({
      ...(checked && note !== undefined && { note }),
      text: checked ? text : withBlanks(text, blanksIn(word, text, this.rules)),
      ...(outOfUse && { outOfUse }),
    }))
  }

  /** How many meanings there are to show, those behind "Show all" too. */
  get meaningCount(): number {
    return this.all.length
  }

  /** Whether some meanings are behind "Show all", or would be. */
  get hasMore(): boolean {
    return this.meaningCount > Math.min(this.ticked.length, VISIBLE_MEANINGS)
  }

  /** Whether "Show all" is on. */
  get expanded(): boolean {
    return this.showsAll
  }

  toggleAll(): void {
    this.showsAll = !this.showsAll
  }

  /** What "Show all" shows: the meanings of the ticked parts of speech, and once the word is checked every meaning. */
  private get all(): readonly Meaning[] {
    return this.answer?.meanings ?? this.ticked
  }

  private get ticked(): readonly Meaning[] {
    return (this.word?.meanings ?? []).filter(({ partOfSpeech }) => this.filter.has(partOfSpeech))
  }
}
