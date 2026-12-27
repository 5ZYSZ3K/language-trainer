import { isCorrect } from '../../core/matching'
import { drawSome } from '../../core/pick'
import { BLANK, formsInText } from '../word/blank'
import { nearAnswerOf, type NearAnswer } from '../word/near-answers'
import { WordRoundPage, type WordPageDeps } from '../word/word-page'
import { withAndWithoutParticle, withoutParticle, type WordRules } from '../word/word-rules'
import { SHOWN_SENTENCES, type ExampleSentence, type SentenceWord } from './items'

/** A part of a sentence on the page. `isAnswer` says that it is the word: a blank until the check, and then the form that was there. */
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

/**
 * The page of words from sentences without its DOM: the word quizzes' page (see WordRoundPage), whose clue is three of the
 * word's example sentences, drawn for the round. It takes the forms that fill their blanks as well as the dictionary form.
 */
export class SentencesPage extends WordRoundPage<SentenceWord> {
  private drawnSentences: readonly ExampleSentence[] = []

  constructor(private readonly own: WordPageDeps<SentenceWord>) {
    super(own)
  }

  override start(): void {
    super.start()
    this.drawnSentences = drawSome(this.word?.sentences ?? [], SHOWN_SENTENCES, this.own.random)
  }

  /** The round's sentences, the same ones until the next round; none when there is nothing to ask. */
  get sentences(): readonly ShownSentence[] {
    const { word } = this
    if (!word) return []
    const checked = this.answer !== undefined
    return this.drawnSentences.map(({ id, author, text }) => ({ pieces: piecesOf(word, text, checked, this.rules), author, ...(checked && { id }) }))
  }

  /** The dictionary form and the forms in the round's sentences; a reflexive verb's with its particle and without it. */
  protected override rightAnswers(word: SentenceWord): readonly string[] {
    const inBlanks = this.drawnSentences.flatMap(({ text }) => formsInText(word, text, this.rules).map(([start, end]) => text.slice(start, end)))
    return anyFormOf(word.prompt, inBlanks, this.rules)
  }

  /** The blanks ask for inflected forms, so a synonym and the aspect partner are near answers in any form of theirs. */
  protected override nearAnswer(word: SentenceWord, typed: string): NearAnswer | undefined {
    const isFormOf = (other: string) => isCorrect(typed, anyFormOf(other, word.synonymAndPartnerForms[other] ?? [], this.rules))
    return nearAnswerOf(word, typed, this.rules) ?? (word.aspectPartners.some(isFormOf) ? 'aspect-partner' : word.synonyms.some(isFormOf) ? 'synonym' : undefined)
  }
}

/** `word` and `forms`, which have no particle, and if `word` is a reflexive verb each of them with its particle and without it. */
const anyFormOf = (word: string, forms: readonly string[], rules: WordRules): string[] =>
  withAndWithoutParticle(word, [withoutParticle(word, rules), ...forms], rules)

function piecesOf(word: SentenceWord, text: string, checked: boolean, rules: WordRules): SentencePiece[] {
  const pieces: SentencePiece[] = []
  let from = 0
  for (const [start, end] of formsInText(word, text, rules)) {
    pieces.push({ text: text.slice(from, start), isAnswer: false }, { text: checked ? text.slice(start, end) : BLANK, isAnswer: true })
    from = end
  }
  return [...pieces, { text: text.slice(from), isAnswer: false }].filter((piece) => piece.text !== '')
}
