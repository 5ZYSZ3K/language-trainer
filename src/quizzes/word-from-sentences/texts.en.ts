/** The quiz's own texts, beside those of both word quizzes. The other UI languages' are typed against these keys, so a key missing in one is a compile error. */
export const en = {
  title: 'Word trainer: sentences',
  name: 'Words from sentences',
  intro:
    'Read three sentences with the same word left out, then type the word. A blank (___) hides it, in the form the sentence needs. The dictionary form is right, and so is any form that fills one of the blanks.',

  // What the info adds to the intro for a learned language with articles and separable verbs.
  'intro.article-optional': 'A noun is right with or without its article.',
  'intro.two-blanks': 'Some verbs are split in two in a sentence. Such a sentence has two blanks: type both parts, like “rufe an”, or the dictionary form.',

  'clue.title': 'Which word is missing from these sentences?',
  'near.other-form': '“{word}” is the right word, but none of the sentences has it in this form.',
}

export type SentencesTextKey = keyof typeof en
