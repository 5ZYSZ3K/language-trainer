import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { adjectiveFitsNoun, CATEGORIES, categoriesProblems, fitCategoriesProblems, isCategory, verbFitsNoun, type Category } from './categories'

const noun = (prompt: string, ...categories: Category[]) => ({ prompt, categories })
const advokát = noun('advokát', 'person')
const banka = noun('banka', 'group', 'building')
/** A noun with no category. */
const zdraví = noun('zdraví')

describe('the categories', () => {
  /** The ids of the README's category table (Data): the first cell of each row under `| Category | Holds | Examples |`. */
  function readmeTable(): string[] {
    const readme = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'README.md'), 'utf8')
    const lines = readme.split('\n').map((line) => line.trim())
    const header = lines.findIndex((line) => /^\|\s*Category\s*\|\s*Holds\s*\|\s*Examples\s*\|$/.test(line))
    const rows = lines.slice(header + 2)
    return rows.slice(0, rows.findIndex((line) => !line.startsWith('|'))).map((row) => row.split('|')[1]!.trim().replace(/`/g, ''))
  }

  it('are those of the README table, in its order: adding one is one more id and its row there', () => {
    expect(readmeTable().length).toBeGreaterThan(0)
    expect(CATEGORIES).toEqual(readmeTable())
  })

  it('are each there once', () => {
    expect(CATEGORIES.filter((category, i) => CATEGORIES.indexOf(category) !== i)).toEqual([])
  })

  it('are told from any other value', () => {
    expect(isCategory('body-part')).toBe(true)
    expect(isCategory('abstract')).toBe(false)
    expect(isCategory(undefined)).toBe(false)
  })
})

describe('a governing verb fits a noun', () => {
  it('whatever the noun, when the verb has no categories', () => {
    expect(verbFitsNoun({}, advokát)).toBe(true)
    expect(verbFitsNoun({}, banka)).toBe(true)
    expect(verbFitsNoun({}, zdraví)).toBe(true)
  })

  it('when its categories and the noun’s share at least one', () => {
    expect(verbFitsNoun({ categories: ['person', 'animal'] }, advokát)).toBe(true)
    expect(verbFitsNoun({ categories: ['area', 'building'] }, banka)).toBe(true)
    expect(verbFitsNoun({ categories: ['building'] }, advokát)).toBe(false)
    expect(verbFitsNoun({ categories: ['person', 'animal'] }, banka)).toBe(false)
  })

  it('with no category only when the verb has no categories', () => {
    expect(verbFitsNoun({ categories: ['person'] }, zdraví)).toBe(false)
    expect(verbFitsNoun({ categories: [...CATEGORIES] }, zdraví)).toBe(false)
  })
})

describe('an adjective fits a noun', () => {
  it('when it names the noun', () => {
    expect(adjectiveFitsNoun({ nouns: ['banka', 'advokát'] }, advokát)).toBe(true)
    expect(adjectiveFitsNoun({ nouns: ['banka'] }, advokát)).toBe(false)
  })

  it('when its categories and the noun’s share at least one', () => {
    expect(adjectiveFitsNoun({ categories: ['person', 'animal'] }, advokát)).toBe(true)
    expect(adjectiveFitsNoun({ categories: ['thing', 'building'] }, banka)).toBe(true)
    expect(adjectiveFitsNoun({ categories: ['thing', 'building'] }, advokát)).toBe(false)
  })

  it('by either when it has both: a category of the noun’s, or the noun’s name', () => {
    const hodný = { categories: ['person', 'animal'], nouns: ['banka'] } as const
    expect(adjectiveFitsNoun(hodný, advokát)).toBe(true)
    expect(adjectiveFitsNoun(hodný, banka)).toBe(true)
    expect(adjectiveFitsNoun(hodný, noun('kufr', 'thing'))).toBe(false)
  })

  it('never when it has neither, unlike a governing verb', () => {
    expect(adjectiveFitsNoun({}, advokát)).toBe(false)
    expect(adjectiveFitsNoun({}, zdraví)).toBe(false)
  })

  it('with no category only when it names the noun', () => {
    expect(adjectiveFitsNoun({ categories: [...CATEGORIES] }, zdraví)).toBe(false)
    expect(adjectiveFitsNoun({ categories: ['person'], nouns: ['zdraví'] }, zdraví)).toBe(true)
    expect(adjectiveFitsNoun({ nouns: ['zdraví'] }, zdraví)).toBe(true)
  })
})

describe('the categories of a noun', () => {
  it('are a list of categories, each once, or an empty list for a noun with no category', () => {
    expect(categoriesProblems(['group', 'building'])).toEqual([])
    expect(categoriesProblems([])).toEqual([])
  })

  it('are refused, with every problem, when they are not a list, hold what is not a category, or hold one twice', () => {
    const known = `the categories are ${CATEGORIES.join(', ')}`
    expect(categoriesProblems(undefined)).toEqual(['categories must be a list of category ids'])
    expect(categoriesProblems({ person: true })).toEqual(['categories must be a list of category ids'])
    expect(categoriesProblems(['person', 'abstract', 'person', 'abstract', null, 'area', 'area', 'area'])).toEqual([
      `"abstract" is not a category (${known})`,
      `null is not a category (${known})`,
      'the category "person" is there twice',
      'the category "area" is there twice',
    ])
  })
})

describe('the categories a governing verb or an adjective fits', () => {
  it('are checked as a noun’s, but are never an empty list: having none is said by leaving them out', () => {
    expect(fitCategoriesProblems(['person', 'animal'])).toEqual([])
    expect(fitCategoriesProblems([])).toEqual(['categories must not be empty (leave it out instead)'])
    expect(fitCategoriesProblems('person')).toEqual(['categories must be a list of category ids'])
    expect(fitCategoriesProblems(['person', 'person'])).toEqual(['the category "person" is there twice'])
  })
})
