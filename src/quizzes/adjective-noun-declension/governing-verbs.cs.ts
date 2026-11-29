import type { GoverningVerb } from './governing-verbs'

/**
 * The Czech governing verbs, settled with the owner (#11, #16), in the order of the cases. Each verb is a prompt of
 * `cs/prirucka/verb-present-tense`. Every sentence quiz has them: run `npm run join:cs:adjectives`,
 * `npm run join:cs:demonstratives` and `npm run join:cs:personal-pronouns` after changing them.
 *
 * A preposition is either a non-syllabic preposition, kept in its non-syllabic form (`v`, `s`, `k`, `z`), whose form the
 * page picks for each sentence (`se strašným`, `s dobrým`), or one that never changes its form. So not `před`, `nad`,
 * `pod`, `bez`, `od` or `přes`, which take a vowel before some words too (`přede všemi`, `ode dveří`): #19.
 *
 * A verb is here only if, with its preposition, it takes one case and no other: the sentence alone must say which
 * case to use. So not `mávat` (`mávat někomu`, dative), `chlubit se` (`chlubit se někomu`), `stát se`
 * (`stát se někomu`), `radit` (`radit klid`, accusative), `čekat na` (`čekat na nádraží`, locative), `psát o`
 * (`psát o pomoc`, accusative) or `jít za` (`jít za roh`, accusative). Not `žít mezi` either: `mezi` needs more than
 * one thing, and the draw also asks for the singular. `být` alone also takes the instrumental (`Jsem dobrým
 * advokátem`), so the nominative's sentence is `To je ___ ___.` / `To jsou ___ ___.`: after `to`, only the nominative
 * fits.
 */
export const czechGoverningVerbs: readonly GoverningVerb[] = [
  { verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } },

  { verb: 'bát se', case: 'gen' },
  { verb: 'ptát se', case: 'gen' },
  { verb: 'všimnout si', case: 'gen' },
  { verb: 'účastnit se', case: 'gen' },
  { verb: 'jít', preposition: 'do', case: 'gen' },
  { verb: 'bydlet', preposition: 'u', case: 'gen' },
  { verb: 'jít', preposition: 'z', case: 'gen' },
  { verb: 'vrátit se', preposition: 'z', case: 'gen' },

  { verb: 'pomáhat', case: 'dat' },
  { verb: 'věřit', case: 'dat' },
  { verb: 'děkovat', case: 'dat' },
  { verb: 'rozumět', case: 'dat' },
  { verb: 'telefonovat', case: 'dat' },
  { verb: 'smát se', case: 'dat' },
  { verb: 'bojovat', preposition: 'proti', case: 'dat' },
  { verb: 'plakat', preposition: 'kvůli', case: 'dat' },
  { verb: 'jít', preposition: 'k', case: 'dat' },
  { verb: 'přijít', preposition: 'k', case: 'dat' },

  { verb: 'vidět', case: 'acc' },
  { verb: 'mít', case: 'acc' },
  { verb: 'hledat', case: 'acc' },
  { verb: 'potřebovat', case: 'acc' },
  { verb: 'znát', case: 'acc' },
  { verb: 'milovat', case: 'acc' },
  { verb: 'navštěvovat', case: 'acc' },
  { verb: 'dívat se', preposition: 'na', case: 'acc' },
  { verb: 'myslet', preposition: 'na', case: 'acc' },
  { verb: 'zajímat se', preposition: 'o', case: 'acc' },

  { verb: 'mluvit', preposition: 'o', case: 'loc' },
  { verb: 'vědět', preposition: 'o', case: 'loc' },
  { verb: 'slyšet', preposition: 'o', case: 'loc' },
  { verb: 'číst', preposition: 'o', case: 'loc' },
  { verb: 'pracovat', preposition: 'na', case: 'loc' },
  { verb: 'trvat', preposition: 'na', case: 'loc' },
  { verb: 'bydlet', preposition: 'v', case: 'loc' },
  { verb: 'pracovat', preposition: 'v', case: 'loc' },

  { verb: 'hýbat', case: 'ins' },
  { verb: 'pohybovat', case: 'ins' },
  { verb: 'mluvit', preposition: 's', case: 'ins' },
  { verb: 'souhlasit', preposition: 's', case: 'ins' },
]
