import type { GoverningVerb } from './governing-verbs'

/**
 * The Czech governing verbs, settled with the owner (#11, #16, #19), in the order of the cases. Each verb is a prompt of
 * `cs/prirucka/verb-present-tense`. Every sentence quiz has them: run `npm run join:cs:adjectives`,
 * `npm run join:cs:demonstratives`, `npm run join:cs:personal-pronouns` and `npm run join:cs:possessives` after
 * changing them.
 *
 * A preposition is a non-syllabic preposition, kept in its non-syllabic form (`v`, `s`, `k`, `z`), or a syllabic
 * preposition, kept in its form without e (`před`, `nad`, `pod`, `bez`, `od`, `přes`), whose form the page picks for
 * each sentence by the preposition rule (`se strašným`, `s dobrým`, `ode dne`, `od stolu`), or one that never changes
 * its form.
 *
 * A verb is here only if, with its preposition, it takes one case and no other: the sentence alone must say which
 * case to use. So not `mávat` (`mávat někomu`, dative), `chlubit se` (`chlubit se někomu`), `stát se`
 * (`stát se někomu`), `radit` (`radit klid`, accusative), `čekat na` (`čekat na nádraží`, locative), `psát o`
 * (`psát o pomoc`, accusative) or `jít za` (`jít za roh`, accusative). `před`, `nad` and `pod` also take the accusative
 * of direction (`před dům`), so they are here only with verbs that can't express direction: not `jít před`, `jít pod`,
 * `utíkat před`, `sednout si pod`, `skočit pod`, `letět nad` or `pracovat pod` (`pod vedením`, `pod cenu`), which take
 * both cases. Not `žít mezi` either: `mezi` needs more than one thing, and the draw also asks for the singular. `být`
 * alone also takes the instrumental (`Jsem dobrým advokátem`), so the nominative's sentence is `To je ___ ___.` /
 * `To jsou ___ ___.`: after `to`, only the nominative fits.
 *
 * An entry may name the categories it fits (`categories`, of `CATEGORIES` in categories.ts): a sentence then has it only
 * with a noun that has one of them. An entry without `categories` fits every noun, a noun with no category too, so a
 * missing `categories` is not a gap to fill: it says the verb goes with anything. That is every entry until the owner
 * gives the verbs their categories (#32). The key is never an empty list: the joins refuse one.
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
  { verb: 'žít', preposition: 'bez', case: 'gen' },
  { verb: 'vrátit se', preposition: 'od', case: 'gen' },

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
  { verb: 'jít', preposition: 'přes', case: 'acc' },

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
  { verb: 'stát', preposition: 'před', case: 'ins' },
  { verb: 'zvítězit', preposition: 'nad', case: 'ins' },
  { verb: 'ležet', preposition: 'pod', case: 'ins' },
]
