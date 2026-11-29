import type { Item } from '../../core/cell'
import { matchesSomeVariant } from '../../core/matching'
import { pickNext } from '../../core/pick'
import { getUiLanguage } from '../../i18n'
import { fillTexts } from '../../i18n/dom'
import { enableShortcuts, fillSpecialChars, finder, renderShortcutHelp, syncRoundActions } from '../../ui'
import type { QuizHost, QuizInstance } from '../quiz-type'
import { PROMPT_LANG } from './items'
import { t } from './texts'

// The quiz's area of the page: the numerals page's one field, with the verbs' answer line under it. All visible text is
// filled in by applyTexts() via the data-i18n attributes, except the answer line's forms, which sync() writes.
const AREA = `
  <main id="exercise" hidden>
    <p class="prompt"><span data-i18n="prompt.label"></span> <strong id="prompt"></strong></p>
    <div id="cell" class="cell" data-state="open">
      <label id="translation-label" for="translation" data-i18n="input.label"></label>
      <div class="row">
        <input id="translation" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" />
        <button type="button" id="check" class="check" aria-describedby="translation-label" data-i18n="check"></button>
      </div>
      <div class="answer" aria-live="polite">
        <span class="answer-label" data-i18n="answer.label"></span> <strong id="answer-forms" class="answer-forms"></strong>
      </div>
    </div>
    <div id="chars" class="chars" role="group" data-i18n-label="chars.label"></div>
    <div class="actions">
      <button type="button" id="next"></button>
    </div>
  </main>

  <section class="help" aria-labelledby="help-title">
    <h2 id="help-title" data-i18n="help.title"></h2>
    <ul id="help-list">
      <li data-i18n="help.translations"></li>
    </ul>
  </section>
`

type State = 'open' | 'correct' | 'wrong'

/**
 * One random item per round, never the same twice in a row: its Polish prompt, and one field for its translation into
 * the learned language. Any one of the item's accepted forms is correct. Once checked, the field turns green or red, and
 * the line under it shows every accepted form in the same colour, as the verbs' cells do. Below the field, "Skip" gives
 * another item unanswered; once the item is checked it becomes "Next word". Records into the meter `words` (per checked
 * item).
 */
export function mountTranslationFromPolish(container: HTMLElement, host: QuizHost<Item>): QuizInstance {
  const { items, language } = host
  container.innerHTML = AREA
  const find = finder(container)

  const exerciseEl = find('#exercise')
  const promptEl = find('#prompt')
  const cellEl = find('#cell')
  const inputEl = find<HTMLInputElement>('#translation')
  const checkEl = find<HTMLButtonElement>('#check')
  const nextEl = find<HTMLButtonElement>('#next')
  const formsEl = find('#answer-forms')
  const helpList = find('#help-list')
  promptEl.lang = PROMPT_LANG
  inputEl.lang = language.htmlLang
  formsEl.lang = language.htmlLang

  let current: Item | undefined
  let state: State = 'open'

  function applyTexts(): void {
    // The language's shortcut lines come first, then the quiz's own note (the static last list item).
    renderShortcutHelp(helpList, language.texts[getUiLanguage()].shortcutHelp)
    fillTexts(container, t)
  }

  // ---- static controls --------------------------------------------------------------------------

  fillSpecialChars(find('#chars'), language, () => (inputEl.readOnly ? undefined : inputEl))
  enableShortcuts(inputEl, language.shortcuts)

  checkEl.addEventListener('click', () => {
    check()
    inputEl.focus()
  })
  nextEl.addEventListener('click', startRound)

  // Enter checks the open field; on a checked one it starts the next item.
  inputEl.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (state === 'open') check()
    else startRound()
  })

  // ---- rounds -----------------------------------------------------------------------------------

  function startRound(): void {
    current = pickNext(items, current, Math.random)
    state = 'open'
    promptEl.textContent = current.prompt
    inputEl.value = ''
    sync()
    inputEl.focus()
  }

  /** Checks the field once per round. An empty field counts as wrong: it is the way to see the answers. */
  function check(): void {
    if (state !== 'open' || !current) return
    state = matchesSomeVariant(inputEl.value, acceptedForms(current)) ? 'correct' : 'wrong'
    host.record('words', state === 'correct')
    sync()
  }

  /** The item's one cell's accepted forms: the contract guarantees exactly one cell. */
  function acceptedForms(item: Item) {
    return item.cells[0]!.acceptedForms
  }

  /** Mirrors the round's state into the DOM. */
  function sync(): void {
    cellEl.dataset.state = state
    inputEl.readOnly = state !== 'open'
    // The answer line is hidden by CSS while the field is open, so its line stays reserved and nothing below moves.
    formsEl.textContent =
      state === 'open' || !current ? '' : acceptedForms(current).map((variant) => variant.value).join(' / ')
    // Check is the button to press until the item is checked, then "Next word" (until then it reads "Skip").
    syncRoundActions(checkEl, nextEl, state !== 'open', t)
  }

  // ---- start ------------------------------------------------------------------------------------

  applyTexts()
  if (items.length > 0) {
    exerciseEl.hidden = false
    startRound()
  }
  return { applyTexts }
}
