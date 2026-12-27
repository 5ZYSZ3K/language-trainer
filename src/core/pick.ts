/**
 * A pick that skips `previous`, unless it is the only choice: each item in proportion to its weight, which is above 0, or
 * uniform without `weightOf`. `random` returns [0, 1).
 */
export function pickNext<T>(items: readonly T[], previous: T | undefined, random: () => number, weightOf: (item: T) => number = () => 1): T {
  if (items.length === 0) throw new Error('nothing to pick from')
  const choices = items.length > 1 ? items.filter((item) => item !== previous) : items
  const weights = choices.map(weightOf)
  let left = random() * weights.reduce((sum, weight) => sum + weight, 0)
  const picked = weights.findIndex((weight) => (left -= weight) < 0)
  // Rounding may leave a little over after the last one.
  return choices.at(picked)!
}

/** `count` different ones of `items`, uniform and in the order they are drawn; all of them if there are fewer. `random` returns [0, 1). */
export function drawSome<T>(items: readonly T[], count: number, random: () => number): T[] {
  const left = [...items]
  return Array.from({ length: Math.min(count, left.length) }, () => left.splice(Math.floor(random() * left.length), 1)[0]!)
}
