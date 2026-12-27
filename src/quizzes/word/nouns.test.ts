import { describe, expect, it } from 'vitest'
import type { QuizWord } from './commonness'
import { definiteArticleMark, nounLine, nounsProblems, type NounFacts } from './nouns'
import { nearAnswerOf } from './near-answers'
import { WordRoundPage } from './word-page'
import type { PartOfSpeech } from './word-facts'
import { czechWordRules } from './word-rules.cs'
import { germanWordRules } from './word-rules.de'

const noun = (prompt: string, nouns: NounFacts[], facts: Partial<QuizWord> = {}): QuizWord => ({
  prompt,
  sourceUrl: 'https://de.wiktionary.org/wiki/x',
  partsOfSpeech: ['noun'],
  nouns,
  forms: [],
  furtherForms: [],
  synonyms: [],
  aspectPartners: [],
  commonness: 0,
  ...facts,
})

const haus = noun('Haus', [{ genders: ['neuter'] }], { forms: ['Häuser', 'Hauses'], synonyms: ['Gebäude', 'das traute Heim'] })
const teller = noun('Teller', [{ genders: ['masculine', 'neuter'] }], { forms: ['Tellers'] })
const monat = noun('Monat', [{ genders: ['masculine', 'neuter'] }])
const band = noun('Band', [{ genders: ['neuter'] }, { genders: ['masculine'] }, { genders: ['feminine'] }], { forms: ['Bänder'] })
const eltern = noun('Eltern', [{ genders: [], noSingular: true }])
const declined = (form: string, ...genders: NounFacts['genders']): NounFacts => ({ genders: [genders[0]!], afterDefiniteArticle: { form, genders } })
const erwachsener = noun('Erwachsener', [declined('Erwachsene', 'masculine', 'feminine')], { forms: ['Erwachsene', 'Erwachsenen'] })
const inneres = noun('Inneres', [declined('Innere', 'neuter')], { forms: ['Innere', 'Inneren'] })
const beamter = noun('Beamter', [declined('Beamte', 'masculine')], { forms: ['Beamte', 'Beamten'] })
const alter = noun('Alter', [declined('Alte', 'masculine', 'feminine'), { genders: ['neuter'] }], { forms: ['Alte', 'Alten', 'Alters'] })

/** What a check of `typed` gives: the near answer's kind, or right or wrong, and whether it was scored. */
function check(word: QuizWord, typed: string, rules = germanWordRules): string {
  const records: boolean[] = []
  const page = new WordRoundPage({ items: [word], settings: { get: () => undefined, set: () => {} }, record: (_, correct) => void records.push(correct), random: () => 0, rules })
  page.start()
  page.check(typed)
  expect(records, typed).toHaveLength(page.near ? 0 : 1)
  return page.near?.kind ?? page.state
}
const checks = (word: QuizWord, ...typed: string[]) => typed.map((text) => check(word, text))

describe('a noun whose language has a definite article', () => {
  it('is right with its definite article, by the matching rules', () => {
    expect(checks(haus, 'das Haus', ' DAS  haus ')).toEqual(['correct', 'correct'])
  })

  it('is a near answer without it, or with an indefinite article of its gender', () => {
    expect(checks(haus, 'Haus', 'haus', 'ein Haus')).toEqual(['missing-definite-article', 'missing-definite-article', 'missing-definite-article'])
  })

  it('is wrong with a definite or indefinite article of another gender', () => {
    expect(checks(haus, 'der Haus', 'die Haus', 'eine Haus', 'dem Haus', 'dasHaus')).toEqual(['wrong', 'wrong', 'wrong', 'wrong', 'wrong'])
  })

  it('is wrong with the plural’s definite article if its plural looks like its singular', () => {
    expect(checks(teller, 'der Teller', 'das Teller', 'die Teller')).toEqual(['correct', 'correct', 'wrong'])
  })

  it('has its other forms as near answers, with the plural’s definite article or that of its gender, or without one', () => {
    expect(checks(haus, 'die Häuser', 'Häuser', 'das Hauses')).toEqual(['other-form', 'other-form', 'other-form'])
    expect(checks(haus, 'der Häuser', 'ein Hauses')).toEqual(['wrong', 'wrong'])
  })

  it('has its synonyms as near answers, whatever definite or indefinite article they have', () => {
    expect(checks(haus, 'Gebäude', 'das Gebäude', 'der Gebäude', 'ein Gebäude', 'eine Gebäude', 'das traute Heim')).toEqual(Array(6).fill('synonym'))
    expect(checks(haus, 'dem Gebäude', 'das', 'das Zelt', '')).toEqual(['wrong', 'wrong', 'wrong', 'wrong'])
  })

  it('may have any gender that the source gives it, a secondary one too', () => {
    expect(checks(monat, 'der Monat', 'das Monat', 'die Monat', 'ein Monat', 'eine Monat')).toEqual(['correct', 'correct', 'wrong', 'missing-definite-article', 'wrong'])
    expect(checks(band, 'das Band', 'der Band', 'die Band', 'ein Band', 'eine Band')).toEqual(['correct', 'correct', 'correct', 'missing-definite-article', 'missing-definite-article'])
  })

  it('has the plural’s definite article if it has no singular, and no indefinite one', () => {
    expect(checks(eltern, 'die Eltern', 'Eltern', 'ein Eltern', 'eine Eltern', 'der Eltern')).toEqual(['correct', 'missing-definite-article', 'wrong', 'wrong', 'wrong'])
  })
})

describe('an adjective used as a noun', () => {
  it('is right in the form that it has after the definite article', () => {
    expect(checks(erwachsener, 'der Erwachsene', 'die Erwachsene')).toEqual(['correct', 'correct'])
  })

  it('is a near answer without the definite article', () => {
    expect(checks(erwachsener, 'Erwachsener', 'Erwachsene', 'ein Erwachsener', 'eine Erwachsene')).toEqual(Array(4).fill('missing-definite-article'))
  })

  it('is wrong with the ending that belongs to another article, definite or indefinite', () => {
    expect(checks(erwachsener, 'der Erwachsener', 'die Erwachsener', 'ein Erwachsene', 'eine Erwachsener', 'das Erwachsene')).toEqual(Array(5).fill('wrong'))
  })

  it('has its other forms as near answers', () => {
    expect(checks(erwachsener, 'die Erwachsenen', 'Erwachsenen')).toEqual(['other-form', 'other-form'])
  })

  it('is right with `die` only where the source has that feminine', () => {
    expect(checks(inneres, 'das Innere', 'die Innere', 'der Innere', 'das Inneres', 'ein Inneres', 'Innere', 'ein Innere')).toEqual([
      'correct', 'wrong', 'wrong', 'wrong', 'missing-definite-article', 'missing-definite-article', 'wrong',
    ])
    expect(checks(beamter, 'der Beamte', 'die Beamte', 'eine Beamte', 'die Beamten')).toEqual(['correct', 'wrong', 'wrong', 'other-form'])
  })

  it('may be spelled as another noun, each with its own definite article', () => {
    expect(checks(alter, 'das Alter', 'der Alte', 'die Alte', 'ein Alter', 'eine Alte')).toEqual(['correct', 'correct', 'correct', 'missing-definite-article', 'missing-definite-article'])
    expect(checks(alter, 'der Alter', 'das Alte', 'die Alter', 'eine Alter')).toEqual(['wrong', 'wrong', 'wrong', 'wrong'])
  })
})

describe('a word that has no definite article', () => {
  it('is wrong with one if it is no noun, its synonyms too', () => {
    const essen = noun('essen', [], { partsOfSpeech: ['verb'], nouns: undefined, forms: ['isst'], synonyms: ['speisen'] })
    expect(checks(essen, 'essen', 'Essen', 'das Essen', 'speisen', 'das Speisen', 'die isst')).toEqual(['correct', 'correct', 'wrong', 'synonym', 'wrong', 'wrong'])
  })

  it('is right without it in a language without a definite article', () => {
    const dům = noun('dům', [], { nouns: undefined, synonyms: ['stavba'] })
    expect(['dům', 'das dům', 'das stavba'].map((typed) => check(dům, typed, czechWordRules))).toEqual(['correct', 'wrong', 'wrong'])
    expect(nearAnswerOf(dům, 'dům', czechWordRules)).toBeUndefined()
  })
})

describe('the line that shows a checked word', () => {
  const line = (word: QuizWord, rules = germanWordRules) => nounLine(word, rules)

  it('has the definite article of a noun, and its secondary ones after it', () => {
    expect(line(haus)).toEqual({ text: 'das Haus', noSingular: false })
    expect(line(monat).text).toBe('der Monat (auch das)')
    expect(line(noun('Butter', [{ genders: ['feminine', 'masculine', 'neuter'] }])).text).toBe('die Butter (auch der, das)')
  })

  it('has the definite articles of all the entries in the source’s order, each once', () => {
    expect(line(band).text).toBe('das / der / die Band')
    expect(line(noun('Keks', [{ genders: ['masculine', 'neuter'] }, { genders: ['masculine'] }])).text).toBe('der / das Keks')
  })

  it('has an adjective used as a noun as it is after its definite articles', () => {
    expect([erwachsener, inneres, beamter].map((word) => line(word).text)).toEqual(['Erwachsener (der / die Erwachsene)', 'Inneres (das Innere)', 'Beamter (der Beamte)'])
    expect(line(alter).text).toBe('Alter (der / die Alte), das Alter')
  })

  it('says of a noun that it has no singular', () => {
    expect(line(eltern)).toEqual({ text: 'die Eltern', noSingular: true })
  })

  it('has any other word as it is', () => {
    const parts: PartOfSpeech[] = ['verb']
    expect(line({ ...haus, prompt: 'essen', partsOfSpeech: parts, nouns: undefined })).toEqual({ text: 'essen', noSingular: false })
    expect(line({ ...haus, prompt: 'dům', nouns: undefined }, czechWordRules)).toEqual({ text: 'dům', noSingular: false })
  })

  it('is on the page only once the word is checked', () => {
    const page = new WordRoundPage({ items: [haus], settings: { get: () => undefined, set: () => {} }, record: () => {}, random: () => 0, rules: germanWordRules })
    page.start()
    page.check('Haus')
    expect(page.answerLine).toBeUndefined()
    page.check('der Haus')
    expect(page.answerLine).toEqual({ text: 'das Haus', noSingular: false })
  })
})

describe('definiteArticleMark', () => {
  it('is the main definite article, with the secondary ones in brackets', () => {
    expect(definiteArticleMark(['masculine'], germanWordRules.articles!)).toBe('der')
    expect(definiteArticleMark(['masculine', 'neuter'], germanWordRules.articles!)).toBe('der (auch das)')
  })
})

describe('nounsProblems', () => {
  it('accepts what a noun may have, or nothing', () => {
    for (const word of [haus, monat, band, eltern, erwachsener, alter]) expect(nounsProblems(word.nouns)).toEqual([])
    expect(nounsProblems(undefined)).toEqual([])
  })

  it('refuses a form after the definite article of a noun with no singular', () => {
    const both = { genders: [], noSingular: true, afterDefiniteArticle: { form: 'Innere', genders: ['neuter'] } }
    expect(nounsProblems([both])).toEqual(['noun 1 has no singular, so it has no afterDefiniteArticle'])
  })

  it('wants each noun to have either a gender or no singular', () => {
    const problem = (i: number) => `noun ${i} must have either a gender or no singular`
    expect(nounsProblems([{ genders: ['neuter'] }, { genders: [] }])).toEqual([problem(2)])
    expect(nounsProblems([{ genders: ['neuter'], noSingular: true }])).toEqual([problem(1)])
  })

  it('refuses what is no list of nouns, an unknown or repeated gender, and a form without its genders', () => {
    for (const nouns of [[], {}, 'der']) expect(nounsProblems(nouns)).toEqual(['nouns must be a non-empty list'])
    expect(nounsProblems([null])).toEqual(['noun 1 must be an object'])
    for (const genders of [['der'], ['neuter', 'neuter'], undefined]) expect(nounsProblems([{ genders }])).toEqual(['noun 1: genders must be a list of masculine, feminine, neuter, without repeats'])
    for (const afterDefiniteArticle of [{ form: '', genders: ['neuter'] }, { form: 'Innere', genders: [] }, 'Innere']) {
      expect(nounsProblems([{ genders: ['neuter'], afterDefiniteArticle }])).toEqual(['noun 1: afterDefiniteArticle must have a form and its genders'])
    }
    expect(nounsProblems([{ genders: ['neuter'], noSingular: 'yes' }])).toEqual(['noun 1: noSingular must be true, or left out'])
  })
})
