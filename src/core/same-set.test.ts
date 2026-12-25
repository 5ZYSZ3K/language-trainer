import { describe, expect, it } from 'vitest'
import { sameSet } from './same-set'

describe('sameSet', () => {
  it('compares two sets whatever their order', () => {
    expect(sameSet(new Set(['a', 'b']), new Set(['b', 'a']))).toBe(true)
    expect(sameSet(new Set(['a']), new Set(['a', 'b']))).toBe(false)
    expect(sameSet(new Set(['a', 'c']), new Set(['a', 'b']))).toBe(false)
  })
})
