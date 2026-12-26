import { fillTexts } from '../../i18n/dom'
import { attachRoundActions, enableShortcuts, fillSpecialChars, finder, roundLayout } from '../../ui'
import type { QuizHost, QuizInstance } from '../quiz-type'
import { NUMERAL_GENERATORS } from './generators'
import { pickNumber, type NumberRange } from './ranges'
import { t } from './texts'
import { sortVersions, versionToShow, type NumeralVersion } from './versions'
import { createVersionsDialog, remarkTags } from './versions-dialog'

// The quiz's area of the page. The static texts are filled in by applyTexts() via the data-i18n attributes; the line
// under the field is drawn by renderResult(), which applyTexts() calls as well.
const AREA = `
  ${roundLayout({
    round: `
      <p class="prompt"><span data-i18n="prompt.label"></span> <strong id="prompt"></strong></p>
      <div id="cell" class="cell" data-state="open">
        <label for="answer" data-i18n="input.label"></label>
        <div class="row">
          <input id="answer" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" />
        </div>
        <div class="reply">
          <span id="reply" role="status"></span>
          <button type="button" id="versions-open" class="link" aria-haspopup="dialog" hidden></button>
        </div>
      </div>`,
    checkKey: 'check',
  })}

  <dialog id="versions-dialog" class="versions-dialog"></dialog>
`

type State = 'open' | 'correct' | 'wrong'

/**
 * One random number per round, to be written in words in one field. Any version the language's generator accepts is
 * correct; once checked, the line under the field shows one version with its remarks, the learner's own if it was right,
 * and a button that opens the dialog of all of them. "Skip" gives another number unanswered; once the number is checked,
 * "Next number" does. Records into the meter `numbers` (per checked number).
 */
export function mountNumerals(container: HTMLElement, host: QuizHost<NumberRange>): QuizInstance {
  const { items, language } = host
  container.innerHTML = AREA
  const find = finder(container)

  const exerciseEl = find('#exercise')
  const promptEl = find('#prompt')
  const cellEl = find('#cell')
  const inputEl = find<HTMLInputElement>('#answer')
  const replyEl = find('#reply')
  const versionsOpenEl = find('#versions-open')
  promptEl.lang = language.htmlLang
  inputEl.lang = language.htmlLang

  const generate = NUMERAL_GENERATORS[language.id]
  // Czech typography leaves four-digit numbers ungrouped ("2137", but "21 375").
  const format = new Intl.NumberFormat(language.htmlLang, { useGrouping: 'min2' })

  let current: number | undefined
  /** Every version of `current`, in display order. */
  let versions: NumeralVersion[] = []
  let state: State = 'open'
  /** The version under the field, once checked: the one the learner typed, or the first one. */
  let shown: NumeralVersion | undefined

  function applyTexts(): void {
    fillTexts(container, t)
    renderResult()
  }

  // ---- static controls --------------------------------------------------------------------------

  fillSpecialChars(find('#chars'), language, () => (inputEl.readOnly ? undefined : inputEl))
  enableShortcuts(inputEl, language.shortcuts)

  const showDone = attachRoundActions(find, {
    check() {
      check()
      inputEl.focus()
    },
    next: startRound,
  })

  const versionsDialog = createVersionsDialog(find<HTMLDialogElement>('#versions-dialog'), language.htmlLang)
  versionsOpenEl.addEventListener('click', () => {
    // The dialog gives the focus back to where it was: to the field, so that Enter goes on to the next number.
    inputEl.focus({ preventScroll: true })
    versionsDialog.open(versions)
  })

  // Enter checks the open field; on a checked one it starts the next number.
  inputEl.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (state === 'open') check()
    else startRound()
  })

  // ---- rounds -----------------------------------------------------------------------------------

  function startRound(): void {
    if (!generate) return
    current = pickNumber(items, current, Math.random)
    versions = sortVersions(generate(current))
    state = 'open'
    shown = undefined
    promptEl.textContent = format.format(current)
    inputEl.value = ''
    sync()
    inputEl.focus()
  }

  /** Checks the field once per round. An empty field counts as wrong: it is the way to see the answers. */
  function check(): void {
    if (state !== 'open') return
    const { version, correct } = versionToShow(inputEl.value, versions)
    shown = version
    state = correct ? 'correct' : 'wrong'
    host.record('numbers', correct)
    sync()
  }

  /** Mirrors the round's state into the DOM. */
  function sync(): void {
    cellEl.dataset.state = state
    inputEl.readOnly = state !== 'open'
    showDone(state !== 'open')
    renderResult()
  }

  /** The line under the field: empty until the check, then one version and the button to the others, if there are any. */
  function renderResult(): void {
    replyEl.replaceChildren(...(shown ? versionNodes(shown) : []))
    versionsOpenEl.hidden = !shown || versions.length < 2
    versionsOpenEl.textContent = shown ? `${t('versions.open')} (${versions.length})` : ''
  }

  function versionNodes(version: NumeralVersion): (Node | string)[] {
    const value = document.createElement('strong')
    value.lang = language.htmlLang
    value.textContent = version.value
    const label = t(state === 'correct' ? 'result.yours' : 'result.correct')
    return [label, ' ', value, ...remarkTags(version, language.htmlLang).flatMap((tag) => [' ', tag])]
  }

  // ---- start ------------------------------------------------------------------------------------

  applyTexts()
  if (items.length > 0 && generate) {
    exerciseEl.hidden = false
    startRound()
  }
  return { applyTexts }
}
