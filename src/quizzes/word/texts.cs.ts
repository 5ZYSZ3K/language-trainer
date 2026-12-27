import type { WordTextKey } from './texts.en'

export const cs: Record<WordTextKey, string> = {
  empty: 'Zatím tu nejsou žádná slova k procvičování.',

  'input.label': 'Vaše odpověď',
  'answer.label': 'Správné slovo:',
  'result.entry': 'Otevřít slovníkové heslo',
  nothing: 'Současné filtry nenechávají nic k procvičení.',
  next: 'Další slovo',

  'near.synonym': '„{word}“ se také hodí, ale hledá se jiné slovo.',
  'near.aspect-partner': '„{word}“ je správné sloveso, ale hledá se druhý vid.',
  'near.missing-particle': '„{word}“ je správné sloveso, ale chybí u něj částice ({particles}).',

  'filters.open': 'Filtry',
  'filters.title': 'Slovní druhy k procvičování',
  'filters.hint': 'Na slovo se můžeme zeptat, pokud je zaškrtnutý aspoň jeden z jeho slovních druhů.',
  'filters.done': 'Hotovo',
  'part.noun': 'Podstatná jména',
  'part.verb': 'Slovesa',
  'part.adjective': 'Přídavná jména',
  'part.adverb': 'Příslovce',

  'meter.words': 'Správná slova',
}
