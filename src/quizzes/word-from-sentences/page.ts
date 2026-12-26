import { isCorrect } from '../../core/matching'
import { BLANK } from '../word/blank'
import { nearAnswerOf, type NearAnswer } from '../word/near-answers'
import { particleOf, withoutParticle } from '../word/particles.cs'
import { WordRoundPage, type WordPageDeps } from '../word/word-page'
import { formsInText, SHOWN_SENTENCES, type ExampleSentence, type SentenceWord } from './items'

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
    const left = [...(this.word?.sentences ?? [])]
    this.drawnSentences = Array.from({ length: Math.min(SHOWN_SENTENCES, left.length) }, () => left.splice(Math.floor(this.own.random() * left.length), 1)[0]!)
  }

  /** The round's sentences, the same ones until the next round; none when there is nothing to ask. */
  get sentences(): readonly ShownSentence[] {
    const { word } = this
    if (!word) return []
    const checked = this.answer !== undefined
    return this.drawnSentences.map(({ id, author, text }) => ({ pieces: piecesOf(word, text, checked), author, ...(checked && { id }) }))
  }

  /** The dictionary form and the forms in the round's sentences; a reflexive verb's with its particle and without it. */
  protected override rightAnswers(word: SentenceWord): readonly string[] {
    const inBlanks = this.drawnSentences.flatMap(({ text }) => formsInText(word, text).map(([start, end]) => text.slice(start, end)))
    return withAndWithout(word.prompt, inBlanks)
  }

  /** The blanks ask for inflected forms, so a synonym and the aspect partner are near answers in any form of theirs. */
  protected override nearAnswer(word: SentenceWord, typed: string): NearAnswer | undefined {
    const isFormOf = (other: string) => isCorrect(typed, withAndWithout(other, word.relatedForms[other] ?? []))
    return nearAnswerOf(word, typed) ?? (word.aspectPartners.some(isFormOf) ? 'aspect-partner' : word.synonyms.some(isFormOf) ? 'synonym' : undefined)
  }
}

/** `word` and `forms`, which have no particle, and if `word` is a reflexive verb each of them with its particle and without it. */
function withAndWithout(word: string, forms: readonly string[]): string[] {
  const plain = [withoutParticle(word), ...forms]
  const particle = particleOf(word)
  return particle === '' ? plain : [...plain, ...plain.map((form) => form + particle)]
}

function piecesOf(word: SentenceWord, text: string, checked: boolean): SentencePiece[] {
  const pieces: SentencePiece[] = []
  let from = 0
  for (const [start, end] of formsInText(word, text)) {
    pieces.push({ text: text.slice(from, start), isAnswer: false }, { text: checked ? text.slice(start, end) : BLANK, isAnswer: true })
    from = end
  }
  return [...pieces, { text: text.slice(from), isAnswer: false }].filter((piece) => piece.text !== '')
}
