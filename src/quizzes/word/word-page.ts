import { isCorrect } from '../../core/matching'
import { pickNext } from '../../core/pick'
import type { CellState } from '../../core/round'
import type { QuizSettings } from '../quiz-type'
import type { QuizWord } from './commonness'
import { hasTickedPart, readFilter, readLean, saveSettings, type PartFilter } from './filter'
import { chanceOf } from './lean'
import { nearAnswerOf, type NearAnswer } from './near-answers'
import { dictionaryAnswers, nounLine, type NounLine } from './nouns'
import type { WordRules } from './word-rules'

/** The one meter of a word quiz: words correct of words checked. */
export const WORD_METER = 'words'

export interface WordPageDeps<Word extends QuizWord> {
  readonly items: readonly Word[]
  /** The quiz's saved settings for the pool: the filter and the lean. */
  readonly settings: QuizSettings
  record(meterId: string, correct: boolean): void
  /** Returns [0, 1), like Math.random. */
  readonly random: () => number
  /** The learned language's rules. */
  readonly rules: WordRules
}

/**
 * The page of a word quiz without its DOM: the word drawn, the one try at it with its near answers, the filter and the lean. The
 * clue is the quiz's own, and so are what counts as right (`rightAnswers`) and what is near it (`nearAnswer`). word-mount.ts draws what this says, and
 * hands it every Enter, click and changed filter or lean.
 */
export class WordRoundPage<Word extends QuizWord> {
  private partFilter: PartFilter
  private currentLean: number
  private drawn: Word | undefined
  /** The word drawn last, still known while the filter leaves nothing to ask, so that it does not come twice in a row. */
  private previous: Word | undefined
  private result: CellState = 'open'
  private lastNear: { kind: NearAnswer; typed: string } | undefined

  constructor(private readonly deps: WordPageDeps<Word>) {
    // Saved settings may come from an older build: readFilter and readLean check them.
    const saved = deps.settings.get()
    this.partFilter = readFilter(saved)
    this.currentLean = readLean(saved)
  }

  get filter(): PartFilter {
    return this.partFilter
  }

  /** How strongly the draw prefers common words, or rare ones below 0 (see lean.ts). */
  get lean(): number {
    return this.currentLean
  }

  /** Whether there is a word to ask for; false when the filter leaves none. */
  get asking(): boolean {
    return this.drawn !== undefined
  }

  get state(): CellState {
    return this.result
  }

  /** The last check's near answer, as typed, while the round is open. */
  get near(): { readonly kind: NearAnswer; readonly typed: string } | undefined {
    return this.lastNear
  }

  /** True once the word is checked, and from the start when there is nothing to ask: then only a new word is left. */
  get complete(): boolean {
    return !this.asking || this.result !== 'open'
  }

  /** The word, once it is checked. Before that the page must not have it, nor its entry: they give the answer away. */
  get answer(): Word | undefined {
    return this.result === 'open' ? undefined : this.drawn
  }

  /** The word as the page shows it, a noun with its definite article if its language has one: like `answer`, only once it is checked. */
  get answerLine(): NounLine | undefined {
    return this.answer && nounLine(this.answer, this.rules)
  }

  /** A new round on a random word the filter lets through, common or rare ones more often as the lean says. The word on the page is left as it is, unscored if it was open. */
  start(): void {
    const words = this.deps.items.filter((item) => hasTickedPart(item, this.partFilter))
    this.drawn = words.length > 0 ? pickNext(words, this.previous, this.deps.random, ({ commonness }) => chanceOf(commonness, this.currentLean)) : undefined
    this.previous = this.drawn ?? this.previous
    this.result = 'open'
    this.lastNear = undefined
  }

  /**
   * Checks `input`: a near answer leaves the round open and is not scored; anything else ends it, right or wrong. An
   * empty field counts as wrong: it is the way to see the answer.
   */
  check(input: string): void {
    if (!this.drawn || this.complete) return
    const correct = isCorrect(input, this.rightAnswers(this.drawn))
    const kind = correct ? undefined : this.nearAnswer(this.drawn, input)
    this.lastNear = kind && { kind, typed: input.trim() }
    if (kind) return
    this.result = correct ? 'correct' : 'wrong'
    this.deps.record(WORD_METER, correct)
  }

  /**
   * Applies and saves a changed filter or lean. The round goes on if the word on the page is still let through, whatever
   * the lean, which counts from the next word; otherwise another word is drawn. Says whether a new round was started.
   */
  applyFilter(filter: PartFilter, lean = this.currentLean): boolean {
    this.partFilter = filter
    this.currentLean = lean
    this.deps.settings.set(saveSettings(filter, lean))
    if (this.drawn && hasTickedPart(this.drawn, filter)) return false
    this.start()
    return true
  }

  /** The learned language's rules. */
  protected get rules(): WordRules {
    return this.deps.rules
  }

  /** The word of the round, for the quiz's clue; undefined when the filter leaves nothing to ask. */
  protected get word(): Word | undefined {
    return this.drawn
  }

  /** How `typed`, which is not right, is close to `word`; undefined if it is not. */
  protected nearAnswer(word: Word, typed: string): NearAnswer | undefined {
    return nearAnswerOf(word, typed, this.rules)
  }

  /** What counts as right for `word`: its dictionary form, a noun's with its definite article if its language has one, unless the quiz takes more. */
  protected rightAnswers(word: Word): readonly string[] {
    return dictionaryAnswers(word, this.rules)
  }
}
