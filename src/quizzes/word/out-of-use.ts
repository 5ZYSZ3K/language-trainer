/** What a source may say of a meaning or a form that is out of use, in the order the page shows them. The ids are neutral. */
export const OUT_OF_USE = ['obsolete', 'archaic', 'dated', 'rare', 'dialectal', 'regional'] as const
export type OutOfUse = (typeof OUT_OF_USE)[number]
