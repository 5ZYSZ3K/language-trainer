import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { format, type Options } from 'prettier'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { Item } from '../../src/core/cell'
import type { Dataset } from '../../src/datasets/dataset'
import { readItems, serialise, writeData, writeJson, writeJsonFiles, type DataTarget } from './data-file'

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'data-file-'))
})
afterEach(async () => {
  await rm(dir, { recursive: true, force: true })
})

const target: DataTarget = { language: 'cs', source: 'prirucka', quizType: 'verb-present-tense' }
const envelope = (items: Item[], overrides: Partial<Dataset<Item>> = {}): Dataset<Item> => ({ ...target, ...overrides, items })

const item = (prompt: string): Item => ({
  prompt,
  cells: [
    { id: '1sg', acceptedForms: [{ value: `${prompt}m` }, { value: 'ž"quoted"' }] },
    { id: '1pl', acceptedForms: [{ value: `${prompt}me` }] },
  ],
})

describe('serialise', () => {
  it('produces JSON that parses back to the same data', async () => {
    const data = envelope([item('a'), item('b'), item('c')])
    expect(JSON.parse(await serialise(data))).toEqual(data)
  })

  it('is already formatted the way the editor formats it on save, so saving the file by hand changes nothing', async () => {
    const text = await serialise(envelope([item('a'), item('b')]))
    expect(await format(text, { parser: 'json' })).toBe(text)
  })

  it('gives the same text when the data is read back from the text and serialised again', async () => {
    const text = await serialise(envelope([item('a'), item('b')]))
    expect(await serialise(JSON.parse(text))).toBe(text)
  })

  it('writes the envelope first (language, source, quiz type, items) and expands each item', async () => {
    const lines = (await serialise(envelope([item('a')]))).split('\n')
    expect(lines.slice(0, 5)).toEqual([
      '{',
      '  "language": "cs",',
      '  "source": "prirucka",',
      '  "quizType": "verb-present-tense",',
      '  "items": [',
    ])
    expect(lines.slice(5, 17)).toEqual([
      '    {',
      '      "prompt": "a",',
      '      "cells": [',
      '        {',
      '          "id": "1sg",',
      '          "acceptedForms": [{ "value": "am" }, { "value": "ž\\"quoted\\"" }]',
      '        },',
      '        { "id": "1pl", "acceptedForms": [{ "value": "ame" }] }',
      '      ]',
      '    }',
      '  ]',
      '}',
    ])
  })

  it('ends with a newline', async () => {
    expect((await serialise(envelope([item('a')]))).endsWith('\n')).toBe(true)
  })

  it('still produces valid JSON when there are no items', async () => {
    const data = envelope([])
    expect(JSON.parse(await serialise(data))).toEqual(data)
  })

  it('uses the Prettier options it is given', async () => {
    const [, firstLine] = (await serialise(envelope([item('a')]), { tabWidth: 4 })).split('\n')
    expect(firstLine).toBe('    "language": "cs",')
  })

  it("writes the file's other fields, such as a side file's footnotes, after its items, and a dataset without any", async () => {
    const sideFile = { ...target, items: [{ prompt: 'a' }], footnotes: { '135': '<h1>Dělení</h1>' } }
    const text = await serialise(sideFile)
    expect(JSON.parse(text)).toEqual(sideFile)
    expect(Object.keys(JSON.parse(text))).toEqual(['language', 'source', 'quizType', 'items', 'footnotes'])
    expect(Object.keys(JSON.parse(await serialise(envelope([item('a')]))))).toEqual(['language', 'source', 'quizType', 'items'])
  })
})

describe('readItems', () => {
  it('returns the items of a data file of the same language, source and quiz type', async () => {
    const file = join(dir, 'data.json')
    await writeFile(file, await serialise(envelope([item('a'), item('b')])))
    expect(await readItems(file, target)).toEqual([item('a'), item('b')])
  })

  it('reads a file in the old single-line layout too', async () => {
    const file = join(dir, 'data.json')
    await writeFile(file, JSON.stringify(envelope([item('a')])))
    expect(await readItems(file, target)).toEqual([item('a')])
  })

  it('returns nothing when the file does not exist', async () => {
    expect(await readItems(join(dir, 'missing.json'), target)).toEqual([])
  })

  it.each([
    ['language', { language: 'de' }],
    ['source', { source: 'other' }],
    ['quiz type', { quizType: 'other' }],
  ] as const)('returns nothing when the file belongs to another %s', async (_name, override) => {
    const file = join(dir, 'data.json')
    await writeFile(file, await serialise(envelope([item('a')], override)))
    expect(await readItems(file, target)).toEqual([])
  })

  it('returns nothing from a file whose envelope names no language or source', async () => {
    const file = join(dir, 'data.json')
    await writeFile(file, JSON.stringify({ quizType: target.quizType, items: [item('a')] }))
    expect(await readItems(file, target)).toEqual([])
  })

  it('returns nothing when there is no items array', async () => {
    const file = join(dir, 'data.json')
    await writeFile(file, JSON.stringify({ ...target }))
    expect(await readItems(file, target)).toEqual([])
  })

  it('throws on corrupt JSON instead of treating it as empty, which would send the whole list to the site again', async () => {
    const file = join(dir, 'data.json')
    await writeFile(file, '{"language":"cs","source":"prirucka","quizType":"verb-present-tense","items":[{"prompt":')
    await expect(readItems(file, target)).rejects.toThrow()
  })
})

describe('writeData', () => {
  const data = envelope([{ prompt: 'a', cells: [{ id: '1sg', acceptedForms: [{ value: 'am' }] }] }])
  const expected = (options?: Options) => serialise(data, options)

  it('creates the data directory and writes the serialised data', async () => {
    const file = join(dir, 'data', 'cs', 'prirucka', 'x.json')
    await writeData(file, join(dir, '.tmp'), data)
    expect(await readFile(file, 'utf8')).toBe(await expected())
  })

  it('formats with the Prettier config of the repository, like the editor does', async () => {
    await writeFile(join(dir, '.prettierrc'), '{ "tabWidth": 4 }')
    const file = join(dir, 'x.json')
    await writeData(file, join(dir, '.tmp'), data)
    expect(await readFile(file, 'utf8')).toBe(await expected({ tabWidth: 4 }))
    expect(await readFile(file, 'utf8')).not.toBe(await expected())
  })

  it('leaves no temp file behind', async () => {
    await writeData(join(dir, 'x.json'), join(dir, '.tmp'), data)
    expect(await readdir(dir)).toEqual(['x.json'])
  })

  it('replaces an existing file', async () => {
    const file = join(dir, 'x.json')
    await writeFile(file, 'old contents')
    await writeData(file, join(dir, '.tmp'), data)
    expect(await readFile(file, 'utf8')).toBe(await expected())
  })

  it('rejects and leaves the previous file byte for byte intact when the write fails', async () => {
    const file = join(dir, 'x.json')
    await writeFile(file, 'previous contents')
    await expect(writeData(file, join(dir, 'no-such-dir', '.tmp'), data)).rejects.toThrow()
    expect(await readFile(file, 'utf8')).toBe('previous contents')
  })
})

describe('writeJson', () => {
  const list = [{ adjective: 'hodný', categories: ['person', 'animal'] }, { adjective: 'malý', nouns: ['dítě'] }]

  it('writes a value as it is, with no envelope, laid out by Prettier as the editor lays it out on save', async () => {
    const file = join(dir, 'lists', 'cs', 'x.json')
    await writeJson(file, join(dir, '.tmp'), list)
    const text = await readFile(file, 'utf8')
    expect(JSON.parse(text)).toEqual(list)
    expect(text).toBe(await format(JSON.stringify(list), { parser: 'json' }))
    expect(await readdir(dir)).toEqual(['lists'])
  })

  it('formats with the Prettier config of the repository, and replaces the file in one step, as writeData does', async () => {
    await writeFile(join(dir, '.prettierrc'), '{ "tabWidth": 4 }')
    const file = join(dir, 'x.json')
    await writeFile(file, 'previous contents')
    await expect(writeJson(file, join(dir, 'no-such-dir', '.tmp'), list)).rejects.toThrow()
    expect(await readFile(file, 'utf8')).toBe('previous contents')
    await writeJson(file, join(dir, '.tmp'), list)
    expect(await readFile(file, 'utf8')).toBe(await format(JSON.stringify(list), { parser: 'json', tabWidth: 4 }))
  })
})

describe('writeJsonFiles', () => {
  it('replaces every file, or none if one of them cannot be written', async () => {
    const files = ['a.json', 'b.json'].map((name) => join(dir, name))
    for (const file of files) await writeFile(file, 'previous contents')
    const write = (...tmpFiles: string[]) => writeJsonFiles(files.map((file, i) => ({ file, tmpFile: join(dir, tmpFiles[i]!), value: [i] })))
    await expect(write('.a.tmp', 'no-such-dir/.b.tmp')).rejects.toThrow()
    for (const file of files) expect(await readFile(file, 'utf8')).toBe('previous contents')
    await write('.a.tmp', '.b.tmp')
    expect(await Promise.all(files.map((file) => readFile(file, 'utf8')))).toEqual(['[0]\n', '[1]\n'])
    expect(await readdir(dir)).toEqual(['a.json', 'b.json'])
  })
})
