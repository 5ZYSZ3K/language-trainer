/** Adds `value` to the set that `map` has for `key`. */
export const addTo = <Value>(map: Map<string, Set<Value>>, key: string, value: Value): void => void (map.get(key)?.add(value) ?? map.set(key, new Set([value])))
