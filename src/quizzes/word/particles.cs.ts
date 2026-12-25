/** A Czech reflexive verb's particle, at the end of its dictionary form (`bát se`), with the space before it. */
const PARTICLE = / (?:se|si)$/

/** The reflexive particle that ends `word`, with the space before it, or an empty text if it has none. */
export const particleOf = (word: string): string => PARTICLE.exec(word)?.[0] ?? ''

/** `word` without its reflexive particle, if it has one. */
export const withoutParticle = (word: string): string => word.replace(PARTICLE, '')
