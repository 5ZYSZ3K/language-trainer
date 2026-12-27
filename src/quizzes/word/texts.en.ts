/**
 * The texts both word quizzes have. A quiz joins them with its own, which also hold `near.other-form`: what it says to a
 * form of the word that it does not take. The Czech twin is typed against these keys, so a key missing there is a
 * compile error.
 */
export const en = {
  empty: 'There are no words to practise yet.',

  'input.label': 'Your answer',
  'answer.label': 'Correct word:',
  'result.entry': 'Open the word’s entry',
  nothing: 'The current filters leave nothing to ask for.',
  next: 'Next word',

  // The reply to each near answer (NearAnswer in ./near-answers); `{word}` stands for the word typed, and
  // `{particles}` for the reflexive particles of the learned language.
  'near.synonym': '“{word}” fits too, but another word is meant.',
  'near.aspect-partner': '“{word}” is the right verb, but the other aspect is meant.',
  'near.missing-particle': '“{word}” is the right verb, but its particle ({particles}) is missing.',

  'filters.open': 'Filters',
  'filters.title': 'Parts of speech to practise',
  'filters.hint': 'You will be asked for a word if one of its parts of speech is ticked.',
  'filters.done': 'Done',
  'part.noun': 'Nouns',
  'part.verb': 'Verbs',
  'part.adjective': 'Adjectives',
  'part.adverb': 'Adverbs',

  'meter.words': 'Words correct',
}

export type WordTextKey = keyof typeof en
