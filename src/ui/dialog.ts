/**
 * Closes `dialog` on a click outside it. Such a click lands on the dialog element itself, so its content must cover all
 * of it, padding too. A press that started in the content and ended outside is a click on the dialog as well, but does
 * not close it.
 */
export function closeOnClickOutside(dialog: HTMLDialogElement): void {
  let pressedOutside = false
  dialog.addEventListener('pointerdown', (event) => (pressedOutside = event.target === dialog))
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && pressedOutside) dialog.close()
  })
}
