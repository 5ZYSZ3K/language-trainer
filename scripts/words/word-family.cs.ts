/** The Czech rules for telling whether two words share a stem, for the censoring of definitions (see censor.ts). */

/** The reflexive particles. A reflexive verb's forms are compared without them. */
const PARTICLE = / (se|si)$/
const VOWEL = /[aáeéěiíoóuúůyý]/
const SHORTEST = 4

/** `word` without its reflexive particle, if it has one. */
export const withoutParticle = (word: string): string => word.replace(PARTICLE, '')

/** The reflexive particle that ends `word`, with the space before it, or an empty text. */
export const particleOf = (word: string): string => PARTICLE.exec(word)?.[0] ?? ''

/**
 * Words with a grammatical role only. They say little about the meaning, so they don't count towards what is left of a
 * definition, and neither the related words nor the stem censors one. `místo` is not among them: in a definition it is
 * the noun far more often than the preposition.
 */
export const FUNCTION_WORDS: ReadonlySet<string> = new Set(
  `a aby aj ani ano ať až ačkoli ačkoliv alespoň ale anebo asi aspoň avšak
  bez beze blízko by bych bychom bys byste být byl byla byli bylo byly během buď
  bude budou budu co coby což cokoli cokoliv či čem čemu čeho čí čím čili další do dokud dle
  ho i já jak jako jakoby jakož jaký jaká jaké jakého jakému jakém jakým jaké jakou jací jakých jakými jakýkoli jakýkoliv jakákoli jakákoliv
  je jeho jej její jejich jejichž jehož jejíž jejího jejím její jejím jejími jelikož jemu jemuž jen jenom jenž jenže jestli jestliže ještě jež ji jí jím jimi jimiž jímž jich jichž jím již jíž jsem jsi jsme jsou jsouce jste jsoucí
  k ke kam kde kdo koho komu kom kým kdy kdyby když kol kolem kromě ku
  která které kterého kterém kterému který kteří kterou kterých kterým kterými kterýkoli kterýkoliv
  má mají mající majícího majícím majících mající mě mezi mi mimo mít mne mně mnou můj
  na nad nade ně něco něčeho něčemu něčem něčím něčí nebo neboli nebyl nebyla nebylo něho nej nějak nějaká nějaké nějakého nějakém nějakému nějaký nějakým nějakých nějakými nějakou nějací někde někdy někdo někoho někom někomu někým někam
  některá některé některého některém některému některý někteří některou některých některým některými
  není nejsou není-li než ni nic ničeho ničemu ničím níž nich ním nimi nikdo nikoho nikomu nikde nikam nikdy niž níž nímž nimiž němž něj no
  o ob od ode on ona oni ono ony oproti
  pak po pod pode podél podle pokud pomocí před přede přes přese při pro prostřednictvím proti proto protože
  s se sebe sebou si sice skrz sobě stejně svá své svého svém svému svoje svojí svojí svou svoji svůj svých svým svými
  ta tak taková takové takového takovém takovému takovou takový takových takovým takovými takoví takto taky také tam
  te té tedy těch těm těmi ten tento této tím tímto to tobě toho tohoto tom tomto tomu tomuto toto touto totiž tou tu tuto ty tyto těchto těmto těmito tak-li též třeba
  u už v vám vás vaše ve vedle včetně vně vy vůči však
  z za zda zdali ze že zároveň zejména zejm zpravidla zvláště například např apod atd atp aj tj tzn tzv popř příp resp vč event pod mj cca
  týkající vztahující mn č pl sg`.split(/\s+/),
)

/** Sounds that alternate in the forms and derivations of a word, each written as one of them. */
const SAME_SOUND: readonly (readonly [RegExp, string])[] = [
  [/ch/g, 's'],
  [/ou/g, 'o'],
  [/á/g, 'a'],
  [/[éě]/g, 'e'],
  [/[íýy]/g, 'i'],
  [/[óůúu]/g, 'o'],
  [/[hžg]/g, 'z'],
  [/[kčc]/g, 'k'],
  [/š/g, 's'],
  [/ř/g, 'r'],
  [/ď/g, 'd'],
  [/ť/g, 't'],
  [/ň/g, 'n'],
]

const sound = (word: string): string => SAME_SOUND.reduce((text, [sounds, one]) => text.replace(sounds, one), word)

/**
 * `word` as it sounds with every alternation levelled, in two ways: `šť` stands for `sť` (`pustit`, `puštěný`) or for
 * `sk` (`český`, `čeština`). Two words sound alike if they do in one of the two.
 */
export const soundsOf = (word: string): readonly [string, string] => [sound(word), sound(word.replace(/š[tť]/g, 'sk').replace(/čt(?=[ií])/g, 'ck'))]

const SUFFIXES = `a e ě o y i u á é í ý
  ovat ávat ívat ývat nout at át it ít et ět ovávat
  ost ství ctví stvo ista istka ismus izmus ník nice nictví ář ař ářka ařka ač ačka ák ek ík ka ko ina ení ání ění tel telka an ec ce ček čka ečka ička ovna árna írna iště isko ie ium um us
  ový ný ní ský cký ivý avý ený aný itý ovaný ovní ající ující ící ější ově ně sky cky ivě avě eně aně itě`
  .split(/\s+/)
  .sort((a, b) => b.length - a.length)

/** A stem, as `soundsOf` gives it. After an `open` one a vowel has to follow: it is a stem of three letters and the vowel of its ending. */
export interface Stem {
  readonly sounds: readonly [string, string]
  readonly open: boolean
}

/**
 * The stem of `word`: what is left without its endings and suffixes, at least four letters long. A stem of three letters
 * counts with the vowel after it, which may then be any vowel (`zub-ař`, `zub-ů`). Undefined if there is none that long.
 */
export function stemOf(word: string): Stem | undefined {
  let stem = withoutParticle(word.toLowerCase())
  for (;;) {
    const suffix = SUFFIXES.find((ending) => stem.endsWith(ending) && stem.length - ending.length >= SHORTEST - 1)
    if (!suffix) break
    stem = stem.slice(0, -suffix.length)
  }
  if (stem.length >= SHORTEST) return { sounds: soundsOf(stem), open: false }
  const next = withoutParticle(word.toLowerCase()).slice(0, SHORTEST)
  if (next.length < SHORTEST) return undefined
  return VOWEL.test(next.at(-1)!) ? { sounds: soundsOf(stem), open: true } : { sounds: soundsOf(next), open: false }
}

/** What a word may have in front of its stem. */
const PREFIXES = `ne nej nejne do na nad nade o ob od ode po pod pode pro pře před přede při roz roze s se u v ve vy vý vz vze z za zá ze proti spolu sebe polo ná ú prů pů sou`.split(/\s+/)

/** Whether `word` starts with the stem. */
export const startsWithStem = (word: string, { sounds, open }: Stem): boolean =>
  soundsOf(word.toLowerCase()).some((sounded, i) => sounded.startsWith(sounds[i]!) && (!open || /^[aeio]/.test(sounded.slice(sounds[i]!.length))))

/** Whether `word` has the stem, at its start or after a prefix. */
export function hasStem(word: string, stem: Stem): boolean {
  const lower = word.toLowerCase()
  return (stem.open ? ['', 'ne', 'nej'] : ['', ...PREFIXES]).some((prefix) => lower.startsWith(prefix) && startsWithStem(lower.slice(prefix.length), stem))
}

/** Endings that a word may have in a definition, but not in its dictionary form. */
const INFLECTED_ENDING = /(ého|ému|ých|ými|ým|ém|ímu|ího|ích|ími|ím|ou|ům|ách|ech|ami|emi|em|ovi|ů)$/

/**
 * Whether `answer` holds the stem of `word`, with a prefix or the rest of a compound around it (`rodič` in `prarodič`,
 * `škola` in `vysokoškolský`). A stem of three letters is too short to count anywhere in a word.
 */
export function holdsStem(answer: string, word: string): boolean {
  const lower = word.toLowerCase()
  const bare = lower.replace(INFLECTED_ENDING, '')
  const stem = stemOf(bare.length >= SHORTEST ? bare : lower)
  return stem !== undefined && !stem.open && soundsOf(answer.toLowerCase()).some((sounded, i) => sounded.includes(stem.sounds[i]!))
}

/** The endings an adjective made of a participle has, and the noun's (`hraný`, `hrající`, `hraní`), as they sound. */
const PARTICIPLE_ENDING = /(i|a|e|eho|emo|em|im|is|imi|o|iho|imo)$/

/**
 * Whether `word` is made of one of `participles`, each a verb's form as it sounds: `hrající` of `hrajíc`, `hraní` of
 * `hrán`. The entries list the participles, but not these.
 */
export const isMadeOfParticiple = (word: string, participles: ReadonlySet<string>): boolean =>
  soundsOf(word.toLowerCase()).some((sounded) => participles.has(sounded.replace(PARTICIPLE_ENDING, '')))
