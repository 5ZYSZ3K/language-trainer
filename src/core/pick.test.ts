import { describe, expect, it } from 'vitest'
import { drawSome, pickNext } from './pick'

const items = ['a', 'b', 'c', 'd']

describe('pickNext', () => {
  it('picks uniformly across the items when there is no previous one', () => {
    const picked = [0, 0.26, 0.51, 0.99].map((r) => pickNext(items, undefined, () => r))
    expect(picked).toEqual(['a', 'b', 'c', 'd'])
  })

  it('never picks the previous item, and is uniform over the rest', () => {
    const picked = [0, 0.34, 0.67, 0.99].map((r) => pickNext(items, 'b', () => r))
    expect(picked).toEqual(['a', 'c', 'd', 'd'])
    expect(picked).not.toContain('b')
  })

  it('repeats the only item when there is just one', () => {
    expect(pickNext(['only'], 'only', () => 0.5)).toBe('only')
  })

  it('picks each item in proportion to its weight, the previous one left out', () => {
    const weights: Record<string, number> = { a: 1, b: 5, c: 2, d: 1 }
    const pick = (previous: string | undefined, r: number) => pickNext(items, previous, () => r, (item) => weights[item]!)
    expect([0, 0.1, 0.12, 0.66, 0.67, 0.88, 0.89, 0.999].map((r) => pick(undefined, r))).toEqual(['a', 'a', 'b', 'b', 'c', 'c', 'd', 'd'])
    expect([0, 0.24, 0.26, 0.74, 0.76, 0.999].map((r) => pick('b', r))).toEqual(['a', 'a', 'c', 'c', 'd', 'd'])
  })

  it('refuses to pick from nothing', () => {
    expect(() => pickNext([], undefined, () => 0.5)).toThrow()
  })
})

describe('drawSome', () => {
  it('draws different items, each of those left as likely as another, in the order they are drawn', () => {
    const draws = [0.99, 0, 0.5]
    expect(drawSome(items, 3, () => draws.shift()!)).toEqual(['d', 'a', 'c'])
    expect(items).toEqual(['a', 'b', 'c', 'd'])
  })

  it('draws all of them if there are fewer', () => {
    expect(drawSome(items, 9, () => 0)).toEqual(items)
    expect(drawSome([], 3, () => 0)).toEqual([])
  })
})
