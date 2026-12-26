import type { Cell, Item } from '../../core/cell'
import { pickNext } from '../../core/pick'
import { Round } from '../../core/round'
import { fillTexts } from '../../i18n/dom'
import { attachRoundActions, createGoTo, enableShortcuts, fillAnswerLine, fillSpecialChars, finder, roundLayout } from '../../ui'
import type { QuizHost, QuizInstance } from '../quiz-type'
import { verbPresentCellLabelKeys } from './cells'
import { t } from './texts'

// The quiz's area of the page. All visible text is filled in by applyTexts() via the data-i18n attributes.
const AREA = `
  ${roundLayout({
    round: `
      <p class="prompt"><span data-i18n="prompt.label"></span> <strong id="prompt"></strong></p>
      <div id="cells" class="cells"></div>`,
    checkKey: 'checkAll',
    goTo: true,
  })}
`

/**
 * The type-in grid: one random verb per round, six cells to fill in, a Check button per cell, "Check all" and
 * "Skip", or "Next verb" once every cell is checked. Under them, a line to open a verb by its infinitive.
 * Records into the meters `cells` (per checked cell) and `items` (per completed verb).
 */
export function mountVerbPresentTense(container: HTMLElement, host: QuizHost<Item>): QuizInstance {
  const { items, language } = host
  container.innerHTML = AREA
  const find = finder(container)

  const exerciseEl = find('#exercise')
  const promptEl = find('#prompt')
  const cellsEl = find('#cells')
  promptEl.lang = language.htmlLang

  let item: Item | undefined
  let round: Round
  let cellEls: HTMLElement[] = []
  let inputs: HTMLInputElement[] = []
  let lastFocused: HTMLInputElement | undefined

  function applyTexts(): void {
    fillTexts(container, t)
    goTo.applyTexts()
  }

  // ---- static controls --------------------------------------------------------------------------

  const goToEl = find<HTMLFormElement>('#go-to')
  const goTo = createGoTo(goToEl, items, language, t, (found) => startRound(found))
  goTo.input.addEventListener('focus', () => (lastFocused = goTo.input))

  // Characters go into the field last typed in (the go-to field included), or the first one still open.
  fillSpecialChars(find('#chars'), language, () =>
    lastFocused && lastFocused.isConnected && !lastFocused.readOnly
      ? lastFocused
      : inputs.find((input) => !input.readOnly),
  )

  const showDone = attachRoundActions(find, {
    check() {
      round.checkAll(inputs.map((input) => input.value))
      cellEls.forEach((_, i) => syncCell(i))
      syncActions()
    },
    next: () => startRound(),
  })

  // Enter on a finished round starts the next verb, wherever in the exercise the focus is. This listens while the event
  // is still on its way down (capture), before any field or button sees it: so the Enter that checks the last cell
  // (round not complete yet) is left to the field, and only a later Enter gets here with the round complete. An Enter in
  // the go-to line is always left to it.
  exerciseEl.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Enter' || !round.complete || goToEl.contains(event.target as Node)) return
      // Stop here: the old fields are about to be replaced, and a button must not also be activated by this Enter.
      event.preventDefault()
      event.stopPropagation()
      startRound()
    },
    true,
  )

  // ---- rounds -----------------------------------------------------------------------------------

  /** Starts a round on `next`, or on a random verb if none is given. */
  function startRound(next?: Item): void {
    item = next ?? pickNext(items, item, Math.random)
    round = new Round(item, {
      cellChecked: (correct) => host.record('cells', correct),
      itemCompleted: (fullyCorrect) => host.record('items', fullyCorrect),
    })
    promptEl.textContent = item.prompt
    cellEls = item.cells.map(buildCell)
    cellsEl.replaceChildren(...cellEls)
    inputs = cellEls.map((el) => el.querySelector('input')!)
    lastFocused = undefined
    syncActions()
    inputs[0]?.focus()
  }

  function buildCell(cell: Cell, index: number): HTMLElement {
    const wrap = document.createElement('div')
    wrap.className = 'cell'
    wrap.dataset.state = 'open'

    const label = document.createElement('label')
    label.id = `cell-label-${index}`
    label.htmlFor = `cell-${index}`
    const labelKey = verbPresentCellLabelKeys[cell.id]!
    label.dataset.i18n = labelKey
    label.textContent = t(labelKey)

    const input = document.createElement('input')
    input.id = `cell-${index}`
    input.type = 'text'
    input.lang = language.htmlLang
    input.autocomplete = 'off'
    input.autocapitalize = 'none'
    input.spellcheck = false
    input.setAttribute('autocorrect', 'off')
    input.addEventListener('focus', () => (lastFocused = input))
    enableShortcuts(input, language.shortcuts)
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return
      event.preventDefault()
      checkOne(index)
      focusNextOpen(index)
    })

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'check'
    button.dataset.i18n = 'check'
    button.textContent = t('check')
    button.setAttribute('aria-describedby', label.id)
    button.addEventListener('click', () => checkOne(index))

    const row = document.createElement('div')
    row.className = 'row'
    row.append(input, button)

    // Filled in once the cell is checked, right or wrong, with every accepted form, so a correct variant also teaches the
    // others. Until then it is empty, and one line high.
    const answer = document.createElement('div')
    answer.className = 'answer'
    wrap.append(label, row, answer)
    return wrap
  }

  function checkOne(index: number): void {
    round.checkCell(index, inputs[index]!.value)
    // An empty check is ignored by the round; send the user back to the field instead.
    if (round.state(index) === 'open') inputs[index]!.focus()
    syncCell(index)
    syncActions()
  }

  /** Mirrors the round's state for one cell into the DOM. */
  function syncCell(index: number): void {
    const state = round.state(index)
    const wrap = cellEls[index]!
    wrap.dataset.state = state
    inputs[index]!.readOnly = state !== 'open'
    wrap.querySelector<HTMLButtonElement>('.check')!.disabled = state !== 'open'
    fillAnswerLine(wrap.querySelector<HTMLElement>('.answer')!, t('answer.label'), state === 'open' ? undefined : answerForms(index))
  }

  function answerForms(index: number): HTMLElement {
    const forms = document.createElement('strong')
    forms.lang = language.htmlLang
    forms.textContent = item!.cells[index]!.acceptedForms.map((variant) => variant.value).join(' / ')
    return forms
  }

  function syncActions(): void {
    showDone(round.complete)
  }

  function focusNextOpen(from: number): void {
    const open = inputs.findIndex((_, i) => i > from && round.state(i) === 'open')
    inputs[open === -1 ? inputs.findIndex((_, i) => round.state(i) === 'open') : open]?.focus()
  }

  // ---- start ------------------------------------------------------------------------------------

  applyTexts()
  if (items.length > 0) {
    exerciseEl.hidden = false
    startRound()
  }
  return { applyTexts }
}
