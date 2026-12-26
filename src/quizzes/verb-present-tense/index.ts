import type { Item } from '../../core/cell'
import type { Contract } from '../../core/contract'
import { isRecord } from '../../core/is-record'
import { checkVariants } from '../../core/variants'
import type { Meter, QuizType } from '../quiz-type'
import { verbPresentCellIds } from './cells'
import { mountVerbPresentTense } from './mount'
import { verbPresentTexts, type VerbPresentTextKey } from './texts'

export { verbPresentCellIds, verbPresentCellLabelKeys } from './cells'

/**
 * What the quiz needs of an item: a non-empty prompt and exactly the six cells `verbPresentCellIds`, in that order, each
 * with at least one variant. A variant is an object with a non-empty text `value` (the accepted form) and no `remarks`.
 * An optional `sourceUrl` must be text; other properties are ignored.
 */
export const verbPresentTenseContract: Contract<Item> = {
  validateItem(value) {
    if (!isRecord(value)) return ['item must be an object']
    const problems: string[] = []
    if (typeof value.prompt !== 'string' || value.prompt.trim() === '') problems.push('missing prompt')
    if (value.sourceUrl !== undefined && typeof value.sourceUrl !== 'string') problems.push('sourceUrl must be text')

    const cells = value.cells
    if (!Array.isArray(cells)) return [...problems, 'cells must be a list']

    const found = cells.map((cell: unknown) => (isRecord(cell) ? cell.id : undefined))
    const expected = verbPresentCellIds
    if (found.length !== expected.length || found.some((id, i) => id !== expected[i])) {
      problems.push(`cell ids must be ${expected.join(', ')} in that order, found ${found.map(String).join(', ')}`)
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

const meters: readonly Meter<VerbPresentTextKey>[] = [
  { id: 'cells', label: 'meter.cells' },
  { id: 'items', label: 'meter.items' },
]

const shortcutNotes: readonly VerbPresentTextKey[] = ['help.reflexive']

export const verbPresentTense: QuizType<Item> = {
  id: 'verb-present-tense',
  group: 'word-forms',
  contract: verbPresentTenseContract,
  meters,
  mainMeter: 'cells',
  shortcutNotes,
  texts: verbPresentTexts,
  mount: mountVerbPresentTense,
}
