import type { Cell, Variant } from '../../core/cell'
import { prepositionFormBefore, type PrepositionRule } from '../adjective-noun-declension/prepositions'
import { DUAL, nounCell, type GoverningCase } from '../adjective-noun-declension/sentence-items'
import { capitalised } from '../adjective-noun-declension/sentence-page'
import type { GrammaticalNumber } from '../noun-declension/cells'
import type { PronounDraw } from './draw'
import { reflexiveOf, withoutParticle } from './items'

/** What the page shows of a round: the noun above the sentence, the sentence with the noun, and the words around the field. */
export interface PronounSentence {
  /** The noun in its base form, shown above the sentence with the case and number. */
  readonly noun: string
  readonly caseId: GoverningCase
  readonly number: GrammaticalNumber
  /**
   * The sentence with the noun in its form, capitalised, with a full stop: `Pomáhám advokátovi.`, `Advokáta se bojím.`; a
   * non-syllabic or syllabic preposition is in the form the noun needs (`Jdu ke klíči.`, `V(e) hmotě bydlím.`,
   * `Vrátím se ode dne.`).
   */
  readonly withNoun: string
  /**
   * The same sentence's words before the field in the noun's place, capitalised (`Pomáhám`, `Na`), with a non-syllabic
   * or syllabic preposition in the form the pronoun needs (`K`, for `němu`, after `Ke klíči jdu.`; `Od`, for `nich`,
   * after `Od(e) dveří se vrátím.`); empty at the start.
   */
  readonly lead: string
  /** Its words after the field, before the full stop (`se bojím`, `mluvím`); empty when the noun ends the sentence. */
  readonly tail: string
}

const joined = (words: readonly (string | undefined)[]): string => words.filter((word) => word !== undefined).join(' ')

/**
 * The variant of the noun's `cell` that the sentence is written with: the first with no remark but `dual` (`pánovi`, not
 * `pánu`; `Řekové`, not `Řeci`, which is archaic; `nohama`), or the first of all if each has another.
 */
const shownVariant = ({ acceptedForms }: Cell): Variant =>
  acceptedForms.find(({ remarks = [] }) => remarks.every((remark) => remark === DUAL)) ?? acceptedForms[0]!

/**
 * The sentence of `draw`. When the noun follows the verb: the subject, the verb form, the reflexive particle, the
 * preposition, the noun (`To je advokát.`, `Bojím se advokáta.`, `Dívám se na advokáta.`). When the noun, or its
 * preposition, starts the sentence: the preposition, the noun, the reflexive particle, which is always second, the verb
 * form (`Advokáta se bojím.`, `Na advokáta se dívám.`, `O advokátovi mluvím.`). A reflexive verb's form ends with its
 * particle (`bojím se`), which is split off here. The noun is in the usual variant of its
 * cell (see shownVariant); the first word is capitalised and a full stop ends the sentence.
 *
 * Each of the two sentences has the preposition in the form the word after it needs (see `prepositionRule`): the
 * sentence with the noun, the noun's form (`Jdu ke klíči.`); the one with the field, `pronoun`, the pronoun's first
 * accepted form (`Jdu k ___.`, for `němu`).
 */
export function sentenceOf(
  { noun, caseId, number, position, prepositionFirst, verb }: PronounDraw,
  pronoun: string,
  prepositionRule: PrepositionRule,
): PronounSentence {
  const { subject, preposition, forms } = verb.item
  const reflexive = reflexiveOf(verb.item.verb)
  const wholeForm = forms[verb.person]
  const form = reflexive === undefined ? wholeForm : withoutParticle(wholeForm, reflexive)
  const nounFirst = position === 'start' || prepositionFirst
  /** The words before `word`, the noun's form or the pronoun, with the preposition in the form `word` needs. */
  const before = (word: string) => {
    const prepositionForm = prepositionFormBefore(prepositionRule, preposition, word)
    return nounFirst ? [prepositionForm] : [subject, form, reflexive, prepositionForm]
  }
  const after = nounFirst ? [reflexive, form] : []
  const nounForm = shownVariant(nounCell(noun, caseId, number)).value
  return {
    noun: noun.prompt,
    caseId,
    number,
    withNoun: `${capitalised(joined([...before(nounForm), nounForm, ...after]))}.`,
    lead: capitalised(joined(before(pronoun))),
    tail: joined(after),
  }
}
