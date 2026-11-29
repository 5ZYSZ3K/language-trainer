import type { TranslationTextKey } from './texts.en'

export const cs: Record<TranslationTextKey, string> = {
  title: 'Trénink slovíček z polštiny',
  name: 'Slovíčka z polštiny',
  intro: 'Přeložte polské slovo do češtiny a potom odpověď zkontrolujte.',
  empty: 'Zatím tu nejsou žádná slovíčka k procvičování.',

  'prompt.label': 'Přeložte do češtiny',
  'input.label': 'Česky',
  'answer.label': 'Všechny správné odpovědi:',
  next: 'Další slovo',

  'help.translations':
    'Kde je pro jeden polský význam uvedeno víc českých slov, za správné se počítá kterékoli z nich. Po kontrole stránka vypíše všechna.',

  'meter.words': 'Správně přeložená slova',
}
