import { getUiLanguage } from '../../i18n'
import { fillTexts } from '../../i18n/dom'
import { enableShortcuts, fillSpecialChars, finder, renderShortcutHelp, syncRoundActions, type UiTextKey } from '../../ui'
import type { QuizHost, QuizInstance } from '../quiz-type'
import { createFilterDialog } from './filter-dialog'
import type { WordTextKey } from './texts'
import type { WordFacts } from './word-facts'
import type { WordRoundPage } from './word-page'

/** Looks up an element of the quiz's area (see finder). */
export type Find = ReturnType<typeof finder>

/** A word quiz's own parts of its area: its clue, and what it shows beside the word once the round is checked. */
export interface WordView {
  /**
   * The clue's HTML, above the field. It stays there after the check, so that the field does not move; the view's
   * drawing may then show it in full. Its texts are `data-i18n` attributes, filled in with the rest of the area.
   */
  readonly clue: string
  /** The HTML under the buttons, there after the check. It may name nothing of the word: `attach`'s drawing puts that in. */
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
  <main id="exercise" hidden>
    <div id="round" class="word-round">
      <div id="clue" class="clue">${clue}</div>
      <div id="cell" class="cell" data-state="open">
        <label id="answer-label" for="answer" data-i18n="input.label"></label>
        <div class="row">
          <input id="answer" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" />
          <button type="button" id="check" class="check" aria-describedby="answer-label" data-i18n="check"></button>
        </div>
        <p id="reply" class="word-reply" role="status"></p>
      </div>
    </div>
    <p id="nothing" class="nothing" data-i18n="nothing" hidden></p>
    <div id="chars" class="chars" role="group" data-i18n-label="chars.label"></div>
    <div class="actions">
      <button type="button" id="filters" data-i18n="filters.open"></button>
      <button type="button" id="next"></button>
    </div>
    <section id="result" class="result" hidden>${result}</section>
  </main>

  <dialog id="filter-dialog" class="filters"></dialog>

  <section class="help" aria-labelledby="help-title">
    <h2 id="help-title" data-i18n="help.title"></h2>
    <ul id="help-list"></ul>
  </section>
`

/**
 * The page of any word quiz (see WordRoundPage, which decides everything this draws): the quiz's clue, one field with
 * its Check button, the reply to a near answer or, once checked, the word, the special characters, "Filters" (a dialog
 * of the parts of speech) and "Skip", which turns into "Next word" once the word is checked. The clue
 * stays in its place, and the quiz's result shows under the buttons. Enter checks the field; once it is checked, it starts the next word.
 */
export function mountWordRounds(container: HTMLElement, host: QuizHost<unknown>, { page, t, view }: WordRoundsOptions): QuizInstance {
  const { items, language } = host
  container.innerHTML = area(view)
  const find = finder(container)

  const exerciseEl = find('#exercise')
  const cellEl = find('#cell')
  const inputEl = find<HTMLInputElement>('#answer')
  const checkEl = find<HTMLButtonElement>('#check')
  const nextEl = find<HTMLButtonElement>('#next')
  const replyEl = find('#reply')
  const renderView = view.attach(find, language.htmlLang)
  inputEl.lang = language.htmlLang

  function applyTexts(): void {
    // The language's shortcut lines are the whole list: a word quiz has no notes of its own.
    renderShortcutHelp(find('#help-list'), language.texts[getUiLanguage()].shortcutHelp)
    fillTexts(container, t)
    render()
  }

  /** Mirrors the page's state into the DOM. What is typed in the field is left alone. */
  function render(): void {
    const checked = page.answer !== undefined
    find('#round').hidden = !page.asking
    find('#nothing').hidden = page.asking
    find('#result').hidden = !checked
    cellEl.dataset.state = page.near ? 'near' : page.state
    inputEl.readOnly = page.complete
    replyEl.replaceChildren(...replyNodes())
    renderView()
    syncRoundActions(checkEl, nextEl, page.complete, t)
  }

  /** Under the field: the reply to a near answer, or the word once it is checked; nothing before that. */
  function replyNodes(): (Node | string)[] {
    if (page.answer) return [t('answer.label'), ' ', wordElement(page.answer.prompt)]
    if (!page.near) return []
    const [before = '', after = ''] = t(`near.${page.near.kind}`).split('{word}')
    return [before, wordElement(page.near.typed), after]
  }

  function wordElement(text: string): HTMLElement {
    const word = document.createElement('strong')
    word.lang = language.htmlLang
    word.textContent = text
    return word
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
  checkEl.addEventListener('click', check)
  nextEl.addEventListener('click', newWord)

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
