import type { Item } from '../../core/cell'
import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { checkVariants } from '../../core/variants'

/** The one cell of an item: the translations of its prompt. */
export const TRANSLATION_CELL_ID = 'translation'

/** The language of every prompt (its `lang` attribute): the quiz translates from Polish, whatever the UI language. */
export const PROMPT_LANG = 'pl'

/**
 * What the quiz needs of an item: a non-empty prompt, the Polish word or phrase, and exactly one cell,
 * `TRANSLATION_CELL_ID`, with at least one variant. A variant is an object with a non-empty text `value` (an accepted
 * translation) and no `remarks`. Other properties are ignored.
 */
export const translationContract: Contract<Item> = {
  validateItem(value) {
    if (!isRecord(value)) return ['item must be an object']
    const problems: string[] = []
    if (typeof value.prompt !== 'string' || value.prompt.trim() === '') problems.push('missing prompt')

    const cells = value.cells
    if (!Array.isArray(cells)) return [...problems, 'cells must be a list']

    const found = cells.map((cell: unknown) => (isRecord(cell) ? cell.id : undefined))
    if (found.length !== 1 || found[0] !== TRANSLATION_CELL_ID) {
      problems.push(`the one cell id must be ${TRANSLATION_CELL_ID}, found ${found.map(String).join(', ') || 'none'}`)
    }

    cells.forEach((cell: unknown, i) => {
      const id = isRecord(cell) && typeof cell.id === 'string' ? cell.id : `#${i + 1}`
      const checked = checkVariants(id, isRecord(cell) ? cell.acceptedForms : undefined)
      if ('problem' in checked) return void problems.push(checked.problem)
      if (checked.variants.some((variant) => variant.remarks !== undefined)) {
        problems.push(`cell ${id} has a variant with remarks, which this quiz type does not take`)
      }
    })
    return problems
  },

  keyOf: (item) => item.prompt,
}
