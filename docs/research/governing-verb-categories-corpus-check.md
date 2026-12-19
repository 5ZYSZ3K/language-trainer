# Governing verbs and their categories: a corpus check of the draft for #32

Research note, 2026-12-19. Issue #32 holds a draft that gives each of the 47 governing verbs of
`src/quizzes/adjective-noun-declension/governing-verbs.cs.ts` the noun categories it fits, and lists verbs that might be
added. This note checks two things in the corpus SYN2020: whether the verb and noun pairs the draft makes are in use or
odd (task 1), and whether each verb, with its preposition, takes one case and no other, as the module's header requires
(task 2). It changes nothing: every change below is a proposal for the owner, who judges the Czech (#32 is
`ready-for-human`).

Only the pairs that looked doubtful were counted, to stay within the corpus's rate limits; section 2 says which. Counts
from `docs/research/noun-categories-review.md` (2026-12-18) are reused, not repeated, and marked "earlier note".

## Outcome

Decided with the owner on 2026-12-19, after this note was written. #32 now holds the decisions; this note stays as the
record of the evidence. Where the two differ, #32 is right.

- **A pair that is poetic or unusual stays.** Of the findings of section 1, only 2 and 9 change anything. 1, 3, 4, 5,
  6, 7 and 8 stay as the draft has them: `Bydlím v divadle`, `Miluji paniku` and `Vidím píseň` (a song can be read)
  are poetic, not absurd, and 6 and 7 have no clean cut.
- **`trvat na` takes `idea`, `event`, `work`, `time` and `measure`** (finding 2). Not `person`: with a person it means
  "insist on having", the same sense as `Trvám na pivu`, which the other categories left out.
- **`kolo` loses `vehicle` and keeps `thing`** (finding 9), so `jet` never gives `Jedu kolem`.
- **Seven verbs are added** (findings 9 and 12): `počítat s` and `zabývat se`, instrumental, any noun; `jet`,
  instrumental, `vehicle`; `divit se`, dative, any noun, in place of `obdivovat se`, which fails the one-case rule;
  `jíst`, accusative, `food`; `pít`, accusative, `drink`; `studovat`, accusative, `field` and `language`. Their odd
  pairs (`Jedu letadlem`, `Jím mouku`, `Studuji hokej`) stay. `zabývat se` was scraped for it the same day.
- **`poslouchat` is added too**, accusative, with `person`, `animal`, `group` and a new category, `sound`: what is
  heard (sounds, voices, music, and works performed to be heard). #30 had left `sound` out only because no verb named
  it. It goes to `hlas`, `halas`, `chichot`, `hluk`, `hudba`, `píseň`, `písnička`, `hit`, `óda`, `báseň`, `pohádka`,
  `opera` and `koncert`, beside their other categories.
- **Task 2 changes nothing in the data.** The guard of finding 10 stands: `time` never goes to `bydlet v` or
  `pracovat v`. The subject reading of finding 11 is accepted: a sentence quiz has one form of sentence and names the
  case it asks, so `drawPerson` stays. The glossary's *Governing verb* now says that a noun that could be read as the
  verb's subject does not count.
- **#32 is narrowed to the governing verbs.** The adjectives' categories, its other half, moved to an issue of their
  own, which waits for #32's final category list.

## 1. Verdict

Most of the draft holds. Where it names a category, the corpus usually agrees: `pomáhat` with people, animals and
institutions, `pracovat v` with buildings, `jít z` and `vrátit se z` with places and occasions, `mít`, `myslet na` and
the verbs of speaking and knowing with anything. Twelve findings are worth the owner's look. The first eight are about
the draft's own verbs, heaviest first.

Task 1, the pairs (grade; category; how sure):

1. **`bydlet v` with `building` is absurd for most buildings.** 25 of the 42 never follow it, frequent ones among them
   (`divadlo`, `klub`, `kuchyně`, `banka`, `kancelář`, `koupelna`, `kino`), while `pracovat v` reaches 32 of the 42.
   High. No clean fix: dropping `building` loses `dům`, `byt`, `hotel` and `pokoj` (690 of its 725 hits); a narrower
   category for dwellings would be a change to #30's list.
2. **`trvat na` with any noun is absurd for whole categories.** Over all 642 nouns it has 61 hits, none on `animal`,
   `plant`, `body-part`, `substance`, `vehicle`, `clothing`, `drink`, `water` or `language` (`Trvám na nosu`,
   `Trvám na hlemýždi`). High. It could take categories (`idea`, `event`, `work`, `time`, `measure`); the cost is that
   the nouns with no category lose it (`Trvám na kvalitě`), and they keep `mluvit o` and the other locative verbs.
3. **`potřebovat` and `milovat`, and in part `hledat`, are absurd with `trouble` and with the mishaps**
   (`Potřebuji kašel`, `Miluji paniku`, `Hledám hanbu`). `potřebovat` has no hit on `chyba` (14,038 occurrences) or
   `nebezpečí` (6,634). High. The schema cannot say "any but `trouble`", and categories would cost these verbs their
   best sentences, which are on nouns with no category (`Potřebuji pomoc`, 818 hits). Accept, or narrow and lose those.
4. **`vidět` and `dívat se na` with `work` are absurd for songs.** `píseň` (9,596) has no hit with either verb: all 20
   hits of `vidět` are the citation `viz písně č. …`. The same holds for `písnička`, `hit`, `óda`, `hádanka` and
   `pochvala`. High for `píseň`. A fix comes with `poslouchat`: if the songs move from `work` to a category for what is
   heard, the two verbs stop reaching them.
5. **`bojovat proti` and `zvítězit nad` with `animal` are absurd for pets and the young** (`Bojuji proti koťátku`,
   `Zvítězím nad kuřetem`): 8 of the 40 nouns. The corpus is too thin to show it (6 hits on 66 nouns), so this is
   judgement; medium. Dropping `animal` from both still leaves animals `stát před` in the instrumental.
6. **`jít k`, `stát před` and `ležet pod` with `thing` are absurd for small things** (`Jdu k náušnici`,
   `Stojím před lžící`). `lžíce`, `mobil` and `cigareta` (6,544 to 7,634 occurrences) never follow `jít k`; `okno` does
   104 times. `plant` is the same with small plants (`Ležím pod fialkou`). Medium. No fix in the category list: `thing`
   runs from `nit` to `podlaha`, and `plant` has no other instrumental verb.
7. **`navštěvovat` is absurd with places one passes rather than visits:** `cesta` (68,791 occurrences, no hit),
   `křižovatka`, `nástupiště`, `podchod` (`site`, `area`), with rooms (`koupelna`, `garáž`; `building`) and with
   `pravice` (`group`). Medium to high. No clean cut.
8. **The test that defines `event` fails for a few of its nouns** (`Účastním se …` and `Vracím se z …`): `aktivita` is
   never returned from (0 of 14,735), `fotbal`, `hokej` and `golf` never follow `účastnit se`, and `narozeniny` (4,339)
   neither. Unusual, not absurd, and a matter for the noun list rather than the verbs.
9. **Among the candidates**, `jet` with `kolo` is wrong (`Jedu kolem` says "I drive past"; a bike is `jet na kole`) and
   with `letadlo` unusual (one says `letět`; 0 of 8,365). `studovat` with the sports is unusual (`Studuji hokej`, no
   hit), `jíst` with ingredients too (`Jím kvasnice`, `Jím náplň`), and `počítat s` and `zabývat se` are unusual with
   things (`Zabývám se čepicí`). `pít` and `poslouchat` hold, and so does `jíst` otherwise.

Unusual only, no action: the institutions of `group` with `ptát se`, `věřit`, `děkovat`, `telefonovat` and `mluvit s`
(only `policie`, `banka`, `organizace` and `klub` occur); `rozumět` with small animals; `jít přes` with the institutions
of `site` and with `Evropa`; `pracovat na` with open land (`planeta`, `kontinent`, `břeh`: a third of `site` fails the
very test that defines it); `vidět` with institutions and chemicals; `bát se`, `smát se` and `všimnout si` with measures
and terms.

Task 2, one case per verb:

10. **No verb with a preposition takes a second case.** Even the prepositions that take two cases stay in one:
    `dívat se na` 491 of 497 hits in the accusative, `pracovat na` 195 of 200 in the locative, `stát před` 80 of 83 in
    the instrumental. One guard: `v` takes the accusative with days (`pracovat v pondělí`: 2 of the 3 accusatives of
    `pracovat v`), so `time` must never go to `bydlet v` or `pracovat v`.
11. **A verb without a preposition has a second reading in the third person: the noun as its subject, in the
    nominative** (`zeptala se babička`, `jede autobus`, `pomáhal Ďábel`). Past the threshold of 5 hits and 10%:
    `ptát se` (41%), `rozumět` (32%), `pomáhat` (14%) and the candidate `jet` (31%). It is not a case the verb governs,
    and the page shows the case above the sentence; but in the third person (2 of the 6 persons drawn) the sentence
    alone does not say which case to use, which is what the rule asks. Accept, or draw only the first and second person
    for a verb with no preposition (a change to the code, not the data).
12. **`obdivovat se` with the dative fails the rule; `divit se` passes.** VALLEX gives `obdivovat` an accusative object
    only, and SYN2020 has `obdivovat` 25 times with the accusative and never `obdivovat se` before a noun. `divit se`
    takes the dative (or `že`).

## 2. How it was checked

- **Which pairs.** Not every pair: those that looked doubtful before counting. The verbs the draft gives every noun,
  over 40 of the 41 nouns with no category (all but `pravda`), the 16 of `trouble` and 37 rarer nouns of `measure`,
  `term`, `time`, `phenomenon` and `substance`; `trvat na` over all 642 nouns. The verbs of people over the 15 nouns of
  `group`, 26 small or young animals, 14 persons who are odd or common and 11 works and terms. The place verbs over the
  doubtful members of `building`, `area` and `site`. The verbs of position over small things, plants and far places.
  `účastnit se`, `jít z` and `vrátit se z` over the 20 nouns of `event` the earlier note did not count. The eight
  candidates over their proposed categories and some others. 15 queries in all; section 6 lists each with its nouns.
- **Query shape.** The verb by lemma (its perfective partner too), `se` or `si` where it has one, the preposition, up to
  two adjectives or pronouns (`[tag="[AP].*"]{0,2}`), then the noun by lemma, tagged as a noun, in any case. A frequency
  list by verb, noun and full tag gave the noun's case from the tag's fifth position, so task 2 cost no query of its
  own. "Hits" below are hits in the governed case unless said otherwise.
- **Noun frequency.** One more query counted every noun of the list (4,608,618 occurrences in all), so that a zero can
  be weighed: no hit on a noun with 10,000 occurrences says more than no hit on one with 100. `miliarda` and `milion`
  are tagged as numerals in SYN2020 and count 0; `kibic` does not occur.
- **Grades,** as in the earlier note: **wrong** Czech, **absurd**, or **unusual** (correct and imaginable; no action
  needed).
- **Task 2.** A second case counts at 5 hits and a 10% share of the verb's hits: the rule the repo uses for a
  preposition's form (README, *Adjectives with nouns*), used here for a case. Before a second case is reported, a page
  of 8 concordance lines was read (10 pages in all), and 1 or 2 lines are quoted. VALLEX 4.5 was read for `pomáhat`,
  `obdivovat`, `jezdit` and `divit se`.
- **Budget.** 42 HTTP requests to KonText of the 120 allowed: 15 query submissions, 17 frequency lists (one of them the
  first page of a list, fetched again whole; one a count by word form) and 10 concordance pages, one at a time and at
  least 6 seconds apart. No block and no error. Four VALLEX pages were read; a fifth (`jet`) does not exist.

## 3. Task 1: verb by verb

The categories are those of `lists/cs/sentence-nouns.json` on 2026-12-19 (25 categories; 41 nouns have none). A noun in
two categories counts in both.

### `bydlet v`, `pracovat v`: `building`, `area`

| Category (nouns) | `bydlet v`: nouns with a hit, hits | `pracovat v`: nouns with a hit, hits |
| ---------------- | ---------------------------------- | ------------------------------------ |
| `building` (42)  | 17, 725                            | 32, 431                              |
| `area` (17)      | 9, 138                             | 11, 118                              |

`bydlet v` with a building: `dům` 350, `byt` 201, `hotel` 99, `pokoj` 40, `místnost` 8, `kostel` 6, `chata` 4, and 10
nouns with 1 to 3 hits (`garáž`, `objekt`, `hala`, `hospoda`, `huť`, `hájovna`, `jídelna`, `knihovna`, `nemocnice`,
`obchod`). The buildings it never reaches, beside `pracovat v`:

| Noun         | Occurrences | `bydlet v` | `pracovat v` |
| ------------ | ----------- | ---------- | ------------ |
| `divadlo`    | 17,400      | 0          | 15           |
| `klub`       | 17,065      | 0          | 12           |
| `kuchyně`    | 15,631      | 0          | 28           |
| `banka`      | 13,473      | 0          | 45           |
| `kancelář`   | 13,359      | 0          | 89           |
| `koupelna`   | 6,584       | 0          | 1            |
| `bar`        | 5,905       | 0          | 11           |
| `kino`       | 5,889       | 0          | 2            |
| `kavárna`    | 5,276       | 0          | 17           |
| `chrám`      | 4,860       | 0          | 2            |
| `opera`      | 4,581       | 0          | 2            |
| `elektrárna` | 3,971       | 0          | 2            |
| `obývák`     | 2,126       | 0          | 1            |
| `kabinet`    | 1,949       | 0          | 1            |

and 11 rarer ones (`lokál`, `hvězdárna`, `chlév`, `drogerie`, `hangár`, `antikvariát`, `posluchárna`, `panoptikum`,
`menza`, `galanterie`, `kiosk`).

- **`bydlet v` + `building`: absurd** for most (`Bydlím v elektrárně`, `v bance`, `v kině`, `v baru`), unusual for a few
  (`Bydlím v kuchyni`, `v kanceláři` are said of someone who never leaves). The earlier note found it "odd with `kino`,
  `banka`, `koupelna`"; the counts make it most of the category. High: the zeros are on frequent nouns, and the verb
  beside it reaches them. Options: accept; or a category for dwellings (`dům`, `byt`, `hotel`, `pokoj`, `chata`,
  `hájovna`) named by `bydlet v` alone, which is a change to #30's list. Dropping `building` from `bydlet v` costs no
  noun its locative (`pracovat v` stays), but it costs `Bydlím v domě`.
- **`bydlet v` + `area`: unusual.** No hit on `kraj` (23,062), `park` (10,857), `kout` (4,433), `poušť` (2,259),
  `pohoří` (990), `ohrada` (653), `podchod` (439), `hvozd` (206); `Evropa` has 1 of 24,398. `Bydlím v parku` and
  `v podchodu` are said of the homeless. No action.
- **`pracovat v`: holds.** Among frequent nouns only `chata` (3,634), `jeskyně` (4,135) and `džungle` (1,152) have no
  hit.

### `pracovat na`: `site`, `work`

- **`site`: unusual for a third of it.** 20 of the 35 nouns have a hit (111 hits): `místo` 35, `pošta` 16, `ambasáda`
  14, `fakulta` 8, `cesta` 6, `hrad` 6, `letiště` 5, `nádraží` 5, then 12 with 1 or 2. None on `břeh` (6,951), `planeta`
  (5,677), `kolej` (4,002), `chata` (3,634), `křižovatka` (3,017), `kontinent` (2,382), `poušť` (2,259), `pohotovost`
  (1,304), `nástupiště` (1,236), `pól` (1,068), `huť` (823), `pahorek` (624), `hvězdárna` (473), `korzo`, `lektorát`.
  `docs/sentence-categories.md` defines `site` by `Pracuji na …`: the places where people have jobs pass, open land
  (`Pracuji na planetě`, `na pahorku`, `na břehu`) does not. `pohotovost` is a surprise: `pracovat na pohotovosti` is
  everyday Czech. Medium. No action.
- **`work`: holds for what is made; absurd for `pochvala`.** Of 13 nouns counted: `kniha` 40, `film` 21, `opera` 4,
  `otázka` 2, `časopis`, `hit` and `nápis` 1. None on `noviny` (9,573; one works `v novinách`, 14 hits), `literatura`
  (8,895), `kritika` (5,900), `legenda` (3,912), `pohlednice` (953), `pochvala` (856). `Pracuji na pochvale` is absurd,
  `na literatuře` and `na legendě` unusual. Medium.

### `trvat na`: any noun

Counted over all 642 nouns: 74 hits, 61 in the locative (11 are the subject after `trval na svém`, see section 4).

| Category (nouns)                                           | Nouns with a hit | Hits   | The nouns                                                             |
| ---------------------------------------------------------- | ---------------- | ------ | --------------------------------------------------------------------- |
| `idea` (16)                                                | 6                | 17     | `právo` 9, `odpověď`, `pozice`, `pravidlo` 2, `autonomie`, `pohled` 1 |
| `event` (23)                                               | 4                | 9      | `cesta`, `oslava` 3, `aktivita` 2, `pochod` 1                         |
| `field` (27)                                               | 1                | 9      | `právo` 9                                                             |
| no category (41)                                           | 4                | 9      | `kvalita` 4, `odjezd` 3, `péče`, `pravda` 1                           |
| `site` (35)                                                | 3                | 8      | `cesta`, `místo` 3, `fakulta` 2                                       |
| `building` (42)                                            | 4                | 4      | `banka`, `dům`, `nemocnice`, `obchod` 1                               |
| `group` (15)                                               | 3                | 4      | `fakulta` 2, `banka`, `nemocnice` 1                                   |
| `term` (29)                                                | 3                | 4      | `pojem` 2, `forma`, `konstrukce` 1                                    |
| `work` (37)                                                | 2                | 4      | `odpověď`, `otázka` 2                                                 |
| `thing` (100)                                              | 3                | 3      | `konstrukce`, `koruna`, `nůž` 1                                       |
| `time` (20)                                                | 3                | 3      | `den`, `doba`, `měsíc` 1                                              |
| `person` (100)                                             | 2                | 2      | `člověk`, `místopředseda` 1                                           |
| `measure` (14)                                             | 2                | 2      | `koruna`, `peníze` 1                                                  |
| `food` (46), `area` (17), `trouble` (16), `phenomenon` (8) | 1 each           | 1 each | `jídlo`, `kout`, `pochyba`, `měsíc`                                   |

None on `animal` (40), `plant` (16), `body-part` (12), `substance` (29), `vehicle` (11), `clothing` (7), `drink` (5),
`water` (3) or `language` (5): 126 nouns.

- **Absurd** for `body-part`, `plant`, `substance`, `water` and most of `animal` and `phenomenon` (`Trvám na nosu`,
  `na oměji`, `na mráčku`, `na hlemýždi`); **unusual** for `food`, `drink`, `clothing`, `vehicle`, `thing`, where it
  means "insist on having" (`Trvám na pivu`). High for the spread: every noun was counted, and the verb is not rare.
- Option: categories `idea`, `event`, `work`, `time` and `measure`, with `person` and `group` if `Trvám na advokátovi`
  is wanted; that keeps 39 of the 61 hits. The 41 nouns with no category lose the verb (`Trvám na kvalitě`, 4 hits) and
  keep `mluvit o`, `vědět o`, `slyšet o` and `číst o`, so no noun loses its last locative verb.

### The other verbs that fit any noun

Counted over 93 nouns: 40 of the 41 nouns with no category (all but `pravda`), the 16 of `trouble`, and 37 rarer nouns
of `measure`, `term`, `time`, `phenomenon` and `substance` (`litr`, `genitiv`, `pondělí`, `mlha`, `penicilin`). Each
cell: nouns with a hit, then hits.

| Verb           | No category (40) | `trouble` (16) | The 37 others |
| -------------- | ---------------- | -------------- | ------------- |
| `bát se`       | 16, 19           | 9, 34          | 0, 0          |
| `všimnout si`  | 6, 15            | 9, 26          | 1, 2          |
| `smát se`      | 5, 9             | 2, 2           | 2, 2          |
| `mít`          | 35, 5,674        | 15, 6,245      | 17, 612       |
| `hledat`       | 15, 252          | 5, 23          | 1, 1          |
| `potřebovat`   | 22, 1,110        | 4, 9           | 4, 4          |
| `znát`         | 15, 64           | 9, 37          | 2, 4          |
| `milovat`      | 10, 26           | 4, 4           | 2, 2          |
| `žít bez`      | 2, 2             | 3, 5           | 0, 0          |
| `myslet na`    | 12, 30           | 5, 18          | 5, 9          |
| `zajímat se o` | 6, 17            | 1, 16          | 1, 1          |
| `mluvit o`     | 24, 66           | 10, 71         | 2, 3          |
| `vědět o`      | 18, 29           | 8, 24          | 1, 1          |
| `slyšet o`     | 2, 2             | 2, 2           | 1, 1          |
| `číst o`       | 0, 0             | 2, 2           | 0, 0          |

- **`potřebovat`: absurd with most of `trouble` and with the mishaps.** Its hits are on what one lacks: `pomoc` 818,
  `péče` 147, `klid` 94, `hlas` 12. Of `trouble` only `oheň` 4, `chlad` 2, `problém` 2 and `potíž` 1 (`Potřebuji oheň`
  reads well). No hit on `chyba` (14,038), `chuť` (13,926), `nebezpečí` (6,634), `hluk` (3,777), nor on `hlad`,
  `panika`, `kašel`, `hanba`, `nepořádek`, `pochyba`, `halucinace`, `manipulace`, `hazard`, `havárie`, `nedorozumění`,
  `pohroma`, `omyl`, `náhoda`. High.
- **`milovat`: absurd with `trouble`** (`Miluji kašel`, `Miluji dluh`). Its hits: `humor` 11, `chuť` 3, `hlas` 3, `klid`
  2, `chyba` 2; of `trouble` only `hlad`, `chlad`, `nebezpečí`, `oheň` with 1 each. None on `problém` (54,838), `konec`
  (45,557), `pomoc` (20,857), `zdraví` (10,119), `potíž` (8,148), `hluk`, `panika`, `kašel`, `hanba`, `dluh`. High.
- **`hledat`: absurd with part of `trouble`** (`Hledám kašel`, `Hledám hanbu`), fine with the rest (`Hledám chybu` 43,
  `problém` 17). None on `zdraví`, `hlad`, `dluh`, `hluk`, `chlad`, `pochyba`, `panika`, `kašel`, `hanba`, `nepořádek`,
  `omyl`, `náhoda`. Medium.
- **`znát`: unusual** with some (`Znám pomoc`: no hit of 20,857; none on `zdraví`, `naděje`, `komunikace`, `dluh`).
- **`bát se`, `všimnout si`, `smát se`: unusual** with the 37 others (`Bojím se litru`, `Směji se hektaru`; but
  `Bojím se pondělí` reads well). They take `trouble` readily (`bát se ohně` 11, `hluku` 6). Low: most of the 37 are
  rare; only `podíl`, `nebe`, `pondělí`, `čtvrtek` and `litr` pass 4,000 occurrences.
- **Hold:** `mít` (no hit only on `manipulace`, 2,197, and rare nouns), `myslet na`, `zajímat se o`, `mluvit o`,
  `vědět o`, `slyšet o`, `číst o`, `žít bez`: anything can be thought, talked or known about, or lacked.
- **`plakat kvůli`: holds.** No hit on the 93 nouns, because the verb is rare: an open query (any noun) finds 29 hits in
  all of SYN2020, on people, things and events alike (`smrt`, `táta`, `hádka`, `inflace`, `váza`, `motorka`, `dějepis`).

There is no clean fix for the first three. Categories would take away the nouns with no category, which are their best
partners (`Potřebuji pomoc`, `péči`, `klid`; `Miluji humor`; `Hledám pomoc`, `chybu`), while `mít` keeps the accusative
open for every noun either way.

### The verbs of people: `group`, animals, works

| Noun           | Occurrences | `ptát se` | `věřit` | `děkovat` | `telefonovat` | `pomáhat` | `mluvit s` | `rozumět` |
| -------------- | ----------- | --------- | ------- | --------- | ------------- | --------- | ---------- | --------- |
| `policie`      | 19,479      | 1         | 3       | 2         | 2             | 26        | 17         | 0         |
| `organizace`   | 18,436      | 1         | 0       | 3         | 0             | 20        | 0          | 1         |
| `nemocnice`    | 17,908      | 0         | 0       | 0         | 0             | 4         | 0          | 0         |
| `klub`         | 17,065      | 0         | 0       | 3         | 0             | 11        | 0          | 0         |
| `banka`        | 13,473      | 1         | 4       | 0         | 0             | 7         | 1          | 0         |
| `domácnost`    | 7,147       | 0         | 0       | 0         | 0             | 1         | 0          | 0         |
| `fakulta`      | 7,108       | 0         | 0       | 0         | 0             | 0         | 0          | 0         |
| `pošta`        | 3,919       | 0         | 0       | 0         | 0             | 1         | 0          | 0         |
| `mládež`       | 3,861       | 0         | 0       | 0         | 0             | 2         | 0          | 0         |
| `gymnázium`    | 3,224       | 0         | 0       | 0         | 0             | 0         | 0          | 0         |
| `pravice`      | 1,629       | 0         | 0       | 0         | 0             | 0         | 0          | 0         |
| `pohotovost`   | 1,304       | 0         | 0       | 0         | 0             | 0         | 1          | 0         |
| `ambasáda`     | 782         | 0         | 0       | 0         | 0             | 0         | 0          | 0         |
| `mafie`        | 618         | 0         | 0       | 0         | 0             | 0         | 0          | 0         |
| for comparison |             |           |         |           |               |           |            |           |
| `dítě`         | 115,929     | 35        | 3       | 7         | 0             | 268       | 59         | 6         |
| `kamarád`      | 12,356      | 11        | 0       | 1         | 4             | 13        | 11         | 0         |
| `babička`      | 8,894       | 14        | 0       | 3         | 4             | 14        | 12         | 1         |

- **`pomáhat` + `group`: holds.** The other five: **unusual** with most of `group` (`Děkuji gymnáziu`,
  `Ptám se mládeže`), **absurd** with `pravice` (`Telefonuji pravici`: the political right, or the right hand). Medium.
  No action: `group` needs these verbs for `policie` and `banka`. The earlier note graded them the same.
- **Animals.** `pomáhat` holds (`pes` 7, `kočka` 4, `mládě` 4, `kočička` 3, `brouk` 2, `mravenec`, `pejsek` 1).
  `rozumět` has `pes` 2 and `kočka` 1, nothing on `myš` (3,697), `kráva` (3,044), `brouk`, `mravenec`, `motýl`, `ovce`,
  `kuře`, `osel`: unusual (`Rozumím mravenci`), as the earlier note said.
- **`rozumět` with works and terms:** `fotografie` 1, `kořen` 1; nothing on `časopis` (10,092), `píseň` (9,596),
  `nápis`, `hit`, `pohlednice`, `pochvala`, `hláska`, `citoslovce`, `femininum`. Unusual (`Rozumím pohlednici`).
- **`souhlasit s`** has 1 hit on the 66 nouns (`čert`), none on `dítě`: with people, the corpus uses pronouns and names.
  Holds by judgement; the earlier note counted 18 hits on `idea`. **`vrátit se od`**: 2 hits (`babička`); holds by
  judgement. The odd persons (`dóže`, `místodržitel`, `harlekýn`, `nestvůra`) are too rare to tell.

### `bojovat proti`, `zvítězit nad`: `animal`

`bojovat proti` has 5 hits on the 66 nouns (`banka`, `čert`, `obr`, `brouk`, `mafie`), `zvítězit nad` 1 (`hvězda`).
Nothing on `pes` (17,014), `kočka` (5,637), `myš`, nor on `dítě` or `babička`. Too thin to judge by.

- **Absurd** with the pets and the young: `koťátko`, `kotě`, `kočička`, `pejsek`, `medvídek`, `mládě`, `hříbě`, `kuře`
  (`Bojuji proti koťátku`, `Zvítězím nad hříbětem`); fine with `medvěd`, `býk`, `pes`; with pests (`myš`, `brouk`)
  `bojovat proti` is pest control. Medium; judgement.
- Option: drop `animal` from both. Animals keep `stát před` in the instrumental and `pomáhat` and `jít k` in the dative.

### `vidět`, `dívat se na`

Hits of `vidět` and `uvidět` in any case, less the citations `viz`; hits of `dívat se na` and `podívat se na` in the
accusative.

| Noun         | Category         | Occurrences | `vidět`          | `dívat se na` |
| ------------ | ---------------- | ----------- | ---------------- | ------------- |
| `film`       | `work`           | 25,838      | 136              | 232           |
| `obraz`      | `work`, `thing`  | 22,522      | 120              | 65            |
| `otázka`     | `work`           | 41,339      | 7                | 21            |
| `pohádka`    | `work`           | 4,926       | 3                | 20            |
| `píseň`      | `work`           | 9,596       | 0 (and 20 `viz`) | 0             |
| `písnička`   | `work`           | 4,394       | 1                | 0             |
| `báseň`      | `work`           | 4,747       | 2                | 0             |
| `hit`        | `work`           | 2,562       | 0                | 1             |
| `heslo`      | `work`           | 4,472       | 0 (and 19 `viz`) | 2             |
| `hádanka`    | `work`           | 775         | 0                | 0             |
| `pochvala`   | `work`           | 856         | 0                | 0             |
| `koncert`    | `event`          | 9,811       | 6                | 6             |
| `hokej`      | `event`, `field` | 3,208       | 1                | 11            |
| `konference` | `event`          | 6,955       | 1                | 0             |
| `narozeniny` | `event`          | 4,339       | 0                | 0             |
| `organizace` | `group`          | 18,436      | 3                | 0             |
| `domácnost`  | `group`          | 7,147       | 0                | 0             |
| `fakulta`    | `group`, `site`  | 7,108       | 0                | 0             |
| `hmota`      | `substance`      | 7,492       | 5                | 1             |
| `krytina`    | `substance`      | 1,874       | 0                | 0             |

- **`work`: absurd for what is only heard or said:** `píseň`, `písnička`, `hit`, `óda`, `hádanka`, `pochvala`
  (`Dívám se na píseň`). High for `píseň`, medium for the rest. Dropping `work` from the two verbs would lose `film`,
  their best partner. The fix is the category for what is heard that `poslouchat` would need (#32, "Verbs that might be
  added"): with the songs there instead of in `work`, neither verb reaches them. `rozumět`, which names `work`, would
  then need that category too.
- **`event`: unusual,** absurd for `narozeniny` (`Dívám se na narozeniny`); shows and matches hold (`koncert`,
  `mistrovství`, `hokej`). 36 of the 38 hits of `dívat se na` on `hodina` are `hodiny`, the clock, which reads fine.
- **`group`, `substance`: unusual** (`Dívám se na domácnost`; `Vidím penicilin`, as the earlier note said). The
  chemicals (`nikotin`, `penicilin`, `pesticid`, `halogen`, `lůj`, `gyps`) are too rare to tell.

### `navštěvovat`

Hits: `místo` 113, `centrum` 35, `park` 21, `gymnázium` 18, `hrad` 15, `ostrov` 13, `jeskyně` 8, `důl` 7, `kraj` 6,
`hora` 5, then 1 to 4 for `domácnost`, `planeta`, `pohotovost`, `les`, `kontinent`, `kout`, `místnost`, `pokoj`,
`fakulta`, `hvězdárna`, `kuchyně` and others. No hit on `cesta` (68,791; the 4 hits are the instrumental
`navštívit cestou`), `koupelna` (6,584), `chata` (3,634), `garáž` (3,193), `křižovatka` (3,017), `jeviště` (2,724),
`kabinet` (1,949), `pravice` (1,629), `nástupiště` (1,236), `ohrada`, `mafie`, `chlév`, `podchod`, `hangár`,
`posluchárna`, `menza`; `Evropa` has 1 of 24,398.

- **Absurd** with places one passes (`Navštěvuji cestu`, `křižovatku`, `nástupiště`, `podchod`) and with `pravice`;
  **unusual** with rooms (`Navštěvuji koupelnu`, `garáž`, `kabinet`) and `mafie`. High for `cesta` and `koupelna`,
  medium for the rest. No clean cut: `site` also holds `hrad`, `ostrov`, `hora`, and the rooms sit in `building` with
  `kostel` and `divadlo`.

### `jít přes`

`jít` and `chodit` with `přes`: 33 hits on 58 nouns (`parkoviště` 7, `náměstí`, `hora`, `park` 3, `cesta`, `les`,
`kolej` 2, `kraj`, `křižovatka`, `louka`, `hrad`, `potok` 1). `přejít` and `projít` do better: `náměstí` 12,
`křižovatka` 9, `cesta` 7, `parkoviště` 4, and the rooms the draft leaves out, `pokoj` 20 and `místnost` 20. No hit on
the institutions of `site` (`pošta`, `fakulta`, `policie`, `ambasáda`, `gymnázium`, `pohotovost`, `fara`, `huť`,
`hvězdárna`, `chata`), on `Evropa` (24,398), `planeta`, `kontinent`, `pól`, `ostrov`, `břeh`, `centrum`, `místo`
(97,018), `kout`, `doupě`, `důl`, `jeskyně`, `pohoří`.

- **Unusual** (`Jdu přes poštu`, `Jdu přes Evropu`), absurd at the edge (`Jdu přes planetu`). Medium. No action: the
  earlier note said the same.

### `jít k`, `přijít k`, `stát před`, `ležet pod`, `bydlet u`, `hýbat`, `pohybovat`

| Noun                                   | Category | Occurrences    | `jít k`, `přijít k` | `stát před` | `ležet pod` |
| -------------------------------------- | -------- | -------------- | ------------------- | ----------- | ----------- |
| `okno`                                 | `thing`  | 30,093         | 104                 | 7           | 2           |
| `klíč`                                 | `thing`  | 7,552          | 3                   | 0           | 0           |
| `lžíce`                                | `thing`  | 7,634          | 0                   | 0           | 0           |
| `mobil`                                | `thing`  | 7,296          | 0                   | 0           | 0           |
| `cigareta`                             | `thing`  | 6,544          | 0                   | 0           | 0           |
| `mýdlo`, `kartáček`, `náušnice`, `nit` | `thing`  | 558 to 1,550   | 0                   | 0           | 0           |
| `fialka`, `poupě`, `mák`, `hříbek`     | `plant`  | 150 to 1,077   | 0                   | 0           | 0           |
| `bříza`, `borovice`, `jedle`           | `plant`  | 476 to 1,231   | not counted         | not counted | 0           |
| `Evropa`                               | `area`   | 24,398         | 0                   | 0           | not counted |
| `kraj`                                 | `area`   | 23,062         | 0                   | 0           | not counted |
| `planeta`, `kontinent`, `pól`          | `site`   | 1,068 to 5,677 | 1                   | 0           | not counted |

- **`thing` with `jít k`, `stát před`, `ležet pod`: absurd for small things** (`Jdu k náušnici`, `Stojím před lžící`,
  `Ležím pod nití`). Medium: the zeros on `lžíce`, `mobil` and `cigareta` stand beside 104 hits on `okno`, but
  `stát před` and `ležet pod` are rare in their literal sense (`ležet pod` has 13 hits on 73 nouns). No fix in the
  category list; dropping `thing` would lose `Jdu k oknu`.
- **`plant` with `ležet pod` and `stát před`: absurd for small plants** (`Ležím pod fialkou`), fine for trees; the
  corpus has no hit for either, so this is judgement. The two are the only instrumental verbs that name `plant`, so
  dropping it would leave plants none.
- **`area` and `site` with `jít k`, `stát před`, `bydlet u`: absurd for `Evropa`, `kontinent`, `planeta`, `pól`**
  (`Stojím před kontinentem`), as the earlier note said. `bydlet u` has 6 hits in all (`moře` 4, `les` 2).
- `stát před` is mostly figurative in SYN2020: `otázka` 29 and `problém` 27 (`stát před problémem`) against `okno` 7.
  Neither `work` nor `trouble` is named for it; `trouble` would read well only in part (`před nebezpečím`, not
  `před kašlem`).
- **`hýbat`, `pohybovat`: unusual** with fixed things and big vehicles (`Hýbu pomníkem`, `Hýbu metrem`), as the earlier
  note said. 29 hits in all (with `hnout`, `pohnout`): `jazyk` 11, `krk` 5, `okno` 3, `auto` 3, `loď` 2, `nos` 2,
  `automobil`, `kartáček`, `dveře` 1; none on `podlaha` (12,336), `kniha` (39,129), `pomník`, `hydrant`, `autobus`,
  `metro`, `letadlo`, `čelo`, `břicho`. Low: thin.

### `účastnit se`, `jít z`, `vrátit se z`: `event`

The 20 nouns of `event` the earlier note did not count, then its three:

| Noun                        | Occurrences | `účastnit se` | `vrátit se z`     | `jít z`, `přijít z`, `odejít z`, `odcházet z` |
| --------------------------- | ----------- | ------------- | ----------------- | --------------------------------------------- |
| `práce`                     | 84,959      | 37            | 153               | 188                                           |
| `cesta`                     | 68,791      | 9             | 96                | 35                                            |
| `hodina`                    | 58,763      | 3             | 0                 | 3                                             |
| `hra`                       | 30,760      | 38            | 1                 | 4                                             |
| `aktivita`                  | 14,735      | 33            | 0                 | 0                                             |
| `návštěva`                  | 13,434      | 3             | 26                | 8                                             |
| `koncert`                   | 9,811       | 8             | 6                 | 6                                             |
| `oběd`                      | 6,444       | 4             | 14                | 2                                             |
| `fotbal`                    | 6,358       | 0             | 1                 | 1                                             |
| `cvičení`                   | 5,551       | 11            | 4                 | 1                                             |
| `běh`                       | 4,906       | 13            | 3                 | 0                                             |
| `mistrovství`               | 4,614       | 26 (and 12)   | 2                 | 0                                             |
| `narozeniny`                | 4,339       | 0             | 0                 | 1                                             |
| `hokej`                     | 3,208       | 0             | 0                 | 1                                             |
| `prezentace`                | 3,012       | 7             | 0                 | 0                                             |
| `pochod`                    | 2,666       | 19            | 3                 | 0                                             |
| `pouť`                      | 2,130       | 4             | 3                 | 0                                             |
| `golf`                      | 1,275       | 0             | 1                 | 0                                             |
| `obhajoba`                  | 1,261       | 0             | 0                 | 1                                             |
| `habilitace`                | 32          | 0             | 0                 | 0                                             |
| `konference` (earlier note) | 6,955       | 69            | 10 (both columns) |                                               |
| `oslava` (earlier note)     | 6,669       | 62            | 7 (both columns)  |                                               |
| `mše` (earlier note)        | 2,028       | 27            | 5 (both columns)  |                                               |

The 12 more for `mistrovství` are tagged as dative (section 4).

- **Holds for most.** Unusual: `Vracím se z aktivity` (0 of 14,735), `Účastním se fotbalu`, `hokeje`, `golfu` (the
  sports are played, not attended), `Účastním se narozenin` (and no return either, though `Vracím se z narozenin` is
  good spoken Czech), `Vracím se z prezentace`. Medium. These are questions for the noun list (#30), not the verbs.
- **The places after `z`:** the draft names `building`, `area` and `site`; rooms do well (`koupelna`: 21 with
  `vrátit se`, 8 with the others; `jeviště` 15; `obývák` 4). No hit on `parkoviště`, `křižovatka`, `kontinent`,
  `podchod`: unusual. No action.

### The verbs that might be added

| Verb, case, proposed categories      | Hits                                                                                   | No hit (occurrences)                                                            | Grade                                             |
| ------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------- |
| `jet` (`jezdit` too), ins, `vehicle` | `auto` 341, `autobus` 145, `metro` 53, `loď` 21, `automobil` 6, `lokomotiva` 1         | `kolo` (24,112), `letadlo` (8,365), `bagr` (442), `prám` (84), `kutr` (30)      | wrong with `kolo`; unusual with `letadlo`         |
| `počítat s`, ins, any                | 39 on 69 nouns: `pomoc` 17, `konec` 6, `problém` 6, `dítě` 3, `odjezd` 2, `chyba` 2    | `advokát` (3,042), `pondělí` (5,605), `auto`, `pes`, `babička`, `pivo`, `nos`   | holds by judgement; unusual with body parts; thin |
| `zabývat se`, ins, any               | 109: `problém` 85, `pomoc` 7, `dítě` 5, `chyba` 5, `zdraví` 4                          | `pes`, `babička`, `pivo`, `nos`, `čepice`, `polévka`, `pondělí`, `konec`        | unusual with things                               |
| `divit se`, dat, any                 | 4 dative on 103 nouns: `nesmysl`, `mlha`, `hlas`, `div`                                | almost all                                                                      | holds; the verb mostly takes `že`                 |
| `obdivovat se`, dat, any             | none with `se`; `obdivovat` 25 accusative (`fantazie`, `dítě`, `dům`, `kvalita`)       | all                                                                             | fails the one-case rule (section 4)               |
| `jíst` (`sníst` too), acc, `food`    | `jídlo` 156, `chléb` 60, `potravina` 50, `oběd` 19, `kuře` 14, `cukr` 11, `máslo` 5    | `náplň` (2,456), `pasta` (1,431), `mák` (1,077), `křen` (301), `kvasnice` (108) | unusual with ingredients (`Jím mouku`: 2 hits)    |
| `pít` (`vypít` too), acc, `drink`    | `káva` 278, `čaj` 244, `pivo` 199, `mléko` 82, `grog` 2                                | none                                                                            | holds                                             |
| `studovat`, acc, `field`, `language` | `právo` 86, `obor` 80, `literatura` 30, `jazyk` 24, `angličtina` 13, `hudba` 13        | `fotbal` (6,358), `hokej` (3,208), `golf` (1,275), `komunismus` (1,967)         | unusual with the sports                           |
| `poslouchat`, acc, what is heard     | `hudba` 277, `hlas` 103, `písnička` 39, `píseň` 19, `pohádka` 9, `hluk` 6, `koncert` 5 | `halas`, `chichot` (both rare)                                                  | holds; fits the heard works and people too        |

- **`jet` + `kolo`: wrong.** `Jedu kolem` reads as "I drive past"; a bike is `jet na kole`, and `kolo` after `jet` is
  never instrumental in these counts (5 accusatives, `jet kolo`, a lap). `Jedu letadlem` is unusual: one flies
  (`letět`). Medium to high.
- **`počítat s`**: the issue's own examples (`Počítám s advokátem`, `s pondělím`) are good Czech but have no hit; the
  verb is rare with a noun. Unusual with body parts and the sky (`Počítám s nosem`, `s duhou`). Low.
- **`poslouchat`** also takes people (`poslouchat babičku`, to obey: 2 hits) and the works that are heard (`píseň`,
  `pohádka`, `opera`, `koncert`): the category it needs would serve the songs of `vidět` too (above).

### Not checked

To save requests, pairs that read well were left alone: `být` (after `to`), `jít do` with `building` and `area`,
`vrátit se od` with `water`, the verbs of people with `person`, `hýbat` with `body-part`, `bydlet u` with `person` and
`building`.

## 4. Task 2: one case per verb

The header of `governing-verbs.cs.ts`: "A verb is here only if, with its preposition, it takes one case and no other:
the sentence alone must say which case to use." The case of the noun was read from every hit of section 3, and a second
case counts at 5 hits and a 10% share. Each verb is counted with its partners (the perfective, the iterative); where a
single lemma differs, the text says so.

| Verb (lemmas counted)                                               | Case | Hits   | Other cases                               | Second case at 5 and 10%?                   |
| ------------------------------------------------------------------- | ---- | ------ | ----------------------------------------- | ------------------------------------------- |
| **With a preposition**                                              |      |        |                                           |                                             |
| `jít z` (`jít`, `přijít`, `odejít`, `odcházet`)                     | gen  | 283    | none                                      | no                                          |
| `vrátit se z` (`vrátit`, `vracet`)                                  | gen  | 338    | none                                      | no                                          |
| `vrátit se od`                                                      | gen  | 2      | none                                      | too few hits                                |
| `žít bez`                                                           | gen  | 7      | none                                      | too few hits                                |
| `bydlet u`                                                          | gen  | 6      | none                                      | too few hits                                |
| `bojovat proti`                                                     | dat  | 5      | none                                      | too few hits                                |
| `plakat kvůli` (any noun)                                           | dat  | 29     | acc 1                                     | no                                          |
| `jít k`, `přijít k` (`chodit`, `přicházet`)                         | dat  | 240    | none                                      | no                                          |
| `dívat se na` (`dívat`, `podívat`)                                  | acc  | 497    | loc 6 (1%)                                | no                                          |
| `myslet na` (`myslet`, `pomyslet`)                                  | acc  | 59     | loc 2 (3%)                                | no                                          |
| `zajímat se o`                                                      | acc  | 35     | loc 1                                     | no                                          |
| `jít přes` (`chodit`, `přejít`, `přecházet`, `projít`, `procházet`) | acc  | 117    | none                                      | no                                          |
| `mluvit o`                                                          | loc  | 141    | ins 1                                     | no                                          |
| `vědět o`                                                           | loc  | 54     | none                                      | no                                          |
| `slyšet o`, `číst o`                                                | loc  | 5, 2   | none                                      | too few hits                                |
| `pracovat na`                                                       | loc  | 200    | acc 5 (2.5%)                              | no                                          |
| `trvat na`                                                          | loc  | 74     | nom 11 (15%), acc 2                       | the nominative is a subject, not after `na` |
| `bydlet v`                                                          | loc  | 889    | acc 1                                     | no                                          |
| `pracovat v`                                                        | loc  | 586    | acc 3 (2: `v pátek`, `v pondělí`)         | no                                          |
| `mluvit s` (`mluvit`, `promluvit`)                                  | ins  | 111    | none                                      | no                                          |
| `souhlasit s`, `zvítězit nad`                                       | ins  | 1, 1   | none                                      | too few hits                                |
| `stát před` (`postávat`)                                            | ins  | 83     | nom 3 (4%)                                | no                                          |
| `ležet pod`                                                         | ins  | 14     | nom 1                                     | no                                          |
| `počítat s` (candidate)                                             | ins  | 39     | none                                      | no                                          |
| **Without a preposition**                                           |      |        |                                           |                                             |
| `bát se`                                                            | gen  | 59     | acc 5 (8%), ins 1                         | no                                          |
| `ptát se` (`ptát`, `zeptat`)                                        | gen  | 121    | nom 50 (41%)                              | **yes: the subject**                        |
| `všimnout si` (`všimnout`, `všímat`)                                | gen  | 47     | 1 each of nom, dat, acc, ins              | no                                          |
| `účastnit se` (`účastnit`, `zúčastnit`, `zúčastňovat`)              | gen  | 228    | dat 12 (5%; `zúčastnit` alone 11%), nom 1 | the dative is a tagger's choice             |
| `pomáhat` (`pomáhat`, `pomoci`)                                     | dat  | 507    | nom 73 (14%), acc 6, gen 3                | **yes: the subject**                        |
| `věřit` (`uvěřit`)                                                  | dat  | 18     | nom 3 (17%)                               | under 5 hits                                |
| `děkovat` (`poděkovat`)                                             | dat  | 27     | nom 1, gen 1                              | no                                          |
| `rozumět` (`porozumět`)                                             | dat  | 25     | nom 8 (32%), acc 2                        | **yes: the subject** (lines not read)       |
| `telefonovat` (`zatelefonovat`)                                     | dat  | 12     | nom 2 (17%)                               | under 5 hits                                |
| `smát se` (`vysmát`)                                                | dat  | 14     | ins 1                                     | no                                          |
| `vidět` (`uvidět`)                                                  | acc  | 513    | nom 51 (10%; `vidět` alone 11%), gen 1    | past it, but not as a subject (below)       |
| `mít`                                                               | acc  | 12,920 | nom 187 (1%), gen 167 (1%), ins 32, dat 3 | no                                          |
| `hledat`                                                            | acc  | 287    | nom 8 (3%), ins 2, gen 1                  | no                                          |
| `potřebovat`                                                        | acc  | 1,127  | ins 2, nom 1, dat 1                       | no                                          |
| `znát`                                                              | acc  | 114    | nom 5 (4%), gen 4                         | no                                          |
| `milovat`                                                           | acc  | 34     | nom 1, ins 1                              | no                                          |
| `navštěvovat` (`navštívit`)                                         | acc  | 312    | nom 8 (3%), ins 4, gen 1                  | no                                          |
| `hýbat` (`hnout`)                                                   | ins  | 10     | nom 1                                     | no                                          |
| `pohybovat` (`pohnout`)                                             | ins  | 30     | nom 10 (33%)                              | the nominative belongs to `pohybovat se`    |
| `jet` (`jezdit`; candidate)                                         | ins  | 877    | nom 275 (31%), acc 30 (3%), gen 4         | **yes: the subject**                        |
| `zabývat se` (candidate)                                            | ins  | 114    | nom 3, acc 2                              | no                                          |
| `divit se` (`podivit`; candidate)                                   | dat  | 12     | nom 5, ins 2, gen 1 (dat only 4)          | too few hits                                |
| `obdivovat` (candidate as `obdivovat se`, dat)                      | acc  | 27     | dat 1, ins 1                              | the verb takes the accusative               |
| `jíst` (`sníst`; candidate)                                         | acc  | 338    | nom 9 (3%)                                | no                                          |
| `pít` (`vypít`; candidate)                                          | acc  | 831    | nom 20 (2%), gen 2, ins 2                 | no                                          |
| `studovat` (`nastudovat`; candidate)                                | acc  | 279    | nom 3, gen 1                              | no                                          |
| `poslouchat` (candidate)                                            | acc  | 482    | nom 5, gen 1                              | no                                          |

**With a preposition, the rule holds for every verb counted.** The prepositions that take two cases (`na`, `v`, `o`,
`před`, `pod`, `nad`, `s`) stay in the verb's case. The stray hits are below the threshold and mostly the tagger's guess
between forms that are alike (`podívat se na náměstí`, `na mistrovství`). Two need a word:

- `trvat na` has 11 nominatives (15%), and all 8 lines read are one construction, the subject after `na svém`: "'Musím
  tam jet, Molly,' trval na svém pan Weasley." and "'Tak se někoho zeptej,' trvá na svém máma." The quiz puts the noun
  straight after `na`, so this never arises.
- `v` takes the accusative of time: 2 of the 3 accusatives of `pracovat v` are `v pátek` and `v pondělí`. The draft
  gives neither `bydlet v` nor `pracovat v` the category `time`; it must stay so.

**Without a preposition, the noun can be read as the subject in the third person.** This is not a case the verb governs
(VALLEX gives `pomáhat` an actor in the nominative and an addressee in the dative), but it is a second case the sentence
allows. All 8 lines read for `zeptat se`, `pomáhat` and `jet` are subjects:

- "'Ale Sadie, co to děláš?' zeptá se babička." and "'Jdete ke Kohlovi?' zeptala se kočka."
- "Ale Simone a Robertovi pomáhal Ďábel" and "proč hraběti s jeho pomstou pomáhá mluvící pes".
- "ve dvě hodiny jede autobus, který je v Darrowby v pět hodin" and "V dálce jelo auto po silnici do Westerborku".

The page draws the third person for 2 of the 6 persons (`drawPerson` in `sentence-draw.ts`) and shows no personal
pronoun, so `Zeptá se ___ ___.` takes `malá babička` as readily as `malé babičky`. The reading is common where the verb
has no object of its own or is used in dialogue (`ptát se` 41%, `rozumět` 32%, `jet` 31%, `pomáhat` 14%, under 5 hits
for `věřit` and `telefonovat`), and rare with the transitive verbs of the accusative (1 to 4%), whose subject would
leave them without an object. It does not matter where the asked form and the nominative are alike (`Vidí staré auto`).
The case and number are shown above the sentence, so the learner is told; the sentence alone does not tell. Two ways:

- accept it: the page names the case;
- or draw only the first and second person for a verb with no preposition and no subject. That is a change to
  `drawPerson`, not to the data, and the personal pronouns quiz does not need it (`Pomáhá mu` is unambiguous).

**Past the threshold, but not a second case:**

- `vidět`: of 8 nominative lines, 4 are `být vidět` with the nominative, a construction the quiz does not use ("Od
  hlavního vstupu byla vidět hora Doolagar"), 2 are the citation `viz`, lemmatised as `vidět` ("Viz povídka Isaaca
  Asimova"), and 2 are the tagger's choice between like forms. The citations are 74 of the 452 hits of `vidět`.
- `pohybovat`: the nominatives belong to `pohybovat se` ("po hlavní ulici města se pomalu pohyboval autobus"); the quiz
  verb has no `se`.
- `zúčastnit se`: the 12 datives are all `mistrovství`, whose genitive and dative are the same form ("zúčastnila
  mistrovství světa v šachu žen").

**Under the threshold, read anyway:** `mít` with the genitive is the genitive of negation and of quantity ("u toho nemám
pochyb", "má celé té fantazie dost"), which the quiz's sentence does not produce, and the tagger ("Má velké potíže").
`bát se` with the accusative is the object of a following infinitive ("bojí se problém nahlas pojmenovat", "Nebojíme se
kvalitu garantovat").

**The candidates.** `obdivovat se` with the dative fails: VALLEX 4.5 gives `obdivovat` one frame, an actor in the
nominative and an accusative object ("obdivovala svého učitele"), and its `se` forms are deagentive ("obdivují se jejich
hrdinské činy"), reflexive ("nekriticky se obdivoval") and reciprocal ("Jan a Marie se obdivují"), with no dative.
SYN2020 has `obdivovat` with the accusative 25 times and never `obdivovat se` before one of the 103 nouns. `divit se`
takes the dative or `že` in VALLEX ("divím se ti, že to nejsi schopna pochopit"); its 12 hits are too few to count.
`jet` has a second governed case in VALLEX, the accusative of `jezdit závody`, `jezdit koně`; in SYN2020 it is 3%
(`jet kolo`, a lap), under the threshold. `počítat s`, `zabývat se`, `jíst`, `pít`, `studovat` and `poslouchat` take one
case, apart from the subject reading of those without a preposition.

**Not covered:** `být` (after `to`) and `jít do`, which no query reached. Too few hits to tell (under 10):
`vrátit se od` 2, `číst o` 2, `souhlasit s` 1, `zvítězit nad` 1, `bojovat proti` 5, `slyšet o` 5, `bydlet u` 6,
`žít bez` 7. VALLEX was not read for them in this note; the earlier note read the frames of `bojovat`, `souhlasit`,
`zvítězit`, `rozumět`, `účastnit se`, `navštěvovat`, `telefonovat`, `hýbat`, `pohybovat`, `pracovat`, `bydlet`,
`pomáhat` and `ptát se`.

## 5. Limits

- The grades are my reading of Czech, not a native speaker's. Where a call rests on judgement alone, the text says so.
- SYN2020 is written Czech (fiction, newspapers, professional texts). Spoken uses (`Vracím se z narozenin`, `z hokeje`)
  are under-represented, so a zero there is weaker than its noun's frequency suggests.
- The queries catch the noun within two words after the verb or preposition. They miss freer word order
  (`Policii jsem telefonoval`) and count some hits that belong to another construction (`trvat na svém`,
  `pohybovat se`).
- The case is the tagger's. On forms that are alike in two cases (neuter nouns, `mistrovství`, `náměstí`) it is a guess,
  and the shares of section 4 carry that noise.
- Pairs were chosen, not sampled: the verdict covers what looked doubtful, and section 3 lists what was left out.
- 10 concordance pages were read; most second cases under the threshold were judged from counts alone. `rozumět` with
  the nominative (8 hits) was not read.
- `hodina` includes `hodiny`, the clock; `viz` is lemmatised as `vidět` and was taken out by its word form.

## 6. Sources

All pages were read on 2026-12-19.

**Český národní korpus, SYN2020**

- Křen, M. et al.: SYN2020: reprezentativní korpus psané češtiny. Ústav Českého národního korpusu FF UK, Praha 2020.
  Available at www.korpus.cz. About 100 million words of published Czech.
- Queried through KonText without an account: `POST https://www.korpus.cz/kontext/query_submit?format=json` (the query,
  corpus `syn2020`), then `GET https://www.korpus.cz/kontext/freqs` (frequency list by `fcrit`, with `flimit=1`,
  `freq_sort=freq`, `fpagesize=3000`; `fmaxitems` is ignored and gives 50 rows a page) and
  `GET https://www.korpus.cz/kontext/view` (concordance; filters passed as further `q` parameters, 8 lines a page).
- The queries, with `N` standing for the `|`-joined lemmas listed under each. Unless said otherwise the frequency list
  is `lemma/e 0<0 lemma/e 0>0 tag/e 0>0` (first token's lemma, last token's lemma and tag).

- **1. Verbs of people**, 830 hits.

  ```
  ( [lemma="pomáhat|pomoci|pomoct|věřit|uvěřit|děkovat|poděkovat|telefonovat|zatelefonovat|rozumět|porozumět|ptát|zeptat"]
      [lc="se|si"]?
  | [lemma="mluvit|promluvit|souhlasit|nesouhlasit"] [lc="s|se"]
  | [lemma="bojovat|zabojovat"] [lc="proti"]
  | [lemma="zvítězit|vítězit"] [lc="nad|nade"]
  | [lemma="vrátit|vracet"] [lc="se"]? [lc="od|ode"] )
  [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (66): `ambasáda`, `banka`, `domácnost`, `fakulta`, `gymnázium`, `klub`, `lektorát`, `mafie`, `mládež`,
  `nemocnice`, `organizace`, `pohotovost`, `policie`, `pošta`, `pravice`, `čert`, `ďábel`, `obr`, `nestvůra`, `dóže`,
  `místodržitel`, `oběť`, `hvězda`, `harlekýn`, `hříšník`, `babička`, `dítě`, `kamarád`, `kmotr`, `brouk`, `hlemýžď`,
  `motýl`, `mravenec`, `lichokopytník`, `hýl`, `krtek`, `myš`, `koťátko`, `kotě`, `kočička`, `pejsek`, `medvídek`,
  `mládě`, `hříbě`, `kuře`, `klokan`, `páv`, `krkavec`, `mravenečník`, `křepelka`, `ovce`, `kráva`, `osel`, `pes`,
  `kočka`, `hit`, `pohlednice`, `pochvala`, `fotografie`, `časopis`, `hláska`, `citoslovce`, `femininum`, `kořen`,
  `nápis`, `píseň`.

- **2. Verbs that fit any noun, without a preposition**, 14,606 hits.

  ```
  [lemma="bát|všimnout|všímat|smát|vysmát|vysmívat|mít|hledat|potřebovat|znát|milovat"] [lc="se|si"]?
  [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (93): `civilizace`, `část`, `čich`, `děj`, `div`, `fantazie`, `halas`, `havárie`, `hlas`, `humor`, `hygiena`,
  `hypnóza`, `chichot`, `choutka`, `chuť`, `chůze`, `chyba`, `imunita`, `individualita`, `klid`, `komunikace`, `konec`,
  `kvalita`, `legrace`, `likvidace`, `linie`, `mládí`, `mysl`, `naděje`, `náhoda`, `nedorozumění`, `nesmysl`, `obrat`,
  `odjezd`, `omyl`, `péče`, `pohroma`, `pomoc`, `praxe`, `zdraví`, `dluh`, `halucinace`, `hanba`, `hazard`, `hlad`,
  `hluk`, `chlad`, `kašel`, `manipulace`, `nebezpečí`, `nepořádek`, `oheň`, `panika`, `pochyba`, `potíž`, `problém`,
  `bit`, `haléř`, `hektar`, `hlt`, `litr`, `miliarda`, `podíl`, `dativ`, `genitiv`, `akuzativ`, `instrumentál`,
  `koncovka`, `hláska`, `citoslovce`, `plurál`, `konsonant`, `opozitum`, `kvartál`, `milénium`, `poledne`, `odpoledne`,
  `jitro`, `čtvrtek`, `pondělí`, `duha`, `mlha`, `mráček`, `mrazík`, `nebe`, `lůj`, `lýko`, `chvojí`, `pesticid`,
  `penicilin`, `halogen`, `krytina`, `gyps`.

- **3. Verbs that fit any noun, with a preposition**, 303 hits.

  ```
  ( [lemma="žít"] [lc="bez|beze"]
  | [lemma="plakat|brečet"] [lc="kvůli"]
  | [lemma="myslet|myslit|pomyslet"] [lc="na"]
  | [lemma="zajímat"] [lc="se"]? [lc="o"]
  | [lemma="mluvit|vědět|slyšet|číst"] [lc="o"] )
  [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N`: the 93 nouns of query 2.

- **4. Seeing**, 1,010 hits. A second frequency list, `lc/e 0<0 lemma/e 0>0` (the verb's word form), counted the
  citations `viz`.

  ```
  ( [lemma="vidět|uvidět"]
  | [lemma="dívat|podívat"] [lc="se"]? [lc="na"] )
  [tag="[AP].*" & lc!="se|si"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (59): `píseň`, `písnička`, `hit`, `óda`, `báseň`, `povídka`, `legenda`, `literatura`, `kritika`, `pochvala`,
  `odpověď`, `otázka`, `hádanka`, `heslo`, `pohádka`, `film`, `obraz`, `habilitace`, `obhajoba`, `narozeniny`,
  `konference`, `aktivita`, `hodina`, `práce`, `návštěva`, `oběd`, `mistrovství`, `koncert`, `hokej`, `nikotin`,
  `penicilin`, `pesticid`, `halogen`, `hmota`, `míza`, `gyps`, `krytina`, `lůj`, `domácnost`, `mládež`, `pravice`,
  `lektorát`, `pohotovost`, `organizace`, `mafie`, `nerv`, `lysina`, `oháňka`, `chvost`, `pošta`, `hřiště`, `letiště`,
  `fakulta`, `hora`, `ostrov`, `louka`, `jeviště`, `náměstí`, `nádraží`.

- **5. `trvat na`**, 74 hits. Frequency list `lemma/e 0>0 tag/e 0>0`.

  ```
  [lemma="trvat"] [lc="na"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N`: all 642 nouns of `lists/cs/sentence-nouns.json`.

- **6. Visiting and crossing**, 429 hits.

  ```
  ( [lemma="navštěvovat|navštívit"]
  | [lemma="jít|chodit|přejít|přecházet|projít|procházet"] [lc="přes"] )
  [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (58): `koupelna`, `kuchyně`, `obývák`, `místnost`, `pokoj`, `kabinet`, `posluchárna`, `garáž`, `chlév`, `hangár`,
  `jídelna`, `menza`, `pravice`, `mládež`, `mafie`, `policie`, `domácnost`, `organizace`, `pohotovost`, `lektorát`,
  `kout`, `doupě`, `ohrada`, `podchod`, `křižovatka`, `nástupiště`, `parkoviště`, `cesta`, `břeh`, `jeviště`, `pól`,
  `planeta`, `kontinent`, `místo`, `čert`, `Evropa`, `ambasáda`, `gymnázium`, `hvězdárna`, `huť`, `fara`, `pošta`,
  `fakulta`, `důl`, `jeskyně`, `pohoří`, `kraj`, `centrum`, `hrad`, `kolej`, `chata`, `ostrov`, `hora`, `les`, `park`,
  `náměstí`, `potok`, `louka`.

- **7. Living and working**, 1,758 hits. Frequency list `lemma/e 0<0 lc/e 1<0 lemma/e 0>0 tag/e 0>0`.

  ```
  [lemma="bydlet|pracovat"] [lc="v|ve|na"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (104): `ambasáda`, `antikvariát`, `banka`, `bar`, `břeh`, `byt`, `centrum`, `cesta`, `divadlo`, `doupě`,
  `drogerie`, `důl`, `dům`, `džungle`, `elektrárna`, `Evropa`, `fakulta`, `fara`, `galanterie`, `garáž`, `gymnázium`,
  `hájovna`, `hala`, `hangár`, `hora`, `hospoda`, `hotel`, `hrad`, `hřiště`, `huť`, `hvězdárna`, `hvozd`, `chata`,
  `chlév`, `chrám`, `jeskyně`, `jeviště`, `jídelna`, `kabinet`, `kancelář`, `kavárna`, `kino`, `kiosk`, `klub`,
  `knihovna`, `kolej`, `kontinent`, `korzo`, `kostel`, `koupaliště`, `koupelna`, `kout`, `kraj`, `křižovatka`,
  `kuchyně`, `lektorát`, `les`, `letiště`, `lokál`, `louka`, `menza`, `městečko`, `město`, `místnost`, `místo`,
  `nádraží`, `náměstí`, `nástupiště`, `nemocnice`, `obchod`, `objekt`, `obývák`, `ohrada`, `opera`, `ostrov`, `pahorek`,
  `panoptikum`, `park`, `parkoviště`, `planeta`, `podchod`, `pohoří`, `pohotovost`, `pokoj`, `pól`, `policie`,
  `posluchárna`, `pošta`, `poušť`, `pochvala`, `pohlednice`, `noviny`, `časopis`, `literatura`, `legenda`, `otázka`,
  `kritika`, `nápis`, `hit`, `kniha`, `film`, `pátek`, `čtvrtek`, `pondělí`.

- **8. Position with `u`, `před` and `k`**, 329 hits.

  ```
  ( [lemma="bydlet"] [lc="u"]
  | [lemma="stát|stávat|postávat"] [lc="před|přede"]
  | [lemma="jít|přijít|chodit|přicházet"] [lc="k|ke"] )
  [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (53): `Evropa`, `kontinent`, `planeta`, `pól`, `pohoří`, `kraj`, `kout`, `doupě`, `džungle`, `ohrada`, `poušť`,
  `koupelna`, `kuchyně`, `obývák`, `místnost`, `pokoj`, `posluchárna`, `kabinet`, `hangár`, `jeviště`, `nástupiště`,
  `místo`, `moře`, `jezero`, `potok`, `nádraží`, `les`, `čert`, `oběť`, `mák`, `poupě`, `fialka`, `kořen`, `hříbek`,
  `náušnice`, `nit`, `brk`, `lžíce`, `hrot`, `mýdlo`, `cigareta`, `kartáček`, `klíč`, `mobil`, `okno`, `motýl`,
  `mravenec`, `brouk`, `hlemýžď`, `lichokopytník`, `problém`, `otázka`, `nebezpečí`.

- **9. Lying under, and moving**, 54 hits. Frequency list `lemma/e 1<0 lemma/e 0>0 tag/e 0>0`.

  ```
  [lc!="se|si"]
  ( [lemma="ležet|ležívat|polehávat"] [lc="pod|pode"]
  | [lemma="hýbat|hnout|pohybovat|pohnout"] )
  [tag="[AP].*" & lc!="se|si"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (73): `auto`, `autobus`, `automobil`, `bagr`, `kolo`, `kutr`, `letadlo`, `loď`, `lokomotiva`, `metro`, `prám`,
  `podlaha`, `pomník`, `hydrant`, `okno`, `dveře`, `práh`, `lustr`, `mandl`, `otoman`, `prádelník`, `organismus`,
  `mechanismus`, `památka`, `kořist`, `břemeno`, `koberec`, `odpadek`, `nit`, `náušnice`, `laser`, `monitor`, `brk`,
  `lžíce`, `klíč`, `mobil`, `cigareta`, `kartáček`, `mýdlo`, `pohlednice`, `fotografie`, `dopis`, `noviny`, `peřinka`,
  `pohovka`, `kniha`, `fialka`, `mák`, `poupě`, `květ`, `hřib`, `hříbek`, `mucholapka`, `oměj`, `kořen`, `květina`,
  `bříza`, `borovice`, `jedle`, `liána`, `křovina`, `lysina`, `nerv`, `kůže`, `hřbet`, `chvost`, `oháňka`, `krk`, `nos`,
  `jazyk`, `čelo`, `břicho`, `pravice`.

- **10. Occasions**, 849 hits.

  ```
  ( [lemma="účastnit|zúčastnit|zúčastňovat"] [lc="se"]?
  | [lemma="vrátit|vracet|jít|přijít|odejít|odcházet"] [lc="se"]? [lc="z|ze"] )
  [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (35): `aktivita`, `běh`, `cesta`, `cvičení`, `fotbal`, `golf`, `habilitace`, `hodina`, `hokej`, `hra`, `koncert`,
  `mistrovství`, `narozeniny`, `návštěva`, `oběd`, `obhajoba`, `pochod`, `pouť`, `práce`, `prezentace`, `planeta`,
  `kontinent`, `pól`, `křižovatka`, `nástupiště`, `parkoviště`, `podchod`, `kout`, `doupě`, `ohrada`, `obývák`,
  `koupelna`, `lektorát`, `pohotovost`, `jeviště`.

- **11. Candidates in the instrumental**, 1,030 hits.

  ```
  ( [lemma="počítat|spočítat"] [lc="s|se" & tag="R.*"]
  | [lemma="zabývat"] [lc="se"]?
  | [lemma="jet|jezdit"] )
  [tag="[AP].*" & lc!="se|si"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (69): `auto`, `autobus`, `automobil`, `bagr`, `kolo`, `kutr`, `letadlo`, `loď`, `lokomotiva`, `metro`, `prám`,
  `pondělí`, `čtvrtek`, `poledne`, `odpoledne`, `jitro`, `kvartál`, `litr`, `hektar`, `haléř`, `hlt`, `bit`, `duha`,
  `mlha`, `nebe`, `mráček`, `čepice`, `kalhotky`, `minisukně`, `lžíce`, `náušnice`, `peřinka`, `pohovka`, `polévka`,
  `guláš`, `pivo`, `čaj`, `mrkev`, `babička`, `dítě`, `advokát`, `pes`, `kočka`, `motýl`, `hlemýžď`, `nos`, `krk`,
  `břicho`, `klid`, `zdraví`, `legrace`, `chichot`, `halas`, `chůze`, `odjezd`, `mládí`, `naděje`, `pomoc`, `chyba`,
  `konec`, `dativ`, `genitiv`, `koncovka`, `hlad`, `problém`, `kašel`, `lýko`, `lůj`, `pesticid`.

- **12. Candidates in the dative**, 39 hits. Frequency list `lemma/e 0<0 lc/e 1<0 lemma/e 0>0 tag/e 0>0`.

  ```
  [lemma="divit|podivit|obdivovat"] [lc="se"]? [tag="[AP].*"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N`: the 93 nouns of query 2, then `pes`, `babička`, `mrkev`, `dům`, `auto`, `čepice`, `nos`, `dítě`, `kniha`, `film`.

- **13. Candidates in the accusative**, 1,930 hits.

  ```
  [lemma="jíst|sníst|pít|vypít|studovat|nastudovat|poslouchat"]
  [tag="[AP].*" & lc!="se|si"]{0,2} [lemma="N" & tag="N.*"]
  ```

  `N` (54): `kvasnice`, `mouka`, `náplň`, `potravina`, `máslo`, `cukr`, `mák`, `křen`, `brambor`, `hrách`, `česnek`,
  `cibule`, `pasta`, `konzerva`, `chléb`, `jídlo`, `oběd`, `kuře`, `husa`, `čaj`, `grog`, `káva`, `mléko`, `pivo`,
  `golf`, `hokej`, `fotbal`, `magie`, `móda`, `poetismus`, `postmodernismus`, `dějepis`, `právo`, `hudba`, `literatura`,
  `obor`, `problematika`, `komunismus`, `chirurgie`, `čeština`, `jazyk`, `angličtina`, `hlas`, `hluk`, `halas`,
  `chichot`, `píseň`, `písnička`, `hit`, `koncert`, `opera`, `báseň`, `pohádka`, `babička`.

- **14. `plakat kvůli` with any noun**, 29 hits. Frequency list `lemma/e 0>0 tag/e 0>0`.

  ```
  [lemma="plakat|brečet|plakávat"] [lc="kvůli"] [tag="[AP].*"]{0,2} [tag="N.*"]
  ```

  No noun list: any noun.

- **15. The nouns' occurrences**, 4,608,618 hits. Frequency list `lemma/e 0<0`.

  ```
  [lemma="N" & tag="N.*"]
  ```

  `N`: all 642 nouns of `lists/cs/sentence-nouns.json`.

- The concordance pages (filters on the query named): `zeptat` and a nominative, `pomáhat` and a nominative, `jet` and a
  nominative, `vidět` and a nominative (each on its query, filters `p0<0 0<0 0 [lemma="…"]` and
  `p0>0 0>0 0 [tag="N...1.*"]`); a nominative on `trvat na`; a nominative on the query of position (it caught
  `pohybovat` and `ležet`); a dative on the query of occasions; `vidět` and `píseň`; `mít` and a genitive; `bát se` and
  an accusative.

**VALLEX 4.5 (ÚFAL MFF UK)**

- `https://ufal.mff.cuni.cz/vallex/4.5/generated/lexeme-entries/<id>.html` for `pomáhat` (`pomah2`), `obdivovat`
  (`obdiv1`), `jezdit` (`jezdi1`) and `divit se` (`divit1`): the frames and examples quoted in section 4. `jet--1`
  returned "Page not found"; `jet` was read through `jezdit`.

**Earlier work in the repo**

- `docs/research/noun-categories-review.md` (2026-12-18): the counts for `konference`, `oslava` and `mše` with the event
  verbs, the 18 hits of `souhlasit s` on `idea`, and its grades of `bydlet v`, `jít přes`, `navštěvovat`, `bydlet u`,
  `stát před`, `rozumět`, `hýbat` and the verbs of `group`. Its VALLEX pages are listed there.

**The repo**

- Issue #32: the draft table of verbs and categories, and the verbs that might be added.
- `src/quizzes/adjective-noun-declension/governing-verbs.cs.ts`: the 47 verbs and the one-case rule in its header.
- `src/quizzes/adjective-noun-declension/governing-verbs.ts` and `sentence-draw.ts` (`drawPerson`): what a verb entry
  holds and how the person is drawn.
- `lists/cs/sentence-nouns.json`: the 642 nouns and their categories.
- `docs/sentence-categories.md`: the categories and the tests that define them (`site` by `Pracuji na …`, `event` by
  `Účastním se …` and `Vracím se z …`).
- `README.md` (*Adjectives with nouns*, the page behaviour of the sentence quizzes): the rule of 5 hits and 10%, and
  that the case and number are shown above a sentence with no personal pronoun.
