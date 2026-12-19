import type { Category } from './categories'
import type { GoverningVerb } from './governing-verbs'

/**
 * What `vidět` and `dívat se na` fit: every category but `time`, `language`, `field`, `term`, `idea`, `trouble`,
 * `measure` and `sound`.
 */
const WHAT_IS_SEEN: readonly Category[] = [
  'person', 'animal', 'group', 'plant', 'body-part', 'thing', 'vehicle', 'clothing', 'food', 'drink', 'substance',
  'building', 'area', 'site', 'water', 'event', 'work', 'phenomenon',
]

/**
 * What `jít k`, `přijít k` and `stát před` fit: what one can go up to or stand in front of, a living being, an object or
 * a place.
 */
const WHAT_STANDS_SOMEWHERE: readonly Category[] = [
  'person', 'animal', 'plant', 'thing', 'vehicle', 'building', 'area', 'site', 'water',
]

/**
 * The Czech governing verbs, settled with the owner (#11, #16, #19, #32), in the order of the cases. Each verb is a
 * prompt of `cs/prirucka/verb-present-tense`. Every sentence quiz has them: run `npm run join:cs:adjectives`,
 * `npm run join:cs:demonstratives`, `npm run join:cs:personal-pronouns` and `npm run join:cs:possessives` after
 * changing them.
 *
 * A preposition is a non-syllabic preposition, kept in its non-syllabic form (`v`, `s`, `k`, `z`), or a syllabic
 * preposition, kept in its form without e (`před`, `nad`, `pod`, `bez`, `od`, `přes`), whose form the page picks for
 * each sentence by the preposition rule (`se strašným`, `s dobrým`, `ode dne`, `od stolu`), or one that never changes
 * its form.
 *
 * A verb is here only if, with its preposition, its object is always in one case and no other. So not `mávat`
 * (`mávat někomu`, dative), `chlubit se` (`chlubit se někomu`), `stát se` (`stát se někomu`), `radit` (`radit klid`,
 * accusative), `čekat na` (`čekat na nádraží`, locative), `psát o` (`psát o pomoc`, accusative), `jít za`
 * (`jít za roh`, accusative) or `obdivovat se` (`obdivovat` takes the accusative, never the dative). A noun that could
 * be read as the verb's subject does not count (`Pomáhá babička`): the sentence names the case it asks. `před`, `nad`
 * and `pod` also take the accusative of direction (`před dům`), so they are here only with verbs that can't express
 * direction: not `jít před`, `jít pod`, `utíkat před`, `sednout si pod`, `skočit pod`, `letět nad` or `pracovat pod`
 * (`pod vedením`, `pod cenu`), which take both cases. Not `žít mezi` either: `mezi` needs more than one thing, and the
 * draw also asks for the singular. `být` alone also takes the instrumental (`Jsem dobrým advokátem`), so the
 * nominative's sentence is `To je ___ ___.` / `To jsou ___ ___.`: after `to`, only the nominative fits.
 *
 * An entry may name the categories it fits (`categories`, of `CATEGORIES` in categories.ts): a sentence then has it
 * only with a noun that has one of them. An entry without `categories` fits every noun, a noun with no category too, so
 * a missing `categories` is not a gap to fill: it says the verb goes with anything. The key is never an empty list: the
 * joins refuse one. The categories are the owner's (#32), who keeps a pair that is only poetic or unusual
 * (`Bydlím v divadle`, `Miluji paniku`) and leaves out only a whole category that would be absurd. `time` never goes to
 * `bydlet v` or `pracovat v`: with a day, `v` takes the accusative (`pracuji v pondělí`).
 */
export const czechGoverningVerbs: readonly GoverningVerb[] = [
  { verb: 'být', subject: 'to', case: 'nom', show: { '3sg': 'je' } },

  { verb: 'bát se', case: 'gen' },
  { verb: 'ptát se', case: 'gen', categories: ['person', 'group'] },
  { verb: 'všimnout si', case: 'gen' },
  { verb: 'účastnit se', case: 'gen', categories: ['event'] },
  { verb: 'jít', preposition: 'do', case: 'gen', categories: ['building', 'area'] },
  { verb: 'bydlet', preposition: 'u', case: 'gen', categories: ['person', 'building', 'area', 'site', 'water'] },
  { verb: 'jít', preposition: 'z', case: 'gen', categories: ['building', 'area', 'site', 'event'] },
  { verb: 'vrátit se', preposition: 'z', case: 'gen', categories: ['building', 'area', 'site', 'event'] },
  { verb: 'žít', preposition: 'bez', case: 'gen' },
  { verb: 'vrátit se', preposition: 'od', case: 'gen', categories: ['person', 'water'] },

  { verb: 'pomáhat', case: 'dat', categories: ['person', 'animal', 'group'] },
  { verb: 'věřit', case: 'dat', categories: ['person', 'group'] },
  { verb: 'děkovat', case: 'dat', categories: ['person', 'group'] },
  { verb: 'rozumět', case: 'dat', categories: ['person', 'animal', 'language', 'field', 'term', 'work', 'idea'] },
  { verb: 'telefonovat', case: 'dat', categories: ['person', 'group'] },
  { verb: 'smát se', case: 'dat' },
  { verb: 'divit se', case: 'dat' },
  { verb: 'bojovat', preposition: 'proti', case: 'dat', categories: ['person', 'animal', 'group', 'trouble'] },
  { verb: 'plakat', preposition: 'kvůli', case: 'dat' },
  { verb: 'jít', preposition: 'k', case: 'dat', categories: WHAT_STANDS_SOMEWHERE },
  { verb: 'přijít', preposition: 'k', case: 'dat', categories: WHAT_STANDS_SOMEWHERE },

  { verb: 'vidět', case: 'acc', categories: WHAT_IS_SEEN },
  { verb: 'mít', case: 'acc' },
  { verb: 'hledat', case: 'acc' },
  { verb: 'potřebovat', case: 'acc' },
  { verb: 'znát', case: 'acc' },
  { verb: 'milovat', case: 'acc' },
  { verb: 'navštěvovat', case: 'acc', categories: ['person', 'group', 'building', 'area', 'site'] },
  { verb: 'jíst', case: 'acc', categories: ['food'] },
  { verb: 'pít', case: 'acc', categories: ['drink'] },
  { verb: 'studovat', case: 'acc', categories: ['field', 'language'] },
  { verb: 'poslouchat', case: 'acc', categories: ['person', 'animal', 'group', 'sound'] },
  { verb: 'dívat se', preposition: 'na', case: 'acc', categories: WHAT_IS_SEEN },
  { verb: 'myslet', preposition: 'na', case: 'acc' },
  { verb: 'zajímat se', preposition: 'o', case: 'acc' },
  { verb: 'jít', preposition: 'přes', case: 'acc', categories: ['area', 'site', 'water'] },

  { verb: 'mluvit', preposition: 'o', case: 'loc' },
  { verb: 'vědět', preposition: 'o', case: 'loc' },
  { verb: 'slyšet', preposition: 'o', case: 'loc' },
  { verb: 'číst', preposition: 'o', case: 'loc' },
  { verb: 'pracovat', preposition: 'na', case: 'loc', categories: ['site', 'work'] },
  { verb: 'trvat', preposition: 'na', case: 'loc', categories: ['idea', 'event', 'work', 'time', 'measure'] },
  { verb: 'bydlet', preposition: 'v', case: 'loc', categories: ['building', 'area'] },
  { verb: 'pracovat', preposition: 'v', case: 'loc', categories: ['building', 'area'] },

  { verb: 'hýbat', case: 'ins', categories: ['thing', 'body-part', 'vehicle'] },
  { verb: 'pohybovat', case: 'ins', categories: ['thing', 'body-part', 'vehicle'] },
  { verb: 'zabývat se', case: 'ins' },
  { verb: 'jet', case: 'ins', categories: ['vehicle'] },
  { verb: 'mluvit', preposition: 's', case: 'ins', categories: ['person', 'group'] },
  { verb: 'souhlasit', preposition: 's', case: 'ins', categories: ['person', 'group', 'idea'] },
  { verb: 'počítat', preposition: 's', case: 'ins' },
  { verb: 'stát', preposition: 'před', case: 'ins', categories: WHAT_STANDS_SOMEWHERE },
  { verb: 'zvítězit', preposition: 'nad', case: 'ins', categories: ['person', 'animal', 'group', 'trouble'] },
  { verb: 'ležet', preposition: 'pod', case: 'ins', categories: ['thing', 'vehicle', 'plant'] },
]
