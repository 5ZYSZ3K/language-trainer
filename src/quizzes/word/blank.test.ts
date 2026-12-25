import { describe, expect, it } from 'vitest'
import { withBlanks } from './blank'

describe('withBlanks', () => {
  it('puts a blank in place of each part, whatever its length, and leaves the rest as it is', () => {
    expect(withBlanks('tvarovat kov kováním', [[9, 12], [13, 20]])).toBe('tvarovat ___ ___')
    expect(withBlanks('kování, tvarování', [[0, 6]])).toBe('___, tvarování')
  })

  it('leaves a text without such parts as it is', () => {
    expect(withBlanks('místo mezi stěnami')).toBe('místo mezi stěnami')
  })
})
