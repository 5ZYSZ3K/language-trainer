import type { WordTextKey } from './texts'

/**
 * The lean of a word quiz's draw: a whole number from -8 to 8. Above 0 common words come up more often, below 0 rare ones,
 * as a mirror image, and at 0 all are equal. No word is left out.
 */
export const STRONGEST_LEAN = 8

export const isLean = (value: unknown): value is number => Number.isInteger(value) && Math.abs(value as number) <= STRONGEST_LEAN

/** How likely a word of this commonness (0 the most used, 1 the least used) is to be drawn, compared with the others. */
export const chanceOf = (commonness: number, lean: number): number => Math.exp(-lean * commonness)

/** The share of the words, the most common ones or below 0 the rarest, that half the rounds take, if the words are spread evenly. */
export function shareOfHalfTheWords(lean: number): number {
  const strength = Math.abs(lean)
  return strength === 0 ? 0.5 : -Math.log(1 - (1 - Math.exp(-strength)) / 2) / strength
}

/** What `lean` means, in words, by the translator `t`. */
export function leanLine(lean: number, t: (key: WordTextKey) => string): string {
  if (lean === 0) return t('lean.equal')
  return t(lean > 0 ? 'lean.most-common' : 'lean.rarest').replace('{share}', String(Math.round(shareOfHalfTheWords(lean) * 100)))
}
