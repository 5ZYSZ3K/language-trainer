import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseList } from '../../scraper/list'
import { wordFromSentencesContract, type ExampleSentence } from '../../src/quizzes/word-from-sentences/items'
import type { WordChanges } from './changes'
import { crudeTest, makeSentenceWords, nativeSpeaker, readSentence } from './sentences'
import { CZECH_CRUDE_WORDS } from './files'
import { entry } from './test-support'
import { aspectPartnersOf, dictionaryOf, type AspectEntry, type ExportEntry } from './wiktionary'

const NO_CHANGES: WordChanges = { excludedWords: [], excludedFromDefinitions: [], excludedFromSentences: [], excludedMeanings: [], excludedSentences: [], censoring: [], synonyms: [] }

/** Sentences with the ids 1, 2, 3 and so on. */
const numbered = (texts: readonly string[]): ExampleSentence[] => texts.map((text, i) => ({ id: i + 1, author: 'autor', text }))

interface Given {
  sentences: readonly string[] | readonly ExampleSentence[]
  changes?: Partial<WordChanges>
  crudeWords?: string[]
  english?: AspectEntry[]
}
function make(words: string[], entries: ExportEntry[], { sentences, changes = {}, crudeWords = [], english = [] }: Given) {
  const made = makeSentenceWords({
    words,
    dictionary: dictionaryOf(entries),
    aspectPartnersOf: aspectPartnersOf(english),
    sentences: sentences.map((sentence, i) => (typeof sentence === 'string' ? numbered([sentence]).map((only) => ({ ...only, id: i + 1 }))[0]! : sentence)),
    crudeWords,
    changes: { ...NO_CHANGES, ...changes },
  })
  for (const item of made.items) expect(wordFromSentencesContract.validateItem(item), item.prompt).toEqual([])
  return made
}
/** The ids of the sentences the first word gets, or the reason it is left out. */
const idsOf = (...args: Parameters<typeof make>) => {
  const { items, leftOut } = make(...args)
  return items[0]?.sentences.map(({ id }) => id) ?? leftOut[0]?.reason
}

const pes = entry('pes', 'noun', { senses: ['domácí šelma'], forms: ['psa', 'psi', 'psem'], related: ['psí'], synonyms: ['čokl'] })
const dogs = ['Ten pes hlasitě štěká.', 'Včera jsme viděli psa.', 'Sousedovi psi pořád štěkají.']

describe('a line of Tatoeba’s exports', () => {
  it('names a native speaker only at level 5 and for Czech', () => {
    expect(['ces\t5\tjana\t', 'ces\t4\tpetr\t', 'slk\t5\tivan\t', 'ces\t\\N\teva\t'].map(nativeSpeaker)).toEqual(['jana', undefined, undefined, undefined])
  })

  const read = (text: string, author = 'jana') => readSentence(`7\tces\t${text}\t${author}\t2010-01-01 00:00:00\t2010-01-01 00:00:00`, new Set(['jana']))

  it('is a sentence with its id, its owner and its unchanged text', () => {
    expect(read('Ten  pes štěká „haf“.')).toEqual({ id: 7, author: 'jana', text: 'Ten  pes štěká „haf“.' })
  })

  it('is passed over if a native speaker does not own it, or nobody does', () => {
    expect(read('Ten pes hlasitě štěká.', 'petr')).toBeUndefined()
    expect(read('Ten pes hlasitě štěká.', '\\N')).toBeUndefined()
  })

  it('needs 4 to 12 words, a number and a word with a hyphen counting as one', () => {
    const ofWords = (count: number) => Array.from({ length: count }, () => 'slovo').join(' ')
    expect([3, 4, 12, 13].map((count) => read(`${ofWords(count)}.`) !== undefined)).toEqual([false, true, true, false])
    expect(read('Pošli e-mail v 8.')).toBeDefined()
    expect(read('Pošli e-mail – hned!')).toBeUndefined()
  })
})

describe('the sentences of a word', () => {
  it('have a form of it, and three are enough; with fewer the word is left out', () => {
    expect(idsOf(['pes'], [pes], { sentences: [...dogs, 'Kočka celý den spala.'] })).toEqual([1, 2, 3])
    expect(idsOf(['pes'], [pes], { sentences: dogs.slice(1) })).toBe('few')
  })

  it('have no crude or grim word, whole or by its start', () => {
    const sentences = [...dogs, 'Ten zatracený pes utekl.', 'Zabili našeho starého psa.']
    expect(idsOf(['pes'], [pes], { sentences, crudeWords: ['zatracený', 'zabi*'] })).toEqual([1, 2, 3])
    expect(idsOf(['pes'], [pes], { sentences: sentences.slice(1), crudeWords: ['zatracený', 'zabi*'] })).toBe('crude')
  })

  it('have no crude or grim word in the negative either', () => {
    const sentences = [...dogs, 'Naštěstí nezabil našeho psa.', 'Pes už dávno nezabírá místo.']
    expect(idsOf(['pes'], [pes], { sentences, crudeWords: ['zabi*'] })).toEqual([1, 2, 3, 5])
  })

  it('have a form that no other word has: never praví for pravý, since it is a form of pravit too', () => {
    const entries = [entry('pravý', 'adj', { forms: ['pravá', 'pravou', 'praví'] }), entry('pravit', 'verb', { forms: ['praví'] })]
    const sentences = ['Bolí mě pravá ruka.', 'Zvedl svou pravou nohu.', 'Jak praví staré přísloví.', 'To je pravý důvod.']
    expect(idsOf(['pravý'], entries, { sentences })).toEqual([1, 2, 4])
    expect(idsOf(['pravý'], entries, { sentences: sentences.slice(0, 3) })).toBe('shared')
    expect(idsOf(['pravý'], entries, { sentences: [...sentences.slice(0, 2), 'Praví přátelé mají pravou víru.'] })).toEqual([1, 2, 3])
  })

  it('may have a form that two parts of speech of the word share, or that has an entry only as a form of the word', () => {
    const verb = entry('pes', 'verb', { forms: ['psa'] })
    const form = entry('psa', 'noun', { senses: [{ glosses: ['genitiv čísla jednotného slova pes'], form_of: [{ word: 'pes' }] }] })
    expect(idsOf(['pes'], [pes, verb, form], { sentences: dogs })).toEqual([1, 2, 3])
  })

  it('have no form that has an entry only as a form of another word: never bílí for bílý, though bílit has no entry of its own', () => {
    const only = (word: string, glosses: string, ...of: string[]) => entry(word, 'verb', { senses: [{ glosses: [glosses], ...(of.length > 0 && { form_of: of.map((other) => ({ word: other })) }) }] })
    const bily = entry('bílý', 'adj', { forms: ['bílá', 'bílou', 'bílí'] })
    const sentences = ['Mám bílou košili.', 'Ta stěna je bílá.', 'Bílí holubi jsou krásní.', 'To je bílý kůň.']
    const tagged = only('bílí', 'třetí osoba singuláru přítomného času slovesa bílit', 'bílit')
    expect(idsOf(['bílý'], [bily, tagged], { sentences })).toEqual([1, 2, 4])
    // Some entries say so in their definition alone.
    expect(idsOf(['bílý'], [bily, only('bílí', 'třetí osoba jednotného čísla slovesa bílit')], { sentences })).toEqual([1, 2, 4])
    // The export also tags a list of phrases so, and what a phrase names is no word that has the form.
    const phrases = { ...only('bílí', 'bílí koně, Bílí', 'bílí koně', 'Bílí'), pos: 'phrase' }
    expect(idsOf(['bílý'], [bily, phrases], { sentences })).toEqual([1, 2, 3, 4])
  })

  it('may have a form that only a name with a capital letter shares, unless it is written with one', () => {
    const entries = [entry('hora', 'noun', { forms: ['hory'] }), entry('Hora', 'noun', { forms: ['Horovi'] })]
    const sentences = ['Ta hora je vysoká.', 'Vysoká hora se tyčí.', 'Jeli jsme na hory.', 'Hora je velmi vysoká.']
    expect(idsOf(['hora'], entries, { sentences })).toEqual([1, 3, 2])
  })

  it('have the particle of a reflexive verb, its own one', () => {
    const sentences = ['Pes se bojí hromu.', 'Bála se velké tmy.', 'Nemusíš se vůbec bát.', 'Bojí si něco říct.', 'Bojím tmy a hromu.']
    const bat = entry('bát se', 'verb', { forms: ['bojí se', 'bojím se', 'bála se'] })
    expect(idsOf(['bát se'], [bat], { sentences })).toEqual([1, 2, 3])
    expect(idsOf(['bát se'], [bat], { sentences: sentences.slice(1) })).toBe('particle')
  })

  it('have no other word of its word family, nor a form of it that is out of use', () => {
    const old = { ...pes, forms: [...pes.forms!, { form: 'psové', tags: ['archaic'] }] }
    const sentences = [...dogs, 'Můj pes má psí boudu.', 'Psi a psové stále štěkají.']
    expect(idsOf(['pes'], [old, entry('psí', 'adj')], { sentences })).toEqual([1, 2, 3])
    expect(idsOf(['pes'], [old, entry('psí', 'adj')], { sentences: sentences.slice(1) })).toBe('family')
  })

  it('are at most twelve, in a fixed order: each new form first, then the lowest ids', () => {
    const sentences = [...Array.from({ length: 14 }, (_, i) => `Ten pes má číslo ${i}.`), 'Včera jsme viděli psa.']
    const expected = [1, 15, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
    expect(idsOf(['pes'], [pes], { sentences })).toEqual(expected)
    const shuffled = sentences.map((text, i) => ({ id: i + 1, author: 'autor', text })).reverse()
    expect(idsOf(['pes'], [pes], { sentences: shuffled })).toEqual(expected)
  })
})

describe('the crude and grim words of Czech', () => {
  const isCrude = crudeTest(parseList(readFileSync(new URL(`../../lists/${CZECH_CRUDE_WORDS}`, import.meta.url), 'utf8')))

  it('have the forms of what they name', () => {
    const words = ['popraven', 'popravu', 'popravili', 'uškrtil', 'uškrcena', 'neškrtil', 'vražedkyně', 'vrazích', 'nezastřelil', 'sráč', 'pornu']
    expect(words.filter((word) => !isCrude(word))).toEqual([])
  })

  it('leave out words that only look like them', () => {
    const words = ['popravdě', 'opravit', 'opravu', 'škrtnout', 'škrtat', 'vrazil', 'zabírá', 'srážka', 'podřízený', 'kundera', 'negramotný', 'seriál']
    expect(words.filter(isCrude)).toEqual([])
  })
})

describe('the facts of a word', () => {
  it('are those of its entries, a definition or none, with the forms of its synonyms and aspect partners from theirs', () => {
    const koupit = entry('koupit', 'verb', { forms: ['koupil', 'koupím'], synonyms: ['pořídit', 'opatřit si', 'šlohnout'] })
    const others = [entry('pořídit', 'verb', { forms: ['pořídil'] }), entry('opatřit si', 'verb', { forms: ['opatřil si'] }), entry('kupovat', 'verb', { forms: ['kupuji'] })]
    const english = [{ word: 'koupit', pos: 'verb', forms: [{ form: 'kupovat', tags: ['imperfective'] }] }]
    const { items } = make(['koupit'], [koupit, ...others], { sentences: ['Musím koupit nové kolo.', 'Koupil jsem nový stůl.', 'Zítra ti koupím dárek.'], english })
    expect(items).toEqual([
      {
        prompt: 'koupit',
        sourceUrl: 'https://cs.wiktionary.org/wiki/koupit',
        partsOfSpeech: ['verb'],
        forms: ['koupil', 'koupím'],
        synonyms: ['pořídit', 'opatřit si', 'šlohnout'],
        aspectPartners: ['kupovat'],
        synonymAndPartnerForms: { pořídit: ['pořídil'], 'opatřit si': ['opatřil'], kupovat: ['kupuji'] },
        sentences: [
          { id: 1, author: 'autor', text: 'Musím koupit nové kolo.' },
          { id: 2, author: 'autor', text: 'Koupil jsem nový stůl.' },
          { id: 3, author: 'autor', text: 'Zítra ti koupím dárek.' },
        ],
      },
    ])
  })

  it('need an entry of its own', () => {
    expect(make(['bát se'], [entry('bát', 'verb')], { sentences: dogs }).leftOut).toEqual([{ word: 'bát se', reason: 'noEntry' }])
  })
})

describe('the changes written by hand', () => {
  it('leave out a word, for every word quiz or for this one, and a sentence, and add synonyms', () => {
    const sentences = [...dogs, 'Pes vždycky věrně čeká.']
    const changes = { excludedWords: ['být'], excludedFromSentences: ['mýt'], excludedFromDefinitions: ['pes'], excludedSentences: [2], synonyms: [{ word: 'pes', add: ['hafan'] }] }
    const { items, leftOut, unmatched } = make(['být', 'mýt', 'pes'], [pes], { sentences, changes })
    expect(items).toMatchObject([{ prompt: 'pes', synonyms: ['čokl', 'hafan'], sentences: [{ id: 1 }, { id: 3 }, { id: 4 }] }])
    expect(leftOut).toEqual([{ word: 'být', reason: 'excluded' }, { word: 'mýt', reason: 'excluded' }])
    expect(unmatched).toEqual([])
    expect(idsOf(['pes'], [pes], { sentences: dogs, changes: { excludedSentences: [2] } })).toBe('sentencesExcluded')
  })

  it('are reported if they match nothing, but not those for words from definitions', () => {
    const changes = {
      excludedWords: ['bít'],
      excludedFromSentences: ['mít'],
      excludedFromDefinitions: ['kočka'],
      excludedMeanings: [{ word: 'pes', meaning: 'nic takového' }],
      excludedSentences: [4, 99],
      synonyms: [{ word: 'kočka', add: ['číča'] }, { word: 'myš', add: ['myška'] }],
    }
    expect(make(['pes', 'kočka'], [pes], { sentences: [...dogs, 'Kočka celý den spala.'], changes }).unmatched).toEqual([
      'excludedWords: bít is not a word of the vocabulary',
      'excludedFromSentences: mít is not a word of the vocabulary',
      'synonyms: myš is not a word of the vocabulary',
      'excludedSentences: no word would have the sentence 4',
      'excludedSentences: no word would have the sentence 99',
    ])
  })
})
