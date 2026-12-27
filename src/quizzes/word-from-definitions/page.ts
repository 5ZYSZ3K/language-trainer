import { withBlanks } from '../word/blank'
import { definiteArticleMark } from '../word/nouns'
import { WordRoundPage } from '../word/word-page'
import { withPronoun } from '../word/word-rules'
import { blanksIn, type DefinedWord, type Meaning, type Reflexive } from './items'
import { withReferences } from './references'

/** How many meanings the page shows before "Show all". */
const VISIBLE_MEANINGS = 5

/** The mark of a reflexive meaning: how it is reflexive, and the learned language's pronoun, in brackets if it may be left out. */
export interface ReflexiveMark {
  readonly kind: Reflexive
  readonly mark: string
}

/**
 * A meaning as the page shows it: censored and without its note and its marks until the check, in full after it;
 * out of use or not from the start.
 */
export interface ShownMeaning extends Pick<Meaning, 'note' | 'text' | 'outOfUse'> {
  readonly reflexive?: ReflexiveMark
  /** The definite article of a noun's meaning (`der`, `der (auch das)`), where the word's entries have different genders. */
  readonly definiteArticle?: string
}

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
   * notes, the marks of reflexive meanings and the definite articles, which say that the word is a verb or a noun. None when there is nothing to ask.
   */
  get meanings(): readonly ShownMeaning[] {
    const { word } = this
    if (!word) return []
    const checked = this.answer !== undefined
    const list = this.showsAll ? this.all : this.ticked.slice(0, VISIBLE_MEANINGS)
    return list.map(({ note, text: written, outOfUse, reflexive, genders }) => {
      const text = withReferences(written, (position) => this.numberIn(list, word.meanings[position - 1]))
      const mark = checked && reflexive && this.markOf(reflexive)
      const { articles } = this.rules
      return {
        ...(checked && note !== undefined && { note }),
        text: checked ? text : withBlanks(text, blanksIn(word, text, this.rules)),
        ...(outOfUse && { outOfUse }),
        ...(mark && { reflexive: mark }),
        ...(checked && articles && genders && { definiteArticle: definiteArticleMark(genders, articles) }),
      }
    })
  }

  /**
   * The number of `meaning` for a reference to it from `list`, the meanings on the page: the one it has there, or the one
   * it has behind "Show all". Undefined if it is in neither, or if another meaning on the page has that number.
   */
  private numberIn(list: readonly Meaning[], meaning: Meaning | undefined): number | undefined {
    if (!meaning) return undefined
    const onPage = list.indexOf(meaning) + 1
    if (onPage > 0) return onPage
    const behind = this.all.indexOf(meaning) + 1
    return behind > list.length ? behind : undefined
  }

  private markOf(kind: Reflexive): ReflexiveMark | undefined {
    const { pronoun } = this.rules
    return pronoun === undefined ? undefined : { kind, mark: kind === 'only' ? pronoun : `(${pronoun})` }
  }

  /** What every word quiz takes, and with the reflexive pronoun before it too if any meaning of the word is reflexive, ticked or not. */
  protected override rightAnswers(word: DefinedWord): readonly string[] {
    const isReflexive = word.meanings.some(({ reflexive }) => reflexive !== undefined)
    const answers = super.rightAnswers(word)
    return isReflexive ? [...answers, withPronoun(word.prompt, this.rules)] : answers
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
    return (this.word?.meanings ?? []).filter(({ partOfSpeech }) => this.settings.filter.has(partOfSpeech))
  }
}
