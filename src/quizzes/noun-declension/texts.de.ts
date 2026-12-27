import type { NounDeclensionTextKey } from './texts.en'

export const de: Record<NounDeclensionTextKey, string> = {
  title: 'Tschechische Substantive üben',
  name: 'Substantive: Deklination',
  intro: 'Ergänzen Sie die Formen des Substantivs in allen Kasus und prüfen Sie dann Ihre Antworten. Über „Filter“ können Sie auch nur bestimmte Formen üben.',
  empty: 'Es gibt noch keine Substantive zum Üben.',

  'prompt.label': 'Deklinieren Sie',
  'case.nom': '1. Nominativ',
  'case.gen': '2. Genitiv',
  'case.dat': '3. Dativ',
  'case.acc': '4. Akkusativ',
  'case.voc': '5. Vokativ',
  'case.loc': '6. Lokativ',
  'case.ins': '7. Instrumental',
  'number.sg': 'Singular',
  'number.pl': 'Plural',
  nothing: 'Die aktuellen Filter lassen nichts zum Abfragen übrig.',
  'given.label': 'vorgegeben',
  'answer.label': 'Alle richtigen Formen:',
  next: 'Weiter',
  'goTo.label': 'Zum Substantiv gehen:',
  'goTo.notFound': 'Das Substantiv „{word}“ steht nicht in der Liste.',

  'remark.dual': 'Dual',
  'remark.non-final': 'vor weiterem Substantiv',
  'remark.meaning': 'andere Bedeutung',
  'remark.set-phrase': 'feste Wendung',
  'remark.bookish': 'gehoben',
  'remark.colloquial': 'umgangssprachlich',
  'remark.expressive': 'expressiv',
  'remark.archaic': 'veraltet',
  'remark.less-commonly-used': 'seltener',
  'remark-explanation.dual':
    'Eine Dualform, ein Überrest des alten Numerus Dual. Das Tschechische verwendet sie noch für Dinge, die paarweise vorkommen, vor allem für Körperteile (<em>rukama</em>, <em>nohama</em>, <em>očima</em>). Hat ein Substantiv beide Formen, steht die Dualform gewöhnlich für den Körperteil und die normale Pluralform für die anderen Bedeutungen. Im Instrumental Plural hat auch ein Wort, das mit einer Dualform kongruiert, eine eigene Dualform (<em>malýma nohama</em>, <em>těma rukama</em>).',
  'remark-explanation.non-final':
    'Die Form eines Substantivs, auf das in einer Reihe von Substantiven ein weiteres folgt, etwa eines Titels vor einem Namen: Im Dativ und Lokativ Singular hat nur das letzte Substantiv die Endung <em>-ovi</em>, die davor haben <em>-u</em> (<em>panu doktoru Novákovi</em>).',
  'remark-explanation.bookish':
    'Eine gehobene Form: Sie ist richtig, gehört aber in formelle oder literarische Texte. Im Alltag verwendet man im Tschechischen die andere Variante.',
  'remark-explanation.colloquial':
    'Eine umgangssprachliche Form: Sie ist in gesprochener Sprache und in informellen Texten üblich, und die Wörterbücher erkennen sie an. In formellen Texten verwendet man aber die andere Variante.',
  'remark-explanation.expressive':
    'Eine expressive Form: Sie drückt ein Gefühl aus, etwa Verachtung oder Zuneigung, und ist nicht neutral. In neutralen Texten verwendet man die andere Variante.',
  'remark-explanation.archaic':
    'Eine veraltete Form. Die Wörterbücher führen sie noch auf, aber heute wird sie kaum noch verwendet; üblich ist die andere Variante.',
  'remark-explanation.less-commonly-used':
    'Richtig, wird aber seltener verwendet als die andere Variante.',
  'explanation.open': 'Diese Form erklären',
  'explanation.close': 'Schließen',

  'filters.open': 'Filter',
  'filters.title': 'Formen zum Üben',
  'filters.hint': 'Kreuzen Sie die Formen an, die abgefragt werden sollen. Eine Zeilen- oder Spaltenüberschrift schaltet die ganze Zeile oder Spalte um.',
  'filters.selectAll': 'Alle auswählen',
  'filters.clearAll': 'Auswahl aufheben',
  'filters.done': 'Fertig',

  'meter.cells': 'Richtige Formen',
  'meter.items': 'Vollständig richtige Substantive',
}
