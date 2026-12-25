/** The quiz's own texts, beside those of both word quizzes. Its Czech twin is typed against these keys, so a key missing there is a compile error. */
export const en = {
  title: 'Czech word trainer: definitions',
  name: 'Words from definitions',
  intro: 'Read the meanings of a word, then type the word. A blank (___) hides a word that would give the answer away.',

  'clue.title': 'Which word has these meanings?',
  'clue.showAll': 'Show all',
  'clue.showFewer': 'Show fewer',
  'near.other-form': '“{word}” is the right word, but the dictionary form is wanted.',
  'result.title': 'All meanings',
  'result.entry': 'Open the word’s entry',
}

export type DefinitionsTextKey = keyof typeof en
