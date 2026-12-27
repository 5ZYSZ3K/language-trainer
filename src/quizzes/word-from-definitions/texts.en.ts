/** The quiz's own texts, beside those of both word quizzes. The other UI languages' are typed against these keys, so a key missing in one is a compile error. */
export const en = {
  title: 'Word trainer: definitions',
  name: 'Words from definitions',
  intro: 'Read the meanings of a word, then type the word. A blank (___) hides the word itself, in one of its forms.',

  'clue.title': 'Which word has these meanings?',
  'clue.showAll': 'Show all',
  'clue.showFewer': 'Show fewer',
  /** The marks of a meaning that is out of use (`OUT_OF_USE`). */
  'out-of-use.obsolete': 'obsolete',
  'out-of-use.archaic': 'archaic',
  'out-of-use.dated': 'dated',
  'out-of-use.rare': 'rare',
  'out-of-use.dialectal': 'dialectal',
  'out-of-use.regional': 'regional',
  /** What the mark of a reflexive meaning, the learned language's pronoun, stands for (`REFLEXIVE`), for screen readers. */
  'reflexive.only': 'only reflexive',
  'reflexive.optional': 'reflexive or not',
  'near.other-form': '“{word}” is the right word, but the dictionary form is wanted.',
}

export type DefinitionsTextKey = keyof typeof en
