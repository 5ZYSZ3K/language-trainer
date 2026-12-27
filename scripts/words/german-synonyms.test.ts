import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { nearAnswerOf } from '../../src/quizzes/word/near-answers'
import type { WordFacts } from '../../src/quizzes/word/word-facts'
import { germanWordRules } from '../../src/quizzes/word/word-rules.de'

// The committed facts, since what the export lists as a synonym decides which answers are near.
const { items } = JSON.parse(readFileSync(new URL('../../data/de/dewiktionary/word-facts.json', import.meta.url), 'utf8')) as { items: WordFacts[] }
const factsOf = new Map(items.map((facts) => [facts.prompt, facts]))
/** No article, the definite ones and the indefinite ones. */
const ARTICLES = ['', 'der ', 'die ', 'das ', 'ein ', 'eine ']
const nearWith = (word: WordFacts, typed: string) => ARTICLES.map((article) => nearAnswerOf(word, article + typed, germanWordRules))
const allSynonyms = ARTICLES.map(() => 'synonym')

describe('the synonyms of the committed German nouns', () => {
  it('are near answers in the form after the definite article too, with any article or none', () => {
    const pairs = items.flatMap((word) =>
      (word.nouns ? word.synonyms : []).flatMap((synonym) => (factsOf.get(synonym)?.nouns ?? []).flatMap(({ afterDefiniteArticle }) => (afterDefiniteArticle ? [{ word, synonym, form: afterDefiniteArticle.form }] : []))),
    )
    expect(pairs.map(({ word, form }) => `${word.prompt}: ${form}`)).toEqual(expect.arrayContaining(['Herr: Vorgesetzte', 'Polizist: Polizeibeamte', 'Aussehen: Äußere']))
    expect(pairs).toHaveLength(24)
    for (const { word, synonym, form } of pairs) {
      expect(nearWith(word, synonym), `${word.prompt}: ${synonym}`).toEqual(allSynonyms)
      expect(nearWith(word, form), `${word.prompt}: ${form}`).toEqual(allSynonyms)
    }
  })

  it('have Gebäude for Haus', () => {
    expect(nearWith(factsOf.get('Haus')!, 'Gebäude')).toEqual(allSynonyms)
  })
})
