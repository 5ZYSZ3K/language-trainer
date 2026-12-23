# Categories of the sentence quizzes

A **category** says what kind of thing a noun names. The sentence quizzes use it to keep their sentences sensible: a
governing verb or an adjective is drawn for a noun only when it fits the noun, and it fits when the two share a
category.

So a category on a noun is a promise. Every governing verb and every adjective that names the category will be drawn
with that noun: `pomáhat` with every `person`, `bydlet v` with every `building`, `hodný` with every `animal`.

Status: this is the list of #30, with `sound` added by #32 and `role`, `tree`, `container`, `dish`, `day` and
`artwork` by #35: 32 categories. The joins and the sentence quizzes read a noun's categories (#31), the governing
verbs name theirs (#32), and the adjectives name theirs (#35): 248 of the 426 name some. The others fit only the nouns
they name, on purpose: fixed collocations (`přídavný` names `jméno`), nouns with no category, and adjectives that no
whole category fits. `npm run report:cs:sentences` prints what the lists hold, to choose them from (see the README,
_Data_).

## The list

| Category     | Holds                                                                 | Examples                                |
| ------------ | --------------------------------------------------------------------- | --------------------------------------- |
| `person`     | people and human-like beings                                          | `advokát`, `babička`, `čert`            |
| `role`       | people named by a job, an office or the part they play                | `lékař`, `ministr`, `host`              |
| `animal`     | animals                                                               | `pes`, `motýl`, `mládě`                 |
| `group`      | people acting as one: organisations, institutions                     | `policie`, `mafie`, `banka`             |
| `plant`      | plants and fungi                                                      | `bříza`, `květina`, `hřib`              |
| `tree`       | trees                                                                 | `bříza`, `borovice`, `jedle`            |
| `body-part`  | parts of a body                                                       | `nos`, `krk`, `chvost`                  |
| `thing`      | objects one can hold or move                                          | `nůž`, `kufr`, `okno`                   |
| `container`  | things made to hold or carry other things                             | `láhev`, `hrnec`, `kufr`                |
| `vehicle`    | what one travels in or on                                             | `auto`, `loď`, `metro`                  |
| `clothing`   | what one wears                                                        | `čepice`, `kožich`, `plášť`             |
| `food`       | things eaten                                                          | `chléb`, `guláš`, `jablko`              |
| `dish`       | dishes and meals as they come to the table                            | `polévka`, `guláš`, `oběd`              |
| `drink`      | things drunk                                                          | `čaj`, `pivo`, `mléko`                  |
| `substance`  | materials and masses                                                  | `dřevo`, `písek`, `nafta`               |
| `building`   | buildings and rooms one is **in** (`v`, `do`)                         | `dům`, `kino`, `kuchyně`                |
| `area`       | areas one is **in** (`v`, `do`)                                       | `les`, `město`, `Evropa`                |
| `site`       | places one is **on** (`na`), built or not                             | `pošta`, `nádraží`, `náměstí`, `ostrov` |
| `water`      | bodies of water                                                       | `moře`, `jezero`, `potok`               |
| `event`      | occasions one takes part in and comes back from                       | `koncert`, `oslava`, `mše`              |
| `time`       | days, seasons, periods                                                | `pondělí`, `léto`, `hodina`             |
| `day`        | days and parts of a day                                               | `pondělí`, `den`, `odpoledne`           |
| `work`       | something written, said, drawn, composed or filmed                    | `kniha`, `film`, `otázka`               |
| `artwork`    | works made to be read, watched or listened to for themselves          | `kniha`, `film`, `píseň`                |
| `language`   | languages                                                             | `čeština`, `polština`                   |
| `field`      | fields of study, arts, sports and movements                           | `biologie`, `hudba`, `hokej`            |
| `term`       | grammar terms                                                         | `dativ`, `koncovka`, `hláska`           |
| `idea`       | what is laid down or held and can be agreed with: rules, goals, views | `pravidlo`, `cíl`, `pohled`             |
| `trouble`    | bad things one fights and can beat: problems, ills, dangers           | `problém`, `hlad`, `dluh`               |
| `measure`    | units, money, numbers                                                 | `litr`, `koruna`, `milion`              |
| `phenomenon` | what is seen in the sky or the weather, and fire                      | `mlha`, `duha`, `oheň`                  |
| `sound`      | what is heard: sounds, voices, music and works performed to be heard  | `hlas`, `hudba`, `píseň`                |

## Rules for every category

- **A noun has any number of categories, usually one or two.** Tag what the word names, in each of its common senses:
  `banka` is `group` and `building`, `kniha` is `thing`, `work` and `artwork`, `kuře` is `animal` and `food`, `jazyk`
  is `body-part` and `language`.
- **A noun may have none.** A noun that fits no category has an empty list. See _A noun with no category_ below.
- **The list is flat.** No category implies another, and a noun says every category it has: `kniha` is `thing`, `work`
  and `artwork`, `film` is `work` and `artwork` but not a `thing`, `jedle` is `plant` and `tree`. Some categories go
  with another as a rule, and their sections recommend giving a noun both (a `tree` is a `plant` too), but nothing
  requires it: an artificial Christmas tree is a tree that is not a plant.
- **Where a category has a test, every sentence of it must read well.** `trouble`, `idea`, `event` and `sound` are
  each defined by two sentences, and `role` by one. `havárie` is bad, but it is not `trouble`: `Zvítězím nad havárií`
  fails.
- **Places go by their preposition**, not by what they are made of. See `building`, `area` and `site` below.
- **When unsure, tag less.** A missing category only costs some sentences. A wrong one makes absurd ones, and nothing
  can exempt one noun from a verb that names its category.

## The categories one by one

### Living things

- **`person`**: a human, named by job, family tie, nationality or character (`advokát`, `babička`, `Čech`, `blbec`),
  and a human-like being (`čert`, `obr`, `nestvůra`). Someone who can be talked to, thanked or believed. Several
  people acting as one are a `group`. `hvězda` is `person` and `phenomenon`, the film star and the star in the sky.
- **`role`**: a person named by a job, an office or the part they play in an activity (`lékař`, `ministr`, `autor`,
  `host`, `hráč`). It fits if `Je tu jako …` reads well. Not a family tie, a friend, a nationality, a character or a
  human-like being (`babička`, `Čech`, `blbec`, `čert`). A role is a person too, as a rule: give it both.
- **`animal`**: an animal, its young and its diminutives (`pes`, `mládě`, `pejsek`, `medvídek`). An animal whose name
  is also the name of its meat gets `food` too: `kuře`, `kachna`, `husa`, `krůta`. `králík` and `prase` are `animal`
  alone.
- **`group`**: people acting as one: an organisation, an institution, a public (`policie`, `mafie`, `mládež`,
  `domácnost`). The test is whether it can be phoned, thanked or asked (`Telefonuji policii`). An institution usually
  gets the place it sits in as well: `banka` and `nemocnice` are `group` and `building`, `pošta` and `fakulta` are
  `group` and `site`.
- **`plant`**: a plant, a tree, a flower or a fungus, and a part that grows on one (`bříza`, `hřib`, `květ`, `poupě`,
  `kořen`). One that is eaten gets `food` too (`hřib`, `mák`). Fruit and vegetables are `food` alone (`jablko`,
  `mrkev`, `cibule`), and loose plant matter is a `substance` (`listí`, `chvojí`, `lýko`).
- **`tree`**: a tree (`bříza`, `borovice`, `jedle`, `osika`). Not a flower, a fungus, a shrub, a creeper or a part of a
  plant (`květina`, `hřib`, `kořen`). A tree is a plant too, as a rule: give it both.
- **`body-part`**: a part of a human or animal body (`nos`, `krk`, `chvost`, `nerv`). `kůže` is also a `substance`.

### Objects and matter

- **`thing`**: a countable physical object that no other category holds, `container` aside: a tool, a piece of
  furniture, an instrument, a container, a part of a house (`nůž`, `kufr`, `křeslo`, `housle`, `okno`). Most can be
  held or moved. The fixed ones are here too, for want of a better place (`pomník`, `podlaha`, `hydrant`). An object
  that carries content is also a `work` (`kniha`, `mapa`, `obraz`, `dopis`, `noviny`). `knihovna` is `thing` and
  `building`, the bookcase and the library.
- **`container`**: a thing made to hold or carry other things, a vessel or a case (`láhev`, `hrnec`, `koš`, `kufr`,
  `dřez`). Not furniture with shelves or drawers (`police`, `prádelník`, `knihovna`), a hose or a trap. A container is
  a thing too, as a rule: give it both.
- **`vehicle`**: what one travels in or on, and a machine that drives (`auto`, `loď`, `metro`, `bagr`,
  `lokomotiva`). It is what `jet` takes in the instrumental (`Jedu autem`), so `kolo` is a `thing` alone: `Jedu kolem`
  reads as "I drive past", and a bike is `jet na kole`.
- **`clothing`**: what one wears, one piece or all of it (`čepice`, `kožich`, `oděv`, `prádlo`).
- **`food`**: what is eaten: a dish, an ingredient, a fruit or a vegetable (`guláš`, `mouka`, `jablko`). `oběd` is
  `food`, `dish` and `event`, `konzerva` and `náplň` are `thing` and `food`, `pasta` is `food` and `substance`.
- **`dish`**: a dish or a meal as it comes to the table, cooked (`polévka`, `guláš`, `lečo`, `oběd`, `jídlo`). Not an
  ingredient, a fruit or a vegetable, bread, sausage or a cake (`mouka`, `jablko`, `chléb`, `párek`, `koláč`). A dish
  is food too, as a rule: give it both.
- **`drink`**: what is drunk (`čaj`, `káva`, `pivo`, `grog`).
- **`substance`**: a material or a mass that is not counted: what things are made of, and what is poured, spread or
  burnt (`dřevo`, `měď`, `písek`, `nafta`, `nikotin`). Not what is eaten or drunk. `kámen` is `thing` and
  `substance`.

### Places

- **`building`**: a building or a room one is **in**: `Bydlím v …`, `Jdu do …` (`dům`, `obchod`, `hospoda`, `kuchyně`,
  `pokoj`). A building that Czech puts with `na` is a `site` instead. `opera` is `building`, `work`, `artwork` and
  `sound`.
- **`area`**: a stretch of land or a bounded space one is **in**: a town, a region, a forest, a corner (`město`,
  `les`, `Evropa`, `jeskyně`, `kout`).
- **`site`**: a place one is **on**: `Pracuji na …`. A square, a station, a hill, an island, a pitch (`náměstí`,
  `nádraží`, `hora`, `ostrov`, `hřiště`), and the buildings and institutions that take `na` (`pošta`, `fakulta`,
  `hrad`, `policie`, `ambasáda`). A noun that is usual with both prepositions gets both: `chata`, `hvězdárna` and
  `huť` are `building` and `site`, `poušť` and `důl` are `area` and `site`.
- **`water`**: a body of water (`moře`, `jezero`, `potok`). Kept apart from `area` so that nobody lives in one or
  walks into one: one lives by it or goes across it.

### What happens, and when

- **`event`**: an occasion one takes part in and comes back from (`koncert`, `oslava`, `konference`, `mše`), and a
  sport or an activity one joins (`hokej`, `běh`, `cvičení`). It fits if `Účastním se …` and `Vracím se z …` both
  read well. What merely happens (`havárie`, `pohroma`, `pád`) or is simply done (`chůze`, `odjezd`, `likvidace`) is
  not an event: `Účastním se pádu`, `Vracím se z chůze`. `cesta` is `site` and `event`; `práce`, `prezentace` and
  `cvičení` are `event` and `work`, and `hra` is `event`, `work` and `artwork`; a sport is `event` and `field`;
  `hodina` is `event` and `time`.
- **`time`**: a day, a part of the day, a season or a period (`pondělí`, `odpoledne`, `léto`, `hodina`, `milénium`).
  `měsíc` is `time` and `phenomenon`, the month and the moon. `mládí` is not a `time` (`minulé mládí`) and has no
  category. `dovolená` and `prázdniny` are a `time` alone, not an `event`: one comes back from them, but
  `Účastním se dovolené` fails the test.
- **`day`**: a day, a day of the week or a part of a day (`pondělí`, `den`, `odpoledne`, `noc`): what a calendar or a
  clock names. Not a season or a span (`léto`, `doba`, `měsíc`, `milénium`). A day is a time too, as a rule: give it
  both.

### Words and knowledge

- **`work`**: something written, said, drawn, composed or filmed: it has an author and it can be read, heard or
  watched (`báseň`, `film`, `píseň`, `otázka`, `odpověď`, `heslo`). The copy one holds in the hand is a `thing` too
  (`kniha`, `mapa`, `pohlednice`, `dopis`, `časopis`, `noviny`, `fotografie`). A work performed to be heard is a
  `sound` too (`píseň`, `báseň`, `pohádka`, `opera`). The position a text takes is an `idea` too (`kritika`,
  `odpověď`, `poznámka`, `harmonogram`).
- **`artwork`**: a work made to be read, watched or listened to for itself: a book, a film, a song, a poem, a tale, a
  picture (`kniha`, `film`, `píseň`, `obraz`). Not a message, a question, a plan or a document (`dopis`, `odpověď`,
  `harmonogram`, `mapa`). An artwork is a work too, as a rule: give it both.
- **`language`**: a language (`čeština`, `angličtina`), and `jazyk` itself.
- **`field`**: a field of study, a school subject or an art (`biologie`, `dějepis`, `hudba`), a sport as a discipline
  (`fotbal`, `hokej`, `golf`, each also an `event`), a movement or a doctrine (`poetismus`, `postmodernismus`), and
  `obor` itself. It fits if `Rozumím …` and `moderní …` read well. `literatura` is `work`, `artwork` and `field`;
  `komunismus`, `nihilismus` and `právo` are `field` and `idea`.
- **`term`**: a term of grammar (`dativ`, `koncovka`, `hláska`, `plurál`), and `pojem` itself. A term that is also an
  everyday word gets its everyday category too, if it has one: `kořen` is `plant` and `term`, `lokál` is `building`
  and `term`, `konstrukce` is `thing` and `term`, `objekt` is `thing`, `building` and `term`. `pád`, `jméno` and
  `forma` are `term` alone: the fall, the good name and the good shape have no category.
- **`idea`**: something laid down or held that one can agree with and understand: a rule, a goal, a plan, a view, a
  right, a doctrine (`pravidlo`, `cíl`, `postup`, `pohled`, `právo`, `komunismus`). It fits if `Souhlasím s …` and
  `Rozumím …` both read well. A word one understands but does not agree with is a `term` (`pojem`), a movement in the
  arts is a `field` (`poetismus`), and a good state or a quality has no category (`zdraví`, `klid`, `pravda`).
  `mechanismus` is `thing` and `idea`. No adjective of meaning fits an `idea` as a whole (`základní`, `hlavní` and
  `správný` each fit about half of them); the adjectives of order and of judgment do (`další`, `poslední`, `dobrý`,
  `zajímavý`).

### Trouble, amounts, the sky and sounds

- **`trouble`**: a bad thing one has or faces and can fight and beat: a problem, an illness, a bad state, a danger, a
  nuisance (`problém`, `hlad`, `kašel`, `panika`, `nebezpečí`, `hluk`, `hazard`). It fits if `Bojuji proti …` and
  `Zvítězím nad …` both read well. A mistake one makes or an accident that just happens is not `trouble` (`chyba`,
  `omyl`, `nedorozumění`, `nesmysl`, `havárie`, `pohroma`): it is feared and regretted, not fought, and has no
  category. `dluh` is `trouble` and `measure`, `oheň` is `trouble` and `phenomenon`.
- **`measure`**: a unit, an amount, money or a number (`litr`, `hektar`, `milion`, `číslo`, `peníze`, `hlt`), and
  money owed or owned (`hypotéka`, `podíl`). `koruna` is `thing` and `measure`, the crown and the coin.
- **`phenomenon`**: what is seen in the sky or the weather, and fire (`mlha`, `duha`, `nebe`, `hvězda`, `mrazík`,
  `oheň`). It fits if `Dívám se na …` reads well outdoors. What is heard is a `sound` (`hlas`, `hluk`), and what is
  felt is not a phenomenon either: `chlad` is `trouble`.
- **`sound`**: what is heard: a sound, a voice, music, and a work performed to be heard (`hlas`, `halas`, `chichot`,
  `hluk`, `hudba`, `píseň`, `báseň`, `pohádka`, `koncert`). It fits if `Slyším …` and `Poslouchám …` both read well,
  and the noun names what is heard, not who or what makes it: `hlas`, not `babička`; `hudba`, not `housle`. A work that
  is read or watched rather than heard is not a `sound` (`kniha`, `film`). `hluk` is `trouble` and `sound`, `hudba`
  `field` and `sound`, `koncert` `event` and `sound`; `hlas`, `halas` and `chichot` are `sound` alone.

## A noun with no category

A noun that fits none of the 32 has `"categories": []`. That is a decision, not a gap: the key is still required, and
a missing key is a mistake.

Such a noun is fitted only by a governing verb without categories (one that goes with anything, like `mluvit o` or
`myslet na`) and by an adjective that names it.

There used to be a category for these, `abstract`. It held 71 nouns that shared no verb and no adjective, so it
promised nothing, and it was removed. The list has 161 nouns with no category. The 38 of #30 are of these kinds:

- **qualities and faculties:** `čich`, `fantazie`, `humor`, `hygiena`, `chuť`, `imunita`, `kvalita`, `péče`, `praxe`,
  `zdraví`
- **states and feelings:** `klid`, `legrace`, `mládí`, `mysl`, `naděje`, `choutka`, `hypnóza`
- **mistakes and mishaps:** `chyba`, `omyl`, `nedorozumění`, `nesmysl`, `havárie`, `pohroma`
- **acts:** `chůze`, `odjezd`, `likvidace`, `pomoc`, `komunikace`, `obrat`
- **the rest:** `civilizace`, `část`, `děj`, `div`, `individualita`, `konec`, `linie`, `náhoda`, `pravda`

The other 123 came with the nouns of the rescrape (#4). They are listed, with the adjectives that name them, in
`docs/research/new-nouns-categories-and-remarks.md`, *Nouns no adjective would fit*.

None of these kinds is a category, because no governing verb and no adjective would name it as a whole. Abstract nouns
take their adjectives as fixed collocations (`vlčí hlad`, `holá pravda`, `svatý klid`), so only a verb can tell them
apart. A new category is worth adding only when a verb or an adjective will name all of it: the sounds (`hlas`,
`halas`, `chichot`) were such a kind until `poslouchat` named them all, and are `sound` now (#32).
