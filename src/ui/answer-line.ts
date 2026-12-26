/**
 * Fills the line under a field with what the check gives: `label`, then `forms`; or empties it, while the field is open.
 * The line itself is always there and one line high (see .answer), so that a check moves nothing, but the answer is in
 * the page only after the check.
 */
export function fillAnswerLine(line: HTMLElement, label: string, forms: HTMLElement | undefined): void {
  if (!forms) return line.replaceChildren()
  const labelEl = document.createElement('span')
  labelEl.className = 'answer-label'
  labelEl.dataset.i18n = 'answer.label'
  labelEl.textContent = label
  forms.className = 'answer-forms'
  line.replaceChildren(labelEl, ' ', forms)
}
