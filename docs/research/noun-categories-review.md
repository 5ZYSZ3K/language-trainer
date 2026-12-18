# Noun categories: a review of the draft for #30

Research note, 2026-12-18. The owner's working tree holds an uncommitted draft that tags the 642 nouns of
`lists/cs/adjective-noun-declension.json` with 24 categories. This note asks whether those categories keep their
promise, whether the nouns sit in the right ones, and what exactly should change before the draft is committed. It
changes nothing itself: every edit below is a proposal for the owner.

There was no place for research notes in the repo, so this one starts `docs/research/`.

## Outcome

Decided with the owner on 2026-12-18, after this note was written. #30 now holds the list and the reasons; this note
stays as the record of the evidence. Where the two differ, #30 is right.

- **25 categories, not the 28 proposed here.** `trouble` and `idea` were taken. `quality` and `sound` were not: no
  governing verb names either. `abstract` was removed altogether: a bin promises nothing, so a noun that fits no
  category now has an empty `categories` (41 nouns).
- **`trouble` is narrower than in section 4.** Both `Bojuji proti …` and `Zvítězím nad …` must read well, so the six
  mistakes and mishaps (`chyba`, `omyl`, `nedorozumění`, `nesmysl`, `havárie`, `pohroma`) have no category: 16 nouns,
  not 22.
- **`idea` is cut differently.** `poetismus` and `postmodernismus` are `field` alone; `komunismus` and `nihilismus`
  are `field` and `idea`; `pojem` is a `term`. `odpověď`, `poznámka` and `harmonogram` gained `idea` beside `work`,
  so that `souhlasit s` can stop naming `work` in #32.
- **112 nouns changed in the draft, not 91.** The corrections and second senses of tables b and c were all taken,
  and so was table d.
- **With the #32 draft, 240 nouns have no instrumental verb**, not 209.

Why the proposal was cut back: abstract nouns take their adjectives as fixed collocations (`vlčí hlad`, `holá pravda`,
`svatý klid`), so no split by adjectives holds, and among the 47 governing verbs only `bojovat proti`, `zvítězit nad`,
`souhlasit s` and `rozumět` can tell these nouns apart.

What still stands: sections 2 and 3 (the method and the evidence), the corpus counts, and section 8 (the sources).
Sections 1, 4, 5 and 7 are superseded. Of the questions in section 6:

- 1, 2, 9 and 11 are settled by the list above, and 3 by table d: `dovolená` and `prázdniny` lost `event`;
- 6, 7 and 15 ended as no category (`individualita`, `část`, `pravda`, `choutka`);
- the others were left as the draft has them.

## 1. Verdict

The list holds for 21 of its 24 categories. Three do not keep the promise that #31 and #32 will rely on. `abstract` is
named by three verbs in the #32 draft (`bojovat proti`, `souhlasit s`, `zvítězit nad`) and none of them makes sense
with more than about a third of its 71 nouns; no adjective reaches half of it. `event` holds seven nouns that cannot
be attended or come back from (`pád`, `chůze`, `havárie`). `phenomenon` puts sounds, which cannot be seen, next to the
sky, which cannot be fought. The proposal is to split `abstract` into `idea`, `trouble`, `quality` and a rest that
promises nothing, to narrow `event` to occasions, and to narrow `phenomenon` to what is seen while the four sounds get
`sound`: 28 categories instead of 24. The nouns themselves are well placed: beyond the 67 that those changes move,
only 24 nouns change (4 corrections, 18 added second senses, 2 removed tags), and no place noun has the wrong
preposition. In all, 91 of the 642 nouns change.

## 2. How it was checked

- **A. The pairs.** The list holds 4,851 noun and adjective pairs with 426 adjectives (1 to 34 per noun, 7.6 on
  average). For every category: the share of its nouns that list each adjective; a clustering of its nouns by the
  adjectives they share (Jaccard distance, average linkage, the seven adjectives with 80 uses or more left out); and a
  simulation of #31, in which an adjective gets a category once a set share of the category's nouns list it. A pair
  that is in the list is strong evidence. A pair that is missing is weak evidence: the adjectives were written noun by
  noun and nobody tried to be complete.
- **B. The verbs.** Each of the 47 governing verbs was read against every category the #32 draft gives it, in three
  grades: **wrong** Czech, **absurd**, or merely **unusual** (correct and imaginable; no action needed). Where it
  mattered the verb and noun were counted together in the corpus SYN2020.
- **C. The nouns.** All 642 assignments were read for a wrong category, a missing second sense, an over-tag and for
  like nouns tagged unlike. The preposition of 97 place nouns was counted in SYN2020 (`v`/`ve` against `na` straight
  before the locative), with the rule the repo already uses for prepositions: a form is right at 5 hits and a 10%
  share.
- **D. Sources.** The handbook of the Czech language institute (IJP) for `v`/`na` and for dictionary senses (SSČ,
  SSJČ), SSJČ itself, the valency lexicon VALLEX 4.5 for the verbs, SYN2020 for counts, and Princeton WordNet's noun
  classes as prior art. Section 8 lists every page.

Limits. The Czech judgements are mine and no native speaker checked them; where a call rests on judgement alone the
table says so. Verb and noun counts in SYN2020 are small (tens of hits, often none), so they separate clear cases
only. IJP reported overload after 19 dictionary pages and was left alone, as the README asks; the other senses come
from SSJČ direct. ASSČ was not consulted. The list runs from `adjektivum` to `profesor`: a remark about nouns still to
come (question 1, the rejected category for acts) is a forecast.

## 3. Category by category

### What the pairs say about the whole list

Few adjectives are shared widely enough to name a category. If an adjective got a category once that share of the
category's nouns (and at least 3) list it:

| Share needed | Adjectives with a category | Pairs kept through categories | Pairs left to `nouns` | New pairs created |
| ------------ | -------------------------- | ----------------------------- | --------------------- | ----------------- |
| 50%          | 30 of 426                  | 907 (19%)                     | 3,944                 | 396               |
| 33%          | 51                         | 1,518 (31%)                   | 3,333                 | 1,353             |
| 25%          | 73                         | 1,899 (39%)                   | 2,952                 | 2,373             |
| 10%          | 137                        | 3,098 (64%)                   | 1,753                 | 9,236             |

So most pairs will stay named noun by noun whatever the list looks like, and a category earns its keep through the
verbs more than through the adjectives. Below 50% the new pairs turn absurd quickly. At 25%: `vařený jogurt`,
`vařený meloun`, `čerstvá konzerva` (`food`); `měkká nafta`, `měkký penicilin` (`substance`); `zbořená koupelna`,
`levný chrám` (`building`); `dlouhý akuzativ` (`term`); `napsaná fotografie`, `dlouhá mapa` (`work`); `vysoká fialka`
(`plant`); `rychlé narozeniny`, `dlouhá havárie` (`event`); `letní jaro` (`time`); `další hlad`, `další zdraví`
(`abstract`); `ranní hlas`, `ohromný chichot` (`phenomenon`). The proposal of this note barely moves these totals (at
50%: 984 pairs kept instead of 907, and 450 created instead of 396): it is about the verbs.

Nothing in the #32 draft names `time` or `measure` with a verb. `clothing`, `food`, `drink` and `substance` are named
only by `vidět` and `dívat se na`; `language`, `field` and `term` only by `rozumět`. That is fine: such a category
still does its job by keeping its nouns away from the other verbs.

### The 21 that hold

Percentages are the share of the category's nouns that list the adjective.

- **`person` (99): keep.** `mladý` and `starý` 82% each, then `slavný` 37%. The clusters are public roles (48 nouns:
  `slavný`, `známý`, `ambiciózní`), family and character (29: `hodný`, `veselý`, `milý`) and insults (8: `úplný`,
  `hotový`); only adjectives tell them apart. Every verb holds. `telefonovat` is unusual with `čert`, `obr`,
  `nestvůra`.
- **`animal` (40): keep.** `malý` 60%, then `hladový`, `velký`, `černý` 45%. Every verb holds; `rozumět` is unusual
  with `brouk`, `hlemýžď`. Three birds are also meat (table c).
- **`group` (15): keep.** `nový` 80%, `velký` and `malý` 53%. `telefonovat`, `ptát se` and `mluvit s` are unusual with
  `mládež`, `domácnost`, `pravice`. VALLEX has the dative of an institution (`telefonoval policii`), so the test in
  the doc is sound.
- **`plant` (15): keep.** `uschlý` 60%, `krásný` 40%. `ležet pod` and `stát před` are unusual with the small ones
  (`Ležím pod fialkou`). `kořen` belongs here by the doc's own rule (table b).
- **`body-part` (12): keep.** No adjective reaches half (`dlouhý` 42%). `hýbat` is unusual with `lysina`, `nerv`.
- **`thing` (95): keep.** `starý` 73%, `nový` 62%. Clusters: containers (21: `plný`, `špinavý`), long things (15:
  `ohnutý`, `vytažený`), valuables (11: `drahý`, `levný`), devices (9: `elektrický`, `pokažený`), furniture (6:
  `pohodlný`). Adjectives only, so none earns a category. `hýbat` and `ležet pod` are unusual with the fixed and the
  tiny (`Hýbu podlahou`, `Ležím pod náušnicí`). One member is not an object: `organismus` (question 4).
- **`vehicle` (11): keep.** `starý` 100%, `nový` 91%, `rychlý` 82%, `pokažený` 73%: the most uniform category. `hýbat`
  and `ležet pod` are unusual with `metro`, `letadlo`, `loď`; the candidate verb `jet` suits it.
- **`clothing` (7): keep.** Five adjectives at 50% or more.
- **`food` (41): keep.** `čerstvý` 61%, `chutný` 44%. Clusters: produce (18), staples (9), dishes (8). `vařený` and
  `čerstvý` must name nouns, not the category (see the absurd pairs above).
- **`drink` (5): keep.** `teplý` 100%; `čerstvý`, `horký`, `studený` 80%.
- **`substance` (29): keep.** No adjective reaches half (`měkký` 38%). Clusters: solids (13), chemicals (9), plant
  matter (4). A home that keeps its nouns from other promises; `vidět` is unusual with `nikotin`, `penicilin`.
- **`building` (40): keep.** `starý` 95%, `malý` 83%, `nový` 75%, `velký` 68%. In SYN2020 30 of the 40 take `na` under
  10% of the time; `hvězdárna` (72% `na`) and `huť` (38%) take both (table b) and `chata` is tagged as both already;
  `bar` and `pokoj` are in question 10; `kiosk`, `galanterie`, `panoptikum`, `hájovna` and `menza` have too few hits
  to tell. `bydlet v` is correct but odd with `kino`, `banka`, `koupelna`.
- **`area` (17): keep.** `starý` 65%, `velký` 47%. 12 of the 17 take `na` under 10% of the time. `důl` takes both
  (table b), `poušť` is tagged as both already, `ohrada` and `kraj` are in question 10, and `hvozd` has 10 hits.
  `jít přes` and `navštěvovat` are unusual with `kout`, `doupě`; `bydlet u` and `stát před` are absurd with `Evropa`.
- **`site` (32): keep.** `nový` and `velký` 59%, `starý` 56%. 28 of the 32 take `na` at 67% or more (23 at 90% or
  more). The others: `poušť` 31% (already `area` too), `pohotovost` 36% (`v pohotovosti` is the other sense, on
  standby), `hora` 45% (singular 94% `na hoře`; the plural prefers `v horách`), `lektorát` no hits. `jít přes` is
  unusual with the ten buildings and institutions (`Jdu přes poštu`); `bydlet u` and `stát před` are absurd with
  `planeta`, `kontinent`.
- **`water` (3): keep.** `mělký`, `studený` 100%. SYN2020 shows why it stands apart: `na` takes 42% (`jezero`), 47%
  (`moře`) and 18% (`potok`), so neither preposition owns them.
- **`time` (21): keep.** `poslední` 76%, `minulý` 71%, `celý` 67%, `další` and `příští` 62%. `minulý` and `příští`
  fail for `mládí` (table a) and are weak for `čas`, `doba`, `chvíle`.
- **`work` (35): keep.** `nový` 66%, `starý` 57%, `napsaný` 40%. Clusters: works told, sung or shown (17: `oblíbený`,
  `slavný`, `tajemný`) and texts (13: `napsaný`, `dlouhý`, `strohý`); `napsaný` and `dlouhý` must name nouns.
  `souhlasit s` and `vidět` are unusual with songs and pictures (`Souhlasím s fotografií`, `Vidím písničku`).
- **`language` (5): keep.** `moderní` 100%; `dobrý`, `správný`, `špatný` 80%.
- **`field` (16): keep, with a wider wording.** `moderní` 94%, `český` 56%. The three sports carry the same adjectives
  and fit `rozumět` (table c), so the wording should let a sport in.
- **`term` (28): keep.** `český` 57%, `polský` and `ruský` 54%, `správný` 43%. `nepravidelný` and `pravidelný` fit the
  inflection terms only (20 of 28).
- **`measure` (11): keep.** `poslední` 91%, `další` 82%, `celý` 55%. It also fits the three sums of money now in
  `abstract` (table a).

### `abstract` (71): split

No adjective reaches half of it: `nový` 35%, `velký` 31%, `další` 30%. The clustering finds blocs that share almost
nothing: 25 nouns around `hlavní`, `základní`, `osobní` (`cíl`, `pravidlo`, `pojem`); 18 around `úplný`, `ohromný`,
`hloupý`, `politováníhodný` (`chyba`, `omyl`, `panika`); and within it `dobrý`, `špatný`, `výborný`, `skvělý` occur
only on `čich`, `forma`, `hygiena`, `chuť`, `kvalita`, `péče`, `praxe`, `zdraví`.

The three verbs that name it each break on most of it:

- `bojovat proti`: fine with `problém`, `hlad`, `nebezpečí`; absurd with `čich`, `část`, `zdraví`, `naděje`, `pořadí`.
  In SYN2020 25 of the 71 nouns occur after `bojovat proti` or `bojovat s` at all.
- `souhlasit s`: fine with `postup`, `pravidlo`, `cíl`; absurd with `hlad`, `kašel`, `čich`, `hanba`. 16 of the 71
  occur with it.
- `zvítězit nad`: fine with `hlad`, `panika`; absurd with `forma`, `jméno`, `linie`. 6 of the 71 occur with it (the
  verb is rare: 8 hits on these nouns in all).

Princeton WordNet, which sorts every noun into one of 26 flat classes, has no such bin: goals, contents of thought,
attributes, feelings and states each have a class of their own (`noun.motive`, `noun.cognition`, `noun.attribute`,
`noun.feeling`, `noun.state`).

After the split the corpus lines up: `souhlasit s` has 18 hits on `idea` and none on the 22 nouns of `trouble`;
`bojovat` has a hit on 14 of the 22 nouns of `trouble` and on 2 of the 22 left in `abstract`.

### `event` (31): narrow it

`další` 61%, `poslední` 48%. `účastnit se`, `jít z`, `vrátit se z` and `navštěvovat` name it, and seven nouns fail
them (`Účastním se pádu`, `Vracím se z chůze`, `Navštěvuji pohromu`). Occurrences in SYN2020, then hits after
`účastnit se`, after `navštěvovat` and after a verb of return with `z`:

| Noun         | Occurrences | `účastnit se` | `navštěvovat` | `vrátit se z`, `jít z` |
| ------------ | ----------- | ------------- | ------------- | ---------------------- |
| `konference` | 6,955       | 69            | 11            | 10                     |
| `oslava`     | 6,669       | 62            | 2             | 7                      |
| `mše`        | 2,028       | 27            | 1             | 5                      |
| `pád`        | 7,208       | 0             | 0             | 0                      |
| `chůze`      | 3,088       | 0             | 0             | 0                      |
| `odjezd`     | 2,077       | 1             | 0             | 0                      |
| `likvidace`  | 2,004       | 2             | 0             | 0                      |
| `havárie`    | 1,333       | 1             | 0             | 0                      |
| `hazard`     | 830         | 0             | 0             | 0                      |
| `pohroma`    | 806         | 0             | 0             | 0                      |

Two more things show in the counts. `dovolená` (7,744) and `prázdniny` (4,065) never follow `účastnit se`, though one
does come back from them (86 and 7 hits): table d. And `navštěvovat` has 42 hits over all 31 nouns, with only
`koncert` (19) and `konference` (11) reaching 5: it should not name `event` (`Navštěvuji oběd`, `návštěvu`, `práci`),
which is a matter for #32.

### `phenomenon` (13): narrow it, and give the sounds their own category

No adjective reaches half (`ranní` 46%). `vidět` and `dívat se na` are absurd with `halas`, `hlas`, `hluk`, `chichot`,
`chlad` (`Dívám se na chichot`). `bojovat proti` is absurd with `duha`, `hvězda`, `měsíc`, `nebe`, `mráček` and fine
with `oheň`, `hluk`, `chlad`. So it is two groups with opposite verbs: what is seen, and what is heard or felt.

## 4. Proposed category list

28 categories: four new, four reworded, 20 as they are. Counts are nouns after the changes of section 5.

| Category     | Holds                                                         | Examples                                | Nouns | Status   |
| ------------ | ------------------------------------------------------------- | --------------------------------------- | ----- | -------- |
| `person`     | people and human-like beings                                  | `advokát`, `babička`, `čert`            | 100   |          |
| `animal`     | animals                                                       | `pes`, `motýl`, `mládě`                 | 40    |          |
| `group`      | people acting as one: organisations, institutions             | `policie`, `mafie`, `banka`             | 15    |          |
| `plant`      | plants and fungi                                              | `bříza`, `květina`, `hřib`              | 16    |          |
| `body-part`  | parts of a body                                               | `nos`, `krk`, `chvost`                  | 12    |          |
| `thing`      | objects one can hold or move                                  | `nůž`, `kufr`, `okno`                   | 100   |          |
| `vehicle`    | what one travels in or on                                     | `auto`, `loď`, `kolo`                   | 11    |          |
| `clothing`   | what one wears                                                | `čepice`, `kožich`, `plášť`             | 7     |          |
| `food`       | things eaten                                                  | `chléb`, `guláš`, `jablko`              | 46    |          |
| `drink`      | things drunk                                                  | `čaj`, `pivo`, `mléko`                  | 5     |          |
| `substance`  | materials and masses                                          | `dřevo`, `písek`, `nafta`               | 29    |          |
| `building`   | buildings and rooms one is **in** (`v`, `do`)                 | `dům`, `kino`, `kuchyně`                | 42    |          |
| `area`       | areas one is **in** (`v`, `do`)                               | `les`, `město`, `Evropa`                | 17    |          |
| `site`       | places one is **on** (`na`), built or not                     | `pošta`, `nádraží`, `náměstí`, `ostrov` | 35    |          |
| `water`      | bodies of water                                               | `moře`, `jezero`, `potok`               | 3     |          |
| `event`      | occasions one attends, takes part in and comes back from      | `koncert`, `oslava`, `mše`              | 23    | reworded |
| `time`       | days, seasons, periods                                        | `pondělí`, `léto`, `hodina`             | 20    |          |
| `work`       | something written, said, drawn, composed or filmed            | `kniha`, `film`, `otázka`               | 37    |          |
| `language`   | languages                                                     | `čeština`, `polština`                   | 5     |          |
| `field`      | fields of study, arts and sports as disciplines               | `biologie`, `hudba`, `hokej`            | 23    | reworded |
| `term`       | grammar terms                                                 | `dativ`, `koncovka`, `hláska`           | 28    |          |
| `idea`       | what is thought, claimed or laid down: notions, rules, goals  | `pojem`, `pravidlo`, `cíl`              | 16    | new      |
| `trouble`    | bad things one has, meets or fights: problems, mishaps, ills  | `problém`, `chyba`, `hlad`              | 22    | new      |
| `quality`    | what one has and rates good or bad: health, senses, standards | `zdraví`, `čich`, `kvalita`             | 11    | new      |
| `abstract`   | abstract nouns with no narrower category                      | `konec`, `náhoda`, `klid`               | 22    | reworded |
| `measure`    | units, money, numbers                                         | `litr`, `koruna`, `milion`              | 14    |          |
| `phenomenon` | what is seen in the sky or the weather, and fire              | `mlha`, `duha`, `oheň`                  | 8     | reworded |
| `sound`      | what is heard: noises, voices                                 | `hluk`, `hlas`, `chichot`               | 4     | new      |

### The test for each new or reworded category, and what earns it

- **`idea`**: fits if one can agree with it and understand it: `Souhlasím s …`, `Rozumím …`. Verbs: `souhlasit s`
  (VALLEX sense 2, "přijmout": `souhlasil s návrhem`) and `rozumět` (VALLEX sense 1: `rozumí úloze`). Adjectives:
  `základní`, `důležitý`, `správný`, `nekomplikovaný`, `hlavní`; `nový` is on 75% of it. None of these fits `trouble`
  (`Souhlasím s hladem`, `základní panika`) or `quality` (`Souhlasím s čichem`, `správné zdraví`).
- **`trouble`**: fits if one fights it and it can be big: `Bojuji proti …`, `Zvítězím nad …`, `velký …`. Verbs:
  `bojovat proti` (VALLEX sense 2: `bojovat proti obezitě`, `bojoval s rakovinou`) and `zvítězit nad` ("porazit;
  přemoci; zdolat"). Adjectives: `velký` is on 77% of it and `ohromný` on 50%; `vážný` has 5 of its 9 uses here and
  `politováníhodný` all 4. None fits `idea` (`Zvítězím nad pojmem`, `politováníhodný cíl`), `quality`
  (`Bojuji proti zdraví`) or the rest (`Bojuji proti naději`). VALLEX gives `bojovat s` with the instrumental in the
  same frame: a candidate instrumental verb for #32.
- **`quality`**: fits if one has it and rates it: `Mám dobrý …`, `Mám špatný …`. Adjectives only: `dobrý` is on 73% of
  it, `špatný` on 45%, `výborný` on 36%, then `skvělý`, `vynikající`. None fits `trouble` (`výborný problém`) or the
  rest (`špatná část`). No verb of the 47 names it; `zlepšovat` or `ztratit` would. This is the weakest of the four,
  because the same adjectives half fit `idea` (`dobrý cíl`): see question 1.
- **`abstract`**: what is left: an abstract noun that passes none of the three tests. No verb and no adjective should
  name it. Its nouns take the verbs that fit every noun and their adjectives by name. Mixed by design, but it no
  longer promises anything.
- **`event`**: fits if `Účastním se …` and `Vracím se z …` are both sensible. Something that merely happens
  (`havárie`, `pád`) or is done (`chůze`, `odjezd`) is not an event.
- **`phenomenon`**: fits if one sees it outdoors or in the sky: `Dívám se na …`.
- **`sound`**: fits if it is heard and cannot be seen. Nothing in today's lists names it as a whole: `tichý` is on 2
  of its 4 nouns and `hlasitý` is not among the 426 adjectives. It earns its place by what it keeps out (`vidět`,
  `dívat se na`) and by two candidate verbs, `slyšet` and `poslouchat` with the accusative, which fit it and `person`
  and no neighbour (`Poslouchám duhu`). If neither verb is wanted, the four nouns can go to `abstract` instead.
- **`field`**: the wording gains "and sports as disciplines". The test stays `Rozumím …`, `moderní …`.

### What this does to the verbs of the #32 draft

These are consequences to carry into #32, not edits made here.

| Verb                                  | Draft                                                   | With this list                                          |
| ------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `bojovat proti`                       | `person`, `animal`, `group`, `abstract`, `phenomenon`   | `person`, `animal`, `group`, `trouble`                  |
| `souhlasit s`                         | `person`, `group`, `work`, `abstract`                   | `person`, `group`, `work`, `idea`                       |
| `zvítězit nad`                        | `person`, `animal`, `group`, `abstract`                 | `person`, `animal`, `group`, `trouble`                  |
| `rozumět`                             | `person`, `animal`, `language`, `field`, `term`, `work` | the same and `idea`                                     |
| `navštěvovat`                         | … and `event`                                           | without `event`                                         |
| `účastnit se`, `jít z`, `vrátit se z` | … `event`                                               | unchanged: `event` now holds                            |
| `vidět`, `dívat se na`                | … `phenomenon`                                          | unchanged: `phenomenon` now holds; none of the new four |

`bojovat proti` could name `idea` as well (`Bojuji proti pravidlu`; `proti pojmu` is only unusual).

The cost: with the draft 181 nouns have no instrumental verb; with this list 209 do. 37 nouns that were `abstract`
lose `souhlasit s` and `zvítězit nad`, which reached them only through sentences like `Souhlasím s čichem`, and 9
nouns gain a verb. The candidates of #32 (`počítat s`, `zabývat se`) close the gap either way.

### Alternatives rejected

- **A category for states and feelings** (`klid`, `naděje`, `legrace`, `panika`, `hlad`; WordNet has `noun.state` and
  `noun.feeling`). No verb and no adjective fits them all. The bad ones pass the test of `trouble`; the others stay in
  `abstract`.
- **A category for acts** (`chůze`, `odjezd`, `likvidace`, `pomoc`, `péče`; WordNet `noun.act`). `souhlasit s` reaches
  some (`likvidace` 5 hits, `odjezd` 3, `pomoc` 3) but not `chůze`, and no adjective holds them together. Worth
  another look when the verbal nouns of the second half arrive.
- **A category for money owed or owned** (`dluh`, `hypotéka`, `podíl`). They pass as `measure`.
- **A category for sports** (`fotbal`, `hokej`, `golf`). Only `hrát` would name it and it is not a governing verb.
  `event` and `field` together make the right sentences.
- **Rooms apart from buildings; built sites apart from open ones; nooks apart from regions.** In each case one verb
  (`jít přes`) or two adjectives (`zbořený`, `lesnatý`) differ, and the sentences they spoil are only unusual.
- **Dishes apart from produce, chemicals apart from materials, texts apart from pictures and songs, units of the
  calendar apart from vague spans, kinds of person or thing.** Adjectives only; they can name the nouns.
- **Merging small categories** (`water` into `area`, `drink` into `food`, `language` into `field`). Each has
  adjectives at 80% or more that its neighbour lacks, and `water` has no preposition of its own.

## 5. Noun changes

91 nouns change: 67 in table a, 4 in b, 18 in c, 2 in d. Table a also lists the 24 nouns of `abstract` and
`phenomenon` that stay where they are, so that every noun of the two split categories is accounted for.

How to read the tables. Categories keep the draft's order and a new one goes last. "Pairs" means the adjectives the
list already holds for the noun. "SYN2020" means counts from the corpus: `bojovat` stands for `bojovat proti` or
`bojovat s`, and "the event verbs" are the three of the table in section 3. SSČ and SSJČ are the dictionaries, with
the sense number. "Doc rule" is a rule of `docs/sentence-categories.md` that the draft does not follow.

### (a) Forced by the new and narrowed categories

All 71 nouns of `abstract`, all 13 of `phenomenon`, and the 7 that leave `event`.

| Noun              | Current              | Proposed                | Reason                                                                                                   | Confidence; basis       |
| ----------------- | -------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------- |
| `asimilace`       | `term`, `abstract`   | `term`                  | `abstract` promises nothing next to `term`; the adjectives come from `term` or by name                   | medium; judgement       |
| `autonomie`       | `abstract`           | `idea`                  | something one is for or against: `Souhlasím s autonomií`                                                 | medium; judgement       |
| `cíl`             | `abstract`           | `idea`                  | `hlavní`, `základní`, `důležitý`, `nový` are listed; `Souhlasím s cílem`                                 | high; pairs             |
| `civilizace`      | `abstract`           | no change               | stays: no narrower home (`group` fails: `Telefonuji civilizaci`)                                         | -                       |
| `část`            | `abstract`           | no change               | stays; see question 7                                                                                    | -                       |
| `čich`            | `abstract`           | `quality`               | `dobrý`, `špatný`, `výborný`, `skvělý` are all listed                                                    | high; pairs             |
| `děj`             | `abstract`           | no change               | stays: a plot, an action; nothing names it                                                               | -                       |
| `div`             | `abstract`           | no change               | stays                                                                                                    | -                       |
| `dluh`            | `abstract`           | `trouble`, `measure`    | `velký`, `ohromný`, `tíživý` and `vysoký`, `nízký`, `další` are listed; `bojovat` 2 hits; a sum of money | medium; pairs, SYN2020  |
| `fantazie`        | `abstract`           | `quality`               | `Mám dobrou fantazii`; its listed adjectives stay by name                                                | medium; judgement       |
| `forma`           | `term`, `abstract`   | `term`, `quality`       | `dobrý`, `špatný`, `výborný`, `skvělý` are listed (`dobrá forma`)                                        | medium; pairs           |
| `halucinace`      | `abstract`           | `trouble`               | `Bojuji proti halucinaci`; `nebezpečný` is listed                                                        | medium; judgement       |
| `hanba`           | `abstract`           | `trouble`               | its only adjectives are `velký`, `ohromný`                                                               | medium; pairs           |
| `hlad`            | `abstract`           | `trouble`               | `velký`, `ohromný` listed; `bojovat` 6 hits, `zvítězit nad` 1                                            | high; pairs, SYN2020    |
| `humor`           | `abstract`           | `quality`               | `dobrý`, `špatný`, `výborný humor`                                                                       | medium; judgement       |
| `hygiena`         | `abstract`           | `quality`               | `dobrý`, `špatný` are listed                                                                             | high; pairs             |
| `hypnóza`         | `abstract`           | no change               | stays: not fought, agreed with or rated                                                                  | -                       |
| `hypotéka`        | `abstract`           | `measure`               | a sum of money: `vysoký`, `nízký`, `drahý`, `levný` listed; `další`, `celá hypotéka` fit                 | medium; pairs           |
| `choutka`         | `abstract`           | no change               | stays; `trouble` is possible (`Bojuji proti choutce`) but unsure                                         | -                       |
| `chuť`            | `abstract`           | `quality`               | `dobrý`, `výborný` listed; SSJČ 1-3: the sense and the property of food                                  | high; pairs, SSJČ       |
| `chyba`           | `abstract`           | `trouble`               | `vážný`, `velký`, `ohromný`, `politováníhodný` listed                                                    | high; pairs             |
| `imunita`         | `abstract`           | `quality`               | `dobrá`, `špatná imunita`                                                                                | medium; judgement       |
| `individualita`   | `abstract`           | no change               | stays; see question 6                                                                                    | -                       |
| `jméno`           | `term`, `abstract`   | `term`                  | `abstract` promises nothing next to `term` (`české jméno`, `správné jméno`)                              | medium; judgement       |
| `kašel`           | `abstract`           | `trouble`               | an illness one fights: VALLEX `bojovat` 2 has `bojoval s rakovinou`                                      | high; VALLEX, judgement |
| `klid`            | `abstract`           | no change               | stays: a good state, not fought or agreed with                                                           | -                       |
| `komunikace`      | `abstract`           | no change               | stays; the road sense (`na komunikaci`, 110 hits beside 340 with `v`) is left out                        | -                       |
| `komunismus`      | `abstract`           | `idea`                  | a doctrine: one agrees with it or fights it (`bojovat` 10 hits; see `bojovat proti` in section 4)        | medium; judgement       |
| `konec`           | `abstract`           | no change               | stays                                                                                                    | -                       |
| `konstrukce`      | `term`, `abstract`   | `term`, `thing`         | SSČ `ocelová konstrukce`; `starý`, `nový`, `moderní` listed                                              | medium; SSČ, pairs      |
| `kritika`         | `work`, `abstract`   | `work`, `idea`          | SSJČ 2 `posudek`: a judgement one agrees with or not; `souhlasit s kritikou` 2 hits                      | medium; SSJČ, SYN2020   |
| `kvalita`         | `abstract`           | `quality`               | `dobrý`, `špatný`, `vysoký`, `nízký` listed                                                              | high; pairs             |
| `legrace`         | `abstract`           | no change               | stays: `velký`, `ohromný` are listed, but `Bojuji proti legraci` is absurd                               | -                       |
| `linie`           | `abstract`           | no change               | stays                                                                                                    | -                       |
| `magie`           | `abstract`           | `field`                 | SSJČ 1 `čarodějnictví, kouzelnictví`: an art one studies; `moderní`, `česká magie`                       | medium; SSJČ            |
| `manipulace`      | `abstract`           | `trouble`               | `nebezpečný`, `ohavný` listed; `Bojuji proti manipulaci`                                                 | medium; pairs           |
| `mechanismus`     | `thing`, `abstract`  | `thing`, `idea`         | `rozumět mechanismu` 16 hits; `základní`, `hlavní`, `nekomplikovaný` listed                              | medium; SYN2020, pairs  |
| `mládí`           | `time`, `abstract`   | `abstract`              | drop `time`: `minulé`, `příští`, `poslední mládí` are absurd                                             | medium; judgement       |
| `móda`            | `abstract`           | `field`                 | SSJČ 1: the fashion of dress, an art; `moderní`, `francouzský`, `italský` listed; `Rozumím módě`         | medium; SSJČ, pairs     |
| `mysl`            | `abstract`           | no change               | stays                                                                                                    | -                       |
| `naděje`          | `abstract`           | no change               | stays                                                                                                    | -                       |
| `náhoda`          | `abstract`           | no change               | stays                                                                                                    | -                       |
| `nebezpečí`       | `abstract`           | `trouble`               | `vážný`, `velký`, `ohromný` listed; `bojovat` 5 hits                                                     | high; pairs, SYN2020    |
| `nedorozumění`    | `abstract`           | `trouble`               | `velký`, `hloupý`, `politováníhodný` listed                                                              | high; pairs             |
| `nepořádek`       | `abstract`           | `trouble`               | `velký`, `ohromný`, `ohavný` listed                                                                      | medium; pairs           |
| `nesmysl`         | `abstract`           | `trouble`               | `velký`, `hloupý`, `další` listed                                                                        | medium; pairs           |
| `nihilismus`      | `abstract`           | `idea`                  | a doctrine                                                                                               | medium; judgement       |
| `obrat`           | `abstract`           | no change               | stays                                                                                                    | -                       |
| `omyl`            | `abstract`           | `trouble`               | `velký`, `hloupý`, `politováníhodný` listed                                                              | high; pairs             |
| `památka`         | `thing`, `abstract`  | `thing`                 | SSJČ 3 `věc někoho, něco připomínající`; `abstract` promises nothing next to `thing`                     | medium; SSJČ            |
| `panika`          | `abstract`           | `trouble`               | `velký`, `ohromný` listed; `bojovat` 2 hits                                                              | high; pairs, SYN2020    |
| `péče`            | `abstract`           | `quality`               | `dobrý` listed; `špatná`, `výborná péče`                                                                 | medium; pairs           |
| `podíl`           | `abstract`           | `measure`               | an amount: `vysoký`, `nízký`, `malý`, `velký` listed; `další`, `celý podíl` fit                          | medium; pairs           |
| `poetismus`       | `abstract`           | `idea`                  | a movement; see question 9 for `field`                                                                   | medium; judgement       |
| `pohled`          | `abstract`           | `idea`                  | SSJČ 2 `způsob posuzování; názor`; `souhlasit s` 2 hits                                                  | medium; SSJČ, SYN2020   |
| `pochyba`         | `abstract`           | `trouble`               | its only adjectives are `velký`, `další`                                                                 | medium; pairs           |
| `pojem`           | `abstract`           | `idea`                  | `rozumět pojmu` 32 hits; `základní`, `hlavní`, `nový` listed                                             | high; SYN2020, pairs    |
| `pomoc`           | `abstract`           | no change               | stays                                                                                                    | -                       |
| `pořadí`          | `abstract`           | `idea`                  | its only adjectives are `správný`, `nový`; `Souhlasím s pořadím`                                         | medium; pairs           |
| `postmodernismus` | `abstract`           | `idea`                  | a movement; see question 9 for `field`                                                                   | medium; judgement       |
| `postup`          | `abstract`           | `idea`                  | `souhlasit s postupem` 7 hits; `správný`, `nový`, `nekomplikovaný` listed                                | high; SYN2020, pairs    |
| `potíž`           | `abstract`           | `trouble`               | `vážný`, `velký`, `další` listed                                                                         | high; pairs             |
| `pozice`          | `abstract`           | `idea`                  | a stance: `hlavní`, `nový`, `neutrální` listed                                                           | medium; pairs           |
| `pravda`          | `abstract`           | no change               | stays; `idea` is possible but `Souhlasím s pravdou` is unusual                                           | -                       |
| `pravidlo`        | `abstract`           | `idea`                  | `souhlasit s pravidlem` 4 hits; `základní`, `hlavní`, `důležitý` listed                                  | high; SYN2020, pairs    |
| `právo`           | `abstract`           | `idea`, `field`         | SSČ 2 `oprávnění`, 3 `práva: právnické nauky`; `rozumět právu` 6 hits                                    | medium; SSČ, SYN2020    |
| `praxe`           | `abstract`           | `quality`               | `dobrý` listed; `špatná`, `výborná praxe`                                                                | medium; pairs           |
| `privilegium`     | `abstract`           | `idea`                  | a right, like `právo`                                                                                    | medium; judgement       |
| `problém`         | `abstract`           | `trouble`               | `bojovat` 21 hits; `vážný`, `velký`, `ohromný` listed                                                    | high; SYN2020, pairs    |
| `problematika`    | `abstract`           | `field`                 | SSJČ `oblast, okruh urč. problémů`; `rozumět problematice` 15 hits                                       | medium; SSJČ, SYN2020   |
| `zdraví`          | `abstract`           | `quality`               | its only adjectives are `dobrý`, `špatný`, `výborný`                                                     | high; pairs             |
| `duha`            | `phenomenon`         | no change               | stays                                                                                                    | -                       |
| `halas`           | `phenomenon`         | `sound`                 | heard, not seen: `Vidím halas` is absurd                                                                 | high; judgement         |
| `hlas`            | `phenomenon`         | `sound`                 | `tichý`, `silný`, `znělý`, `příjemný` listed                                                             | high; pairs             |
| `hluk`            | `phenomenon`         | `sound`, `trouble`      | `bojovat` 4 hits; `velký`, `ohromný` listed                                                              | medium; SYN2020, pairs  |
| `hvězda`          | `phenomenon`         | `phenomenon`, `person`  | second sense, SSČ 3 `filmová, fotbalová hvězda`; `slavný`, `mladý`, `pohasínající` listed                | medium; SSČ, pairs      |
| `chichot`         | `phenomenon`         | `sound`                 | `tichý`, `nervózní`, `ironický` listed                                                                   | high; pairs             |
| `chlad`           | `phenomenon`         | `trouble`               | SSJČ 1 `nízká teplota`: felt, not seen; `Bojuji proti chladu`                                            | medium; SSJČ            |
| `měsíc`           | `time`, `phenomenon` | no change               | stays                                                                                                    | -                       |
| `mlha`            | `phenomenon`         | no change               | stays                                                                                                    | -                       |
| `mráček`          | `phenomenon`         | no change               | stays                                                                                                    | -                       |
| `mrazík`          | `phenomenon`         | no change               | stays; `Vidím mrazík` is only unusual                                                                    | -                       |
| `nebe`            | `phenomenon`         | no change               | stays                                                                                                    | -                       |
| `oheň`            | `phenomenon`         | `phenomenon`, `trouble` | `bojovat` 6 hits; `velký`, `ohromný`, `nebezpečný` listed                                                | medium; SYN2020, pairs  |
| `havárie`         | `event`              | `trouble`               | 1 hit with the three event verbs among 1,333; `vážný`, `těžký`, `politováníhodný` listed                 | high; SYN2020, pairs    |
| `hazard`          | `event`              | `trouble`               | SSJČ 2 `velmi riskantní podnikání`; 0 hits among 830; its adjectives are `velký`, `nebezpečný`           | medium; SSJČ, SYN2020   |
| `pohroma`         | `event`              | `trouble`               | 0 hits among 806; `velký`, `ohromný` listed                                                              | high; SYN2020, pairs    |
| `pád`             | `event`, `term`      | `term`                  | drop `event`: 0 hits among 7,208; the fall gets no home, its adjectives stay by name                     | medium; SYN2020         |
| `chůze`           | `event`              | `abstract`              | 0 hits among 3,088: an act, not an occasion                                                              | high; SYN2020           |
| `odjezd`          | `event`              | `abstract`              | 1 hit among 2,077                                                                                        | high; SYN2020           |
| `likvidace`       | `event`              | `abstract`              | `účastnit se likvidace` 2 hits, nothing else among 2,004                                                 | medium; SYN2020         |

Unchanged in `event` (17): `aktivita`, `běh`, `cesta`, `habilitace`, `koncert`, `konference`, `mistrovství`, `mše`,
`narozeniny`, `návštěva`, `oběd`, `obhajoba`, `oslava`, `pochod`, `pouť`, `práce`, `prezentace`. The other 7 nouns of
`event` are in tables c and d.

### (b) Corrections under the current list

| Noun        | Current         | Proposed           | Reason                                                                                  | Confidence; basis             |
| ----------- | --------------- | ------------------ | --------------------------------------------------------------------------------------- | ----------------------------- |
| `hvězdárna` | `building`      | `building`, `site` | `na hvězdárně` 36, `v hvězdárně` 14: both are usual                                     | medium; SYN2020               |
| `huť`       | `building`      | `building`, `site` | `v huti` 34, `na huti` 21                                                               | medium; SYN2020               |
| `důl`       | `area`          | `area`, `site`     | `v dole` 242, `na dole` 89; IJP: `pracovat na dole` is standard beside `v dole`         | medium; SYN2020, IJP 640      |
| `kořen`     | `thing`, `term` | `plant`, `term`    | a part of a plant is `plant` (`květ`, `poupě`); `uschlý`, `ohlodaný`, `vytažený` listed | medium; doc rule, SSJČ, pairs |

### (c) Added second senses

| Noun         | Current         | Proposed                    | Reason                                                                                                      | Confidence; basis      |
| ------------ | --------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------- |
| `kachna`     | `animal`        | `animal`, `food`            | `grilovaný`, `vařený` are listed; SSJČ `pečená k.`                                                          | high; pairs, SSJČ      |
| `husa`       | `animal`        | `animal`, `food`            | `vařený` is listed; SSJČ `chován jako drůbež pro chutné maso`                                               | high; pairs, SSJČ      |
| `krůta`      | `animal`        | `animal`, `food`            | `grilovaný`, `vařený` are 2 of its 3 adjectives; SSJČ `pečená k.`                                           | high; pairs, SSJČ      |
| `fotografie` | `work`          | `work`, `thing`             | the copy in the hand, like `obraz`, `pohlednice`; `ztracený`, `starý` listed                                | medium; doc rule, SSJČ |
| `dopis`      | `work`          | `work`, `thing`             | the copy in the hand; `ztracený`, `starý` listed                                                            | medium; doc rule       |
| `časopis`    | `work`          | `work`, `thing`             | the copy in the hand; `levný`, `starý` listed                                                               | medium; doc rule       |
| `noviny`     | `work`          | `work`, `thing`             | the copy in the hand; `starý` listed                                                                        | medium; doc rule       |
| `pasta`      | `substance`     | `substance`, `food`         | `česnekový`, `ořechový`, `domácí`, `vařený` listed; SSČ `k mazání, čištění, požívání`                       | high; pairs, SSČ       |
| `náplň`      | `thing`         | `thing`, `food`             | three of its four adjectives are fillings (`ořechový`, `ovocný`, `rybízový`); SSČ `dort s oříškovou náplní` | medium; pairs, SSČ     |
| `opera`      | `work`          | `work`, `building`          | SSČ 3 `operní budova`; `v opeře` 298 hits                                                                   | medium; SSČ, SYN2020   |
| `knihovna`   | `building`      | `building`, `thing`         | SSČ 4 `skříň pro uložení knih`; `mahagonový` listed                                                         | medium; SSČ, pairs     |
| `objekt`     | `thing`, `term` | `thing`, `term`, `building` | SSČ 2 `tovární, vojenské objekty`; `v objektu` 381 hits; `podzemní`, `zbořený` listed                       | medium; SSČ, SYN2020   |
| `fotbal`     | `event`         | `event`, `field`            | its adjectives are `field`'s (`moderní`, `český`); `Rozumím fotbalu`                                        | medium; pairs          |
| `hokej`      | `event`         | `event`, `field`            | as `fotbal`: `moderní`, `český` listed                                                                      | medium; pairs          |
| `golf`       | `event`         | `event`, `field`            | as `fotbal`                                                                                                 | medium; judgement      |
| `cvičení`    | `event`         | `event`, `work`             | the exercise in a textbook: `deklinační`, `gramatický`, `domácí` listed                                     | medium; pairs          |
| `hra`        | `event`         | `event`, `work`             | SSČ 4 `divadelní kus, drama`                                                                                | medium; SSČ            |
| `hodina`     | `time`          | `time`, `event`             | SSČ 3 `vyučovací hodina`: `Účastním se hodiny`, `Jdu z hodiny`                                              | medium; SSČ            |

### (d) Removed over-tags

| Noun        | Current         | Proposed | Reason                                                                                 | Confidence; basis |
| ----------- | --------------- | -------- | -------------------------------------------------------------------------------------- | ----------------- |
| `dovolená`  | `event`, `time` | `time`   | drop `event`: `účastnit se` 0 hits among 7,744; costs `Vracím se z dovolené` (86 hits) | medium; SYN2020   |
| `prázdniny` | `event`, `time` | `time`   | drop `event`: `účastnit se` 0 hits among 4,065; costs `Vracím se z prázdnin` (7 hits)  | medium; SYN2020   |

### Mechanical check

The four tables were checked against the JSON by script. All 115 nouns named exist in the list and none is named
twice. The "Current" column equals the draft for all 115. Every proposed id is one of the 28 of section 4. All 71
nouns of `abstract` and all 13 of `phenomenon` have a row; the 31 nouns of `event` are all covered (7 in table a, 5 in
c, 2 in d and 17 in the sentence under table a). 91 rows change a noun and 24 say "no change". The counts in the table
of section 4 equal the counts in the list once the 91 changes are applied. After the changes 68 nouns have two
categories or more (50 in the draft) and one has three (`objekt`).

## 6. Questions for the owner

1. **`quality`: in or out?** It is named by adjectives only, and it is the one to drop if 28 is too many. Its 11 nouns
   would then stay in `abstract` and take `dobrý`, `špatný`, `výborný` by name. The case for it: nouns of this kind
   keep coming (`zrak`, `sluch`, `paměť`, `pověst`, `úroveň`).
2. **The name of the rest.** This note keeps the id `abstract` for the nouns left over. `other` would be more honest,
   since `idea`, `trouble` and `quality` are abstract too.
3. **`dovolená`, `prázdniny`.** Table d drops `event` because `Účastním se dovolené` does not occur. That also loses
   `Vracím se z dovolené`, which is as natural as a sentence gets. Which matters more?
4. **`organismus`** is not an object (`Ležím pod organismem`). SSJČ: "soubor orgánů živočišného n. rostlinného těla; …
   jedinec živočicha n. rostliny". `animal` would give `Pomáhám organismu`, `zdravý`, `mladý`; `abstract` is the safe
   home. Which?
5. **`nestvůra`.** SSJČ: "tělesně n. mravně znetvořený tvor n. znetvořená osoba; … vodní n.; lidská n.". Its
   adjectives (`hladový`, `divoký`, `ohavný`) and the verbs of `animal` fit it better than `telefonovat`. `person` or
   `animal`?
6. **`individualita`.** SSČ sense 2 is a person ("on je individualita"), and `osobnost` is `person`. The same here?
7. **`část`.** Its adjectives are of place (`severní`, `jižní`, `horní`) and `v části` has 805 hits. `area`?
8. **`králík`, `prase`.** The doc leaves them `animal` alone. `králík` lists no cooking adjective and `prase` only
   `opařený`; SSJČ names no dish for either. Left alone here; say if `králík` should be `food` like the three birds.
9. **The four -isms** are `idea` in table a. `poetismus` and `postmodernismus` are movements in the arts, and each of
   the four lists one of `field`'s adjectives (`český` or `moderní`). `field` as well, or instead?
10. **A second place category where the corpus shows both prepositions:** `bar` (18% `na baru`, at the counter),
    `pokoj` (about 11% `na pokoji` in the singular once the idiom `nechat na pokoji` is taken out), `ohrada` (23%
    `na ohradě`, on the fence), `kraj` (44% `na kraji`, at the edge), `místo` (31% `v`; in the plural `v místech`
    wins), `hora` (plural `v horách`), `chirurgie` (`na chirurgii` 14 hits, the ward). None is proposed, because the
    second preposition goes with another sense or another number.
11. **Music as `sound`.** If `slyšet` or `poslouchat` become governing verbs, `hudba`, `píseň`, `písnička` and `hit`
    should get `sound` too. Without those verbs it adds nothing.
12. **`halogen`** lists `nový`, `silný`, `starý`, which suit a lamp. The dictionaries know the chemical only. `thing`?
13. **`domácnost`** as `group` gives `Mluvím s domácností`. As a place it takes `v` (1,304 hits against 4 with `na`),
    but `building` would give `Stojím před domácností`. Left as it is.
14. **No data.** `lektorát` has no hit with either preposition in SYN2020 and `kiosk` has two. Both rest on the
    owner's ear.
15. **`pravda`, `choutka`** stay in `abstract`. `pravda` could be `idea` and `choutka` could be `trouble`; I was not
    sure enough of `Souhlasím s pravdou` and `Zvítězím nad choutkou`.

## 7. What else would need the same edit

Nothing below was touched.

- **`lists/cs/adjective-noun-declension.json`**: the `categories` of the 91 nouns of section 5.
- **Issue #30**:
  - *The categories*: the table gains `idea`, `trouble`, `quality`, `sound`; the rows `event`, `field`, `abstract` and
    `phenomenon` get the wording of section 4.
  - *How to decide*: "About 50 nouns of the draft have two" becomes 68.
  - *Places in the draft worth a second look*: the lines on `hvězdárna`, `huť` and `důl`; on `pád` (`term` and
    `event`), `kořen` and `objekt`; on `kašel`, `halucinace`, `hypnóza`; on `hvězda`; on `památka`.
  - *If the list does not hold* asks for a comment before #31 starts. That comment is the owner's to write.
- **Issue #31**: the table under *The categories*, which becomes `CATEGORIES` in
  `src/quizzes/adjective-noun-declension/categories.ts`, the category table of the README's *Data* section and the
  **Category** entry of `GLOSSARY.md`. #31 says that another list wins if a comment on #30 says so.
- **Issue #32**: in *A draft to start from*, the rows that name `abstract` (`bojovat proti`, `souhlasit s`,
  `zvítězit nad`), `phenomenon` (`bojovat proti`) and `event` (`navštěvovat`), the row of `rozumět`, and the figure of
  46% of combinations no longer drawn; in *The gap this draft leaves*, the count of 181 nouns.
- **`docs/sentence-categories.md`**:
  - *The list* (the table): four new rows and four reworded ones.
  - *Living things*: `animal` says that only `kuře` gets `food`; `plant` gains `kořen` as an example of a part.
  - *Places*: `hvězdárna` and `důl` are new examples of a noun with both prepositions.
  - *What happens, and when*: `event` loses "a thing that simply happens (`havárie`, `pohroma`, `odjezd`)" and its
    sports gain `field`; `time` loses the sentence on `dovolená` and `prázdniny` if table d is accepted.
  - *Words and knowledge*: `work` gains `fotografie`, `dopis`, `časopis`, `noviny` among the copies held in the hand;
    `field` gains the sports; `term` says that `pád` is `term` and `event`, `kořen` is `term` and `thing`, and `jméno`
    and `forma` are `term` and `abstract`: all four change.
  - *The rest*: `abstract` and `phenomenon` are rewritten, and `idea`, `trouble`, `quality` and `sound` are added.

## 8. Sources

All outside pages were read on 2026-12-18.

**Internetová jazyková příručka (ÚJČ AV ČR)**

- [Konkurence předložek v(e) – na, do – na](https://prirucka.ujc.cas.cz/?id=640): there is no simple rule ("Jednoduché
  pravidlo … dát nelze"); `v`/`do` for the inside of a building, `na` for an institution, a workplace or a place of
  activity (`pracovat na fakultě`, `bydlet na koleji`, `jít na policii`); `pracovat na dole` is standard beside
  `pracovat v dole`; `sedět na baru`; `na horách` and `v horách`; `na metru` and `v metru`.
- Dictionary entries shown with a word, `https://prirucka.ujc.cas.cz/?slovo=<noun>` (the SSČ and SSJČ blocks), for
  `děj`, `halogen`, `hodina`, `hra`, `hvězda`, `individualita`, `knihovna`, `kolo`, `komunikace`, `konstrukce`,
  `kuchyně`, `náplň`, `obchod`, `objekt`, `opera`, `organismus`, `pasta`, `právo`, `póvl`: the senses quoted as SSČ in
  sections 5 and 6, and the check of nouns that were then left alone.

**Slovník spisovného jazyka českého (ÚJČ AV ČR)**

- `https://ssjc.ujc.cas.cz/search.php?heslo=<noun>&where=hesla&hsubstr=no` for `domácnost`, `důl`, `fotografie`,
  `hájovna`, `hazard`, `hudba`, `husa`, `huť`, `hvězdárna`, `chlad`, `chuť`, `kachna`, `kolej`, `kořen`, `králík`,
  `kritika`, `krůta`, `lokál`, `magie`, `mládí`, `móda`, `nestvůra`, `ohrada`, `organismus`, `pád`, `památka`,
  `planeta`, `pohled`, `prase`, `pravice`, `problematika`: the senses quoted as SSJČ, and the check of nouns that were
  then left alone.

**VALLEX 4.5 (ÚFAL MFF UK)**

- `https://ufal.mff.cuni.cz/vallex/4.5/generated/lexeme-entries/<id>.html` for `bojovat` (`bojov1`), `souhlasit`
  (`souhl1`), `zvítězit` (`zvite1`), `rozumět` (`rozum1`), `účastnit se` (`ucast1`), `navštěvovat` (`navst2`),
  `telefonovat` (`telef1`), `hýbat` (`hybat1`), `pohybovat` (`pohno1`), `pracovat` (`praco1`), `bydlet` (`bydle1`),
  `pomáhat` (`pomah2`), `ptát se` (`ptat-1`): the frames and the examples quoted in sections 3 and 4.

**Český národní korpus, SYN2020**

- Queried through [KonText](https://www.korpus.cz/kontext/query?corpname=syn2020) without an account. The queries
  (CQL), with the nouns as a list of lemmas in place of `N`:
  - places: `[lc="v|ve|na"][lemma="N" & tag="N...6.*"]`
  - `[lemma="účastnit|zúčastnit|zúčastňovat"] [lc="se"]? [tag="[AP].*"]{0,2} [lemma="N" & tag="N...2.*"]`
  - `[lemma="navštěvovat|navštívit"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N...4.*"]`
  - `[lemma="vrátit|vracet|jít|přijít|odejít|odcházet"] [lc="se"]? [lc="z|ze"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N...2.*"]`
  - `[lemma="souhlasit|nesouhlasit"] [lc="s|se"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N...7.*"]`
  - `[lemma="bojovat|zabojovat|vybojovat"] [lc="proti|s|se"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N...[37].*"]`
  - `[lemma="zvítězit|vítězit"] [lc="nad|nade"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N...7.*"]`
  - `[lemma="rozumět|porozumět"] [tag="[AP].*"]{0,2} [lemma="N" & tag="N...3.*"]`
  - `[lemma="nechat|nechávat|dát|dávat|mít|ponechat"] []{0,4} [lc="na"] [lc="pokoji"]`
  - The last one counts the idiom `nechat na pokoji`: 892 of the 1,147 hits of `na pokoji`.
- The counts catch a noun straight after the verb or preposition, with up to two adjectives or pronouns between. They
  miss freer word order, and `bojovat s chutí` (with gusto) is counted as fighting.

**Princeton WordNet 3.0**

- `lexnames(5WN)`, the man page `doc/man/lexnames.5` in
  [WordNet-3.0.tar.gz](https://wordnetcode.princeton.edu/3.0/WordNet-3.0.tar.gz): the 26 noun files (`noun.act`,
  `noun.attribute`, `noun.cognition`, `noun.event`, `noun.feeling`, `noun.motive`, `noun.phenomenon`, `noun.state`, …)
  and their one-line definitions, used as prior art for a flat list of noun classes. Its `noun.event` ("natural
  events") stands apart from `noun.act` ("acts or actions"). Which file a Czech noun would fall in is my reading, not
  WordNet's. The web page `https://wordnet.princeton.edu/documentation/lexnames5wn` refused an automated client (403),
  so the copy in Princeton's own distribution was read.

**The repo**

- `lists/cs/adjective-noun-declension.json` (working tree): the nouns, their categories and the 4,851 pairs.
- `docs/sentence-categories.md` (untracked): the definitions and rules the draft follows.
- `src/quizzes/adjective-noun-declension/governing-verbs.cs.ts`: the 47 governing verbs and their cases.
- `README.md` (*Data*, *Adjectives with nouns*, *Personal pronouns*, the scraper rules) and `GLOSSARY.md`: how a
  sentence is drawn, and the rule of 5 hits and 10% for a preposition's form (*Adjectives with nouns*).
- Issues #30, #31 and #32 of the repo: the category table, the fit rule and the draft table of verbs.
