import { wordFromSentencesContract, type SentenceWord } from '../../src/quizzes/word-from-sentences/items'
import { inflectionProblems } from '../../src/quizzes/word-from-sentences/inflection'
import type { SentencesJoin } from '../../src/quizzes/word-from-sentences/join'
import type { WordFacts } from '../../src/quizzes/word/word-facts'
import { contractProblems, type JoinCheck } from './check'
import { factsProblems, itemsByWord, nameOf, outsideLists, withoutFacts } from './word-facts'

/**
 * The check of the words from sentences of one learned language: each word once in each file, and in one of the facts and
 * the other forms only; facts of every word the quiz asks, which the vocabulary has too; no other forms but those it needs; every item as the contract
 * wants it; the inflection only of a word with sentences or a synonym of one, if the language has such a file; and a form of the word to blank in each of its sentences. It has nothing to warn about.
 */
export const sentencesCheck = (join: SentencesJoin): JoinCheck => ({
  join,
  check(inputs) {
    const files = join.parts
    const problems: string[] = []
    const sentences = itemsByWord(files.sentences, inputs, problems)
    const facts = itemsByWord(files.facts, inputs, problems)
    const otherForms = itemsByWord(files.otherForms, inputs, problems)
    problems.push(...withoutFacts(files.sentences, sentences.keys(), files.facts, facts), ...outsideLists(files.sentences, sentences.keys(), inputs, join.lists))
    for (const [word, { forms }] of otherForms) {
      if (facts.has(word)) problems.push(`${nameOf(files.otherForms)} has "${word}", which ${nameOf(files.facts)} has too`)
      if (!Array.isArray(forms) || forms.length === 0) problems.push(`${nameOf(files.otherForms)}: "${word}" must have a non-empty list of forms`)
    }
    const inflections = files.inflection ? itemsByWord(files.inflection, inputs, problems) : new Map<string, Record<string, unknown>>()
    for (const [word, item] of inflections) problems.push(...inflectionProblems(item).map((problem) => `${nameOf(files.inflection!)}: "${word}": ${problem}`))
    const asked = [...facts].filter(([word]) => sentences.has(word))
    problems.push(...factsProblems(files.facts, facts, (word) => sentences.has(word), join.rules))
    if (problems.length > 0) return { items: [], problems, warnings: [] }

    const needed = new Set((asked.map(([, item]) => item) as unknown as WordFacts[]).flatMap(({ synonyms, aspectPartners }) => [...synonyms, ...aspectPartners]))
    for (const word of otherForms.keys()) {
      if (!needed.has(word)) problems.push(`${nameOf(files.otherForms)} has "${word}", which is neither a synonym nor an aspect partner of a word with sentences`)
    }
    for (const word of inflections.keys()) {
      if (!needed.has(word) && !sentences.has(word)) problems.push(`${nameOf(files.inflection!)} has "${word}", which is neither a word with sentences nor a synonym of one`)
    }
    const items = join.make(inputs) as SentenceWord[]
    problems.push(...contractProblems(wordFromSentencesContract, items, ({ prompt }) => `"${prompt}"`))
    if (problems.length === 0) problems.push(...items.flatMap((item) => withoutForm(item, join)))
    return { items: problems.length > 0 ? [] : items, problems, warnings: [] }
  },
})

/** One line for each sentence of `item` that has nothing to blank. */
const withoutForm = (item: SentenceWord, { rules, sentenceRules }: SentencesJoin): string[] =>
  item.sentences.flatMap(({ text }, i) => (sentenceRules.blanksIn(item, text, rules).length > 0 ? [] : [`"${item.prompt}": sentence ${i + 1} has no form of the word to blank`]))
