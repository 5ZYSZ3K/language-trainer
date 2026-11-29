import { describe, expect, it } from 'vitest'
import { translationContract } from './items'

const item = (cells: unknown, prompt: unknown = 'samogłoska') => ({ prompt, cells })
const translations = (...values: string[]) => [{ id: 'translation', acceptedForms: values.map((value) => ({ value })) }]

describe('the translation contract', () => {
  it('accepts a Polish prompt with one cell of translations', () => {
    expect(translationContract.validateItem(item(translations('samohláska', 'vokál')))).toEqual([])
  })

  it('knows an item by its prompt', () => {
    expect(translationContract.keyOf({ prompt: 'promotor', cells: translations('školitel') })).toBe('promotor')
  })

  it('refuses an item that is not an object', () => {
    expect(translationContract.validateItem('samogłoska')).toEqual(['item must be an object'])
  })

  it('refuses an empty prompt', () => {
    expect(translationContract.validateItem(item(translations('samohláska'), ' '))).toEqual(['missing prompt'])
  })

  it('refuses cells that are not a list', () => {
    expect(translationContract.validateItem(item(undefined))).toEqual(['cells must be a list'])
  })

  it('refuses no cell, another cell id and a second cell', () => {
    expect(translationContract.validateItem(item([]))).toEqual(['the one cell id must be translation, found none'])
    expect(translationContract.validateItem(item([{ id: 'nom-sg', acceptedForms: [{ value: 'samohláska' }] }]))).toEqual([
      'the one cell id must be translation, found nom-sg',
    ])
    expect(translationContract.validateItem(item([...translations('samohláska'), ...translations('vokál')]))).toEqual([
      'the one cell id must be translation, found translation, translation',
    ])
  })

  it('refuses a cell without a translation', () => {
    expect(translationContract.validateItem(item(translations()))).toEqual(['no form found for translation'])
  })

  it('refuses a translation with remarks', () => {
    const cells = [{ id: 'translation', acceptedForms: [{ value: 'vokál', remarks: ['less-commonly-used'] }] }]
    expect(translationContract.validateItem(item(cells))).toEqual([
      'cell translation has a variant with remarks, which this quiz type does not take',
    ])
  })
})
