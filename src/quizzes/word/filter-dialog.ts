import { sameFilter } from '../noun-declension/filter'
import { allParts, type PartFilter } from './filter'
import { PARTS_OF_SPEECH, type PartOfSpeech } from './word-facts'

export interface FilterDialog {
  /** Opens the dialog on `current`. When it closes, `onClose` gets the ticks the learner left, if they differ from `current`. */
  open(current: PartFilter): void
}

/**
 * Builds the filter inside `dialog` (a `<dialog>` the quiz put in its area): a checkbox per part of speech, and "Done".
 * Nothing is applied while it is open; closing it (Done, Esc, a click outside) reports the result once, and only if it
 * changed. Its texts are `data-i18n` attributes, filled in with the rest of the quiz's area.
 */
export function createFilterDialog(dialog: HTMLDialogElement, onClose: (filter: PartFilter) => void): FilterDialog {
  let before: PartFilter = allParts()

  dialog.innerHTML = `
    <form method="dialog" class="filters-form">
      <h2 id="filters-title" data-i18n="filters.title"></h2>
      <p class="filters-hint" data-i18n="filters.hint"></p>
      <div class="filter-list" role="group" aria-labelledby="filters-title">
        ${PARTS_OF_SPEECH.map((part) => `<label><input type="checkbox" value="${part}" /> <span data-i18n="part.${part}"></span></label>`).join('')}
      </div>
      <div class="filters-actions">
        <button type="submit" id="filters-done" class="primary" data-i18n="filters.done"></button>
      </div>
    </form>
  `
  dialog.setAttribute('aria-labelledby', 'filters-title')
  const boxes = [...dialog.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')]

  // A click on the backdrop lands on the dialog element itself; the form covers everything else.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    const ticked = new Set(boxes.filter((box) => box.checked).map((box) => box.value as PartOfSpeech))
    if (!sameFilter(before, ticked)) onClose(ticked)
  })

  return {
    open(current) {
      before = new Set(current)
      for (const box of boxes) box.checked = before.has(box.value as PartOfSpeech)
      dialog.showModal()
    },
  }
}
