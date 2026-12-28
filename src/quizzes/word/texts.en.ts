/**
 * The texts both word quizzes have. A quiz joins them with its own, which also hold `near.other-form`: what it says to
 * a form of the word that it does not take. The other UI languages' are typed against these keys, so a key missing in
 * one is a compile error.
 */
export const en = {
  empty: 'There are no words to practise yet.',

  'input.label': 'Your answer',
  'answer.label': 'Correct word:',
  'result.entry': 'Open the word’s entry',
  nothing: 'The current filters leave nothing to ask for.',
  next: 'Next word',

  // What the info adds to a quiz's intro for a learned language whose nouns are typed with a definite article.
  'intro.definite-article': 'Type a noun with its definite article.',
  // What the mark beside a checked noun, or beside one of its meanings, says.
  'noun.no-singular': 'plural only',
  'noun.definite-article': 'definite article',

  // The reply to each near answer (NearAnswer in ./near-answers); `{word}` stands for the word typed, `{particles}` for
  // the reflexive particles of the learned language and `{definite-articles}` for its definite articles.
  'near.synonym': '“{word}” fits too, but another word is meant.',
  'near.aspect-partner': '“{word}” is the right verb, but the other aspect is meant.',
  'near.missing-particle': '“{word}” is the right verb, but its particle ({particles}) is missing.',
  'near.missing-separable-prefix': '“{word}” is part of the right verb, but its other part is missing.',
  'near.missing-definite-article': '“{word}” is the right word, but type it with its definite article ({definite-articles}).',

  'filters.open': 'Filters',
  'filters.title': 'Filters',
  'filters.parts': 'Parts of speech to practise',
  'filters.hint': 'You will be asked for a word if one of its parts of speech is ticked.',
  'filters.done': 'Done',
  // The slider of the lean: its accessible name, its two ends, and the line under it, where `{share}` stands for a number of percent.
  'lean.label': 'Rare or common words',
  'lean.rarer': 'rarer words',
  'lean.more-common': 'more common words',
  'lean.equal': 'All words come up equally often',
  'lean.most-common': 'Half the words come from the most common {share}%',
  'lean.rarest': 'Half the words come from the rarest {share}%',
  'part.noun': 'Nouns',
  'part.verb': 'Verbs',
  'part.adjective': 'Adjectives',
  'part.adverb': 'Adverbs',

  'meter.words': 'Words correct',
}

export type WordTextKey = keyof typeof en
