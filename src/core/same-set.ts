/** Whether two sets hold the same values, whatever their order. */
export const sameSet = <Value>(a: ReadonlySet<Value>, b: ReadonlySet<Value>): boolean => a.size === b.size && [...a].every((value) => b.has(value))
