import { getUiLanguage } from '../../i18n'
import { fillTexts } from '../../i18n/dom'
import { attachRoundActions, enableShortcuts, fillSpecialChars, finder, oneFieldCell, roundLayout, type Find, type UiTextKey } from '../../ui'
import type { QuizHost, QuizInstance } from '../quiz-type'
import { createFilterDialog } from './filter-dialog'
import type { WordTextKey } from './texts'
import type { WordFacts } from './word-facts'
import type { WordRoundPage } from './word-page'
import { articlesNamed, wordRulesOf } from './word-rules'

/** A word quiz's own parts of its area: its clue, and what it shows beside the word once the round is checked. */
export interface WordView {
  /**
   * The clue's HTML, above the field. It stays there after the check, so that the field does not move; the view's
   * drawing may then show it in full. Its texts are `data-i18n` attributes, filled in with the rest of the area.
   */
  readonly clue: string
  /**
   * The HTML at the right of the line under the field, beside the word, there from the start: it must be empty until
   * `attach`'s drawing fills it in after the check.
   */
  readonly result: string
  /**
   * Called once the HTML is in the area (`find` looks inside it), with the learned language's `lang`: gives what draws
   * both parts, on every change and language switch. While `page.answer` is undefined it must put
   * nothing but the clue in the page: whatever else gives the word away may not be there, not even hidden.
   */
  attach(find: Find, htmlLang: string): () => void
}

/** What a word quiz hands the shared DOM: its page, the translator of its area and its own parts of the area. */
export interface WordRoundsOptions {
  readonly page: WordRoundPage<WordFacts>
  /** Translates what the quiz's area shows: its own texts, those of both word quizzes and the shared type-in ones. */
  readonly t: (key: WordTextKey | 'near.other-form' | UiTextKey) => string
  readonly view: WordView
}

// The quiz's area of the page. The static texts are filled in by applyTexts() via the data-i18n attributes; the round
// is drawn by render(), the view's parts of it by the view.
const area = ({ clue, result }: WordView) => `
  ${roundLayout({
    round: `
      <div id="round">
        ${clue}
        ${oneFieldCell(result)}
      </div>`,
    checkKey: 'check',
    filters: true,
  })}

  <dialog id="filter-dialog" class="filters"></dialog>
`

/**
 * The page of any word quiz (see WordRoundPage, which decides everything this draws): the quiz's clue, one field, the
 * line under it with the reply to a near answer or, once checked, the word (a noun with its article, if its language has
 * one) and the quiz's result, the letter tiles,
 * "Filters" (a dialog of the parts of speech), "Skip" and "Check", or "Next word" once the word is checked. The clue
 * stays in its place. Enter checks the field; once it is checked, it starts the next word.
 */
export function mountWordRounds(container: HTMLElement, host: QuizHost<unknown>, { page, t, view }: WordRoundsOptions): QuizInstance {
  const { items, language } = host
  const rules = wordRulesOf(language.id)
  container.innerHTML = area(view)
  const find = finder(container)

  const exerciseEl = find('#exercise')
  const cellEl = find('#cell')
  const inputEl = find<HTMLInputElement>('#answer')
  const replyEl = find('#reply')
  const renderView = view.attach(find, language.htmlLang)
  inputEl.lang = language.htmlLang

  function applyTexts(): void {
    fillTexts(container, t)
    render()
  }

  /** Mirrors the page's state into the DOM. What is typed in the field is left alone. */
  function render(): void {
    find('#round').hidden = !page.asking
    find('#nothing').hidden = page.asking
    cellEl.dataset.state = page.near ? 'near' : page.state
    inputEl.readOnly = page.complete
    replyEl.replaceChildren(...replyNodes())
    renderView()
    showDone(page.complete)
  }

  /** Under the field: the reply to a near answer, or the word once it is checked; nothing before that. */
  function replyNodes(): (Node | string)[] {
    if (page.answerLine) {
      const { text, noSingular } = page.answerLine
      return [t('answer.label'), ' ', wordElement(text), ...(noSingular ? [' ', noSingularMark()] : [])]
    }
    if (!page.near) return []
    const [before = '', after = ''] = t(`near.${page.near.kind}`).replace('{particles}', rules.particles).replace('{articles}', articlesNamed(rules)).split('{word}')
    return [before, wordElement(page.near.typed), after]
  }

  function wordElement(text: string): HTMLElement {
    const word = document.createElement('strong')
    word.lang = language.htmlLang
    word.textContent = text
    return word
  }

  /** The mark is in the UI language, unlike the word before it. */
  function noSingularMark(): HTMLElement {
    const mark = document.createElement('span')
    mark.className = 'remark'
    mark.lang = getUiLanguage()
    mark.textContent = t('noun.no-singular')
    return mark
  }

  /** Draws the round the page has just started, with an empty field, and puts the focus there. */
  function showNewWord(): void {
    inputEl.value = ''
    render()
    if (page.asking) inputEl.focus()
  }

  function newWord(): void {
    page.start()
    showNewWord()
  }

  function check(): void {
    page.check(inputEl.value)
    render()
    inputEl.focus()
  }

  // ---- static controls --------------------------------------------------------------------------

  const filterDialog = createFilterDialog(find<HTMLDialogElement>('#filter-dialog'), (filter) => {
    if (page.applyFilter(filter)) showNewWord()
    else render()
  })
  find('#filters').addEventListener('click', () => filterDialog.open(page.filter))

  fillSpecialChars(find('#chars'), language, () => (inputEl.readOnly ? undefined : inputEl))
  enableShortcuts(inputEl, language.shortcuts)
  inputEl.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    check()
  })
  const showDone = attachRoundActions(find, { check, next: newWord })

  // Enter once the word is checked starts the next one, wherever in the exercise the focus is. This listens while the
  // event is still on its way down (capture), before the field or a button sees it: so the Enter that checks the word is
  // left to the field, and only a later Enter gets here. An Enter on a link is left to the link.
  exerciseEl.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Enter' || !page.complete || (event.target as Element).closest('a')) return
      // Stop here: a button must not also be activated by this Enter.
      event.preventDefault()
      event.stopPropagation()
      newWord()
    },
    true,
  )

  // ---- start ------------------------------------------------------------------------------------

  applyTexts()
  if (items.length > 0) {
    exerciseEl.hidden = false
    newWord()
  }
  return { applyTexts }
}
