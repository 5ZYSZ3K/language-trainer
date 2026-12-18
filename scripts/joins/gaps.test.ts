import { describe, expect, it } from 'vitest'
import type { Category } from '../../src/quizzes/adjective-noun-declension/categories'
import type { GoverningVerb } from '../../src/quizzes/adjective-noun-declension/governing-verbs'
import { verbGaps, type GapNoun } from './gaps'

// The warnings a join makes of its gaps are tested with the joins; here, what a gap holds.

const noun = (prompt: string, categories: Category[], ...cells: string[]): GapNoun => ({ prompt, categories, cells: cells.map((id) => ({ id })) })
const CLOTHES = ['čepice', 'kalhotky', 'kožich', 'minisukně', 'oděv', 'plášť', 'šála']
const nouns = [
  noun('advokát', ['person'], 'nom-sg', 'dat-sg', 'voc-sg', 'ins-sg', 'ins-pl'),
  ...CLOTHES.map((prompt) => noun(prompt, ['clothing', 'thing'], 'nom-sg', 'ins-sg')),
  noun('pes', ['animal'], 'nom-sg', 'dat-pl'),
  noun('zdraví', [], 'nom-sg', 'dat-sg'),
]
// The governing verbs as their module writes them: an entry is read as an item of a dataset is.
const verbs: GoverningVerb[] = [
  { verb: 'být', subject: 'to', case: 'nom' },
  { verb: 'pomáhat', case: 'dat', categories: ['person', 'group'] },
  { verb: 'mluvit', preposition: 's', case: 'ins', categories: ['person', 'animal'] },
]

describe('verbGaps', () => {
  it('gives, for each governing case in their order, every noun with a form in it that no governing verb of the case fits, in the order given', () => {
    expect(verbGaps(nouns, verbs)).toEqual([
      // pes has only a plural in the dative, which is a form in it; zdraví has no category, so only a verb with none fits it.
      { case: 'dat', nouns: ['pes', 'zdraví'] },
      { case: 'ins', nouns: CLOTHES },
    ])
  })

  it('has no gap in a case where every noun with a form in it has a verb that fits it', () => {
    const everything: GoverningVerb[] = [...verbs, { verb: 'jít', preposition: 'k', case: 'dat' }, { verb: 'hýbat', case: 'ins', categories: ['thing'] }]
    expect(verbGaps(nouns, everything)).toEqual([])
  })

  it('has no gap in a case that no noun has a form in, though no governing verb is followed by it', () => {
    expect(verbGaps([noun('advokát', ['person'], 'nom-sg', 'voc-sg')], verbs.slice(0, 1))).toEqual([])
  })
})
