import type { Language } from './language'

export const de: Language = {
  id: 'de',
  htmlLang: 'de',
  specialChars: [...'äöüß'],
  shortcuts: {
    // ß has a capital of its own, which the matching rules take for ß; toUpperCase would give SS, which they don't.
    "'": { a: 'ä', o: 'ö', u: 'ü', s: 'ß', S: 'ẞ' },
  },
  texts: {
    en: {
      name: 'German',
      shortcutHelp: ["' after a, o, u or s gives ä, ö, ü or ß"],
    },
    cs: {
      name: 'němčina',
      shortcutHelp: ["' po a, o, u nebo s dá ä, ö, ü nebo ß"],
    },
    de: {
      name: 'Deutsch',
      shortcutHelp: ["' nach a, o, u oder s ergibt ä, ö, ü oder ß"],
    },
  },
}
