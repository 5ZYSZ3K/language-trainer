import { czechWordsFromSentences, EXAMPLE_SENTENCES, OTHER_FORMS } from '../../src/quizzes/word-from-sentences/join.cs'
import { wordFromSentencesContract, type SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { wordFactsProblems, type WordFacts } from '../../src/quizzes/word/word-facts'
import { WORD_FACTS } from '../../src/quizzes/word/word-facts.cs'
import { contractProblems, type JoinCheck } from './check'
import { itemsByWord, nameOf, withoutFacts } from './word-facts'

/**
 * The check of words from sentences: each word once in each file, and in one of the facts and the other forms only; facts
 * of every word the quiz asks; no other forms but those it needs; and every item as the contract wants it. It has nothing
 * to warn about.
 */
export const czechWordsFromSentencesCheck: JoinCheck = {
  join: czechWordsFromSentences,
  check(inputs) {
    const problems: string[] = []
    const sentences = itemsByWord(EXAMPLE_SENTENCES, inputs, problems)
    const facts = itemsByWord(WORD_FACTS, inputs, problems)
    const otherForms = itemsByWord(OTHER_FORMS, inputs, problems)
    problems.push(...withoutFacts(EXAMPLE_SENTENCES, sentences.keys(), facts))
    for (const [word, { forms }] of otherForms) {
      if (facts.has(word)) problems.push(`${nameOf(OTHER_FORMS)} has "${word}", which ${nameOf(WORD_FACTS)} has too`)
      if (!Array.isArray(forms) || forms.length === 0) problems.push(`${nameOf(OTHER_FORMS)}: "${word}" must have a non-empty list of forms`)
    }
    const asked = [...facts].filter(([word]) => sentences.has(word))
    // The join reads the facts' lists, so they have to be lists.
    for (const [word, item] of asked) problems.push(...wordFactsProblems(item).map((problem) => `${nameOf(WORD_FACTS)}: "${word}": ${problem}`))
    if (problems.length > 0) return { items: [], problems, warnings: [] }

    const needed = new Set((asked.map(([, item]) => item) as unknown as WordFacts[]).flatMap(({ synonyms, aspectPartners }) => [...synonyms, ...aspectPartners]))
    for (const word of otherForms.keys()) {
      if (!needed.has(word)) problems.push(`${nameOf(OTHER_FORMS)} has "${word}", which is neither a synonym nor an aspect partner of a word with sentences`)
    }
    const items = czechWordsFromSentences.make(inputs) as SentenceWord[]
    problems.push(...contractProblems(wordFromSentencesContract, items, ({ prompt }) => `"${prompt}"`))
    return { items: problems.length > 0 ? [] : items, problems, warnings: [] }
  },
}
