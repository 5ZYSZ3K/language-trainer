import { describe, expect, it, vi } from 'vitest'
import type { Source } from '../sources'
import { testCredits } from '../test-support'
import type { Dataset } from './dataset'
import type { Join } from './join'
import { JOINS } from './joins'
import { loadDataset } from './load'

const pool = { language: 'cs', source: 'prirucka', quizType: 'verb-present-tense' }
const dataset: Dataset = { ...pool, items: [{ prompt: 'být', cells: [{ id: '1sg', acceptedForms: [{ value: 'jsem' }] }] }] }

const sourceWith = (delivery: Source['provides'][number]['delivery']): Source => ({
  id: 'prirucka',
  name: 'Příručka',
  url: 'https://example.test/',
  trust: 'trusted',
  terms: { en: [], cs: [], de: [] },
  provides: [{ language: 'cs', quizType: 'verb-present-tense', delivery, credits: testCredits('prirucka', 'cs', 'verb-present-tense') }],
})
const bundled = sourceWith({ kind: 'bundled' })

describe('loadDataset', () => {
  it('returns the dataset file of a bundled pool', async () => {
    const modules = { '/data/cs/prirucka/verb-present-tense.json': async () => dataset }
    expect(await loadDataset(pool, modules, [bundled])).toEqual(dataset)
  })

  it('loads only the file of the requested pool', async () => {
    const other = vi.fn(async () => ({ ...dataset, quizType: 'noun-cases' }))
    const modules = {
      '/data/cs/prirucka/noun-cases.json': other,
      '/data/cs/prirucka/verb-present-tense.json': async () => dataset,
    }
    await loadDataset(pool, modules, [bundled])
    expect(other).not.toHaveBeenCalled()
  })

  it('rejects a github delivery with a clear error, since no loader for it exists', async () => {
    const load = vi.fn(async () => dataset)
    const modules = { '/data/cs/prirucka/verb-present-tense.json': load }
    await expect(loadDataset(pool, modules, [sourceWith({ kind: 'github' })])).rejects.toThrow(/github delivery is not implemented/)
    expect(load).not.toHaveBeenCalled()
  })

  it('rejects a pool that no source provides', async () => {
    const modules = { '/data/cs/other/verb-present-tense.json': async () => dataset }
    await expect(loadDataset({ ...pool, source: 'other' }, modules, [bundled])).rejects.toThrow(/cs\/other\/verb-present-tense/)
  })

  it('rejects when the bundle holds no file for a provided pool, naming the file', async () => {
    await expect(loadDataset(pool, {}, [bundled])).rejects.toThrow(/data\/cs\/prirucka\/verb-present-tense\.json/)
  })

  describe('of a joined dataset', () => {
    const words = { language: 'cs', source: 'other', quizType: 'words' }
    const other: Source = { ...bundled, id: 'other', provides: [{ language: 'cs', quizType: 'words', delivery: { kind: 'joined' }, manual: true, credits: testCredits('other', 'cs', 'words') }] }
    /** A made-up join: the prompts of the verb dataset that a list names, in list order. */
    const wordsJoin: Join = {
      pool: words,
      datasets: [pool],
      lists: ['cs/words.json'],
      make({ datasets, lists }) {
        const prompts = (datasets['cs/prirucka/verb-present-tense'] as { prompt: string }[]).map((item) => item.prompt)
        return (lists['cs/words.json'] as string[]).map((word) => {
          if (!prompts.includes(word)) throw new Error(`${word} is not a verb`)
          return { word }
        })
      },
    }
    const verbs = async () => dataset
    const load = (files: Record<string, () => Promise<unknown>>, joins: readonly Join[] = [wordsJoin]) => loadDataset(words, files, [bundled, other], joins)

    it('makes it from its inputs, with the join of its pool, and loads no other file', async () => {
      const unused = vi.fn(async () => dataset)
      const files = {
        '/data/cs/prirucka/verb-present-tense.json': verbs,
        '/data/cs/prirucka/noun-cases.json': unused,
        '/data/cs/other/words.json': unused,
        '/lists/cs/words.json': async () => ['být'],
        '/lists/cs/more-words.json': unused,
      }
      expect(await load(files)).toEqual({ ...words, items: [{ word: 'být' }] })
      expect(unused).not.toHaveBeenCalled()
    })

    it('rejects when the join cannot make it: an input lacks something the join needs', async () => {
      const files = { '/data/cs/prirucka/verb-present-tense.json': verbs, '/lists/cs/words.json': async () => ['být', 'mít'] }
      await expect(load(files)).rejects.toThrow('mít is not a verb')
    })

    it('rejects when the bundle lacks one of its inputs, naming the file', async () => {
      await expect(load({ '/lists/cs/words.json': async () => [] })).rejects.toThrow(/data\/cs\/prirucka\/verb-present-tense\.json/)
      await expect(load({ '/data/cs/prirucka/verb-present-tense.json': verbs })).rejects.toThrow(/lists\/cs\/words\.json/)
    })

    it('gives the join the items of its join files too, whichever source they are of', async () => {
      const file = { language: 'cs', source: 'third', file: 'extra' }
      const join: Join = { ...wordsJoin, datasets: [], lists: [], files: [file], make: ({ datasets }) => [...datasets['cs/third/extra']!] }
      expect((await load({ '/data/cs/third/extra.json': async () => ({ ...file, items: ['a'] }) }, [join])).items).toEqual(['a'])
      await expect(load({}, [join])).rejects.toThrow(/data\/cs\/third\/extra\.json/)
    })

    it.each(JOINS.map(({ pool: joined }) => [Object.values(joined).join('/'), joined] as const))('finds every input of %s in the bundle', async (_name, joined) => {
      expect((await loadDataset(joined)).items).not.toEqual([])
    })

    it('gives the join the words of a word list, in their order', async () => {
      const join: Join = { ...wordsJoin, datasets: [], lists: ['cs/vocabulary/verbs.txt'], make: ({ lists }) => [...(lists['cs/vocabulary/verbs.txt'] as string[])] }
      expect((await load({ '/lists/cs/vocabulary/verbs.txt': async () => 'mít, bát  se,\nbýt\n' }, [join])).items).toEqual(['mít', 'bát se', 'být'])
      await expect(load({}, [join])).rejects.toThrow(/lists\/cs\/vocabulary\/verbs\.txt/)
    })

    it('rejects a pool that no join makes', async () => {
      await expect(load({}, [])).rejects.toThrow(/cs\/other\/words/)
    })
  })
})
