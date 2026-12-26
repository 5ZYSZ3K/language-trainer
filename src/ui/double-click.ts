/**
 * Keeps a double-click inside `scope` from acting twice on different things: when the first click puts something else
 * under the pointer (a button that takes another's place, a dialog), the second one, and any that follow as fast, does
 * nothing there and leaves the focus alone. Fast clicks on one and the same element all count, and so does the keyboard.
 * Gives what makes it forget the first click: call it when `scope` changes, so that what was clicked before the change
 * is not taken for the start of a double-click after it.
 */
export function ignoreStrayDoubleClicks(scope: HTMLElement): () => void {
  /** What the first click of the present row of clicks landed on. */
  let first: EventTarget | null = null
  // `detail` is the number of the click in a row of fast ones at one place; it is 0 for the keyboard.
  const stray = (event: MouseEvent) => event.detail > 1 && event.target !== first

  // Both listen while the event is on its way down (capture), before anything in `scope` sees it.
  scope.addEventListener(
    'mousedown',
    (event) => {
      if (event.detail <= 1) first = event.target
      // The press would move the focus.
      else if (stray(event)) event.preventDefault()
    },
    true,
  )
  scope.addEventListener(
    'click',
    (event) => {
      if (!stray(event)) return
      event.preventDefault()
      event.stopImmediatePropagation()
    },
    true,
  )
  return () => (first = null)
}
