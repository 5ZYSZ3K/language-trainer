/** Looks up an element of markup the page wrote itself (see finder). */
export type Find = <E extends HTMLElement = HTMLElement>(selector: string) => E

/** A link to another site, which opens in a new tab. */
export function externalLink(text: string, url: string): HTMLAnchorElement {
  const link = document.createElement('a')
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = text
  return link
}

/**
 * A look-up for the elements of markup the page wrote itself: `find('#status')` is the element under `root` that the
 * selector names. The markup is fixed, so an element that is not there is a bug, and the look-up throws instead of
 * handing back `null`.
 */
export function finder(root: ParentNode): Find {
  return <E extends HTMLElement = HTMLElement>(selector: string): E => {
    const element = root.querySelector<E>(selector)
    if (!element) throw new Error(`No element matches ${selector}.`)
    return element
  }
}
