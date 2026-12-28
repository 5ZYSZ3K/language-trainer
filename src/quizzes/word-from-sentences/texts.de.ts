import type { SentencesTextKey } from './texts.en'

export const de: Record<SentencesTextKey, string> = {
  title: 'Wörter üben: Sätze',
  name: 'Wörter aus Sätzen',
  intro:
    'Lesen Sie drei Sätze, in denen dasselbe Wort fehlt, und geben Sie dann das Wort ein. Eine Lücke (___) verdeckt es in der Form, die der Satz verlangt. Richtig ist die Grundform und auch jede Form, die in eine der Lücken passt.',

  'intro.article-optional': 'Ein Substantiv ist mit und ohne Artikel richtig.',
  'intro.two-blanks': 'Manche Verben stehen im Satz in zwei Teilen. Ein solcher Satz hat zwei Lücken: Geben Sie beide Teile ein, zum Beispiel „rufe an“, oder die Grundform.',

  'clue.title': 'Welches Wort fehlt in diesen Sätzen?',
  'near.other-form': '„{word}“ ist das richtige Wort, aber in dieser Form steht es in keinem der Sätze.',
}
