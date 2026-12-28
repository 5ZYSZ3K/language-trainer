import type { WordTextKey } from './texts.en'

export const cs: Record<WordTextKey, string> = {
  empty: 'Zatím tu nejsou žádná slova k procvičování.',

  'input.label': 'Vaše odpověď',
  'answer.label': 'Správné slovo:',
  'result.entry': 'Otevřít slovníkové heslo',
  nothing: 'Současné filtry nenechávají nic k procvičení.',
  next: 'Další slovo',

  'intro.definite-article': 'Podstatné jméno pište s jeho určitým členem.',
  'noun.no-singular': 'jen množné číslo',
  'noun.definite-article': 'určitý člen',

  'near.synonym': '„{word}“ se také hodí, ale hledá se jiné slovo.',
  'near.aspect-partner': '„{word}“ je správné sloveso, ale hledá se druhý vid.',
  'near.missing-particle': '„{word}“ je správné sloveso, ale chybí u něj částice ({particles}).',
  'near.missing-separable-prefix': '„{word}“ je část správného slovesa, ale druhá část chybí.',
  'near.missing-definite-article': '„{word}“ je správné slovo, ale napište ho s určitým členem ({definite-articles}).',

  'filters.open': 'Filtry',
  'filters.title': 'Filtry',
  'filters.parts': 'Slovní druhy k procvičování',
  'filters.hint': 'Na slovo se můžeme zeptat, pokud je zaškrtnutý aspoň jeden z jeho slovních druhů.',
  'filters.done': 'Hotovo',
  'lean.label': 'Vzácná, nebo běžná slova',
  'lean.rarer': 'vzácnější slova',
  'lean.more-common': 'běžnější slova',
  'lean.equal': 'Všechna slova se objevují stejně často',
  'lean.most-common': 'Polovina slov je z {share}\u00a0% nejběžnějších',
  'lean.rarest': 'Polovina slov je z {share}\u00a0% nejvzácnějších',
  'part.noun': 'Podstatná jména',
  'part.verb': 'Slovesa',
  'part.adjective': 'Přídavná jména',
  'part.adverb': 'Příslovce',

  'meter.words': 'Správná slova',
}
