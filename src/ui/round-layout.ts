import type { Find } from './dom'
import { ignoreStrayDoubleClicks } from './double-click'

/** What a quiz fills the layout with. */
export interface RoundLayoutOptions {
  /** The round's own HTML: the prompt or clue, then the field or fields. */
  readonly round: string
  /** The text of the button that checks every open field: `checkAll`, or `check` for a quiz of one field. */
  readonly checkKey: 'check' | 'checkAll'
  /** Whether the quiz has filters: their button (`filters.open`), and the line for when they leave nothing to ask (`nothing`). */
  readonly filters?: boolean
  /** Whether the quiz has a line to open one particular word (see createGoTo). */
  readonly goTo?: boolean
}

/**
 * The one layout of every quiz's round, as HTML: the round, the letter tiles (`#chars`, see fillSpecialChars), the row of
 * buttons (see attachRoundActions) and, where the quiz has it, the `#go-to` form. Hidden until there is something to
 * practise. The texts are `data-i18n` attributes; `next`, `nothing` and `filters.open` are the quiz's own.
 */
export const roundLayout = ({ round, checkKey, filters = false, goTo = false }: RoundLayoutOptions): string => `
  <main id="exercise" hidden>
    ${round}
    ${filters ? '<p id="nothing" class="nothing" data-i18n="nothing" hidden></p>' : ''}
    <div id="chars" class="chars" role="group" data-i18n-label="chars.label"></div>
    <div id="actions" class="actions" data-done="false">
      ${filters ? '<button type="button" id="filters" data-i18n="filters.open"></button>' : ''}
      <div class="round-buttons">
        <button type="button" id="skip" class="while-open" data-i18n="skip"></button>
        <button type="button" id="check" class="while-open primary" data-i18n="${checkKey}"></button>
        <button type="button" id="next" class="once-done primary" data-i18n="next"></button>
      </div>
    </div>
    ${goTo ? '<form id="go-to" class="go-to"></form>' : ''}
  </main>
`

/**
 * The field of a quiz that asks for one word or number (`#cell`, `#answer`), as HTML: its label (`input.label`, the
 * quiz's own), and under it the line a check fills, a text (`#reply`) with `beside` on its right.
 */
export const oneFieldCell = (beside: string): string => `
  <div id="cell" class="cell" data-state="open">
    <label for="answer" data-i18n="input.label"></label>
    <div class="row">
      <input id="answer" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" autocorrect="off" />
    </div>
    <div class="reply">
      <span id="reply" role="status"></span>
      ${beside}
    </div>
  </div>
`

/**
 * Wires the row's buttons: `check` checks what is open, `next` starts another round (Skip and "Next …" both do). Gives
 * what says whether the round is done: until then the row has Skip and Check, and from then on only "Next …", at the
 * right edge, where Check was. The style sheet hides the others (see .round-buttons). A double-click on one of them does
 * not press the one that takes its place.
 */
export function attachRoundActions(find: Find, { check, next }: { check: () => void; next: () => void }): (done: boolean) => void {
  const row = find('#actions')
  const skipEl = find('#skip')
  const checkEl = find('#check')
  const nextEl = find('#next')
  const forgetClicks = ignoreStrayDoubleClicks(find('#exercise'))
  checkEl.addEventListener('click', check)
  skipEl.addEventListener('click', next)
  nextEl.addEventListener('click', next)

  return (done) => {
    const focused = document.activeElement
    if (row.dataset.done !== String(done)) forgetClicks()
    row.dataset.done = String(done)
    // A button that goes takes the focus with it, and Enter would no longer reach the round.
    if (done && (focused === checkEl || focused === skipEl)) nextEl.focus({ preventScroll: true })
  }
}
