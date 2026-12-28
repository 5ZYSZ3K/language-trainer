import { drawSome } from '../../core/pick'
import { BLANK } from '../word/blank'
import type { NearAnswer } from '../word/near-answers'
import { WordRoundPage, type WordPageDeps } from '../word/word-page'
import { SHOWN_SENTENCES, type SentenceWord } from './items'
import { partsOf, plainSentenceRules, type BlankedSentence, type SentenceRules } from './sentence-rules'

/** A part of a sentence on the page. `isAnswer` says that it is the word, or one part of a split one: a blank until the check, and then the form that was there. */
export interface SentencePiece {
  readonly text: string
  readonly isAnswer: boolean
}

export interface ShownSentence {
  readonly pieces: readonly SentencePiece[]
  readonly author: string
  /** For the link to the sentence, which gives the answer away: only once the word is checked. */
  readonly id?: number
}

export interface SentencesPageDeps extends WordPageDeps<SentenceWord> {
  /** The learned language's own; the plain ones if left out. */
  readonly sentenceRules?: SentenceRules
}

/** A sentence of the round, with its blanks. */
type DrawnSentence = BlankedSentence & Pick<ShownSentence, 'author'> & { readonly id: number }

/**
 * The page of words from sentences without its DOM: the word quizzes' page (see WordRoundPage), whose clue is three of the
 * word's example sentences, drawn for the round. The language's sentence rules say what is blanked in them, and what is
 * right and near: the forms that fill the blanks as well as the dictionary form.
 */
export class SentencesPage extends WordRoundPage<SentenceWord> {
  private drawnSentences: readonly DrawnSentence[] = []
  private readonly sentenceRules: SentenceRules

  constructor(private readonly own: SentencesPageDeps) {
    super(own)
    this.sentenceRules = own.sentenceRules ?? plainSentenceRules
  }

  override start(): void {
    super.start()
    const { word } = this
    this.drawnSentences = word ? drawSome(word.sentences, SHOWN_SENTENCES, this.own.random).map((sentence) => ({ ...sentence, blanks: this.sentenceRules.blanksIn(word, sentence.text, this.rules) })) : []
  }

  /** The round's sentences, the same ones until the next round; none when there is nothing to ask. */
  get sentences(): readonly ShownSentence[] {
    const checked = this.answer !== undefined
    return this.drawnSentences.map((sentence) => ({ pieces: piecesOf(sentence, checked), author: sentence.author, ...(checked && { id: sentence.id }) }))
  }

  protected override rightAnswers(word: SentenceWord): readonly string[] {
    return this.sentenceRules.rightAnswers(word, this.drawnSentences, this.rules)
  }

  protected override nearAnswer(word: SentenceWord, typed: string): NearAnswer | undefined {
    return this.sentenceRules.nearAnswer(word, typed, this.rules)
  }
}

function piecesOf({ text, blanks }: BlankedSentence, checked: boolean): SentencePiece[] {
  const pieces: SentencePiece[] = []
  let from = 0
  for (const [start, end] of partsOf(blanks)) {
    pieces.push({ text: text.slice(from, start), isAnswer: false }, { text: checked ? text.slice(start, end) : BLANK, isAnswer: true })
    from = end
  }
  return [...pieces, { text: text.slice(from), isAnswer: false }].filter((piece) => piece.text !== '')
}
