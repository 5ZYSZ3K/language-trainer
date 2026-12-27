import { sameSet } from '../../core/same-set'
import { allParts, type PartFilter } from './filter'
import { leanLine, STRONGEST_LEAN } from './lean'
import type { WordTextKey } from './texts'
import { PARTS_OF_SPEECH, type PartOfSpeech } from './word-facts'

export interface FilterDialog {
  /** Opens the dialog on `filter` and `lean`. When it closes, `onClose` gets both as the learner left them, if either has changed. */
  open(filter: PartFilter, lean: number): void
}

/**
 * Builds the filter inside `dialog` (a `<dialog>` the quiz put in its area): a checkbox per part of speech, the slider of
 * the lean with a line that says what it means, and "Done".
 * Nothing is applied while it is open; closing it (Done, Esc, a click outside) reports the result once, and only if it
 * changed. Its texts are `data-i18n` attributes, filled in with the rest of the quiz's area, but for the slider's line, which
 * `t` translates.
 */
export function createFilterDialog(dialog: HTMLDialogElement, t: (key: WordTextKey) => string, onClose: (filter: PartFilter, lean: number) => void): FilterDialog {
  let before: { filter: PartFilter; lean: number } = { filter: allParts(), lean: 0 }

  dialog.innerHTML = `
    <form method="dialog" class="filters-form">
      <h2 id="filters-title" data-i18n="filters.title"></h2>
      <h3 id="filters-parts" data-i18n="filters.parts"></h3>
      <p class="filters-hint" data-i18n="filters.hint"></p>
      <div class="filter-list" role="group" aria-labelledby="filters-parts">
        ${PARTS_OF_SPEECH.map((part) => `<label><input type="checkbox" value="${part}" /> <span data-i18n="part.${part}"></span></label>`).join('')}
      </div>
      <div class="lean">
        <input type="range" id="lean" min="${-STRONGEST_LEAN}" max="${STRONGEST_LEAN}" step="1" data-i18n-label="lean.label" />
        <div class="lean-ends"><span data-i18n="lean.rarer"></span> <span data-i18n="lean.more-common"></span></div>
        <p id="lean-line"></p>
      </div>
      <div class="filters-actions">
        <button type="submit" id="filters-done" class="primary" data-i18n="filters.done"></button>
      </div>
    </form>
  `
  dialog.setAttribute('aria-labelledby', 'filters-title')
  const boxes = [...dialog.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')]

  const slider = dialog.querySelector<HTMLInputElement>('#lean')!
  const line = dialog.querySelector('#lean-line')!

  /** Says what the slider is set to, in the line under it and to a screen reader, which would only read a number. */
  function showLean(): void {
    line.textContent = leanLine(slider.valueAsNumber, t)
    slider.setAttribute('aria-valuetext', line.textContent)
  }
  slider.addEventListener('input', showLean)

  // A click on the backdrop lands on the dialog element itself; the form covers everything else.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    const ticked = new Set(boxes.filter((box) => box.checked).map((box) => box.value as PartOfSpeech))
    const lean = slider.valueAsNumber
    if (!sameSet(before.filter, ticked) || before.lean !== lean) onClose(ticked, lean)
  })

  return {
    open(filter, lean) {
      before = { filter: new Set(filter), lean }
      for (const box of boxes) box.checked = before.filter.has(box.value as PartOfSpeech)
      slider.value = String(lean)
      showLean()
      dialog.showModal()
    },
  }
}
