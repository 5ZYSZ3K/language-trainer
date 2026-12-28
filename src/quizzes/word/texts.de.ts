import type { WordTextKey } from './texts.en'

export const de: Record<WordTextKey, string> = {
  empty: 'Es gibt noch keine Wörter zum Üben.',

  'input.label': 'Ihre Antwort',
  'answer.label': 'Richtiges Wort:',
  'result.entry': 'Eintrag öffnen',
  nothing: 'Die aktuellen Filter lassen nichts zum Abfragen übrig.',
  next: 'Weiter',

  'intro.definite-article': 'Geben Sie ein Substantiv mit seinem bestimmten Artikel ein.',
  'noun.no-singular': 'nur Plural',
  'noun.definite-article': 'bestimmter Artikel',

  'near.synonym': '„{word}“ passt auch, aber gesucht ist ein anderes Wort.',
  'near.aspect-partner': '„{word}“ ist das richtige Verb, aber gesucht ist der andere Aspekt.',
  'near.missing-particle': '„{word}“ ist das richtige Verb, aber die Partikel ({particles}) fehlt.',
  'near.missing-separable-prefix': '„{word}“ ist ein Teil des richtigen Verbs, aber der andere Teil fehlt.',
  'near.missing-definite-article': '„{word}“ ist das richtige Wort, aber geben Sie es mit dem bestimmten Artikel ein ({definite-articles}).',

  'filters.open': 'Filter',
  'filters.title': 'Filter',
  'filters.parts': 'Wortarten zum Üben',
  'filters.hint': 'Ein Wort wird abgefragt, wenn mindestens eine seiner Wortarten angekreuzt ist.',
  'filters.done': 'Fertig',
  'lean.label': 'Seltene oder häufige Wörter',
  'lean.rarer': 'seltenere Wörter',
  'lean.more-common': 'häufigere Wörter',
  'lean.equal': 'Alle Wörter kommen gleich oft vor',
  'lean.most-common': 'Die Hälfte der Wörter stammt aus den häufigsten {share}\u00a0%',
  'lean.rarest': 'Die Hälfte der Wörter stammt aus den seltensten {share}\u00a0%',
  'part.noun': 'Substantive',
  'part.verb': 'Verben',
  'part.adjective': 'Adjektive',
  'part.adverb': 'Adverbien',

  'meter.words': 'Richtige Wörter',
}
