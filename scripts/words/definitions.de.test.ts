import { describe, expect, it } from 'vitest'
import { meaningsIn, outOfUseOf } from './definitions.de'
import type { ExportEntry } from './wiktionary'

type Sense = NonNullable<ExportEntry['senses']>[number]

const of = (senses: Sense[], pos = 'noun', word = 'Wort') => meaningsIn({ word, lang_code: 'de', pos, senses }, new Set())
/** The texts of an entry whose senses are numbered from 1 on, or as `3a: …` says. */
const texts = (...glosses: string[]) =>
  of(glosses.map((gloss, i) => { const [, number, text] = /^(\d+[a-z]?): (.*)$/s.exec(gloss) ?? [, String(i + 1), gloss]; return { sense_index: number, glosses: [text!] } })).map(({ text }) => text)

describe('the meanings of a German entry', () => {
  it('are those with a definition, but not a line that heads others or a sense that only names a form of a word', () => {
    const senses: Sense[] = [
      { glosses: ['mit Plural:'] },
      { sense_index: '1', glosses: ['ein Gebäude aus Holz'] },
      { sense_index: '2', tags: ['no-gloss'] },
      { glosses: ['Genitiv Singular des Substantivs Hau'], form_of: [{ word: 'Hau' }], tags: ['form-of'] },
      { glosses: ['[1] Partizip Perfekt des Verbs verlieben'] },
    ]
    expect(of(senses)).toEqual([{ text: 'ein Gebäude aus Holz' }])
  })

  it.each([
    [['etwas der Struktur Nachgebildetes', 'kreisfreier Graph'], 'etwas der Struktur Nachgebildetes: kreisfreier Graph'],
    [['ein Insekt;', 'speziell die Honigbiene'], 'ein Insekt; speziell die Honigbiene'],
  ])('lead the part of a divided meaning in with the whole', (glosses, shown) => {
    expect(of([{ sense_index: '1a', glosses }])).toEqual([{ text: shown }])
  })

  it('refer to one another by their positions, whatever the source’s numbers are', () => {
    const senses: Sense[] = [
      { glosses: ['ohne Plural:'] },
      { sense_index: '1', glosses: ['Gebäude'] },
      { sense_index: '2', tags: ['no-gloss'] },
      { sense_index: '3', glosses: ['Bewohner in dem unter [1] beschriebenen Gebäude'] },
      { sense_index: '4', glosses: ['alles, was [3] gehört'] },
    ]
    expect(of(senses).map(({ text }) => text)).toEqual(['Gebäude', 'Bewohner in dem unter [1] beschriebenen Gebäude', 'alles, was [2] gehört'])
  })

  it.each([
    ['a raised number that stands alone', 'der Betrieb, der ^([1]) betreibt', 'der Betrieb, der [1] betreibt'],
    ['several at once', 'was bei ^([1], [2]) entsteht', 'was bei [1], [2] entsteht'],
    ['a list of them', 'mit der Bedeutung [1, 2]', 'mit der Bedeutung [1], [2]'],
    ['a range', 'ein Schneiden wie unter [1–2]', 'ein Schneiden wie unter [1], [2]'],
    ['one in brackets', 'Betonungen ([2]) kennzeichnet', 'Betonungen ([2]) kennzeichnet'],
  ])('keep %s as a reference', (_, gloss, shown) => {
    expect(texts('erste Bedeutung', 'zweite Bedeutung', gloss)[2]).toBe(shown)
  })

  it('refer to every part of a meaning that the source divides, unless the whole has a definition too', () => {
    expect(texts('2a: aus Holz', '2b: aus Stein', '3: Form von [2]', '3a: wie [3]')).toEqual(['aus Holz', 'aus Stein', 'Form von [1], [2]', 'wie [3]'])
  })

  it.each([
    ['a raised number on a word', 'Industrie, die Filme^([1]) produziert', 'Industrie, die Filme produziert'],
    ['one with several numbers', 'die Blüte^([1] und [2]) des Baumes, aus Stoff^([1], [2])', 'die Blüte des Baumes, aus Stoff'],
    ['one that is no meaning', 'sich entschieden wenden_([4])', 'sich entschieden wenden'],
    ['a number that the entry does not have', 'vor allem aus [7] entwickelte Form', 'vor allem aus entwickelte Form'],
    ['such a number in brackets', 'das Ergebnis (siehe Bild) ([7]), auch: die Folge [9].', 'das Ergebnis (siehe Bild), auch: die Folge.'],
    ['a number of the meaning itself', 'der Ball für [3]', 'der Ball für'],
    ['a raised sign', '(männliche^☆) Person mit Nylon^®', '(männliche) Person mit Nylon'],
    ['a link to another wiki', 'wie im Englischen bush ^(→ en): Landschaft', 'wie im Englischen bush: Landschaft'],
    ['a question of the source', 'höchste Potenz^([?]) einer Variablen', 'höchste Potenz einer Variablen'],
    ['a stray space', 'eine Rolle ( einen Beruf ) , probeweise ... ', 'eine Rolle (einen Beruf), probeweise ...'],
  ])('lose %s', (_, gloss, shown) => {
    expect(texts('erste Bedeutung', 'zweite Bedeutung', gloss)[2]).toBe(shown)
  })

  it('keep words in square brackets, and have a list in one line without its numbers', () => {
    expect(texts('[jemandem] etwas wert sein')).toEqual(['[jemandem] etwas wert sein'])
    expect(texts('Als Hilfsverb:\n::[3] zur Futurbildung\n::[4] zur Vermutung')).toEqual(['Als Hilfsverb: zur Futurbildung; zur Vermutung'])
  })
})

describe('a reflexive meaning', () => {
  const reflexive = (sense: Sense, word = 'melden', pos = 'verb') => of([{ glosses: ['etwas tun'], ...sense }], pos, word)[0]!.reflexive

  it('is only reflexive by its tag, its label, or a label that shows the verb so', () => {
    expect([reflexive({ tags: ['reflexive'] }), reflexive({ raw_tags: ['reflexiv, gehoben'] }), reflexive({ raw_tags: ['sich bei jemandem melden'] })]).toEqual(['only', 'only', 'only'])
    // It has no other object; that does not mean that it does without the pronoun.
    expect(reflexive({ tags: ['reflexive', 'intransitive'] }, 'beeilen')).toBe('only')
    expect(reflexive({ glosses: ['reflexiv, mit „um“: für jemanden sorgen'] }, 'kümmern')).toBe('only')
  })

  it('may be either if it is transitive too, or a label says so', () => {
    expect(reflexive({ tags: ['reflexive', 'transitive'] })).toBe('optional')
    for (const label of ['auch', 'oder', 'reflexiv, transitiv', 'auch reflexiv', 'gewöhnlich reflexiv', 'in reflexiver Verwendung auch']) {
      expect(reflexive({ tags: ['reflexive'], raw_tags: [label] }), label).toBe('optional')
    }
  })

  it('is none without any of these, or if the word is no verb', () => {
    expect([reflexive({ tags: ['transitive'], raw_tags: ['auch'] }), reflexive({ raw_tags: ['jemanden für sich melden'] }), reflexive({ raw_tags: ['sich, etwas melden'] })]).toEqual([undefined, undefined, undefined])
    expect(reflexive({ tags: ['reflexive'] }, 'Melden', 'noun')).toBeUndefined()
  })
})

describe('a German label that says a meaning is out of use', () => {
  const tagged = (...tags: string[]) => outOfUseOf({ tags })
  const labelled = (...raw_tags: string[]) => outOfUseOf({ raw_tags })

  it('is a tag of the export, whose `archaic` is the German `veraltend`, or a label it left in German', () => {
    expect([tagged('outdated'), tagged('archaic'), tagged('rare'), tagged('dialectal'), tagged('regional')]).toEqual([['dated'], ['dated'], ['rare'], ['dialectal'], ['regional']])
    expect([labelled('übertragen, veraltet'), labelled('veraltete Bedeutung'), labelled('früher'), labelled('eher selten'), labelled('mundartlich'), labelled('ohne Plural; regional')]).toEqual([
      ['dated'], ['dated'], ['dated'], ['rare'], ['dialectal'], ['regional'],
    ])
    expect(of([{ glosses: ['regional: Anstreicher'] }])).toEqual([{ text: 'regional: Anstreicher', outOfUse: ['regional'] }])
  })

  it('is not one that says so of the plural, of a construction or of a subject', () => {
    for (const label of ['Plural selten', 'selten im Plural', 'veraltet auch mit Genitiv', 'regional auch trennbar', 'österreichisches Strafrecht', 'Schweizer Armee', 'umgangssprachlich', 'Musik']) {
      expect(labelled(label), label).toEqual([])
    }
    expect(labelled('intransitiv, Hilfsverb haben, in Süddeutschland, Österreich und der Schweiz mit Hilfsverb sein')).toEqual([])
  })

  it('is regional for a part of the German-speaking world, but not for one that Germany is named with', () => {
    for (const tag of ['Austrian German', 'Swiss Standard German', 'South German', 'South-German', 'North German', 'Bavarian']) expect(tagged(tag), tag).toEqual(['regional'])
    for (const label of ['Süddeutschland', 'Bayern', 'ostmitteldeutsch', 'Österr.', 'in der Schweiz', 'Namibia']) expect(labelled(label), label).toEqual(['regional'])
    expect([tagged('Germany'), tagged('Austrian German', 'Germany'), labelled('Deutschland und Österreich')]).toEqual([[], [], []])
  })

  it('is none if a region is named with another one: it is so there alone', () => {
    expect([tagged('Austrian German', 'rare'), tagged('Swiss Standard German', 'outdated'), tagged('South German', 'rare', 'regional'), labelled('in Österreich veraltet')]).toEqual([[], [], [], []])
    expect([tagged('regional', 'outdated'), tagged('Swiss Standard German', 'dialectal')]).toEqual([['dated', 'regional'], ['dialectal', 'regional']])
  })
})
