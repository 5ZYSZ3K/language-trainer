import { describe, expect, it } from 'vitest'
import { ignoreStrayDoubleClicks } from './double-click'

/** A stand-in for a part of the page: these tests run without a DOM. It says whether a press or a click gets through. */
function guarded() {
  const listeners: Record<string, (event: object) => void> = {}
  const forget = ignoreStrayDoubleClicks({
    addEventListener: (type: string, listener: (event: object) => void) => (listeners[type] = listener),
  } as unknown as HTMLElement)
  const fire = (type: string, target: string, detail: number): boolean => {
    let through = true
    listeners[type]!({ target, detail, preventDefault: () => (through = false), stopImmediatePropagation: () => (through = false) })
    return through
  }
  /** The `detail`th click in a row, on `target`, by mouse. */
  const click = (target: string, detail: number) => {
    const pressed = fire('mousedown', target, detail)
    return [pressed, fire('click', target, detail)]
  }
  return { forget, click, activateByKeyboard: (target: string) => fire('click', target, 0) }
}

const THROUGH = [true, true]
const IGNORED = [false, false]

describe('the second click of a double-click', () => {
  it('does nothing on a button that took the place of the one first clicked, nor does a third', () => {
    const { forget, click } = guarded()
    expect(click('check', 1)).toEqual(THROUGH)
    forget()
    expect(click('next', 2)).toEqual(IGNORED)
    expect(click('next', 3)).toEqual(IGNORED)
  })

  it('does nothing where the first one was elsewhere, before this part of the page was there', () => {
    expect(guarded().click('outside', 2)).toEqual(IGNORED)
  })

  it('works on the button first clicked, so that fast clicks on Skip each skip', () => {
    const { click } = guarded()
    click('skip', 1)
    expect(click('skip', 2)).toEqual(THROUGH)
  })
})

it('a single click and the keyboard work right after it', () => {
  const { forget, click, activateByKeyboard } = guarded()
  click('check', 1)
  forget()
  expect(activateByKeyboard('next')).toBe(true)
  expect(click('next', 1)).toEqual(THROUGH)
})
