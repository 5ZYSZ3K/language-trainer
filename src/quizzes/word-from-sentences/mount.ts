import { getUiLanguage } from '../../i18n'
import { externalLink } from '../../ui'
import type { QuizHost, QuizInstance } from '../quiz-type'
import { mountWordRounds, type WordView } from '../word/word-mount'
import { wordRulesOf } from '../word/word-rules'
import { sentenceUrl, type SentenceWord } from './items'
import { SentencesPage, type SentencePiece, type ShownSentence } from './page'
import { sentenceRulesOf } from './sentence-rules'
import { t } from './texts'

/**
 * The clue, three sentences with their authors, which the check fills in where they stand, the word marked and each
 * author's name made a link to the sentence; and the result, the link to the word's entry.
 */
function sentencesView(page: SentencesPage): WordView {
  return {
    clue: `
      <h2 id="clue-title" data-i18n="clue.title"></h2>
      <ul id="clue-list" class="example-sentences" aria-labelledby="clue-title"></ul>
    `,
    result: '<span id="entry"></span>',
    attach(find, htmlLang) {
      return () => {
        find('#clue-list').replaceChildren(...page.sentences.map((sentence) => sentenceItem(sentence, htmlLang)))
        // It gives the answer away, so it is in the page only once the round is checked.
        find('#entry').replaceChildren(...(page.answer ? [externalLink(t('result.entry'), page.answer.sourceUrl)] : []))
      }
    },
  }
}

function sentenceItem({ pieces, author, id }: ShownSentence, htmlLang: string): HTMLElement {
  const item = document.createElement('li')
  const text = document.createElement('span')
  text.lang = htmlLang
  text.append(...pieces.map((piece) => (piece.isAnswer && id !== undefined ? marked(piece) : piece.text)))
  const by = document.createElement('span')
  by.className = 'sentence-author'
  by.append(id === undefined ? author : externalLink(author, sentenceUrl(id, getUiLanguage())))
  item.append(text, ' ', by)
  return item
}

/** The word in a checked sentence, or one part of a split one, underlined as well as coloured by the style sheet. */
function marked({ text }: SentencePiece): HTMLElement {
  const mark = document.createElement('mark')
  mark.textContent = text
  return mark
}

/**
 * The word quizzes' page (see mountWordRounds) with three of the word's example sentences as its clue: with the word
 * blanked until it is checked, then in full in the same place. Records into the meter `words` (per checked word).
 */
export function mountWordFromSentences(container: HTMLElement, host: QuizHost<SentenceWord>): QuizInstance {
  const { items, settings, record, language } = host
  const page = new SentencesPage({ items, settings, record, random: Math.random, rules: wordRulesOf(language.id), sentenceRules: sentenceRulesOf(language.id) })
  return mountWordRounds(container, host, { page, t, view: sentencesView(page) })
}
