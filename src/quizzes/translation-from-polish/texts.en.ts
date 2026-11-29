/** The quiz's own texts. Its Czech twin is typed against these keys, so a key missing there is a compile error. */
export const en = {
  title: 'Czech words from Polish',
  name: 'Words from Polish',
  intro: 'Translate the Polish word into Czech, then check it.',
  empty: 'There are no words to practise yet.',

  'prompt.label': 'Translate into Czech',
  'input.label': 'In Czech',
  'answer.label': 'All correct answers:',
  next: 'Next word',

  'help.translations':
    'Where several Czech words are given for one Polish meaning, any one of them counts as correct. After a check, the page lists them all.',

  'meter.words': 'Words correct',
}

export type TranslationTextKey = keyof typeof en
