/**
 * Makes `popover` open under `button`, which names it in its `popovertarget`. The browser does the rest: a second press,
 * Esc or a click outside closes it, and so does opening another one.
 */
export function attachPopover(button: HTMLElement, popover: HTMLElement): void {
  // Where the button is on the page; the style sheet keeps the popover inside the window from there.
  const place = () => {
    const { right, bottom } = button.getBoundingClientRect()
    popover.style.setProperty('--anchor-right', `${right + window.scrollX}px`)
    popover.style.setProperty('--anchor-bottom', `${bottom + window.scrollY}px`)
  }
  popover.addEventListener('beforetoggle', (event) => {
    if ((event as ToggleEvent).newState === 'open') place()
  })
  window.addEventListener('resize', () => {
    if (popover.matches(':popover-open')) place()
  })
  // Safari does not give a pressed button the focus, but the focus must come back here when the popover closes. This runs
  // before the browser opens the popover and notes where the focus was.
  button.addEventListener('click', () => button.focus({ preventScroll: true }))
  popover.addEventListener('toggle', (event) => {
    if ((event as ToggleEvent).newState === 'closed') returnFocus(button)
  })
}

/**
 * Puts the focus on `opener` after what it opened has closed, if the focus was lost with it. A click outside that landed
 * on a field or a button keeps the focus there. The page stays where it is, even if the button is out of view.
 */
export function returnFocus(opener: HTMLElement): void {
  if (document.activeElement === null || document.activeElement === document.body) opener.focus({ preventScroll: true })
}
