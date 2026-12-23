# The new nouns and verbs: categories, remarks and a check of the verbs

Research note, 2026-12-23. The noun dataset holds 670 nouns that are not on the noun list
(`lists/cs/sentence-nouns.json`): 411 came with the forced rescrape (`842d90e`) and 259 were scraped earlier in
December. The verb rescrape (`a9a9bb7`) added 89 verbs. This note asks three things: which `categories` each of the 670
nouns should get to join the sentence quizzes, which of their variants need remarks (#4), and whether the 89 verbs teach
only correct Czech. It changes nothing in the repo: every change below is a proposal for the owner, who judges the
Czech (#4 is `ready-for-human`).

The standard throughout is the owner's: the dictionaries (SSČ, SSJČ and the příručka, as kept in `source-material/`)
decide what is correct, and SYN2020 only shows use. A form the corpus barely uses may be called a dead rule, but it
stays correct; a form the dictionaries call wrong stays wrong however common it is. Every call that rests on reading
the Czech rather than on a source says "judgment".

## Outcome

Decided with the owner on 2026-12-23, after this note was written: the proposals are applied as the note makes them,
and every open question takes the note's proposal unless it says otherwise below. The data now holds the decisions;
this note stays as the record of the evidence. Where the two differ, the data is right.

- **Categories.** The 660 nouns of the first *Ready to paste* block are on the noun list with the categories proposed,
  and the 123 of them with no category are named by the adjectives suggested for them, the four weak ones included.
  The noun list has 1302 nouns, 161 of them with no category. The 10 held nouns stay off: `ruka`, `noha` and `nožička`
  wait for the dual (#40), `rok`, `sen`, `míra`, `výklad` and `vepř` for the restricted forms (#41), and `tucha` and
  `černoušek` stay off. `číslo` keeps `measure` alone for now (categories question 10).
- **Remarks.** `non-final` goes on the `-u` of the 35 new nouns that are not animals (70 remarks). The animals get
  none: it was taken off the 20 on the noun list (40 remarks) and not given to the 8 new ones. `dual` goes on the 9
  variants of its table, the two only variants of `ruka` included (remarks question 3). `meaning` goes on `manžel` and
  `bratr`, with the explanations drafted above, and, from the appendix, on `dáma`'s `gen-pl` `dám`, with an
  explanation of its own (a woman is only `dam`; the chess queen and the card take both).
- **No remark, decided.** `kuchyně`'s `gen-pl` `kuchyň`: the entry's note is about the headword's variant `kuchyň`,
  whose forms the item does not hold, not about the genitive plural. The flagged `meaning` remarks (`míra`, `vepř`,
  `rameno`), the forms tied to a phrase or a sense, and every variant with a style label, the appendix's included, have
  no remark until #41 designs one. A verb variant cannot have one: that is #39.
- **Verbs.** `chtít se` and `navštěvovat se` are off the verb list and out of the verb dataset. `uhadovat` and
  `zesinat` stay.
- **New issues.** #40: the dual in the sentence quizzes. #41: noun variants that the dictionaries restrict to a phrase,
  a sense or a style.

## In short

- **Categories.** 660 of the 670 nouns are ready to paste into the noun list: 537 with categories, 123 with none (each
  of those with suggested adjectives to name it, so that the join does not stop). 10 are held: three duals (`ruka`,
  `noha`, `nožička`), five with a variant that a dictionary gives only to another sense or a set phrase (`výklad`,
  `rok`, `míra`, `sen`, `vepř`), and `tucha` and `černoušek`. No proposed category gives a wrong pair; the absurd ones
  are listed.
- **Remarks.** 49 of the 670 nouns get remarks, 111 in all, with the three codes there are: `non-final` on the `-u`
  of 43 `pán`-pattern nouns, following the owner's 74; `dual` on `noha`, `ruka`, `nožička` and `rameno`; `meaning` on
  `manžel` and `bratr`, with their explanations drafted in `en` and `cs`, and on `míra`, `vepř` and `rameno` if the
  owner takes them.
- **Animals and `non-final`** (a follow-up check). On animals, `-u` in the dative and locative singular is a standard
  variant at the end of a phrase too: the dictionaries use it so (`jet na slonu`), the corpus tags it as an equal
  variant, and the construction the remark names hardly occurs with animals. So the follow-up proposes no `non-final`
  on animals: it takes the remark off the 20 on the noun list (40 remarks) and leaves it off 8 of the 43 new nouns,
  which brings the new `non-final` remarks to 70 on 35 nouns.
- **Verbs.** Drop `chtít se` and `navštěvovat se`: the adapter added `se` to every form of the plain verb, and neither
  exists in all six persons (`chci se`, `navštěvuji se`). The other 87 are correct; `uhadovat` and `zesinat` are rare
  or bookish.
- **What the codes cannot say yet.** Forms tied to one phrase or sense (`roka`, `sna`, `snách`, `měrou`, `výkladě`,
  `vepřovi`), and style labels on noun and verb variants (`sousedi`, `Řeci`, `rodičové`, `-uju`, `píši`). None of these
  is an error by the dictionaries. They are questions, not proposals.

## Where the two parts meet

The note was written as two parts, the categories and the remarks with the verbs, and merged. Where they touch:

- **`sen` and `vepř` are held, like `rok`.** The categories part holds a noun when the joins would accept a variant that
  a dictionary gives only to another sense or a set phrase (`výkladě`, `roka`, `měrou`; categories question 12). The
  remarks part found two more of the same kind: `sen`'s `sna` and `snách` (only `ze sna`, `ve snách`) and `vepř`'s
  `vepřovi` (only when the pig is personified). The same rule holds them too; they were moved to the held block when
  the parts were merged, and the counts in the categories part were changed to match.
- **`výkladě` is one more form of that kind.** The remarks part does not list it under *Forms tied to one
  preposition*: SSJČ gives `-ě` to the shop window only. So one decision covers `roka`, `sna`, `snách`, `měrou`,
  `měrám`, `měrách`, `výkladě` and `vepřovi`: remarks questions 1 and 5 and categories question 12 are the same
  question.
- **The duals agree.** Both parts keep `noha`, `ruka` and `nožička` off the noun list, because a `dual` remark in
  `ins-pl` stops the join, and both let `rameno` on, because its dual is only in `gen-pl` and `loc-pl` (remarks
  question 4).
- **`bratr` and `manžel` go on the list with their `meaning` variants.** The categories part checked them by the same
  rule and did not hold them: `bratří` and `manželové` are forms of the senses that their categories name. The joins
  would accept them with no remark shown (remarks question 5).
- **`černoušek`** gets `non-final` remarks in the noun dataset, but is held off the noun list (categories question 8).
  The two do not depend on each other: the noun quiz reads every noun of the dataset.

The categories part's questions and the remarks part's questions are numbered separately; "categories question n" and
"remarks question n" refer to them.

## Categories of the new nouns

The noun dataset (`data/cs/prirucka/noun-declension.json`) holds 1,312 items, and
642 of them are on the noun list (`lists/cs/sentence-nouns.json`). This part proposes `categories` for the other
670, so that they can join the sentence quizzes. 411 of them came with `842d90e` (*chore: rescrape all
nouns*) and 259 were in the dataset before it (compared with `git show
842d90e~1:data/cs/prirucka/noun-declension.json`). It changes nothing in the repo: every line below is a proposal for
the owner, who judges the Czech.

**Verdict.**

- **545 of the 670 nouns get at least one category, and 125 get none** (401 get one, 133
  get two, 11 get three). Of the 125 with none, 87 came with `842d90e` and 38
  earlier. The count per category:

| Category | Nouns | Category | Nouns |
| --- | ---: | --- | ---: |
| `person` | 102 | `area` | 10 |
| `role` | 57 | `site` | 31 |
| `animal` | 23 | `water` | 6 |
| `group` | 10 | `event` | 30 |
| `plant` | 10 | `time` | 27 |
| `tree` | 2 | `day` | 6 |
| `body-part` | 21 | `work` | 35 |
| `thing` | 83 | `artwork` | 9 |
| `container` | 12 | `language` | 3 |
| `vehicle` | 8 | `field` | 16 |
| `clothing` | 9 | `term` | 36 |
| `food` | 31 | `idea` | 13 |
| `dish` | 7 | `trouble` | 13 |
| `drink` | 9 | `measure` | 11 |
| `substance` | 10 | `phenomenon` | 7 |
| `building` | 38 | `sound` | 15 |

- **No noun needs `plural-gender`.** The list gives it only where the plural agrees in another gender (`dítě`, `dóže`;
  README, *Data*). The neuter nouns in `-ě` that might look alike keep neuter plurals in the dataset (`děvčata`,
  `štěňata`, `vnoučata`, `housata`, `nemluvňata`, `rajčata`).
- **10 nouns are held back.** 3 would stop the join once issue #4 marks their dual (`ruka`, `noha`, `nožička`),
  and 7 wait for the owner (`výklad`, `rok`, `míra`, `sen`, `vepř`, `tucha`, `černoušek`; questions 8 and 12;
  `sen` and `vepř` were moved here when the parts were merged, see *Where the two parts meet*). The other 660
  are in the first block of *Ready to paste*.
- **The 123 nouns of that block with no category need an adjective that names them**, or
  `npm run join:cs:adjectives` stops (README, *Adding verbs and nouns*). Every one has a suggestion from the adjective
  list below; 4 of them are weak.
- **No proposed category gives a wrong pair.** The wrong ones were avoided by leaving a category out (`Jedu rogalem`,
  `Jedu snowboardem`). 14 sets of pairs are absurd and 22 unusual, all by judgment. 11 of the 14 absurd sets have a
  like pair on the list already; the other 3 are questions 7 and 11. Unusual pairs stay, as the owner decided in #32.
- **13 questions for the owner**, at the end.

### How it was checked

1. **Senses.** Each noun was read in its entry in `source-material/cs/prirucka/noun-declension.json` (the příručka's
   examples and notes) and in `source-material/cs/prirucka/noun-declension.dictionaries.json` (SSČ, SČS and SSJČ as
   the příručka shows them). No dictionary site was requested.
2. **Categories.** Each noun was put in the categories of `docs/sentence-categories.md` by its definitions, its tests
   (`role`, `event`, `trouble`, `idea`, `field`, `sound`, `phenomenon`), its rule for places (the preposition decides)
   and its rule *when unsure, tag less*. Where the noun list already decides a like noun, the note says "like `x`".
3. **The promise.** For every proposed category, every governing verb that names it
   (`src/quizzes/adjective-noun-declension/governing-verbs.cs.ts`) and every adjective of
   `lists/cs/sentence-adjectives.json` that names it was read with the noun. A bad pair is graded as in
   `docs/research/noun-categories-review.md`: **wrong** Czech, **absurd**, or **unusual** (correct and imaginable). The
   owner keeps poetic and unusual pairs (`docs/research/governing-verb-categories-corpus-check.md`, *Outcome*), so only
   a wrong pair changes a proposal; an absurd pair with no like pair on the list is put to the owner as a question.
4. **The corpus.** SYN2020 was asked only where a call was in doubt: 14 queries, 28 requests, through the shared
   client. Each query took all the candidates of its test at once, plus nouns of the list to compare, so one breakdown
   stands for all comparable nouns; it is given in full below. A place takes a second preposition at 5 hits and a 10%
   share, the rule `docs/research/noun-categories-review.md` (part C) uses, and only when that preposition goes with
   the same sense (question 10 there: `bar`, `pokoj`, `hora` got no second place category). Counts are of lemmas, so
   they mix senses; every call that rests on reading the pairs says "judgment".
5. **The joins.** README, *Data* (*Adjectives with nouns*), was read for what the join refuses. Every `ins-pl` of the
   670 items was checked for a dual. The nouns with more than one variant in a cell were listed, and those whose
   variants looked bound to one sense or phrase were read against the dictionaries.
6. **Order and fit.** The JSON blocks are sorted with `Intl.Collator('cs')`, which gives the noun list's own order
   (checked on its 642 nouns), and laid out by the repo's Prettier. Each noun's categories follow the order of the 32
   in `docs/sentence-categories.md`, as on the list (all but `pravice`). A script checked the first block against the
   README's fit rule: with the adjectives suggested below, every noun has an adjective that fits it, its gender is the
   dataset's, and no `ins-pl` holds a dual.

Limits. The Czech judgments are mine, and no native speaker checked them. Only one concordance was read (Q14).

**The corpus results** (SYN2020, 2026-12-23; queries in *Sources*):

- **Q1**, `v`/`ve` against `na` before the locative:

| Noun | `v`/`ve` | `na` | `na` share |
| --- | ---: | ---: | ---: |
| `svět` | 4,655 | 9,580 | 67% |
| `oblast` | 12,182 | 47 | 0% |
| `země` | 5,108 | 6,166 | 55% |
| `ulice` | 3,332 | 5,125 | 61% |
| `škola` | 5,023 | 890 | 15% |
| `zahrada` | 1,529 | 2,241 | 59% |
| `příroda` | 2,588 | 41 | 2% |
| `prostor` | 1,963 | 31 | 2% |
| `půda` | 590 | 1,302 | 69% |
| `univerzita` | 3 | 1,827 | 100% |
| `sever` | 0 | 1,791 | 100% |
| `jih` | 3 | 1,698 | 100% |
| `střecha` | 133 | 1,534 | 92% |
| `západ` | 9 | 1,593 | 99% |
| `vesnice` | 932 | 558 | 37% |
| `zámek` | 470 | 919 | 66% |
| `sál` | 1,050 | 139 | 12% |
| `muzeum` | 1,100 | 6 | 1% |
| `kabina` | 1,045 | 6 | 1% |
| `stanice` | 317 | 728 | 70% |
| `sklep` | 1,018 | 0 | 0% |
| `fronta` | 580 | 424 | 42% |
| `úřad` | 363 | 608 | 63% |
| `scéna` | 93 | 835 | 90% |
| `galerie` | 710 | 61 | 8% |
| `vysočina` | 1 | 725 | 100% |
| `ústav` | 638 | 65 | 9% |
| `republika` | 689 | 7 | 1% |
| `patro` | 542 | 153 | 22% |
| `farma` | 9 | 584 | 98% |
| `šatna` | 546 | 3 | 1% |
| `čtvrť` | 524 | 4 | 1% |
| `ordinace` | 517 | 0 | 0% |
| `bazén` | 449 | 16 | 3% |
| `ves` | 346 | 106 | 23% |
| `říše` | 430 | 8 | 2% |
| `sídliště` | 26 | 406 | 94% |
| `schodiště` | 4 | 353 | 99% |
| `zastávka` | 43 | 314 | 88% |
| `samota` | 71 | 202 | 74% |
| `skleník` | 250 | 1 | 0% |
| `železnice` | 0 | 246 | 100% |
| `vstup` | 77 | 128 | 62% |
| `severovýchod` | 0 | 186 | 100% |
| `kanál` | 89 | 92 | 51% |
| `vrch` | 1 | 158 | 99% |
| `vchod` | 142 | 3 | 2% |
| `severozápad` | 0 | 136 | 100% |
| `staveniště` | 0 | 124 | 100% |
| `tiskárna` | 90 | 27 | 23% |
| `přehrada` | 30 | 75 | 71% |
| `zeměkoule` | 1 | 96 | 99% |
| `vrátnice` | 35 | 61 | 64% |
| `kontrola` | 46 | 46 | 50% |
| `skladiště` | 88 | 0 | 0% |
| `pastva` | 1 | 60 | 98% |
| `sekretariát` | 11 | 35 | 76% |
| `seník` | 18 | 13 | 42% |
| `tvrz` | 10 | 12 | 55% |
| `solárium` | 16 | 0 | 0% |
| `úhor` | 2 | 8 | 80% |
| `pažit` | 0 | 4 | 100% |
| `pódium` | 0 | 0 | – |
| `hůrka` | 0 | 0 | – |
| `velehora` | 0 | 0 | – |

  Q1 found no locative of `pódium`, `hůrka` or `velehora` (none is a lemma in that form there); Q2 counts their forms.
- **Q2**, the same by word form: `v kabině` 1028, `na pódiu` 913, `v bazénu` 406, `ve výtahu` 219, `na samotě` 186, `ve vchodu` 118, `na vrátnici` 74, `v samotě` 70, `na pastvě` 59, `na stupínku` 53, `na pódiích` 37, `ve vrátnici` 35, `na podiu` 19, `v seníku` 14, `na seníku` 13, `ve velehorách` 13, `na tvrzi` 12, `na hůrce` 8, `v tvrzi` 6, `na úhoru` 6, `na bazénu` 6, `na kabině` 5, `ve tvrzi` 4, `v hůrce` 4, `na vchodu` 3, `na pažitu` 3, `na výtahu` 2, `v úhoru` 2, `ve kabině` 1, `v pódiu` 1, `v pastvě` 1, `na hůrkách` 1.
- **Q3**, `účastnit se` + genitive: `soutěž` 174, `projekt` 53, `kurz` 34, `diskuse` 29, `schůzka` 28, `seminář` 27, `pohřeb` 26, `volba` 26, `schůze` 24, `válka` 24, `výstava` 21, `přednáška` 20, `příprava` 18, `veletrh` 17, `svatba` 15, `shromáždění` 14, `představení` 13, `večeře` 12, `zápas` 8, `koncert` 8, `rozhovor` 8, `test` 6, `seriál` 5, `zkouška` 5, `výlet` 5, `studium` 4, `vernisáž` 4, `večer` 4, `vyučování` 3, `kontrola` 3, `procházka` 2, `oběd` 2, `scéna` 2, `sympozium` 1, `vyšetření` 1, `svátek` 1, `kroužek` 1, `komedie` 1, `zábava` 1, `svačina` 1, `tělocvik` 1, `snídaně` 1, `víkend` 1, `sport` 1, `čtení` 1, `sňatek` 1; no hit: `diskotéka`, `diskuze`, `veselka`, `vandr`, `Vánoce`, `tenis`, `ping-pong`, `přestávka`, `fronta`, `referát`, `zápočet`.
- **Q4**, `vrátit se z`: `válka` 36, `procházka` 32, `výlet` 26, `fronta` 15, `oběd` 15, `víkend` 11, `pohřeb` 9, `večeře` 9, `schůze` 8, `studium` 7, `koncert` 6, `schůzka` 5, `zábava` 5, `diskotéka` 4, `představení` 4, `zápas` 4, `zkouška` 3, `přestávka` 3, `výstava` 3, `soutěž` 2, `vandr` 2, `veletrh` 2, `snídaně` 2, `vyšetření` 2, `tělocvik` 2, `shromáždění` 2, `sympozium` 2, `vernisáž` 1, `příprava` 1, `volba` 1, `seminář` 1, `kontrola` 1, `tenis` 1, `vyučování` 1, `kroužek` 1, `svatba` 1; no hit: `přednáška`, `diskuse`, `rozhovor`, `kurz`, `test`, `sňatek`, `veselka`, `svačina`, `Vánoce`, `svátek`, `ping-pong`, `sport`, `večer`, `čtení`, `referát`, `zápočet`, `projekt`, `seriál`, `komedie`, `scéna`.
- **Q5**, `bojovat proti`: `komunismus` 8, `změna` 7, `válka` 6, `nacismus` 5, `zločin` 3, `únava` 3, `předsudek` 3, `zájem` 2, `vetřelec` 2, `demokracie` 2, `smrt` 2, `strach` 2, `rival` 2, `utrpení` 2, `trest` 1, `touha` 1, `alergie` 1, `diktátor` 1, `zima` 1; no hit: `horečka`, `žízeň`, `cholera`, `mor`, `protivítr`, `vítr`, `záplava`, `smetí`, `samota`, `pýcha`, `vada`, `úraz`, `škoda`, `dilema`, `prohra`, `vražda`, `déšť`, `bouřka`, `nálada`, `stav`, `situace`, `krev`, `výjimka`, `kontrola`, `správa`, `láska`, `potřeba`, `zodpovědnost`, `nepřítomnost`, `výsledek`, `úspěch`, `stigma`, `tíha`, `ticho`, `povyk`, `řádění`, `protivník`, `vlk`, `vosa`, `moucha`, `realismus`, `romantismus`, `sionismus`, `průmysl`, `internet`, `televize`, `rádio`.
- **Q6**, `zvítězit nad`: `strach` 9, `rozum` 7, `smrt` 6, `příroda` 3, `touha` 2, `potřeba` 2, `protivník` 1, `osud` 1, `láska` 1, `čas` 1; no hit: `únava`, `alergie`, `horečka`, `zima`, `žízeň`, `zločin`, `předsudek`, `utrpení`, `cholera`, `mor`, `válka`, `protivítr`, `vítr`, `záplava`, `smetí`, `samota`, `pýcha`, `vada`, `úraz`, `škoda`, `trest`, `dilema`, `prohra`, `vražda`, `déšť`, `bouřka`, `demokracie`, `nálada`, `stav`, `situace`, `změna`, `krev`, `výjimka`, `kontrola`, `zájem`, `zodpovědnost`, `nepřítomnost`, `výsledek`, `úspěch`, `stigma`, `tíha`, `ticho`, `povyk`, `řádění`, `vetřelec`, `diktátor`, `rival`, `vlk`, `vosa`, `moucha`, `komunismus`, `nacismus`, `cit`, `život`, `svět`.
- **Q7**, `jet` + instrumental: `vlak` 284, `taxík` 100, `tramvaj` 86, `výtah` 64, `vůz` 64, `spoj` 6, `trolejbus` 5, `ponorka` 1; no hit: `rogalo`, `přípoj`, `taxi`, `snowboard`, `kabina`, `stroj`, `železnice`.
- **Q8**, frequency as a noun, under 100 occurrences: `préteritum` 4, `staroslověnština` 11, `staročeština` 11, `šťoural` 13, `dubleta` 14, `prézens` 17, `dévédéčko` 23, `tucha` 24, `vokativ` 24, `ptakopysk` 26, `znělost` 26, `otvůrek` 28, `šibal` 30, `verbum` 32, `příslovce` 34, `řinkot` 36, `rentiér` 37, `tiára` 37, `černoušek` 38, `rogalo` 40, `volnomyšlenkář` 42, `prsteník` 45, `protivítr` 46, `bídník` 48, `vykání` 49, `singulár` 53, `vandr` 53, `zápočet` 53, `paklíč` 55, `propisovačka` 60, `pianistka` 61, `tuha` 63, `vysokoškolačka` 65, `pažit` 66, `fitcentrum` 68, `jehňátko` 68, `hůrka` 71, `lakomec` 76, `begonie` 77, `velehora` 78, `válenda` 78, `Středoevropan` 82, `azbuka` 93, `sionismus` 93, `přípoj` 94, `ping-pong` 98. Not found as nouns: `skripta`, `tisíc`, `pódium` (SYN2020 tags
  `tisíc` as a numeral; `pódium` was counted by form in Q2; `skripta` needed no count).
- **Q9**, the forms of `house`: `house` 238, `housata` 18, `housat` 9, `housátka` (lemma `housátko`) 7, `housete` 3,
  `housaty` 2.
- **Q10**, `souhlasit s`: `návrh` 32, `změna` 21, `rozhovor` 13, `plán` 12, `výsledek` 8, `způsob` 7, `výklad` 3, `volba` 3, `řešení` 2, `situace` 2, `kontrola` 2, `směr` 1, `zadání` 1, `text` 1, `výhrada` 1, `seznam` 1, `úkol` 1, `řád` 1, `projekt` 1, `výraz` 1, `taktika` 1; no hit: `demokracie`, `svoboda`, `rozvrh`, `přikázání`, `recenze`, `formulace`, `příklad`, `zpráva`, `referát`, `přehled`, `varianta`, `kombinace`, `realismus`, `romantismus`, `sionismus`, `předsudek`, `smysl`, `stav`, `výjimka`, `zápor`, `trest`, `cyklus`, `kurz`, `test`, `význam`, `tvorba`, `komedie`, `poezie`, `umění`.
- **Q11**, `studovat`: `medicína` 145, `umění` 38, `žurnalistika` 30, `sociologie` 24, `technika` 21, `zpěv` 19, `život` 13, `text` 12, `seznam` 7, `tabulka` 4, `němčina` 3, `učebnice` 2, `sport` 2, `ruština` 2, `svět` 2, `tělocvik` 1, `specializace` 1, `zpráva` 1, `slovník` 1, `vaření` 1, `řeč` 1, `poezie` 1, `recenze` 1, `příroda` 1, `slovo` 1; no hit: `pravopis`, `výslovnost`, `azbuka`, `realismus`, `romantismus`, `sionismus`, `disciplína`, `průmysl`, `staročeština`, `staroslověnština`, `tenis`, `demokracie`, `rozvrh`, `přehled`, `skripta`.
- **Q12**, `poslouchat`: `rádio` 106, `zpráva` 91, `přednáška` 68, `rozhovor` 63, `řeč` 59, `výklad` 34, `ticho` 18, `zpěv` 16, `tón` 14, `melodie` 7, `vítr` 6, `symfonie` 5, `text` 5, `déšť` 5, `televize` 4, `smích` 3, `referát` 3, `telefon` 2, `žvanění` 2, `vlna` 1, `seriál` 1, `šelest` 1, `poezie` 1, `povyk` 1, `řinkot` 1; no hit: `jásot`, `bouřka`, `flétna`, `klavír`, `filharmonie`, `komedie`, `horor`, `román`, `video`, `přízvuk`, `výslovnost`, `internet`.
- **Q13**, `jíst`: `večeře` 30, `zelenina` 30, `sendvič` 29, `porce` 28, `sýr` 22, `pizza` 22, `zmrzlina` 20, `salát` 17, `svačina` 15, `snídaně` 14, `dort` 11, `vejce` 9, `rýže` 8, `rohlík` 7, `tráva` 7, `salám` 6, `řízek` 5, `med` 4, `šunka` 4, `rajče` 3, `knedlík` 3, `sardinka` 2, `pečeně` 2, `víno` 2, `olej` 1, `kakao` 1, `led` 1, `smetana` 1, `zelí` 1; no hit: `sůl`, `želatina`, `pepř`, `koření`, `sádlo`, `žito`, `perníček`, `zajíc`, `krev`, `zrno`.
- **Q14**, `v zastávce`, 43 hits: the 20 lines read are railway halts by name (`v zastávce Níhov`), vehicles standing
  at a stop (`autobus už stojí v zastávce`) and the town `Zastávka u Brna`. None is a stop as a room one is in.

### The proposals

Origin is `842d90e` or `earlier`; the gender is the dataset's. A note is given only where it is needed. "Q" numbers
point to the corpus results above.

#### People and groups (107)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `bídník` | 842d90e | m. živ. | `person` |  |
| `bratr` | earlier | m. živ. | `person` | A family tie, not `role`. The plural cells also hold `bratří`, which SSČ gives in this sense too ("bratří Čapkové", sense 1) and the příručka calls collective, alive in some phrases; so it is not held (question 12). |
| `černoušek` | 842d90e | m. živ. | `person` | Diminutive of `černoch` (SSČ "zdrob.", SSJČ "expr. zdrob."). Hold (question 8). |
| `četník` | 842d90e | m. živ. | `person`, `role` |  |
| `dělník` | earlier | m. živ. | `person`, `role` |  |
| `děvče` | earlier | s. | `person` |  |
| `diktátor` | earlier | m. živ. | `person`, `role` | An office held ("neomezený samovládce", SSČ); `Je tu jako diktátor` reads well (judgment). |
| `diplomat` | earlier | m. živ. | `person`, `role` |  |
| `divák` | 842d90e | m. živ. | `person`, `role` | Like `posluchač`. |
| `filharmonie` | 842d90e | ž. | `group` | An orchestra (SSČ): `Poslouchám filharmonii`. |
| `chlapec` | 842d90e | m. živ. | `person` |  |
| `kuchař` | 842d90e | m. živ. | `person`, `role` |  |
| `kupec` | 842d90e | m. živ. | `person`, `role` | The buyer and the merchant (SSČ 1, 2). |
| `lakomec` | 842d90e | m. živ. | `person` |  |
| `legionář` | 842d90e | m. živ. | `person`, `role` | Like `voják`. |
| `lékařka` | 842d90e | ž. | `person`, `role` | Like `doktorka`. |
| `malíř` | 842d90e | m. živ. | `person`, `role` |  |
| `manažerka` | 842d90e | ž. | `person`, `role` |  |
| `manžel` | earlier | m. živ. | `person` | `nom-pl` holds `manželé` and `manželové`. The příručka: `manželové` are married men, `manželé` couples and, less often, married men; both fit `person`, so it is not held (question 12). |
| `manželka` | 842d90e | ž. | `person` |  |
| `milionář` | 842d90e | m. živ. | `person` |  |
| `nemluvně` | 842d90e | s. | `person` | Like `dítě`, but a baby that does not speak yet (SSJČ "malé dítě, kt. ještě nezačalo mluvit"): `ptát se`, `telefonovat`, `souhlasit s`, `bojovat proti`, `zvítězit nad` and some `person` adjectives are absurd with it (question 11). |
| `Nor` | 842d90e | m. živ. | `person` |  |
| `novinář` | 842d90e | m. živ. | `person`, `role` |  |
| `osoba` | 842d90e | ž. | `person`, `term` | SSČ 1, and the grammatical person (`první osoba`). Unlike `číslo` (question 10). |
| `otec` | 842d90e | m. živ. | `person` |  |
| `pastevec` | 842d90e | m. živ. | `person`, `role` |  |
| `pianistka` | 842d90e | ž. | `person`, `role` |  |
| `prarodič` | 842d90e | m. živ. | `person` | No dictionary entry; příručka example "v domku prarodičů". |
| `princ` | 842d90e | m. živ. | `person` | A rank, like `kněžna`. |
| `prodavačka` | 842d90e | ž. | `person`, `role` |  |
| `profesorka` | earlier | ž. | `person`, `role` | Like `profesor`. |
| `protivník` | earlier | m. živ. | `person`, `role` | The part one plays in a contest, like `hráč`. |
| `předseda` | earlier | m. živ. | `person`, `role` |  |
| `příjemce` | earlier | m. živ. | `person`, `role` | The part played, like `host`. |
| `přítel` | earlier | m. živ. | `person` |  |
| `přítelkyně` | earlier | ž. | `person` |  |
| `recidivista` | earlier | m. živ. | `person` |  |
| `rektor` | earlier | m. živ. | `person`, `role` |  |
| `rentiér` | earlier | m. živ. | `person` | A way of living, not a job (judgment). |
| `reportérka` | earlier | ž. | `person`, `role` |  |
| `režisér` | earlier | m. živ. | `person`, `role` |  |
| `rival` | earlier | m. živ. | `person`, `role` | Like `protivník`. |
| `rodič` | earlier | m. živ. | `person` |  |
| `rodina` | earlier | ž. | `group` | `Telefonuji rodině`, `Pomáhám rodině`: people acting as one. |
| `ředitel` | earlier | m. živ. | `person`, `role` |  |
| `ředitelka` | 842d90e | ž. | `person`, `role` |  |
| `Řek` | earlier | m. živ. | `person` |  |
| `řezbář` | earlier | m. živ. | `person`, `role` |  |
| `řezník` | earlier | m. živ. | `person`, `role` |  |
| `řidič` | earlier | m. živ. | `person`, `role` |  |
| `samotář` | 842d90e | m. živ. | `person` |  |
| `sedlák` | 842d90e | m. živ. | `person`, `role` |  |
| `sekretářka` | 842d90e | ž. | `person`, `role` |  |
| `sestra` | earlier | ž. | `person`, `role` | SSČ 2 the nurse (`Je tu jako sestra`); SSČ 1 the sister is a family tie. |
| `sestřenice` | earlier | ž. | `person` |  |
| `skupina` | 842d90e | ž. | `group` | SSČ 1–2 people; music bands too. |
| `sluha` | earlier | m. živ. | `person`, `role` |  |
| `soudce` | earlier | m. živ. | `person`, `role` |  |
| `sourozenec` | 842d90e | m. živ. | `person` |  |
| `soused` | 842d90e | m. živ. | `person` |  |
| `sousedka` | 842d90e | ž. | `person` |  |
| `spolupracovnice` | earlier | ž. | `person`, `role` | Like `kolegyně`. |
| `spolužačka` | 842d90e | ž. | `person`, `role` |  |
| `spolužák` | earlier | m. živ. | `person`, `role` | Like `kolega`: `Je tu jako spolužák`. |
| `správa` | 842d90e | ž. | `group` | SSČ 2 "orgán, osoby vykonávající je". |
| `Srb` | earlier | m. živ. | `person` |  |
| `stařec` | 842d90e | m. živ. | `person` |  |
| `strýc` | 842d90e | m. živ. | `person` |  |
| `Středoevropan` | earlier | m. živ. | `person` |  |
| `student` | earlier | m. živ. | `person`, `role` | Like `posluchač`. |
| `studentka` | earlier | ž. | `person`, `role` |  |
| `syn` | earlier | m. živ. | `person` |  |
| `šibal` | earlier | m. živ. | `person` |  |
| `školitel` | earlier | m. živ. | `person`, `role` |  |
| `šťoural` | earlier | m. živ. | `person` |  |
| `švagr` | earlier | m. živ. | `person` |  |
| `tajemnice` | earlier | ž. | `person`, `role` |  |
| `tatínek` | earlier | m. živ. | `person` |  |
| `tesař` | earlier | m. živ. | `person`, `role` |  |
| `teta` | earlier | ž. | `person` |  |
| `tchyně` | earlier | ž. | `person` |  |
| `tlusťoch` | 842d90e | m. živ. | `person` |  |
| `trpaslík` | 842d90e | m. živ. | `person` | A human-like being, like `obr`. |
| `turista` | earlier | m. živ. | `person`, `role` | `Je tu jako turista` reads well. |
| `tvůrce` | earlier | m. živ. | `person`, `role` | Like `autor`. |
| `učitel` | earlier | m. živ. | `person`, `role` |  |
| `učitelka` | earlier | ž. | `person`, `role` |  |
| `umělec` | 842d90e | m. živ. | `person`, `role` |  |
| `unie` | 842d90e | ž. | `group` | SSČ "spojení organizací, států". |
| `úřednice` | 842d90e | ž. | `person`, `role` |  |
| `úředník` | 842d90e | m. živ. | `person`, `role` |  |
| `Valach` | 842d90e | m. živ. | `person` |  |
| `veterinář` | 842d90e | m. živ. | `person`, `role` |  |
| `vetřelec` | 842d90e | m. živ. | `person` |  |
| `víla` | 842d90e | ž. | `person` | A human-like being, like `čert`. |
| `vinař` | 842d90e | m. živ. | `person`, `role` |  |
| `vnouče` | 842d90e | s. | `person` |  |
| `voják` | 842d90e | m. živ. | `person`, `role` |  |
| `volnomyšlenkář` | 842d90e | m. živ. | `person` |  |
| `vysokoškolačka` | 842d90e | ž. | `person`, `role` | Like `student`. |
| `vysokoškolák` | 842d90e | m. živ. | `person`, `role` |  |
| `zelinář` | 842d90e | m. živ. | `person`, `role` |  |
| `zoolog` | 842d90e | m. živ. | `person`, `role` |  |
| `zubař` | 842d90e | m. živ. | `person`, `role` |  |
| `žákyně` | 842d90e | ž. | `person`, `role` |  |
| `žena` | 842d90e | ž. | `person` |  |

#### Animals (23)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `house` | 842d90e | s. | `animal` | The gosling (SSČ s.v. husa "house, -ete s husí mládě"; SSJČ "house, -te s. husí mládě"). Q9: the unambiguous gosling forms of `house` have 32 hits (and the diminutive `housátka` 7); `house` itself has 238, not told apart from the English word (lines not read) (question 1). |
| `jehňátko` | 842d90e | s. | `animal` |  |
| `moucha` | 842d90e | ž. | `animal` |  |
| `opice` | 842d90e | ž. | `animal` |  |
| `pštros` | earlier | m. živ. | `animal` |  |
| `pták` | earlier | m. živ. | `animal` |  |
| `ptakopysk` | earlier | m. živ. | `animal` |  |
| `pudl` | earlier | m. živ. | `animal` |  |
| `sardinka` | 842d90e | ž. | `animal`, `food` | "sardinky v oleji" (SSČ): named as its meat, like `kuře`. |
| `slon` | earlier | m. živ. | `animal` |  |
| `štěně` | earlier | s. | `animal` |  |
| `tvor` | earlier | m. živ. | `animal` | "člověk n. zvíře" (SSČ); `person` would add `telefonovat`, `ptát se` (judgment). |
| `velryba` | 842d90e | ž. | `animal` |  |
| `vepř` | 842d90e | m. živ. | `animal` | Its meat is `vepřové`, so `animal` alone, like `prase`. |
| `veverka` | 842d90e | ž. | `animal` |  |
| `vlčák` | 842d90e | m. živ. | `animal` |  |
| `vlk` | 842d90e | m. živ. | `animal` |  |
| `vosa` | 842d90e | ž. | `animal` |  |
| `zajíc` | 842d90e | m. živ. | `animal` | SSČ also "zajíc na smetaně zaječí maso", but like `králík` it stays `animal` alone. |
| `zvíře` | 842d90e | s. | `animal` |  |
| `želva` | 842d90e | ž. | `animal` |  |
| `žirafa` | 842d90e | ž. | `animal` |  |
| `žížala` | 842d90e | ž. | `animal` |  |

#### Plants and trees (9)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `begonie` | 842d90e | ž. | `plant` |  |
| `růže` | earlier | ž. | `plant` | A shrub (SSČ 1), not a `tree`. |
| `řapík` | earlier | m. neživ. | `plant` | A part that grows on a plant, like `poupě`. |
| `řebříček` | earlier | m. neživ. | `plant` |  |
| `smrk` | earlier | m. neživ. | `plant`, `tree` |  |
| `strom` | earlier | m. neživ. | `plant`, `tree` |  |
| `tráva` | earlier | ž. | `plant` |  |
| `trn` | earlier | m. neživ. | `plant` | A part that grows on a plant. |
| `žito` | 842d90e | s. | `plant` | The crop. Its grain is ground, not eaten (`Jím žito`, judgment), unlike `pohanka`. |

#### Body parts (21)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `hlava` | 842d90e | ž. | `body-part` |  |
| `noha` | earlier | ž. | `body-part` | Keep off for now: `ins-pl` is `nohama, nohami`, a dual (SSČ: "v 1. význ. … 7. jen -ama"). |
| `nožička` | 842d90e | ž. | `body-part` | Keep off for now: `ins-pl` is `nožičkama, nožičkami`, like `noha`. |
| `prs` | earlier | m. neživ. | `body-part` |  |
| `prst` | earlier | m. neživ. | `body-part` |  |
| `prsteník` | earlier | m. neživ. | `body-part` |  |
| `pusa` | 842d90e | ž. | `body-part` | SSČ 1 the mouth (hovor.). The kiss has no category. |
| `rameno` | 842d90e | s. | `body-part` | Passes the joins: its duals `ramenou` are in `gen-pl` and `loc-pl` only, not `ins-pl` (`rameny`). |
| `ret` | earlier | m. neživ. | `body-part` |  |
| `roh` | earlier | m. neživ. | `body-part` | SSČ 1 the horn. The corner (`na rohu`, `v rohu`) has no category. |
| `ruka` | earlier | ž. | `body-part` | Keep off for now: `ins-pl` is only `rukama`, a dual (SSČ: "7. -ama"). |
| `řasa` | earlier | ž. | `plant`, `body-part` | SSČ 1 the eyelash, 2 the alga. |
| `srdce` | earlier | s. | `body-part` |  |
| `srst` | earlier | ž. | `body-part` | `Hýbu srstí` is unusual. |
| `sval` | earlier | m. neživ. | `body-part` |  |
| `šíje` | earlier | ž. | `body-part` | SSČ 1. The isthmus (SSČ 2) is rare. |
| `tvář` | earlier | ž. | `body-part` |  |
| `vous` | 842d90e | m. neživ. | `body-part` |  |
| `zobák` | 842d90e | m. neživ. | `body-part` |  |
| `zub` | 842d90e | m. neživ. | `body-part` |  |
| `žaludek` | 842d90e | m. neživ. | `body-part` |  |

#### Things and containers (79)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `brýle` | 842d90e | ž. | `thing` | Plural only. |
| `dělo` | earlier | s. | `thing` |  |
| `dévédéčko` | 842d90e | s. | `thing` |  |
| `diář` | earlier | m. neživ. | `thing` |  |
| `disk` | earlier | m. neživ. | `thing` |  |
| `flétna` | 842d90e | ž. | `thing` |  |
| `fotka` | 842d90e | ž. | `thing`, `work`, `artwork` | Like `fotografie`. |
| `hnízdo` | 842d90e | s. | `thing` | `levné`, `laciné`, `kvalitní hnízdo` are absurd, as with `hrouda`. |
| `hrnek` | 842d90e | m. neživ. | `thing`, `container` |  |
| `kabelka` | 842d90e | ž. | `thing`, `container` |  |
| `karta` | 842d90e | ž. | `thing` |  |
| `klavír` | 842d90e | m. neživ. | `thing` |  |
| `klíček` | 842d90e | m. neživ. | `thing` | Like `klíč`. The sprout is rarer. |
| `knížka` | 842d90e | ž. | `thing`, `work` | Like `knížečka`, which #35 left out of `artwork` for the savings book (SSČ 2 "spořitelní knížka"). |
| `krabice` | 842d90e | ž. | `thing`, `container` |  |
| `kroužek` | 842d90e | m. neživ. | `thing`, `event` | SSJČ 1 the small ring; the hobby group (příručka "výtvarný kroužek"): Q3 1, Q4 1. |
| `míč` | 842d90e | m. neživ. | `thing` |  |
| `náramek` | 842d90e | m. neživ. | `thing` |  |
| `paklíč` | 842d90e | m. neživ. | `thing` |  |
| `pánev` | 842d90e | ž. | `thing`, `container` | SSČ 1 the pan. The basin (SSČ 2) and the pelvis are rarer (judgment). |
| `peněženka` | 842d90e | ž. | `thing`, `container` |  |
| `plakát` | 842d90e | m. neživ. | `thing`, `work` | Carries content, like `pohlednice`. |
| `pračka` | 842d90e | ž. | `thing` |  |
| `projektor` | 842d90e | m. neživ. | `thing` |  |
| `propiska` | earlier | ž. | `thing` |  |
| `propisovačka` | earlier | ž. | `thing` |  |
| `prsten` | 842d90e | m. neživ. | `thing` |  |
| `průkaz` | earlier | m. neživ. | `thing` | Like `legitimace`. |
| `pytel` | earlier | m. neživ. | `thing`, `container` |  |
| `radiátor` | earlier | m. neživ. | `thing` |  |
| `rádio` | earlier | s. | `thing` | `poslouchat` + `rádio` 106 hits (Q12), but it names what makes the sound, as `housle` (`sound` rule). The broadcaster sense (SSČ 1 "hlásilo to rádio") is a `group` question (question 5). |
| `rám` | earlier | m. neživ. | `thing` |  |
| `rogalo` | 842d90e | s. | `thing` | One flies it (`létat na rogalu`): `Jedu rogalem` is wrong, so not `vehicle`, like `kolo` (Q7 0 hits). |
| `rohožka` | 842d90e | ž. | `thing` |  |
| `ručník` | earlier | m. neživ. | `thing` |  |
| `sešit` | earlier | m. neživ. | `thing` | A blank exercise book: no content of its own (judgment). |
| `sklenice` | 842d90e | ž. | `thing`, `container` |  |
| `skripta` | earlier | s. | `thing`, `work` | Plural only. Teaching texts, not `artwork` (judgment). |
| `skříň` | earlier | ž. | `thing` | Furniture, so not `container` (`prádelník`). |
| `slovník` | earlier | m. neživ. | `thing`, `work` | A reference book: no `artwork`. |
| `snowboard` | 842d90e | m. neživ. | `thing` | Sports gear; `jezdit na snowboardu` takes `na`, like `kolo`. |
| `stěna` | earlier | ž. | `thing` | A part of a house, like `podlaha`. |
| `stroj` | 842d90e | m. neživ. | `thing` |  |
| `strop` | 842d90e | m. neživ. | `thing` | Like `podlaha`. |
| `střecha` | earlier | ž. | `thing` | A part of a house, like `podlaha`. Q1: `na` 1,534, `v` 133; `site` would add `navštěvovat` and `bydlet u`, absurd (judgment). |
| `stůl` | earlier | m. neživ. | `thing` |  |
| `stupínek` | 842d90e | m. neživ. | `thing` | A small platform (`na stupínku` 53, Q2), like `práh`. |
| `svíčka` | earlier | ž. | `thing` |  |
| `šablona` | earlier | ž. | `thing` |  |
| `tabule` | earlier | ž. | `thing` |  |
| `táhlo` | earlier | s. | `thing` |  |
| `talíř` | earlier | m. neživ. | `thing`, `container` | A vessel for food (SSČ 1), like `hrnec`. |
| `taška` | earlier | ž. | `thing`, `container` |  |
| `telefon` | 842d90e | m. neživ. | `thing` |  |
| `televize` | earlier | ž. | `thing` | The set (hovor.) and the medium; the institution is a `group` question (question 5). |
| `terárium` | earlier | s. | `thing`, `container` | Like `akvárium`. |
| `tiára` | earlier | ž. | `thing` | A headdress or crown (SSČ), like `koruna`. As `clothing` it would get `sportovní`, `hřejivý`, `námořnický`, `zimní` `tiára`, absurd. |
| `trám` | earlier | m. neživ. | `thing` |  |
| `tužka` | earlier | ž. | `thing` |  |
| `učebnice` | earlier | ž. | `thing`, `work` | Like `slovník`. |
| `úl` | 842d90e | m. neživ. | `thing`, `container` | Like `akvárium`. |
| `uzávěr` | 842d90e | m. neživ. | `thing` |  |
| `válenda` | 842d90e | ž. | `thing` | Like `pohovka`. |
| `váza` | 842d90e | ž. | `thing`, `container` |  |
| `věc` | 842d90e | ž. | `thing` |  |
| `věnec` | 842d90e | m. neživ. | `thing` |  |
| `věšák` | 842d90e | m. neživ. | `thing` |  |
| `vidlička` | 842d90e | ž. | `thing` |  |
| `víko` | 842d90e | s. | `thing` |  |
| `vysavač` | 842d90e | m. neživ. | `thing` |  |
| `závaží` | 842d90e | s. | `thing` |  |
| `závěs` | 842d90e | m. neživ. | `thing` |  |
| `zboží` | 842d90e | s. | `thing` | Singular only. A collective, as `prádlo` is `clothing` and `ovoce` is `food`. |
| `zeď` | 842d90e | ž. | `thing` | Like `stěna`. |
| `zrcadlo` | 842d90e | s. | `thing` |  |
| `zrcátko` | 842d90e | s. | `thing` | Like `zrcadlo`. |
| `žebříček` | 842d90e | m. neživ. | `thing` | Like `žebřík`. The ranking (SSJČ 2; most příručka examples) has no category. |
| `žebřík` | 842d90e | m. neživ. | `thing` |  |
| `židle` | 842d90e | ž. | `thing` |  |

#### Clothing (9)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `holínka` | 842d90e | ž. | `clothing` |  |
| `kabát` | 842d90e | m. neživ. | `clothing` |  |
| `košile` | 842d90e | ž. | `clothing` |  |
| `oblečení` | 842d90e | s. | `clothing` |  |
| `punčocha` | 842d90e | ž. | `clothing` |  |
| `sukně` | earlier | ž. | `clothing` |  |
| `svetr` | earlier | m. neživ. | `clothing` |  |
| `šaty` | earlier | m. neživ. | `clothing` | Plural only. |
| `tričko` | 842d90e | s. | `clothing` |  |

#### Vehicles (8)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `ponorka` | 842d90e | ž. | `vehicle` | Q7 1 hit: `Jedu ponorkou` is unusual, as `Jedu letadlem`. |
| `přípoj` | earlier | m. neživ. | `vehicle` | SSČ 2 "dopr. prostředek tomu sloužící: stihnout přípoj". `Jedu přípojem`: Q7 0 hits, 94 occurrences in Q8; correct by judgment. |
| `taxík` | earlier | m. neživ. | `vehicle` | Q7 100 hits. |
| `tramvaj` | earlier | ž. | `vehicle` | Q7 86 hits. |
| `trolejbus` | earlier | m. neživ. | `vehicle` | Q7 5 hits. |
| `vlak` | 842d90e | m. neživ. | `vehicle` |  |
| `vůz` | 842d90e | m. neživ. | `vehicle` | Q7 64 hits. |
| `výtah` | 842d90e | m. neživ. | `vehicle` | Q7 64 hits: `Jedu výtahem`. |

#### Food, dishes and drinks (38)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `dort` | 842d90e | m. neživ. | `food` | A cake, so not `dish`. |
| `džus` | 842d90e | m. neživ. | `drink` |  |
| `kakao` | 842d90e | s. | `drink` | SSČ 1 the powder is an ingredient; `Jím kakao` 1 hit (Q13); tag less. |
| `knedlík` | 842d90e | m. neživ. | `food` | A side dish, like bread (judgment). |
| `koření` | 842d90e | s. | `food` |  |
| `limonáda` | 842d90e | ž. | `drink` |  |
| `minerálka` | 842d90e | ž. | `drink` |  |
| `olej` | 842d90e | m. neživ. | `food`, `substance` | Cooking oil and motor oil, like `pasta`. `Jím olej` 1 hit (Q13): unusual. |
| `pečeně` | 842d90e | ž. | `food`, `dish` | A roast (SSČ "maso pečené ve vlastní šťávě"): `vařená pečeně` is absurd (question 7). |
| `pepř` | 842d90e | m. neživ. | `food` | A spice, like `česnek`. |
| `perníček` | 842d90e | m. neživ. | `food` |  |
| `pizza` | 842d90e | ž. | `food`, `dish` | `vařená pizza` is absurd (question 7). |
| `porce` | 842d90e | ž. | `food`, `measure` | `jíst` 28 hits (Q13); an amount (SSČ "urč. množství jídla"). |
| `rajče` | earlier | s. | `food` | SSČ 2 the fruit. Fruit and vegetables are `food` alone (`mrkev`). |
| `rohlík` | earlier | m. neživ. | `food` | Bread, so not `dish`. |
| `rýže` | earlier | ž. | `food` | Like `pohanka`. |
| `řízek` | 842d90e | m. neživ. | `food`, `dish` | SSČ 3 the dish. `vařený řízek` is absurd (question 7). |
| `sádlo` | earlier | s. | `food` | Edible fat (SSČ), like `máslo`. |
| `salám` | earlier | m. neživ. | `food` | A sausage, so not `dish`. |
| `salát` | earlier | m. neživ. | `food`, `dish` | SSČ 2 the dish; SSČ 1 the lettuce is `food`. |
| `sendvič` | earlier | m. neživ. | `food` | Bread, so not `dish`. |
| `smetana` | earlier | ž. | `food` |  |
| `snídaně` | earlier | ž. | `food`, `dish`, `event` | Like `oběd`. Q3 1, Q4 2. |
| `sůl` | earlier | ž. | `food` | An ingredient, like `cukr`. `Jím sůl` is unusual. |
| `svačina` | earlier | ž. | `food`, `dish` | A meal (SSČ); Q3 1, Q4 0, so not `event`, unlike `oběd` (judgment). |
| `sýr` | earlier | m. neživ. | `food` |  |
| `šampaňské` | 842d90e | s. | `drink` | Declines as an adjective. |
| `šťáva` | earlier | ž. | `drink` | SSČ 1 "pomerančová šťáva". |
| `šunka` | earlier | ž. | `food` |  |
| `večeře` | 842d90e | ž. | `food`, `dish`, `event` | Like `oběd`. Q3 12, Q4 9. |
| `vejce` | 842d90e | s. | `food` |  |
| `víno` | 842d90e | s. | `food`, `drink` | SSČ 2 "(hroznové) víno hrozny": `Jím víno` 2 hits (Q13). |
| `voda` | 842d90e | ž. | `drink`, `water` | SSČ 1. `water` for `Bydlím u vody`, `Vracím se od vody`. |
| `whisky` | 842d90e | ž. | `drink` | Indeclinable (question 9). |
| `zelenina` | 842d90e | ž. | `food` |  |
| `zelí` | 842d90e | s. | `food` | Like `květák`. |
| `zmrzlina` | 842d90e | ž. | `food` |  |
| `želatina` | 842d90e | ž. | `food` | A cooking ingredient. `Jím želatinu` is unusual. |

#### Substances (9)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `krev` | 842d90e | ž. | `substance` | A body fluid and a mass, like `míza`. `levná`, `laciná krev` are absurd. |
| `led` | 842d90e | m. neživ. | `substance` |  |
| `půda` | 842d90e | ž. | `substance`, `site` | SSČ 1 the soil; the attic (`na půdě`). Q1: `na` 1,302, `v` 590. |
| `samet` | 842d90e | m. neživ. | `substance` | A material, like `koženka`. |
| `saze` | earlier | ž. | `substance` | `drahé`, `kvalitní saze` are unusual (see *Pairs that fail the promise*). |
| `tuha` | earlier | ž. | `thing`, `substance` | SSČ 1 graphite, 2 the pencil lead, like `kámen`. |
| `uhlí` | earlier | s. | `substance` | Singular only. |
| `vlna` | 842d90e | ž. | `substance` | The entry holds both homonyms (SSČ vlna¹ the wave, vlna² the wool). Wool is a material; the wave has no category (judgment). |
| `železo` | 842d90e | s. | `substance` |  |

#### Buildings (39)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `bazén` | 842d90e | m. neživ. | `building` | Q2: `v bazénu` 406, `na bazénu` 6. |
| `cukrárna` | 842d90e | ž. | `building` |  |
| `fitcentrum` | 842d90e | s. | `building` |  |
| `fitko` | 842d90e | s. | `building` | Like `fitcentrum`. |
| `galerie` | 842d90e | ž. | `building` | Q1: `v` 710, `na` 61 (8%). |
| `kabina` | 842d90e | ž. | `building` | Q2: `v kabině` 1,028. |
| `kadeřnictví` | 842d90e | s. | `building` |  |
| `knihkupectví` | 842d90e | s. | `building` |  |
| `květinářství` | 842d90e | s. | `building` |  |
| `lékárna` | 842d90e | ž. | `building` |  |
| `muzeum` | 842d90e | s. | `building` | Like `divadlo`. Q1: `v` 1,100. |
| `ordinace` | 842d90e | ž. | `building` |  |
| `patro` | 842d90e | s. | `building` | SSČ 1 the storey. Q1: `v` 542, `na` 153 (22%), but `na patře` also holds the palate (SSČ 2), so not `site` (`docs/research/noun-categories-review.md`, question 10; judgment). The palate would be `body-part`, but `Hýbu patrem` is absurd. |
| `pekárna` | 842d90e | ž. | `building` |  |
| `pekařství` | 842d90e | s. | `building` | SSČ 2 the shop. |
| `pizzerie` | 842d90e | ž. | `building` |  |
| `restaurace` | earlier | ž. | `building` |  |
| `řeznictví` | 842d90e | s. | `building` |  |
| `sál` | 842d90e | m. neživ. | `building`, `site` | Q1: `v` 1,050, `na` 139 (12%: `na sále`, the operating theatre and sports halls, by judgment): both pass. |
| `samoobsluha` | earlier | ž. | `building` |  |
| `sekretariát` | 842d90e | m. neživ. | `group`, `building`, `site` | SSČ 1 the office, 2 its seat ("jít do sekretariátu, na sekretariát"). Q1: `na` 35, `v` 11. |
| `seník` | 842d90e | m. neživ. | `building`, `site` | Q1: `v` 18, `na` 13; Q2 `v seníku` 14, `na seníku` 13. |
| `skladiště` | 842d90e | s. | `building` |  |
| `skleník` | 842d90e | m. neživ. | `building` |  |
| `sklep` | earlier | m. neživ. | `building` | Q1: `v` 1,018, `na` 0. |
| `solárium` | 842d90e | s. | `building` | Q1: `v` 16. |
| `stanice` | 842d90e | ž. | `building`, `site` | Q1: `na` 728, `v` 317. |
| `supermarket` | 842d90e | m. neživ. | `building` |  |
| `šatna` | earlier | ž. | `building` | Q1: `v` 546, `na` 3. |
| `škola` | earlier | ž. | `group`, `building`, `site` | SSČ 1 the institution. Q1: `v` 5,023, `na` 890 (15%), both pass. |
| `tělocvična` | 842d90e | ž. | `building` |  |
| `tiskárna` | earlier | ž. | `thing`, `building` | The printer and the printing house, like `knihovna`. Q1: `v` 90, `na` 27 (23%), but `na tiskárně` is mostly printing on a printer (judgment, lines not read), so not `site`. |
| `tvrz` | earlier | ž. | `building`, `site` | Q1: `na` 12, `v` 10; Q2: `ve tvrzi` 4. |
| `univerzita` | 842d90e | ž. | `group`, `site` | Q1: `na` 1,827, `v` 3. Like `fakulta`. |
| `úřad` | 842d90e | m. neživ. | `group`, `building`, `site` | Q1: `na` 608, `v` 363. Like `pošta`; `v úřadě` also holds "in office". |
| `ústav` | 842d90e | m. neživ. | `group`, `building` | Q1: `v` 638, `na` 65 (9%). |
| `vchod` | 842d90e | m. neživ. | `building` | Q2: `ve vchodu` 118, `na vchodu` 3. `Bydlím ve vchodu` is usual of a block of flats (judgment); `Pracuji ve vchodu` and `Navštěvuji vchod` are absurd. |
| `vila` | 842d90e | ž. | `building` |  |
| `vrátnice` | 842d90e | ž. | `building`, `site` | Q2: `na vrátnici` 74, `ve vrátnici` 35. |

#### Areas (10)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `čtvrť` | 842d90e | ž. | `area` | Q1: `v` 524, `na` 4. |
| `oblast` | 842d90e | ž. | `area` | Q1: `v` 12,182, `na` 47. |
| `příroda` | earlier | ž. | `area` | Q1: `v` 2,588, `na` 41. `Stojím před přírodou` is absurd; `Jdu přes přírodu`, `Bydlím u přírody` are unusual (question 3). |
| `republika` | earlier | ž. | `area` | Q1: `v` 689, `na` 7. Like `Evropa`, with its `stát před`. |
| `říše` | earlier | ž. | `area` | Q1: `v` 430, `na` 8. Like `republika`. |
| `ulice` | 842d90e | ž. | `area`, `site` | Q1: `na` 5,125, `v` 3,332. |
| `ves` | 842d90e | ž. | `area`, `site` | Q1: `v` 346, `na` 106. |
| `vesnice` | 842d90e | ž. | `area`, `site` | Q1: `v` 932, `na` 558. |
| `zahrada` | 842d90e | ž. | `area`, `site` | Q1: `na` 2,241, `v` 1,529. |
| `země` | 842d90e | ž. | `area`, `site` | SSČ 1 the Earth, 2 the country. Q1: `na` 6,166, `v` 5,108. |

#### Sites (15)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `farma` | 842d90e | ž. | `site` | Q1: `na` 584, `v` 9. |
| `hůrka` | 842d90e | ž. | `site` | Q2: `na hůrce` 8, `v hůrce` 4. Like `hora`. |
| `pažit` | 842d90e | m. neživ. | `site` | Q2: `na pažitu` 3. Like `louka`. |
| `pódium` | 842d90e | s. | `site` | Q2: `na pódiu` 913, `v pódiu` 1. |
| `scéna` | 842d90e | ž. | `site` | SSČ 1 the stage, like `jeviště`. Q1: `na` 835, `v` 93. |
| `schodiště` | earlier | s. | `site` | Q1: `na` 353, `v` 4. |
| `sídliště` | 842d90e | s. | `site` | Q1: `na` 406, `v` 26 (6%). |
| `staveniště` | earlier | s. | `site` | Q1: `na` 124, `v` 0. |
| `úhor` | earlier | m. neživ. | `site` | Q1: `na` 8, `v` 2. |
| `velehora` | 842d90e | ž. | `site` | Like `hora`. Q2: only `ve velehorách` 13 (plural); singular `na velehoře` 0. |
| `vrch` | 842d90e | m. neživ. | `site` | Q1: `na` 158. Like `pahorek`. |
| `vysočina` | 842d90e | ž. | `site` | Q1: `na` 725, `v` 1. |
| `zámek` | 842d90e | m. neživ. | `thing`, `site` | SSČ zámek¹ the lock, zámek² the castle. Q1: `na` 919, `v` 470, but `v zámku` also holds the lock (`klíč v zámku`, SSČ 1), so the castle is `site` alone, like `hrad`: no second place category goes where the second preposition belongs to another sense (`docs/research/noun-categories-review.md`, question 10; judgment). |
| `zastávka` | 842d90e | ž. | `site` | Q1: `na` 314, `v` 43 (12%), but the `v` lines are railway halts by name, vehicles standing at a stop and the town Zastávka (Q14), so not `building`. |
| `železnice` | 842d90e | ž. | `site` | Q1: `na` 246, `v` 0. |

#### Water (5)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `kanál` | 842d90e | m. neživ. | `water` | SSČ 1 the canal. Q1: `na` 92, `v` 89, but `na kanálu` is mostly the TV channel (judgment, lines not read), so `water` alone. |
| `přehrada` | earlier | ž. | `site`, `water` | SSČ 2 the dam and its lake. Q1: `na` 75, `v` 30 (both above 5 hits and 10%). Like `jezero` for the lake; `site` for the dam (`Pracuji na přehradě`). |
| `řeka` | earlier | ž. | `water` |  |
| `záliv` | 842d90e | m. neživ. | `water` |  |
| `zátoka` | 842d90e | ž. | `water` |  |

#### Events (27)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `diskotéka` | earlier | ž. | `event` | Q3 0, Q4 4 hits; `Účastním se diskotéky` reads well (judgment). |
| `diskuse` | earlier | ž. | `event` | Q3 29 hits ("účastnit se diskuse" is SSČ's own example), Q4 0: `Vracím se z diskuse` is correct but less usual (judgment). |
| `kurz` | 842d90e | m. neživ. | `event` | Q3 34, Q4 0; `Vracím se z kurzu` reads well (judgment). SSČ 3 (the exchange rate) would be `measure`; tag less. |
| `ping-pong` | 842d90e | m. neživ. | `event`, `field` | A sport, like `tenis`. Q3 and Q4 0. |
| `pohřeb` | 842d90e | m. neživ. | `event` | Q3 26, Q4 9. The `event` adjectives of judgment are absurd with it (question 7). |
| `procházka` | earlier | ž. | `event` | Q3 2, Q4 32 hits. Unlike `chůze` (no category), an outing one comes back from. |
| `přednáška` | earlier | ž. | `event`, `work`, `sound` | Q3 20, Q4 0; `Vracím se z přednášky` reads well (judgment). `poslouchat` 68 hits (Q12). Like `prezentace` (`event`, `work`), and heard like `pohádka`. |
| `představení` | earlier | s. | `event` | Q3 13, Q4 4. SSČ 2 (introducing someone) has no category. |
| `seminář` | earlier | m. neživ. | `event` | Q3 27, Q4 1. |
| `shromáždění` | 842d90e | s. | `event` | Q3 14, Q4 2. The assembly as a body is rarer. |
| `schůze` | earlier | ž. | `event` | Q3 24, Q4 8. |
| `schůzka` | 842d90e | ž. | `event` | Q3 28, Q4 5. |
| `soutěž` | earlier | ž. | `event` | Q3 174, Q4 2. |
| `svatba` | earlier | ž. | `event` | Q3 15, Q4 1. |
| `sympozium` | earlier | s. | `event` | Q3 1, Q4 2. |
| `tenis` | earlier | m. neživ. | `event`, `field` | A sport, like `golf`. Q3 0, Q4 1. |
| `válka` | 842d90e | ž. | `event`, `trouble` | Q3 24, Q4 36, Q5 6, Q6 0. The `event` adjectives of judgment are absurd with it (question 7). |
| `vandr` | 842d90e | m. neživ. | `event` | Q3 0, Q4 2. Like `pouť`. |
| `veletrh` | 842d90e | m. neživ. | `event` | Q3 17, Q4 2. |
| `vernisáž` | 842d90e | ž. | `event` | Q3 4, Q4 1. |
| `veselka` | 842d90e | ž. | `event` | Q3 and Q4 0. Like `svatba` (judgment). |
| `výlet` | 842d90e | m. neživ. | `event` | Q3 5, Q4 26. |
| `výstava` | 842d90e | ž. | `event` | Q3 21, Q4 3. |
| `vyučování` | 842d90e | s. | `event` | Q3 3, Q4 1. |
| `zábava` | 842d90e | ž. | `event` | SSČ 1 "taneční zábava". Q3 1, Q4 5. |
| `zápas` | 842d90e | m. neživ. | `event` | Q3 8, Q4 4. |
| `zkouška` | 842d90e | ž. | `event` | Q3 5, Q4 3. |

#### Time and days (27)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `březen` | 842d90e | m. neživ. | `time` |  |
| `červen` | 842d90e | m. neživ. | `time` |  |
| `květen` | 842d90e | m. neživ. | `time` |  |
| `leden` | 842d90e | m. neživ. | `time` |  |
| `listopad` | 842d90e | m. neživ. | `time` |  |
| `minuta` | 842d90e | ž. | `time` | Like `hodina`, which is not a `measure` either. |
| `podzim` | 842d90e | m. neživ. | `time` |  |
| `prosinec` | earlier | m. neživ. | `time` | A month is a span, not a `day` (the `day` rule names `měsíc`). |
| `přestávka` | earlier | ž. | `time` | `Trvám na přestávce` reads well; Q3 0, Q4 3: not an occasion one takes part in. |
| `ráno` | earlier | s. | `time`, `day` |  |
| `rok` | earlier | m. neživ. | `time` | Hold: `gen-sg` has `roka`, which SSČ gives only in `do roka` ("rok, -u (ale do roka)"; question 12). |
| `říjen` | earlier | m. neživ. | `time` |  |
| `semestr` | earlier | m. neživ. | `time` |  |
| `sobota` | earlier | ž. | `time`, `day` |  |
| `srpen` | earlier | m. neživ. | `time` |  |
| `století` | earlier | s. | `time` |  |
| `středa` | 842d90e | ž. | `time`, `day` |  |
| `svátek` | earlier | m. neživ. | `time`, `day` | SSČ 1 "den věnovaný oslavě". Q3 1, Q4 0: not `event`. |
| `týden` | earlier | m. neživ. | `time` |  |
| `únor` | 842d90e | m. neživ. | `time` |  |
| `úterý` | 842d90e | s. | `time`, `day` |  |
| `Vánoce` | 842d90e | ž. | `time` | Plural only. Like `prázdniny`. |
| `večer` | 842d90e | m. neživ. | `time`, `day` | Like `odpoledne`. SSČ 2 (a soirée) would be an `event`: Q3 4, Q4 0. |
| `víkend` | 842d90e | m. neživ. | `time` | Q3 1, Q4 11: `Účastním se víkendu` fails. |
| `volno` | 842d90e | s. | `time` | `mít volno`: time off. `Trvám na volnu`. |
| `září` | 842d90e | s. | `time` |  |
| `zima` | 842d90e | ž. | `time`, `trouble` | SSČ 1 the winter, 2 the cold; `chlad` is `trouble`. Q5 1 hit. |

#### Works and artworks (27)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `článek` | 842d90e | m. neživ. | `work` |  |
| `dílo` | earlier | s. | `work`, `artwork` | SSČ 1 "umělecké dílo; dílo Jana Nerudy". Sense 2 (labour) has no category. |
| `horor` | 842d90e | m. neživ. | `work`, `artwork` |  |
| `komedie` | 842d90e | ž. | `work`, `artwork` |  |
| `návrh` | 842d90e | m. neživ. | `work`, `idea` | Q10 32 hits. Like `harmonogram`. |
| `poezie` | 842d90e | ž. | `work`, `artwork`, `field` | Like `literatura`. |
| `projekt` | 842d90e | m. neživ. | `work`, `idea` | "návrh, plán" (SSČ), like `harmonogram`. Q3 53, Q4 0, and `Vracím se z projektu` fails (judgment): not `event`. |
| `přehled` | 842d90e | m. neživ. | `work` | SSČ 3 "stručné shrnutí". SSČ 2 (`mít přehled`) has no category. |
| `příklad` | earlier | m. neživ. | `work` | SSČ 2 an example, and the school exercise (`mat. příklad`): `Pracuji na příkladu`, `Rozumím příkladu`. SSČ 1 (a model) has no category. |
| `recenze` | 842d90e | ž. | `work`, `idea` | Like `kritika` (SSČ "posudek, kritika"). |
| `referát` | earlier | m. neživ. | `work` | `poslouchat` 3 hits (Q12): read out, but a written paper first (judgment). |
| `román` | 842d90e | m. neživ. | `work`, `artwork` | Like `povídka`. |
| `rozhovor` | earlier | m. neživ. | `work`, `sound` | Q3 8, Q4 0, and `Vracím se z rozhovoru` reads badly (judgment): not `event`. `poslouchat` 63 hits (Q12). The 13 hits of `souhlasit s` (Q10) are consent, not agreement with a view. |
| `rozvrh` | earlier | m. neživ. | `work`, `idea` | Like `harmonogram`. |
| `seriál` | earlier | m. neživ. | `work`, `artwork` | Like `film`. |
| `seznam` | 842d90e | m. neživ. | `work` |  |
| `studie` | earlier | ž. | `work` | SSČ 1 "odborný, vědecký článek". |
| `symfonie` | 842d90e | ž. | `work`, `artwork`, `sound` | Like `opera`. |
| `tabulka` | earlier | ž. | `work` | SSČ 1 a table of data: read and worked on. A bar of chocolate is rare. |
| `test` | earlier | m. neživ. | `work` | Q3 6, Q4 0, and `Vracím se z testu` reads badly (judgment): not `event`. Written questions, like `otázka`. |
| `text` | 842d90e | m. neživ. | `work` |  |
| `tvorba` | earlier | ž. | `work`, `artwork` | SSČ 2–3 "Smetanova tvorba". SSČ 1 (making: `tvorba krvinek`) has no category. |
| `úkol` | earlier | m. neživ. | `work` | Q10 1 hit. Like `otázka`: `Pracuji na úkolu`. |
| `video` | 842d90e | s. | `work` | A recording (`Dívám se na video`); SSČ's sense is the technology (judgment). |
| `výklad` | 842d90e | m. neživ. | `work`, `idea`, `sound` | SSČ výklad¹ the shop window, výklad² the explanation; one příručka entry holds both. The explanation is said and heard (`poslouchat` 34 hits, Q12) and agreed with (Q10 3 hits). Hold: `loc-sg` has `výkladě`, which SSJČ gives to the shop window only ("6. j. -ě, -u" there, "6. j. -u" for the explanation; question 12). |
| `zadání` | 842d90e | s. | `work` | `Rozumím zadání`, `Pracuji na zadání`. Q10 1 hit. |
| `zpráva` | 842d90e | ž. | `work`, `sound` | `poslouchat` 91 hits (Q12): the news. |

#### Languages, fields and terms (48)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `čárka` | 842d90e | ž. | `term` | The comma and the acute accent; příručka example "desetinná čárka". |
| `disciplína` | earlier | ž. | `field` | SSČ 2 "(věd. a sport.) obor", like `obor`. Sense 1 (`kázeň`) has no category. |
| `dubleta` | 842d90e | ž. | `term` |  |
| `medicína` | 842d90e | ž. | `field` | `studovat` 145 hits (Q11). |
| `němčina` | 842d90e | ž. | `language` |  |
| `pravopis` | 842d90e | m. neživ. | `field` | Spelling as a school subject: `Rozumím pravopisu`, `moderní`, `český pravopis` (judgment; `studovat` 0 hits, Q11). |
| `préteritum` | 842d90e | s. | `term` |  |
| `prézens` | 842d90e | m. neživ. | `term` |  |
| `předložka` | earlier | ž. | `thing`, `term` | SSČ 1 the rug, 2 the preposition. Like `kořen`: a term that is also an everyday word gets that word's category; the rug passes every `thing` verb (`Stojím před předložkou`, `Ležím pod předložkou`). |
| `předpona` | earlier | ž. | `term` |  |
| `přípona` | earlier | ž. | `term` |  |
| `příslovce` | earlier | s. | `term` |  |
| `přízvuk` | earlier | m. neživ. | `term` | SSČ 1 "jaz. hlavní, slovní, větný … přízvuk". |
| `realismus` | earlier | m. neživ. | `field` | An art movement (SSČ 2) and a way of thinking (SSČ 1); art movements are `field` alone (`poetismus`). |
| `rod` | earlier | m. neživ. | `term` | Grammatical gender (SSČ 4, jaz.). The lineage (SSČ 1) is no `group` (`Telefonuji rodu`); like `pád`. |
| `romantismus` | earlier | m. neživ. | `field` | Like `poetismus`. |
| `ruština` | earlier | ž. | `language` | Like `čeština`. |
| `řeč` | earlier | ž. | `work`, `language`, `sound` | SSČ 1–2 speech and a language (`hovorová`, `spisovná`, `lámaná řeč` read well); a speech is said and heard: `poslouchat` 59 hits (Q12). |
| `samohláska` | earlier | ž. | `term` |  |
| `singulár` | earlier | m. neživ. | `term` |  |
| `sionismus` | earlier | m. neživ. | `field`, `idea` | A political movement, like `komunismus`. |
| `sloveso` | earlier | s. | `term` |  |
| `slovíčko` | earlier | s. | `term` | Like `slovo`. |
| `slovo` | earlier | s. | `term` | SSČ 1 "zákl. lexikální jednotka jazyka". |
| `slovosled` | earlier | m. neživ. | `term` |  |
| `sociologie` | earlier | ž. | `field` | `studovat` 24 hits (Q11). |
| `souhláska` | earlier | ž. | `term` |  |
| `souvětí` | earlier | s. | `term` |  |
| `spojka` | earlier | ž. | `term` | The conjunction (jaz.). The clutch would make `thing`, but `Jdu ke spojce`, `Stojím před spojkou`, `Ležím pod spojkou` are absurd; unlike `předložka` (judgment). |
| `sport` | 842d90e | m. neživ. | `field` | The general word. Q3 1, Q4 0: unlike a sport by name, not `event`. |
| `subjekt` | earlier | m. neživ. | `term` | SSČ 2 (jaz.) the subject. |
| `substantivum` | earlier | s. | `term` |  |
| `technika` | earlier | ž. | `field` | SSČ 1; `studovat` 21 hits (Q11); `moderní technika`. |
| `tělocvik` | earlier | m. neživ. | `field` | A school subject, like `dějepis`. Q3 1, Q4 2. |
| `tvar` | earlier | m. neživ. | `term` | Like `forma`: the word form (jaz.). |
| `umění` | 842d90e | s. | `field` | `studovat` 38 hits (Q11); `moderní umění`. |
| `verbum` | 842d90e | s. | `term` |  |
| `věta` | 842d90e | ž. | `term` |  |
| `vid` | 842d90e | m. neživ. | `term` | The entry holds both homonyms (SSČ "ani vidu", jaz. vid); they decline alike. |
| `vokál` | 842d90e | m. neživ. | `term` |  |
| `vokativ` | 842d90e | m. neživ. | `term` |  |
| `výraz` | 842d90e | m. neživ. | `term` | SSČ 3 the word or phrase (`odborný výraz`), like `slovo`. The facial expression has no category. |
| `vzor` | 842d90e | m. neživ. | `term` | The declension pattern (`podle vzoru hrad`), like `pád`. The model (SSČ 1) has no category. |
| `zájmeno` | 842d90e | s. | `term` |  |
| `zápor` | 842d90e | m. neživ. | `term` | SSČ 1 "jaz. větný, slovní zápor". |
| `závorka` | 842d90e | ž. | `term` | A punctuation mark (SSČ "znaménko"). |
| `znělost` | 842d90e | ž. | `term` | Voicing (jaz.), like `asimilace`. |
| `žurnalistika` | 842d90e | ž. | `field` | `studovat` 30 hits (Q11). |

#### Ideas, troubles and measures (28)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `alergie` | 842d90e | ž. | `trouble` | Q5 1 hit. An illness. |
| `bod` | 842d90e | m. neživ. | `measure` | A point scored, and the item of an agenda (`Trvám na bodu`). |
| `demokracie` | earlier | ž. | `idea` | A form of government and a principle (SSČ 1, 2), like `autonomie`. `bojovat proti` + `demokracie` 2 hits (Q5), but it is not `trouble`. |
| `horečka` | 842d90e | ž. | `trouble` | Like `kašel`. |
| `cholera` | 842d90e | ž. | `trouble` | An illness. |
| `kilo` | 842d90e | s. | `measure` |  |
| `kilogram` | 842d90e | m. neživ. | `measure` |  |
| `míra` | earlier | ž. | `measure` | SSČ 1 "rozměr, velikost (udávané urč. jednotkou)". Hold: `ins-sg` `měrou`, `dat-pl` `měrám`, `loc-pl` `měrách` are, in SSJČ, the forms of the old measure `měřice` and of set phrases (`hojnou měrou`) only (question 12). |
| `množství` | 842d90e | s. | `measure` |  |
| `mor` | 842d90e | m. neživ. | `trouble` |  |
| `protivítr` | earlier | m. neživ. | `trouble` | A headwind is fought and beaten (`Bojuji proti protivětru`, `Zvítězím nad protivětrem`; judgment, Q5 and Q6 0 hits, 46 occurrences in Q8). As `phenomenon` it would get `Dívám se na protivítr`, absurd. |
| `předsudek` | 842d90e | m. neživ. | `trouble` | Q5 3 hits ("bojovat proti rasovým předsudkům" is SSČ's own example). |
| `přikázání` | 842d90e | s. | `idea` | SSČ "(mravní) zákon". |
| `rubl` | earlier | m. neživ. | `measure` | Like `euro`. |
| `řád` | earlier | m. neživ. | `idea` | SSČ 1 "souhrn zásad, pravidel": `jednací, školní řád`. Q10 1 hit. |
| `spousta` | earlier | ž. | `measure` | SSČ "velké množství". `Trvám na spoustě` is unusual. |
| `strach` | 842d90e | m. neživ. | `trouble` | Q5 2, Q6 9. |
| `stupeň` | 842d90e | m. neživ. | `term`, `measure` | SSČ 3 the degree (unit); the degree of comparison (jaz.). |
| `svoboda` | earlier | ž. | `idea` | A right (SSČ 1: "občanské svobody práva"), like `autonomie`. `Trvám na svobodě`. |
| `taktika` | earlier | ž. | `idea` | SSČ 2 "promyšlený postup", like `postup`. Q10 1 hit. |
| `tisíc` | earlier | m. neživ. | `measure` | Like `milion`. SYN2020 tags it as a numeral (missing in Q8). |
| `únava` | 842d90e | ž. | `trouble` | Q5 3 hits, Q6 0; `Zvítězím nad únavou` reads well (judgment). |
| `utrpení` | 842d90e | s. | `trouble` | Q5 2, Q6 0. |
| `úvěr` | 842d90e | m. neživ. | `measure` | Money owed, like `hypotéka`. |
| `výhrada` | 842d90e | ž. | `idea` | Q10 1 hit: `Souhlasím s výhradou` also reads as "agree with a reservation" (judgment). |
| `zločin` | 842d90e | m. neživ. | `trouble` | Q5 3, Q6 0. Crime one fights. |
| `způsob` | 842d90e | m. neživ. | `term`, `idea` | SSČ 1 the way, like `postup` (Q10 7 hits); jaz. the mood (`oznamovací způsob`). |
| `žízeň` | 842d90e | ž. | `trouble` | Like `hlad`. |

#### Phenomena and sounds (16)

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `bouřka` | 842d90e | ž. | `phenomenon` |  |
| `déšť` | earlier | m. neživ. | `phenomenon` | `poslouchat` + `déšť` 5 hits (Q12): it makes the sound, so not `sound`, as `housle` (judgment). |
| `jásot` | 842d90e | m. neživ. | `sound` |  |
| `melodie` | 842d90e | ž. | `sound` | Q12 7 hits. Not `work`: `Vidím melodii`, `Dívám se na melodii` are absurd (judgment). |
| `povyk` | 842d90e | m. neživ. | `sound` | Like `halas`. |
| `příval` | earlier | m. neživ. | `phenomenon` | SSČ: "prudký silný proud vody (při dešti n. povodni)": weather. |
| `řinkot` | earlier | m. neživ. | `sound` |  |
| `slunce` | earlier | s. | `phenomenon` |  |
| `smích` | earlier | m. neživ. | `sound` | Q12 3 hits. Like `chichot`. |
| `šelest` | earlier | m. neživ. | `sound` |  |
| `tón` | earlier | m. neživ. | `sound` | Q12 14 hits. |
| `vítr` | 842d90e | m. neživ. | `phenomenon` | Weather. `Vidím vítr`, `Dívám se na vítr` are unusual. |
| `záře` | 842d90e | ž. | `phenomenon` |  |
| `zatmění` | 842d90e | s. | `phenomenon` |  |
| `zpěv` | 842d90e | m. neživ. | `field`, `sound` | Like `hudba`: `studovat` 19 hits (Q11), `poslouchat` 16 (Q12). |
| `žvanění` | 842d90e | s. | `sound` | Q12 2 hits. |

#### No category (125)

These are the groups `docs/sentence-categories.md` (*A noun with no category*) already leaves without one: qualities,
states and feelings, mishaps, acts, and the rest. No new category is proposed for them: no governing verb or adjective
would name any of these groups as a whole, which is the condition that document sets.

| Noun | Origin | Gender | Categories | Note |
| --- | --- | --- | --- | --- |
| `azbuka` | 842d90e | ž. | none | A script. `language` would draw `mluvená`, `hovorová`, `plynulá azbuka`: absurd. |
| `balení` | 842d90e | s. | none |  |
| `blízkost` | 842d90e | ž. | none |  |
| `cit` | 842d90e | m. neživ. | none | A feeling, like `naděje`. Q6 0. |
| `cyklus` | 842d90e | m. neživ. | none |  |
| `čest` | 842d90e | ž. | none |  |
| `čtení` | 842d90e | s. | none | An activity, like `chůze`. Q3 1, Q4 0. |
| `dětství` | 842d90e | s. | none | Like `mládí`. |
| `dikce` | earlier | ž. | none | "způsob vyjadřování" (SSČ): a quality, like `čich`. |
| `dilema` | earlier | s. | none | Neither fought nor agreed with: `Zvítězím nad dilematem` fails (judgment). |
| `díra` | earlier | ž. | none | A hole is no `thing` (`Hýbu dírou`, `levná díra`) and no place (judgment). |
| `formulace` | 842d90e | ž. | none |  |
| `fronta` | 842d90e | ž. | none | The queue (`ve frontě`) and the front (`na frontě`, `z fronty` 15 hits, Q4): Q1 `v` 580, `na` 424; neither is a place one lives or works in (judgment). |
| `hobby` | 842d90e | s. | none | Indeclinable (question 9). |
| `internet` | 842d90e | m. neživ. | none |  |
| `jih` | 842d90e | m. neživ. | none | As `severovýchod`; Q1: `na` 1,698, `v` 3. |
| `kombinace` | 842d90e | ž. | none |  |
| `kontext` | 842d90e | m. neživ. | none |  |
| `kontrola` | 842d90e | ž. | none | A check one undergoes (`podstoupit kontrolu`), like `vyšetření`. Q3 3, Q4 1, Q10 2: too few to call it an occasion (judgment). |
| `kousek` | 842d90e | m. neživ. | none |  |
| `láska` | 842d90e | ž. | none | A feeling, like `naděje`. Q6 1; not a bad thing, so not `trouble`. |
| `mat` | 842d90e | m. neživ. | none |  |
| `nálada` | 842d90e | ž. | none | A state, like `klid`. Q5 and Q6 0. |
| `název` | 842d90e | m. neživ. | none | A name, not a term of grammar. |
| `nepřítomnost` | 842d90e | ž. | none |  |
| `otvůrek` | 842d90e | m. neživ. | none |  |
| `pastva` | 842d90e | ž. | none | Q1: `na` 60; SSČ's senses are the grazing and the fodder, not a place. |
| `pořádek` | 842d90e | m. neživ. | none | A good state, like `klid`. |
| `postavení` | 842d90e | s. | none |  |
| `potřeba` | 842d90e | ž. | none | A need. Q6 2 (`zvítězit nad potřebou`), but it is not a bad thing, so not `trouble` (judgment). |
| `prohra` | earlier | ž. | none | A mishap, like `havárie`: not fought (judgment). |
| `prostor` | 842d90e | m. neživ. | none | Q1: `v` 1,963. Space as such: `Stojím před prostorem`, `Navštěvuji prostor` (question 3). |
| `průmysl` | earlier | m. neživ. | none | A branch of the economy, not a field of study (`Rozumím průmyslu`, `Studuji průmysl` are odd). `v průmyslu` is no place one lives in (judgment). |
| `přání` | 842d90e | s. | none |  |
| `přelet` | 842d90e | m. neživ. | none |  |
| `příhoda` | earlier | ž. | none | What happened, or a story told of it (SSČ); neither an occasion nor a work with an author (judgment). |
| `příjezd` | 842d90e | m. neživ. | none | Like `odjezd`. |
| `příprava` | earlier | ž. | none | An activity: Q3 18 hits, but Q4 1 and `Vracím se z přípravy` fails (judgment). |
| `přistání` | earlier | s. | none | An act, like `odjezd`. |
| `původ` | 842d90e | m. neživ. | none |  |
| `pýcha` | 842d90e | ž. | none | A feeling or a fault; Q5 and Q6 0. Like `naděje` (judgment). |
| `radost` | earlier | ž. | none | A feeling, like `naděje`. |
| `ráz` | earlier | m. neživ. | none |  |
| `rozdíl` | earlier | m. neživ. | none |  |
| `rozsah` | 842d90e | m. neživ. | none |  |
| `rozum` | 842d90e | m. neživ. | none | A faculty, like `čich`. Q6 7 hits are reason beaten by feeling (`cit zvítězil nad rozumem`), not a bad thing fought (judgment). |
| `řada` | earlier | ž. | none |  |
| `řádění` | 842d90e | s. | none |  |
| `řez` | 842d90e | m. neživ. | none |  |
| `říje` | earlier | ž. | none |  |
| `samota` | 842d90e | ž. | none | SSČ 1 solitude. Q1: `na` 202 (SSČ 2, a lone house), `v` 71. |
| `sen` | 842d90e | m. neživ. | none |  |
| `sever` | 842d90e | m. neživ. | none | As `severovýchod`; Q1: `na` 1,791, `v` 0. |
| `severovýchod` | earlier | m. neživ. | none | Q1: `na` 186, `v` 0, so a place would be `site`; but most `site` adjectives and `stát před`, `bydlet u` are absurd with a compass point (question 4). |
| `severozápad` | earlier | m. neživ. | none | As `severovýchod`; Q1: `na` 136, `v` 0. |
| `situace` | earlier | ž. | none | Q10 2, Q5 and Q6 0. |
| `slza` | earlier | ž. | none | Neither a `body-part` (`Hýbu slzou`) nor a mass (judgment). |
| `směr` | earlier | m. neživ. | none | Q10 1. |
| `smetí` | 842d90e | s. | none | `substance` would draw `drahé`, `levné`, `kvalitní smetí`: absurd. |
| `smrt` | 842d90e | ž. | none | Q5 2, Q6 6: the `trouble` test reads well, but `malá`, `velikánská`, `ohromná smrt` do not (question 2). |
| `smysl` | 842d90e | m. neživ. | none |  |
| `sňatek` | earlier | m. neživ. | none | The act of marrying: Q3 1, Q4 0; one attends a `svatba` (judgment). |
| `sortiment` | earlier | m. neživ. | none |  |
| `spaní` | earlier | s. | none |  |
| `specializace` | earlier | ž. | none | An act and a narrow field; `Studuji specializaci` 1 hit (Q11), `Rozumím specializaci` odd (judgment). |
| `spojení` | 842d90e | s. | none |  |
| `staročeština` | earlier | ž. | none | A language, but `language` would draw `moderní`, `současný`, `živý`, `hovorový`, `obchodní` `staročeština`: absurd for a dead language (question 6). |
| `staroslověnština` | earlier | ž. | none | As `staročeština`. |
| `stav` | 842d90e | m. neživ. | none | Like `klid`. Q10 0, Q5 and Q6 0. |
| `stigma` | earlier | s. | none |  |
| `střih` | earlier | m. neživ. | none |  |
| `studium` | earlier | s. | none | An activity: Q3 4, Q4 7; `Účastním se studia` reads badly (judgment). |
| `svět` | earlier | m. neživ. | none | Q1: `na` 9,580, `v` 4,655. Every place category draws absurd pairs (`Stojím před světem`, `Navštěvuji svět`, `Pracuji na světě`) (question 3). |
| `sytost` | earlier | ž. | none |  |
| `šifra` | 842d90e | ž. | none |  |
| `škoda` | 842d90e | ž. | none |  |
| `štěstí` | earlier | s. | none | A good state, like `zdraví`. |
| `tah` | earlier | m. neživ. | none |  |
| `tíha` | earlier | ž. | none |  |
| `ticho` | earlier | s. | none | `poslouchat` + `ticho` 18 hits (Q12), but silence is no sound (judgment). |
| `titul` | earlier | m. neživ. | none | An academic title, a book's name, a championship (SSČ): no shared category. |
| `touha` | 842d90e | ž. | none | A longing, like `choutka` (no category on the list). Q5 1, Q6 2, but it is not a bad thing, so not `trouble` (judgment). |
| `trest` | 842d90e | m. neživ. | none | A punishment one is given. Q5 1; `Zvítězím nad trestem` fails (judgment). |
| `trojúhelník` | earlier | m. neživ. | none | A shape first; the instrument and the warning triangle are rarer (judgment). |
| `tucha` | 842d90e | ž. | none | Bookish (SSJČ "kniž. a bás."); SSČ gives it only in `nemít (ani) tuchy`; 24 occurrences (Q8). Hold (question 8). |
| `typ` | earlier | m. neživ. | none |  |
| `ubytování` | earlier | s. | none |  |
| `účet` | earlier | m. neživ. | none | A bill, an account, an account rendered (SSČ): no shared category. |
| `úraz` | 842d90e | m. neživ. | none | A mishap, like `havárie`. |
| `úroveň` | 842d90e | ž. | none |  |
| `úspěch` | 842d90e | m. neživ. | none |  |
| `útěcha` | 842d90e | ž. | none |  |
| `útvar` | 842d90e | m. neživ. | none |  |
| `vada` | 842d90e | ž. | none | A defect, like `chyba`. |
| `varianta` | 842d90e | ž. | none |  |
| `vaření` | 842d90e | s. | none | An activity, like `chůze`. Q11 1. |
| `volba` | 842d90e | ž. | none | SSČ 1 the choice. The elections (`volby`, pl.) pass the `event` test (Q3 26, Q4 1), but the singular is drawn too: `Vracím se z volby` fails (judgment). |
| `vražda` | 842d90e | ž. | none | A deed, not a state one fights (judgment); `zločin` is the `trouble`. |
| `vstup` | 842d90e | m. neživ. | none | Q1: `na` 128, `v` 77; an act and a doorway. |
| `vyhlídka` | 842d90e | ž. | none |  |
| `východisko` | 842d90e | s. | none |  |
| `výjimka` | 842d90e | ž. | none |  |
| `vykání` | 842d90e | s. | none |  |
| `výmysl` | 842d90e | m. neživ. | none |  |
| `výsledek` | 842d90e | m. neživ. | none | Q10 8 hits are consent (`souhlasit s výsledkem` of a vote), not agreement with a view, so not `idea` (judgment). Q5 and Q6 0. |
| `výslovnost` | 842d90e | ž. | none | A way of speaking, like `dikce`; `studovat` 0 hits (Q11). |
| `vyšetření` | 842d90e | s. | none | Q3 1, Q4 2: one undergoes it (judgment). |
| `význam` | 842d90e | m. neživ. | none |  |
| `vzdělání` | 842d90e | s. | none |  |
| `začátek` | 842d90e | m. neživ. | none |  |
| `záhada` | 842d90e | ž. | none |  |
| `zahození` | 842d90e | s. | none |  |
| `zájem` | 842d90e | m. neživ. | none | Q5 2 (`bojovat proti zájmům` of others), but not a bad thing, so not `trouble` (judgment). |
| `zajímavost` | 842d90e | ž. | none |  |
| `zakončení` | 842d90e | s. | none |  |
| `západ` | 842d90e | m. neživ. | none | As `severovýchod`; Q1: `na` 1,593, `v` 9. Also the sunset (SSČ 1). |
| `záplava` | 842d90e | ž. | none | A disaster, like `pohroma`: not fought (judgment). |
| `zápočet` | 842d90e | m. neživ. | none | Q3 and Q4 0: not an occasion. |
| `zásoba` | 842d90e | ž. | none |  |
| `zeleň` | 842d90e | ž. | none |  |
| `zeměkoule` | 842d90e | ž. | none | Q1: `na` 96, so a place would be `site`, like `planeta`; but the Earth is one, and `další`, `první`, `zbývající`, `hlavní zeměkoule`, `Navštěvuji zeměkouli` are absurd (question 3). |
| `změna` | 842d90e | ž. | none | Q5 7, Q10 21 hits, but `Zvítězím nad změnou` fails and a change is not held (judgment). |
| `známka` | 842d90e | ž. | none | A sign, a mark, a stamp (SSČ): no shared category. |
| `zodpovědnost` | 842d90e | ž. | none |  |
| `život` | 842d90e | m. neživ. | none | Like `zdraví`. Q11 13 (`studovat život` of a species) does not make it a `field`; Q6 0. |

### Pairs that fail the promise

All grades are judgment. The last column names a like pair the owner kept in #30 or #32.

| Grade | Category | Pairs | Precedent |
| --- | --- | --- | --- |
| absurd | `person` | `nemluvně` with `Ptám se`, `Telefonuji`, `Souhlasím s`, `Bojuji proti`, `Zvítězím nad`, and `ambiciózní`, `vzdělané`, `konzervativní`, `ironické`, `prohnané`, `vrásčité nemluvně` | none (question 11) |
| absurd | `thing` | `Hýbu stěnou`, `zdí`, `stropem`, `střechou` (and `pohybovat`) | `podlaha` is `thing` |
| absurd | `thing` | small things with `Jdu k`, `Přijdu k`, `Stojím před`, `Ležím pod`: `prsten`, `náramek`, `klíček`, `paklíč`, `vidlička`, `průkaz`, `karta`, `propiska`, `propisovačka`, `tužka`, `zrcátko`, `disk`, `dévédéčko`, `uzávěr` | #32 finding 6, kept |
| absurd | `thing` | `levné`, `laciné`, `drahé`, `kvalitní hnízdo` | `hrouda` is `thing` |
| absurd | `body-part` | `Hýbu srdcem`, `žaludkem` (and `pohybovat`) | `nerv` is `body-part` |
| absurd | `plant` | `Ležím pod řapíkem`, `pod trnem`, `pod řebříčkem`, `pod řasou` (the alga) | `poupě` is `plant` |
| absurd | `substance` | `levná`, `laciná krev` | `míza`, `listí`, `prach` are `substance` (`levná míza`) |
| absurd | `food` | `ztuchlá sůl` | `cukr` is `food` (`ztuchlý cukr`) |
| absurd | `dish` | `vařená pizza`, `vařená pečeně`, `vařený řízek` | none (question 7) |
| absurd | `clothing` | `pletená holínka`, `svatební holínka`, `kožená punčocha`, `kožešinová punčocha`, `kožešinové tričko` | `kalhotky` is `clothing` (`kožešinové kalhotky`) |
| absurd | `building` | `Pracuji ve vchodu`, `Navštěvuji vchod` | #32 findings 1 and 7, kept |
| absurd | `area` | `Stojím před republikou`, `říší`, `oblastí`, `čtvrtí`, `přírodou` | `stát před Evropou`, kept (#30) |
| absurd | `site` | `půda` (the attic): `Bydlím u půdy` | `pól`, `jeviště` are `site` (`Bydlím u pólu`) |
| absurd | `event` | `zábavný`, `příjemný`, `oblíbený`, `skvělý`, `výborný`, `vynikající`, `hezký`, `krásný`, `pěkný` with `pohřeb` and `válka` | none (question 7) |
| unusual | `role` | `hlavní`, `regionální` with `spolužák`, `spolužačka`, `student`, `studentka`, `vysokoškolák`, `divák` | |
| unusual | `person` | the adjectives of nations and regions with `Řek`, `Srb`, `Nor`, `Valach`, `Středoevropan` (`polský Srb`) | `Čech`, `Polák`, `Angličan` are `person` |
| unusual | `animal` | `věrná vosa`, `hodná moucha`, `mlsná žížala`, `ztracená sardinka` | `mravenec`, `brouk` are `animal` |
| unusual | `body-part` | `Hýbu srstí`, `vousem`, `prsem`, `rohem` | |
| unusual | `container` | `elegantní pytel`, `průhledný úl`, `elegantní úl` | |
| unusual | `vehicle` | `přípoj` with the colours, `široký`, `těžký` and `Hýbu`, `Ležím pod`; `výtah` with the adjectives of nations, `vojenský`, `zahraniční`, and `Ležím pod`; `Jedu ponorkou` | `metro`; `Jedu letadlem` kept (#32) |
| unusual | `clothing` | `kožené tričko`, `kožený svetr`, `svatební svetr`, `kožešinová košile`, `kožešinová sukně` | |
| unusual | `food` | `čerstvá`, `chutná`, `lahodná sůl`; `ztuchlý pepř`; `chutná`, `lahodná želatina`; `Jím sůl`, `pepř`, `olej`, `želatinu` | `Jím mouku` kept (#32) |
| unusual | `drink` | `horké`, `hřejivé šampaňské`; `horký džus`, `horká limonáda`, `horká minerálka`; `ovocná`, `kyselá whisky` | |
| unusual | `dish` | `telecí svačina`, `telecí snídaně`, `telecí salát`, `vařený salát`, `houbový řízek` | `oběd` is `dish` |
| unusual | `substance` | `drahé`, `kvalitní saze`; `levný led` | |
| unusual | `building` | `Bydlím v pekařství`, `v šatně`, `v ordinaci`, `v lékárně`, `v bazénu`, `v soláriu`, `ve skleníku`; `Navštěvuji šatnu`, `sklep`, `patro`, `kabinu`; `jihočeská šatna`, `benátská kabina`, `římské patro` | #32 finding 1 (`Bydlím v divadle`), kept |
| unusual | `area` | `příroda`: `Jdu přes přírodu`, `Bydlím u přírody`, `Jdu k přírodě` | question 3 |
| unusual | `site` | `Navštěvuji půdu`, `Jdu přes schodiště`, `Bydlím u pódia`, `Jdu přes pódium` | |
| unusual | `time` | `Trvám na prosinci`, `na minutě`, `na století` | #32 *Outcome*: `trvat na` takes `time`, `measure`, `work` |
| unusual | `measure` | `Trvám na spoustě`, `na kilu` | the same |
| unusual | `work` | `Trvám na plakátu`, `na slovníku`, `na řeči`, `na videu` | the same |
| unusual | `phenomenon` | `Vidím vítr`, `Dívám se na vítr` | |
| unusual | `sound` | `zbývající smích`, `zbývající šelest` | |
| unusual | `artwork` | `veselý horor` | |
| unusual | `trouble` | `malá cholera`, `malý mor` | |
| unusual | `event` | `Trvám na kroužku` | the same |

### Nouns no adjective would fit

An adjective fits a noun when it names the noun or shares a category with it (README, *Adding verbs and nouns*). Every
category has adjectives, so only the 125 nouns with no category need one named (`tucha` is held). These are the
suggestions, all from `lists/cs/sentence-adjectives.json`, all judgment: each reads well with its noun in every case
and number.

| Noun | Origin | Adjectives to name it (judgment) |
| --- | --- | --- |
| `azbuka` | 842d90e | `ruský` |
| `balení` | 842d90e | `velký`, `malý` |
| `blízkost` | 842d90e | `nebezpečný` |
| `cit` | 842d90e | `jemný`, `skutečný` |
| `cyklus` | 842d90e | `měsíční`, `pravidelný` |
| `čest` | 842d90e | `velký`, `vojenský` |
| `čtení` | 842d90e | `napínavý`, `zábavný` |
| `dětství` | 842d90e | `šťastný`, `těžký` |
| `dikce` | earlier | `dobrý`, `špatný`, `zvláštní` |
| `dilema` | earlier | `složitý`, `těžký` |
| `díra` | earlier | `velký`, `malý`, `černý` |
| `formulace` | 842d90e | `správný`, `jednoduchý` |
| `fronta` | 842d90e | `dlouhý`, `východní`, `západní` |
| `hobby` | 842d90e | `oblíbený`, `nový`, `drahý` |
| `internet` | 842d90e | `rychlý`, `drahý`, `levný` |
| `jih` | 842d90e | `celý`, `chudý`, `bohatý` |
| `kombinace` | 842d90e | `zajímavý`, `nebezpečný` |
| `kontext` | 842d90e | `historický`, `společenský` |
| `kontrola` | 842d90e | `pravidelný`, `náhodný`, `další` |
| `kousek` | 842d90e | `malý`, `poslední` |
| `láska` | 842d90e | `velký`, `první`, `šťastný` |
| `mat` | 842d90e | `rychlý`, `dětský` |
| `nálada` | 842d90e | `dobrý`, `špatný`, `vánoční` |
| `název` | 842d90e | `český`, `nový`, `zvláštní` |
| `nepřítomnost` | 842d90e | `dlouhý`, `nečekaný` |
| `otvůrek` | 842d90e | `malý`, `maličký` |
| `pastva` | 842d90e | `letní` |
| `pořádek` | 842d90e | `přirozený` |
| `postavení` | 842d90e | `společenský`, `vysoký` |
| `potřeba` | 842d90e | `základní`, `skutečný` |
| `prohra` | earlier | `nečekaný`, `těžký`, `další` |
| `prostor` | 842d90e | `volný`, `velký` |
| `průmysl` | earlier | `chemický`, `těžký`, `český` |
| `přání` | 842d90e | `vánoční`, `poslední` |
| `přelet` | 842d90e | `dlouhý`, `nízký` |
| `příhoda` | earlier | `zajímavý`, `veselý`, `smutný` |
| `příjezd` | 842d90e | `nečekaný` |
| `příprava` | earlier | `dlouhý`, `pravidelný`, `domácí` |
| `přistání` | earlier | `měkký`, `tvrdý`, `hladký` |
| `původ` | 842d90e | `český`, `zahraniční`, `skutečný` |
| `pýcha` | 842d90e | `národní`, `velký` |
| `radost` | earlier | `velký`, `tichý`, `skutečný` |
| `ráz` | earlier | `zvláštní`, `jednotný`, `romantický` |
| `rozdíl` | earlier | `velký`, `malý`, `podstatný` |
| `rozsah` | 842d90e | `velký`, `široký`, `celý` |
| `rozum` | 842d90e | `zdravý` |
| `řada` | earlier | `dlouhý`, `první`, `celý` |
| `řádění` | 842d90e | `divoký` |
| `řez` | 842d90e | `hladký`, `ostrý` |
| `říje` | earlier | `letní` (the best the list has; weak) |
| `samota` | 842d90e | `tichý`, `smutný` |
| `sen` | 842d90e | `zlý`, `krásný`, `dávný` |
| `sever` | 842d90e | `celý`, `chudý`, `bohatý` |
| `severovýchod` | earlier | `celý`, `chudý`, `bohatý` |
| `severozápad` | earlier | `celý`, `chudý`, `bohatý` |
| `situace` | earlier | `složitý`, `nebezpečný`, `nečekaný` |
| `slza` | earlier | `velký`, `hořký` |
| `směr` | earlier | `správný`, `jižní`, `severní`, `východní`, `západní` |
| `smetí` | 842d90e | `domácí` (the best the list has; weak) |
| `smrt` | 842d90e | `krutý`, `nečekaný` |
| `smysl` | 842d90e | `pravý`, `skutečný` |
| `sňatek` | earlier | `církevní`, `šťastný`, `nešťastný` |
| `sortiment` | earlier | `široký`, `bohatý`, `základní` |
| `spaní` | earlier | `pohodlný`, `zdravý` |
| `specializace` | earlier | `další`, `odborný` |
| `spojení` | 842d90e | `telefonní`, `rychlý`, `dobrý` |
| `staročeština` | earlier | `zajímavý`, `složitý` |
| `staroslověnština` | earlier | `zajímavý`, `složitý` |
| `stav` | 842d90e | `současný`, `dobrý`, `špatný` |
| `stigma` | earlier | `společenský`, `velký` |
| `střih` | earlier | `elegantní`, `jednoduchý`, `módní` |
| `studium` | earlier | `vysokoškolský`, `univerzitní`, `dlouhý` |
| `svět` | earlier | `celý`, `moderní`, `nový` |
| `sytost` | earlier | `vysoký`, `nízký` |
| `šifra` | 842d90e | `složitý`, `tajemný` |
| `škoda` | 842d90e | `velký`, `ohromný` |
| `štěstí` | earlier | `velký`, `skutečný` |
| `tah` | earlier | `chytrý`, `dobrý`, `další` |
| `tíha` | earlier | `celý`, `velký` |
| `ticho` | earlier | `ranní`, `nečekaný`, `příjemný` |
| `titul` | earlier | `vysokoškolský`, `univerzitní` |
| `touha` | 842d90e | `velký`, `skutečný` |
| `trest` | 842d90e | `krutý`, `těžký` |
| `trojúhelník` | earlier | `malý`, `velký`, `červený` |
| `tucha` | 842d90e | none proposed: held (question 8) |
| `typ` | earlier | `nový`, `zvláštní`, `obyčejný` |
| `ubytování` | earlier | `levný`, `drahý`, `pohodlný` |
| `účet` | earlier | `osobní`, `telefonní`, `vysoký` |
| `úraz` | 842d90e | `vážný`, `těžký`, `školní` |
| `úroveň` | 842d90e | `vysoký`, `nízký`, `dobrý` |
| `úspěch` | 842d90e | `velký`, `nečekaný`, `obchodní` |
| `útěcha` | 842d90e | `malý`, `velký` |
| `útvar` | 842d90e | `vojenský`, `zvláštní` |
| `vada` | 842d90e | `drobný`, `vážný` |
| `varianta` | 842d90e | `další`, `možný` |
| `vaření` | 842d90e | `domácí`, `zdravý` |
| `volba` | 842d90e | `správný`, `dobrý`, `špatný` |
| `vražda` | 842d90e | `krutý`, `nevysvětlitelný` |
| `vstup` | 842d90e | `hlavní`, `volný` |
| `vyhlídka` | 842d90e | `krásný`, `úchvatný` |
| `východisko` | 842d90e | `možný`, `dobrý` |
| `výjimka` | 842d90e | `další`, `zvláštní` |
| `vykání` | 842d90e | `český` (the best the list has; weak) |
| `výmysl` | 842d90e | `hloupý`, `novinářský` |
| `výsledek` | 842d90e | `dobrý`, `špatný`, `nečekaný` |
| `výslovnost` | 842d90e | `správný`, `spisovný`, `český` |
| `vyšetření` | 842d90e | `pravidelný`, `další` |
| `význam` | 842d90e | `velký`, `skutečný`, `symbolický` |
| `vzdělání` | 842d90e | `vysokoškolský`, `základní`, `střední` |
| `začátek` | 842d90e | `nový`, `dobrý`, `špatný` |
| `záhada` | 842d90e | `nevysvětlitelný`, `velký` |
| `zahození` | 842d90e | `náhodný` |
| `zájem` | 842d90e | `velký`, `osobní` |
| `zajímavost` | 842d90e | `další`, `zvláštní` |
| `zakončení` | 842d90e | `dramatický`, `šťastný` |
| `západ` | 842d90e | `celý`, `divoký`, `bohatý` |
| `záplava` | 842d90e | `velký`, `ohromný` |
| `zápočet` | 842d90e | `poslední`, `další` |
| `zásoba` | 842d90e | `slovní`, `velký` |
| `zeleň` | 842d90e | `tmavý` (the best the list has; weak) |
| `zeměkoule` | 842d90e | `celý` |
| `změna` | 842d90e | `velký`, `nečekaný`, `další` |
| `známka` | 842d90e | `dobrý`, `špatný`, `školní` |
| `zodpovědnost` | 842d90e | `osobní`, `velký` |
| `život` | 842d90e | `celý`, `dlouhý`, `šťastný` |

The same, by adjective, as it would go into the adjective list's `nouns` (held nouns left out):

| Adjective | Nouns to add to its `nouns` |
| --- | --- |
| `bohatý` | `jih`, `sever`, `severovýchod`, `severozápad`, `sortiment`, `západ` |
| `celý` | `jih`, `rozsah`, `řada`, `sever`, `severovýchod`, `severozápad`, `svět`, `tíha`, `západ`, `zeměkoule`, `život` |
| `církevní` | `sňatek` |
| `černý` | `díra` |
| `červený` | `trojúhelník` |
| `český` | `název`, `průmysl`, `původ`, `vykání`, `výslovnost` |
| `další` | `kontrola`, `prohra`, `specializace`, `tah`, `varianta`, `výjimka`, `vyšetření`, `zajímavost`, `zápočet`, `změna` |
| `dávný` | `sen` |
| `dětský` | `mat` |
| `divoký` | `řádění`, `západ` |
| `dlouhý` | `fronta`, `nepřítomnost`, `přelet`, `příprava`, `řada`, `studium`, `život` |
| `dobrý` | `dikce`, `nálada`, `spojení`, `stav`, `tah`, `úroveň`, `volba`, `východisko`, `výsledek`, `začátek`, `známka` |
| `domácí` | `příprava`, `smetí`, `vaření` |
| `drahý` | `hobby`, `internet`, `ubytování` |
| `dramatický` | `zakončení` |
| `drobný` | `vada` |
| `elegantní` | `střih` |
| `historický` | `kontext` |
| `hladký` | `přistání`, `řez` |
| `hlavní` | `vstup` |
| `hloupý` | `výmysl` |
| `hořký` | `slza` |
| `chemický` | `průmysl` |
| `chudý` | `jih`, `sever`, `severovýchod`, `severozápad` |
| `chytrý` | `tah` |
| `jednoduchý` | `formulace`, `střih` |
| `jednotný` | `ráz` |
| `jemný` | `cit` |
| `jižní` | `směr` |
| `krásný` | `sen`, `vyhlídka` |
| `krutý` | `smrt`, `trest`, `vražda` |
| `letní` | `pastva`, `říje` |
| `levný` | `internet`, `ubytování` |
| `maličký` | `otvůrek` |
| `malý` | `balení`, `díra`, `kousek`, `otvůrek`, `rozdíl`, `trojúhelník`, `útěcha` |
| `měkký` | `přistání` |
| `měsíční` | `cyklus` |
| `moderní` | `svět` |
| `módní` | `střih` |
| `možný` | `varianta`, `východisko` |
| `náhodný` | `kontrola`, `zahození` |
| `napínavý` | `čtení` |
| `národní` | `pýcha` |
| `nebezpečný` | `blízkost`, `kombinace`, `situace` |
| `nečekaný` | `nepřítomnost`, `prohra`, `příjezd`, `situace`, `smrt`, `ticho`, `úspěch`, `výsledek`, `změna` |
| `nešťastný` | `sňatek` |
| `nevysvětlitelný` | `vražda`, `záhada` |
| `nízký` | `přelet`, `sytost`, `úroveň` |
| `novinářský` | `výmysl` |
| `nový` | `hobby`, `název`, `svět`, `typ`, `začátek` |
| `obchodní` | `úspěch` |
| `oblíbený` | `hobby` |
| `obyčejný` | `typ` |
| `odborný` | `specializace` |
| `ohromný` | `škoda`, `záplava` |
| `osobní` | `účet`, `zájem`, `zodpovědnost` |
| `ostrý` | `řez` |
| `podstatný` | `rozdíl` |
| `pohodlný` | `spaní`, `ubytování` |
| `poslední` | `kousek`, `přání`, `zápočet` |
| `pravidelný` | `cyklus`, `kontrola`, `příprava`, `vyšetření` |
| `pravý` | `smysl` |
| `první` | `láska`, `řada` |
| `příjemný` | `ticho` |
| `přirozený` | `pořádek` |
| `ranní` | `ticho` |
| `romantický` | `ráz` |
| `ruský` | `azbuka` |
| `rychlý` | `internet`, `mat`, `spojení` |
| `severní` | `směr` |
| `skutečný` | `cit`, `potřeba`, `původ`, `radost`, `smysl`, `štěstí`, `touha`, `význam` |
| `slovní` | `zásoba` |
| `složitý` | `dilema`, `situace`, `staročeština`, `staroslověnština`, `šifra` |
| `smutný` | `příhoda`, `samota` |
| `současný` | `stav` |
| `spisovný` | `výslovnost` |
| `společenský` | `kontext`, `postavení`, `stigma` |
| `správný` | `formulace`, `směr`, `volba`, `výslovnost` |
| `střední` | `vzdělání` |
| `symbolický` | `význam` |
| `široký` | `rozsah`, `sortiment` |
| `školní` | `úraz`, `známka` |
| `špatný` | `dikce`, `nálada`, `stav`, `volba`, `výsledek`, `začátek`, `známka` |
| `šťastný` | `dětství`, `láska`, `sňatek`, `zakončení`, `život` |
| `tajemný` | `šifra` |
| `telefonní` | `spojení`, `účet` |
| `těžký` | `dětství`, `dilema`, `prohra`, `průmysl`, `trest`, `úraz` |
| `tichý` | `radost`, `samota` |
| `tmavý` | `zeleň` |
| `tvrdý` | `přistání` |
| `úchvatný` | `vyhlídka` |
| `univerzitní` | `studium`, `titul` |
| `vánoční` | `nálada`, `přání` |
| `vážný` | `úraz`, `vada` |
| `velký` | `balení`, `čest`, `díra`, `láska`, `prostor`, `pýcha`, `radost`, `rozdíl`, `rozsah`, `slza`, `stigma`, `škoda`, `štěstí`, `tíha`, `touha`, `trojúhelník`, `úspěch`, `útěcha`, `význam`, `záhada`, `zájem`, `záplava`, `zásoba`, `změna`, `zodpovědnost` |
| `veselý` | `příhoda` |
| `vojenský` | `čest`, `útvar` |
| `volný` | `prostor`, `vstup` |
| `východní` | `fronta`, `směr` |
| `vysokoškolský` | `studium`, `titul`, `vzdělání` |
| `vysoký` | `postavení`, `sytost`, `účet`, `úroveň` |
| `zábavný` | `čtení` |
| `zahraniční` | `původ` |
| `zajímavý` | `kombinace`, `příhoda`, `staročeština`, `staroslověnština` |
| `základní` | `potřeba`, `sortiment`, `vzdělání` |
| `západní` | `fronta`, `směr` |
| `zdravý` | `rozum`, `spaní`, `vaření` |
| `zlý` | `sen` |
| `zvláštní` | `dikce`, `název`, `ráz`, `typ`, `útvar`, `výjimka`, `zajímavost` |

### Nouns to keep off the sentence quizzes for now

**Refused by the join.** The join refuses a noun whose `ins-pl` has a variant with the `dual` remark (README, *Data*,
*Adjectives with nouns*: "the dual is not designed for this quiz yet"). Today the only remark in the dataset is
`non-final` (148 variants), so nothing stops these three yet; they stop the join as soon as #4 marks the dual:

- `ruka`: `ins-pl` is `rukama` only (SSČ "7. -ama"). Proposed `body-part`.
- `noha`: `ins-pl` is `nohama`, `nohami` (SSČ "v 1. význ. … 7. jen -ama"). Proposed `body-part`.
- `nožička`: `ins-pl` is `nožičkama`, `nožičkami` (SSJČ "7. -ami, o lidských údech a o podobné dvojici -ama").
  Proposed `body-part`.

`rameno` passes: its dual `ramenou` is in `gen-pl` and `loc-pl`, and its `ins-pl` is `rameny`.

**Waiting for the owner.** `výklad`, `rok`, `míra`, `sen`, `vepř` (question 12) and `tucha`, `černoušek` (question 8). Their
proposed categories are in the tables and in the second JSON block.

**Homonyms.** The README (*Words known to fail*) warns that a noun with more than one entry on the site fails to
scrape. None of the 670 did: all are in the dataset. Six of them hold two dictionary homonyms in one příručka
entry: `vid`, `vlna`, `výklad`, `výtah`, `zámek` and `pračka` (SSČ or SSJČ gives each its own entry). Five decline
alike in both senses, and their categories follow one sense (see each note). `výklad` does not: it is held.

**Nothing else would be refused.** Every gender above is the dataset's own, every id is one of the 32, plural-only and
singular-only nouns are allowed (the quiz draws only the forms a noun has), and the indeclinable `whisky` and `hobby`
have a form in every cell (question 9).

### Questions for the owner: categories

1. **`house`.** The item is the gosling (SSČ under `husa`: "house, -ete s husí mládě"; SSJČ "house, -te s. husí
   mládě"), and it declines so (`housete`, `housata`). Its unambiguous forms have 32 hits in SYN2020 (Q9). Proposed
   `animal`. Was the gosling meant, and is so rare a noun wanted?
2. **`smrt`.** It passes the `trouble` test in the corpus and by reading (`bojovat proti smrti` Q5 2, `zvítězit nad
   smrtí` Q6 6), but `trouble`'s adjectives give `malá`, `velikánská` and `ohromná smrt`, absurd. Proposed none, with
   `krutý` and `nečekaný` named. `trouble` instead, accepting those pairs?
3. **Places too big, or unique.** `příroda` takes `v` (Q1: 2,588 against 41) and is proposed `area`, though
   `Stojím před přírodou` is absurd and `Jdu přes přírodu`, `Bydlím u přírody` are unusual (as with `Evropa`, kept).
   `svět` (Q1: `na` 9,580, `v` 4,655), `prostor` (`v` 1,963) and `zeměkoule` (`na` 96) are proposed with none, because
   every place category gives them absurd pairs (`Stojím před světem`, `Navštěvuji svět`, `Navštěvuji zeměkouli`,
   `další`, `první`, `zbývající zeměkoule`). Should `příroda` go with none too, or the other three become places?
4. **The compass points** `jih`, `sever`, `západ`, `severovýchod`, `severozápad` take `na` (Q1: 99% to 100%), so as
   places they would be `site`, like `pól`. But `Stojím před severem`, `Bydlím u jihu` and `hlavní`, `další`,
   `zbývající sever` are absurd, while `Pracuji na západě`, `Vracím se ze severu` read well. Proposed none, with `celý`,
   `chudý`, `bohatý` named (`divoký` for `západ`). `site` instead?
5. **`rádio` and `televize`.** Both also name the broadcaster (SSČ `rádio` 1: "hlásilo to rádio"; SSJČ `televize`
   2: "instituce, kt. toto vysílání a jeho program zajišťuje"). As `group` they would get `Poslouchám rádio` (Q12: 106
   hits), but also `Ptám se televize`, `Telefonuji rádiu`, `Bojuji proti rádiu`. Proposed `thing` alone. Agreed?
6. **`staročeština` and `staroslověnština`.** They are languages, but `language`'s adjectives include `moderní`,
   `současný`, `živý`, `hovorový`, `mluvený`, `obchodní` and `plynulý`, absurd for a dead language. Proposed none, with
   `zajímavý` and `složitý` named. `azbuka` is a script and is treated the same. `language` instead, accepting those
   pairs?
7. **Adjectives that name a whole category and misfire with a new noun, with no like pair on the list.**
   - `pohřeb` and `válka` pass the `event` test (Q3 26 and 24, Q4 9 and 36), so both are proposed `event` (`válka` also
     `trouble`). But `event` names `zábavný`, `příjemný`, `oblíbený`, `skvělý`, `výborný`, `vynikající`, `hezký`,
     `krásný` and `pěkný`: `zábavný pohřeb`, `oblíbená válka` are absurd.
   - `pizza`, `pečeně` and `řízek` are proposed `food` and `dish`. `dish` names `vařený`: `vařená pečeně` (SSČ: "maso
     pečené ve vlastní šťávě") and `vařený řízek` are absurd, `vařená pizza` too. The other `dish`
     adjectives read well or are merely unusual (`houbový řízek`).

   Keep the categories and accept the pairs, drop `event` (or `dish`) from those nouns, or move the adjectives from the
   category to their `nouns`?
8. **`tucha` and `černoušek`, held.** `tucha` is bookish (SSJČ "kniž. a bás."; SSČ gives it only in `nemít (ani)
   tuchy`), has 24 occurrences (Q8), and no adjective of the list reads well with it. `černoušek` is in SSČ as a plain
   diminutive of `černoch` and in SSJČ as "expr. zdrob."; whether it is fit to teach is not a question the dictionaries
   answer, and it is the owner's (judgment). The proposal is to leave both off.
9. **The indeclinable `whisky` and `hobby`** (SSJČ "whisky … neskl. ž."; SSČ "hobby neskl. s"). The joins take them,
   but the noun's half of every answer is its prompt; only the adjective declines. Proposed `drink` and none. Keep
   them?
10. **`osoba` against `číslo`.** `osoba` is proposed `person` and `term` (the grammatical person, `první osoba`), the
    way the list treats `kořen` and `lokál`. The list gives `číslo`, which is also a grammatical term, only `measure`.
    One should follow the other: `term` for `číslo`, or not for `osoba`.
11. **`nemluvně`.** Proposed `person`, like `dítě`. But it is a baby that does not speak yet (SSJČ), and five
    `person` verbs and several `person` adjectives are absurd with it (see the absurd pairs). None instead, with
    `malý`, `maličký`, `hladový`, `nemocný` named?
12. **Variants that a dictionary gives to another sense or a set phrase, held.** The joins drop only the `non-final`
    variants and keep every other one (README, *Data*). So the sentence quizzes would accept:
    - `výkladě` (`loc-sg`) for the explanation, which `výklad`'s proposed categories mean; SSJČ gives `-ě` only to the
      shop window ("6. j. -ě, -u") and `-u` alone to the explanation ("6. j. -u"), and the příručka's examples split
      the same way ("Při výkladu dávejte pozor. Ve výkladě je módní zboží.");
    - `roka` (`gen-sg`) after any verb; SSČ gives it only in `do roka` ("rok, -u (ale do roka)");
    - `měrou`, `měrám`, `měrách` for `míra` as a measure; SSJČ gives them only for the old measure and set phrases
      ("ve význ. ,měřice' a v někt. ust. spoj. 7. j. měrou, mn. 3. měrám atd."), SSČ only `měrou`, as "řidč.";
    - `sna` (`gen-sg`) and `snách` (`loc-pl`) for `sen` outside `ze sna` and `ve snách` (SSČ and SSJČ "sen, snu (ale ze
      sna)", "6. mn. snech, ale ve snách"), and `vepřovi` (`dat-sg`, `loc-sg`) for the animal itself (the příručka:
      "vepřovi jen při personifikaci"). Both came from the remarks part and were added here when the parts were merged.

    Should these five nouns wait for #4 to mark such variants and for the joins to drop them, as they drop `non-final`?
    `bratr` and `manžel` were checked the same way and are not held: SSČ gives `bratří` in the sense of brothers
    ("bratří Čapkové") and `manželové` for husbands (the příručka: "tvar manželové znamená ‚ženatí muži‘").
13. **123 nouns with no category.** The list has 38 now (`docs/sentence-categories.md`); this would make
    123 more, each needing an adjective named. Add them all with the adjectives above, or only some?

### Ready to paste

The 660 nouns not held, in the noun list's format and order (`Intl.Collator('cs')`, Prettier):

```json
[
  { "noun": "alergie", "gender": "ž.", "categories": ["trouble"] },
  { "noun": "azbuka", "gender": "ž.", "categories": [] },
  { "noun": "balení", "gender": "s.", "categories": [] },
  { "noun": "bazén", "gender": "m. neživ.", "categories": ["building"] },
  { "noun": "begonie", "gender": "ž.", "categories": ["plant"] },
  { "noun": "bídník", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "blízkost", "gender": "ž.", "categories": [] },
  { "noun": "bod", "gender": "m. neživ.", "categories": ["measure"] },
  { "noun": "bouřka", "gender": "ž.", "categories": ["phenomenon"] },
  { "noun": "bratr", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "brýle", "gender": "ž.", "categories": ["thing"] },
  { "noun": "březen", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "cit", "gender": "m. neživ.", "categories": [] },
  { "noun": "cukrárna", "gender": "ž.", "categories": ["building"] },
  { "noun": "cyklus", "gender": "m. neživ.", "categories": [] },
  { "noun": "čárka", "gender": "ž.", "categories": ["term"] },
  { "noun": "červen", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "čest", "gender": "ž.", "categories": [] },
  { "noun": "četník", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "článek", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "čtení", "gender": "s.", "categories": [] },
  { "noun": "čtvrť", "gender": "ž.", "categories": ["area"] },
  { "noun": "dělník", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "dělo", "gender": "s.", "categories": ["thing"] },
  { "noun": "demokracie", "gender": "ž.", "categories": ["idea"] },
  { "noun": "déšť", "gender": "m. neživ.", "categories": ["phenomenon"] },
  { "noun": "dětství", "gender": "s.", "categories": [] },
  { "noun": "děvče", "gender": "s.", "categories": ["person"] },
  { "noun": "dévédéčko", "gender": "s.", "categories": ["thing"] },
  { "noun": "diář", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "dikce", "gender": "ž.", "categories": [] },
  { "noun": "diktátor", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "dilema", "gender": "s.", "categories": [] },
  { "noun": "dílo", "gender": "s.", "categories": ["work", "artwork"] },
  { "noun": "diplomat", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "díra", "gender": "ž.", "categories": [] },
  { "noun": "disciplína", "gender": "ž.", "categories": ["field"] },
  { "noun": "disk", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "diskotéka", "gender": "ž.", "categories": ["event"] },
  { "noun": "diskuse", "gender": "ž.", "categories": ["event"] },
  { "noun": "divák", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "dort", "gender": "m. neživ.", "categories": ["food"] },
  { "noun": "dubleta", "gender": "ž.", "categories": ["term"] },
  { "noun": "džus", "gender": "m. neživ.", "categories": ["drink"] },
  { "noun": "farma", "gender": "ž.", "categories": ["site"] },
  { "noun": "filharmonie", "gender": "ž.", "categories": ["group"] },
  { "noun": "fitcentrum", "gender": "s.", "categories": ["building"] },
  { "noun": "fitko", "gender": "s.", "categories": ["building"] },
  { "noun": "flétna", "gender": "ž.", "categories": ["thing"] },
  { "noun": "formulace", "gender": "ž.", "categories": [] },
  {
    "noun": "fotka",
    "gender": "ž.",
    "categories": ["thing", "work", "artwork"]
  },
  { "noun": "fronta", "gender": "ž.", "categories": [] },
  { "noun": "galerie", "gender": "ž.", "categories": ["building"] },
  { "noun": "hlava", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "hnízdo", "gender": "s.", "categories": ["thing"] },
  { "noun": "hobby", "gender": "s.", "categories": [] },
  { "noun": "holínka", "gender": "ž.", "categories": ["clothing"] },
  { "noun": "horečka", "gender": "ž.", "categories": ["trouble"] },
  { "noun": "horor", "gender": "m. neživ.", "categories": ["work", "artwork"] },
  { "noun": "house", "gender": "s.", "categories": ["animal"] },
  {
    "noun": "hrnek",
    "gender": "m. neživ.",
    "categories": ["thing", "container"]
  },
  { "noun": "hůrka", "gender": "ž.", "categories": ["site"] },
  { "noun": "chlapec", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "cholera", "gender": "ž.", "categories": ["trouble"] },
  { "noun": "internet", "gender": "m. neživ.", "categories": [] },
  { "noun": "jásot", "gender": "m. neživ.", "categories": ["sound"] },
  { "noun": "jehňátko", "gender": "s.", "categories": ["animal"] },
  { "noun": "jih", "gender": "m. neživ.", "categories": [] },
  { "noun": "kabát", "gender": "m. neživ.", "categories": ["clothing"] },
  { "noun": "kabelka", "gender": "ž.", "categories": ["thing", "container"] },
  { "noun": "kabina", "gender": "ž.", "categories": ["building"] },
  { "noun": "kadeřnictví", "gender": "s.", "categories": ["building"] },
  { "noun": "kakao", "gender": "s.", "categories": ["drink"] },
  { "noun": "kanál", "gender": "m. neživ.", "categories": ["water"] },
  { "noun": "karta", "gender": "ž.", "categories": ["thing"] },
  { "noun": "kilo", "gender": "s.", "categories": ["measure"] },
  { "noun": "kilogram", "gender": "m. neživ.", "categories": ["measure"] },
  { "noun": "klavír", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "klíček", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "knedlík", "gender": "m. neživ.", "categories": ["food"] },
  { "noun": "knihkupectví", "gender": "s.", "categories": ["building"] },
  { "noun": "knížka", "gender": "ž.", "categories": ["thing", "work"] },
  { "noun": "kombinace", "gender": "ž.", "categories": [] },
  { "noun": "komedie", "gender": "ž.", "categories": ["work", "artwork"] },
  { "noun": "kontext", "gender": "m. neživ.", "categories": [] },
  { "noun": "kontrola", "gender": "ž.", "categories": [] },
  { "noun": "koření", "gender": "s.", "categories": ["food"] },
  { "noun": "košile", "gender": "ž.", "categories": ["clothing"] },
  { "noun": "kousek", "gender": "m. neživ.", "categories": [] },
  { "noun": "krabice", "gender": "ž.", "categories": ["thing", "container"] },
  { "noun": "krev", "gender": "ž.", "categories": ["substance"] },
  {
    "noun": "kroužek",
    "gender": "m. neživ.",
    "categories": ["thing", "event"]
  },
  { "noun": "kuchař", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "kupec", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "kurz", "gender": "m. neživ.", "categories": ["event"] },
  { "noun": "květen", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "květinářství", "gender": "s.", "categories": ["building"] },
  { "noun": "lakomec", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "láska", "gender": "ž.", "categories": [] },
  { "noun": "led", "gender": "m. neživ.", "categories": ["substance"] },
  { "noun": "leden", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "legionář", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "lékárna", "gender": "ž.", "categories": ["building"] },
  { "noun": "lékařka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "limonáda", "gender": "ž.", "categories": ["drink"] },
  { "noun": "listopad", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "malíř", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "manažerka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "manžel", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "manželka", "gender": "ž.", "categories": ["person"] },
  { "noun": "mat", "gender": "m. neživ.", "categories": [] },
  { "noun": "medicína", "gender": "ž.", "categories": ["field"] },
  { "noun": "melodie", "gender": "ž.", "categories": ["sound"] },
  { "noun": "míč", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "milionář", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "minerálka", "gender": "ž.", "categories": ["drink"] },
  { "noun": "minuta", "gender": "ž.", "categories": ["time"] },
  { "noun": "množství", "gender": "s.", "categories": ["measure"] },
  { "noun": "mor", "gender": "m. neživ.", "categories": ["trouble"] },
  { "noun": "moucha", "gender": "ž.", "categories": ["animal"] },
  { "noun": "muzeum", "gender": "s.", "categories": ["building"] },
  { "noun": "nálada", "gender": "ž.", "categories": [] },
  { "noun": "náramek", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "návrh", "gender": "m. neživ.", "categories": ["work", "idea"] },
  { "noun": "název", "gender": "m. neživ.", "categories": [] },
  { "noun": "němčina", "gender": "ž.", "categories": ["language"] },
  { "noun": "nemluvně", "gender": "s.", "categories": ["person"] },
  { "noun": "nepřítomnost", "gender": "ž.", "categories": [] },
  { "noun": "Nor", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "novinář", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "oblast", "gender": "ž.", "categories": ["area"] },
  { "noun": "oblečení", "gender": "s.", "categories": ["clothing"] },
  {
    "noun": "olej",
    "gender": "m. neživ.",
    "categories": ["food", "substance"]
  },
  { "noun": "opice", "gender": "ž.", "categories": ["animal"] },
  { "noun": "ordinace", "gender": "ž.", "categories": ["building"] },
  { "noun": "osoba", "gender": "ž.", "categories": ["person", "term"] },
  { "noun": "otec", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "otvůrek", "gender": "m. neživ.", "categories": [] },
  { "noun": "paklíč", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "pánev", "gender": "ž.", "categories": ["thing", "container"] },
  { "noun": "pastevec", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "pastva", "gender": "ž.", "categories": [] },
  { "noun": "patro", "gender": "s.", "categories": ["building"] },
  { "noun": "pažit", "gender": "m. neživ.", "categories": ["site"] },
  { "noun": "pečeně", "gender": "ž.", "categories": ["food", "dish"] },
  { "noun": "pekárna", "gender": "ž.", "categories": ["building"] },
  { "noun": "pekařství", "gender": "s.", "categories": ["building"] },
  { "noun": "peněženka", "gender": "ž.", "categories": ["thing", "container"] },
  { "noun": "pepř", "gender": "m. neživ.", "categories": ["food"] },
  { "noun": "perníček", "gender": "m. neživ.", "categories": ["food"] },
  { "noun": "pianistka", "gender": "ž.", "categories": ["person", "role"] },
  {
    "noun": "ping-pong",
    "gender": "m. neživ.",
    "categories": ["event", "field"]
  },
  { "noun": "pizza", "gender": "ž.", "categories": ["food", "dish"] },
  { "noun": "pizzerie", "gender": "ž.", "categories": ["building"] },
  { "noun": "plakát", "gender": "m. neživ.", "categories": ["thing", "work"] },
  { "noun": "pódium", "gender": "s.", "categories": ["site"] },
  { "noun": "podzim", "gender": "m. neživ.", "categories": ["time"] },
  {
    "noun": "poezie",
    "gender": "ž.",
    "categories": ["work", "artwork", "field"]
  },
  { "noun": "pohřeb", "gender": "m. neživ.", "categories": ["event"] },
  { "noun": "ponorka", "gender": "ž.", "categories": ["vehicle"] },
  { "noun": "porce", "gender": "ž.", "categories": ["food", "measure"] },
  { "noun": "pořádek", "gender": "m. neživ.", "categories": [] },
  { "noun": "postavení", "gender": "s.", "categories": [] },
  { "noun": "potřeba", "gender": "ž.", "categories": [] },
  { "noun": "povyk", "gender": "m. neživ.", "categories": ["sound"] },
  { "noun": "pračka", "gender": "ž.", "categories": ["thing"] },
  { "noun": "prarodič", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "pravopis", "gender": "m. neživ.", "categories": ["field"] },
  { "noun": "préteritum", "gender": "s.", "categories": ["term"] },
  { "noun": "prézens", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "princ", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "prodavačka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "profesorka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "prohra", "gender": "ž.", "categories": [] },
  { "noun": "procházka", "gender": "ž.", "categories": ["event"] },
  { "noun": "projekt", "gender": "m. neživ.", "categories": ["work", "idea"] },
  { "noun": "projektor", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "propiska", "gender": "ž.", "categories": ["thing"] },
  { "noun": "propisovačka", "gender": "ž.", "categories": ["thing"] },
  { "noun": "prosinec", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "prostor", "gender": "m. neživ.", "categories": [] },
  { "noun": "protivítr", "gender": "m. neživ.", "categories": ["trouble"] },
  {
    "noun": "protivník",
    "gender": "m. živ.",
    "categories": ["person", "role"]
  },
  { "noun": "prs", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "prst", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "prsten", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "prsteník", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "průkaz", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "průmysl", "gender": "m. neživ.", "categories": [] },
  { "noun": "přání", "gender": "s.", "categories": [] },
  { "noun": "předložka", "gender": "ž.", "categories": ["thing", "term"] },
  {
    "noun": "přednáška",
    "gender": "ž.",
    "categories": ["event", "work", "sound"]
  },
  { "noun": "předpona", "gender": "ž.", "categories": ["term"] },
  { "noun": "předseda", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "představení", "gender": "s.", "categories": ["event"] },
  { "noun": "předsudek", "gender": "m. neživ.", "categories": ["trouble"] },
  { "noun": "přehled", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "přehrada", "gender": "ž.", "categories": ["site", "water"] },
  { "noun": "přelet", "gender": "m. neživ.", "categories": [] },
  { "noun": "přestávka", "gender": "ž.", "categories": ["time"] },
  { "noun": "příhoda", "gender": "ž.", "categories": [] },
  { "noun": "příjemce", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "příjezd", "gender": "m. neživ.", "categories": [] },
  { "noun": "přikázání", "gender": "s.", "categories": ["idea"] },
  { "noun": "příklad", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "přípoj", "gender": "m. neživ.", "categories": ["vehicle"] },
  { "noun": "přípona", "gender": "ž.", "categories": ["term"] },
  { "noun": "příprava", "gender": "ž.", "categories": [] },
  { "noun": "příroda", "gender": "ž.", "categories": ["area"] },
  { "noun": "příslovce", "gender": "s.", "categories": ["term"] },
  { "noun": "přistání", "gender": "s.", "categories": [] },
  { "noun": "přítel", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "přítelkyně", "gender": "ž.", "categories": ["person"] },
  { "noun": "příval", "gender": "m. neživ.", "categories": ["phenomenon"] },
  { "noun": "přízvuk", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "pštros", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "pták", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "ptakopysk", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "půda", "gender": "ž.", "categories": ["substance", "site"] },
  { "noun": "pudl", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "punčocha", "gender": "ž.", "categories": ["clothing"] },
  { "noun": "pusa", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "původ", "gender": "m. neživ.", "categories": [] },
  { "noun": "pýcha", "gender": "ž.", "categories": [] },
  {
    "noun": "pytel",
    "gender": "m. neživ.",
    "categories": ["thing", "container"]
  },
  { "noun": "radiátor", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "rádio", "gender": "s.", "categories": ["thing"] },
  { "noun": "radost", "gender": "ž.", "categories": [] },
  { "noun": "rajče", "gender": "s.", "categories": ["food"] },
  { "noun": "rám", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "rameno", "gender": "s.", "categories": ["body-part"] },
  { "noun": "ráno", "gender": "s.", "categories": ["time", "day"] },
  { "noun": "ráz", "gender": "m. neživ.", "categories": [] },
  { "noun": "realismus", "gender": "m. neživ.", "categories": ["field"] },
  { "noun": "recenze", "gender": "ž.", "categories": ["work", "idea"] },
  { "noun": "recidivista", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "referát", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "rektor", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "rentiér", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "reportérka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "republika", "gender": "ž.", "categories": ["area"] },
  { "noun": "restaurace", "gender": "ž.", "categories": ["building"] },
  { "noun": "ret", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "režisér", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "rival", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "rod", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "rodič", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "rodina", "gender": "ž.", "categories": ["group"] },
  { "noun": "rogalo", "gender": "s.", "categories": ["thing"] },
  { "noun": "roh", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "rohlík", "gender": "m. neživ.", "categories": ["food"] },
  { "noun": "rohožka", "gender": "ž.", "categories": ["thing"] },
  { "noun": "román", "gender": "m. neživ.", "categories": ["work", "artwork"] },
  { "noun": "romantismus", "gender": "m. neživ.", "categories": ["field"] },
  { "noun": "rozdíl", "gender": "m. neživ.", "categories": [] },
  {
    "noun": "rozhovor",
    "gender": "m. neživ.",
    "categories": ["work", "sound"]
  },
  { "noun": "rozsah", "gender": "m. neživ.", "categories": [] },
  { "noun": "rozum", "gender": "m. neživ.", "categories": [] },
  { "noun": "rozvrh", "gender": "m. neživ.", "categories": ["work", "idea"] },
  { "noun": "rubl", "gender": "m. neživ.", "categories": ["measure"] },
  { "noun": "ručník", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "ruština", "gender": "ž.", "categories": ["language"] },
  { "noun": "růže", "gender": "ž.", "categories": ["plant"] },
  { "noun": "rýže", "gender": "ž.", "categories": ["food"] },
  { "noun": "řád", "gender": "m. neživ.", "categories": ["idea"] },
  { "noun": "řada", "gender": "ž.", "categories": [] },
  { "noun": "řádění", "gender": "s.", "categories": [] },
  { "noun": "řapík", "gender": "m. neživ.", "categories": ["plant"] },
  { "noun": "řasa", "gender": "ž.", "categories": ["plant", "body-part"] },
  { "noun": "řebříček", "gender": "m. neživ.", "categories": ["plant"] },
  {
    "noun": "řeč",
    "gender": "ž.",
    "categories": ["work", "language", "sound"]
  },
  { "noun": "ředitel", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "ředitelka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "Řek", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "řeka", "gender": "ž.", "categories": ["water"] },
  { "noun": "řez", "gender": "m. neživ.", "categories": [] },
  { "noun": "řezbář", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "řeznictví", "gender": "s.", "categories": ["building"] },
  { "noun": "řezník", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "řidič", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "říje", "gender": "ž.", "categories": [] },
  { "noun": "říjen", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "řinkot", "gender": "m. neživ.", "categories": ["sound"] },
  { "noun": "říše", "gender": "ž.", "categories": ["area"] },
  { "noun": "řízek", "gender": "m. neživ.", "categories": ["food", "dish"] },
  { "noun": "sádlo", "gender": "s.", "categories": ["food"] },
  { "noun": "sál", "gender": "m. neživ.", "categories": ["building", "site"] },
  { "noun": "salám", "gender": "m. neživ.", "categories": ["food"] },
  { "noun": "salát", "gender": "m. neživ.", "categories": ["food", "dish"] },
  { "noun": "samet", "gender": "m. neživ.", "categories": ["substance"] },
  { "noun": "samohláska", "gender": "ž.", "categories": ["term"] },
  { "noun": "samoobsluha", "gender": "ž.", "categories": ["building"] },
  { "noun": "samota", "gender": "ž.", "categories": [] },
  { "noun": "samotář", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "sardinka", "gender": "ž.", "categories": ["animal", "food"] },
  { "noun": "saze", "gender": "ž.", "categories": ["substance"] },
  { "noun": "scéna", "gender": "ž.", "categories": ["site"] },
  { "noun": "sedlák", "gender": "m. živ.", "categories": ["person", "role"] },
  {
    "noun": "sekretariát",
    "gender": "m. neživ.",
    "categories": ["group", "building", "site"]
  },
  { "noun": "sekretářka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "semestr", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "seminář", "gender": "m. neživ.", "categories": ["event"] },
  { "noun": "sendvič", "gender": "m. neživ.", "categories": ["food"] },
  {
    "noun": "seník",
    "gender": "m. neživ.",
    "categories": ["building", "site"]
  },
  {
    "noun": "seriál",
    "gender": "m. neživ.",
    "categories": ["work", "artwork"]
  },
  { "noun": "sestra", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "sestřenice", "gender": "ž.", "categories": ["person"] },
  { "noun": "sešit", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "sever", "gender": "m. neživ.", "categories": [] },
  { "noun": "severovýchod", "gender": "m. neživ.", "categories": [] },
  { "noun": "severozápad", "gender": "m. neživ.", "categories": [] },
  { "noun": "seznam", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "shromáždění", "gender": "s.", "categories": ["event"] },
  { "noun": "schodiště", "gender": "s.", "categories": ["site"] },
  { "noun": "schůze", "gender": "ž.", "categories": ["event"] },
  { "noun": "schůzka", "gender": "ž.", "categories": ["event"] },
  { "noun": "sídliště", "gender": "s.", "categories": ["site"] },
  { "noun": "singulár", "gender": "m. neživ.", "categories": ["term"] },
  {
    "noun": "sionismus",
    "gender": "m. neživ.",
    "categories": ["field", "idea"]
  },
  { "noun": "situace", "gender": "ž.", "categories": [] },
  { "noun": "skladiště", "gender": "s.", "categories": ["building"] },
  { "noun": "sklenice", "gender": "ž.", "categories": ["thing", "container"] },
  { "noun": "skleník", "gender": "m. neživ.", "categories": ["building"] },
  { "noun": "sklep", "gender": "m. neživ.", "categories": ["building"] },
  { "noun": "skripta", "gender": "s.", "categories": ["thing", "work"] },
  { "noun": "skříň", "gender": "ž.", "categories": ["thing"] },
  { "noun": "skupina", "gender": "ž.", "categories": ["group"] },
  { "noun": "slon", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "sloveso", "gender": "s.", "categories": ["term"] },
  { "noun": "slovíčko", "gender": "s.", "categories": ["term"] },
  { "noun": "slovník", "gender": "m. neživ.", "categories": ["thing", "work"] },
  { "noun": "slovo", "gender": "s.", "categories": ["term"] },
  { "noun": "slovosled", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "sluha", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "slunce", "gender": "s.", "categories": ["phenomenon"] },
  { "noun": "slza", "gender": "ž.", "categories": [] },
  { "noun": "směr", "gender": "m. neživ.", "categories": [] },
  { "noun": "smetana", "gender": "ž.", "categories": ["food"] },
  { "noun": "smetí", "gender": "s.", "categories": [] },
  { "noun": "smích", "gender": "m. neživ.", "categories": ["sound"] },
  { "noun": "smrk", "gender": "m. neživ.", "categories": ["plant", "tree"] },
  { "noun": "smrt", "gender": "ž.", "categories": [] },
  { "noun": "smysl", "gender": "m. neživ.", "categories": [] },
  { "noun": "sňatek", "gender": "m. neživ.", "categories": [] },
  {
    "noun": "snídaně",
    "gender": "ž.",
    "categories": ["food", "dish", "event"]
  },
  { "noun": "snowboard", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "sobota", "gender": "ž.", "categories": ["time", "day"] },
  { "noun": "sociologie", "gender": "ž.", "categories": ["field"] },
  { "noun": "solárium", "gender": "s.", "categories": ["building"] },
  { "noun": "sortiment", "gender": "m. neživ.", "categories": [] },
  { "noun": "soudce", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "souhláska", "gender": "ž.", "categories": ["term"] },
  { "noun": "sourozenec", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "soused", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "sousedka", "gender": "ž.", "categories": ["person"] },
  { "noun": "soutěž", "gender": "ž.", "categories": ["event"] },
  { "noun": "souvětí", "gender": "s.", "categories": ["term"] },
  { "noun": "spaní", "gender": "s.", "categories": [] },
  { "noun": "specializace", "gender": "ž.", "categories": [] },
  { "noun": "spojení", "gender": "s.", "categories": [] },
  { "noun": "spojka", "gender": "ž.", "categories": ["term"] },
  {
    "noun": "spolupracovnice",
    "gender": "ž.",
    "categories": ["person", "role"]
  },
  { "noun": "spolužačka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "spolužák", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "sport", "gender": "m. neživ.", "categories": ["field"] },
  { "noun": "spousta", "gender": "ž.", "categories": ["measure"] },
  { "noun": "správa", "gender": "ž.", "categories": ["group"] },
  { "noun": "Srb", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "srdce", "gender": "s.", "categories": ["body-part"] },
  { "noun": "srpen", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "srst", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "stanice", "gender": "ž.", "categories": ["building", "site"] },
  { "noun": "staročeština", "gender": "ž.", "categories": [] },
  { "noun": "staroslověnština", "gender": "ž.", "categories": [] },
  { "noun": "stařec", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "stav", "gender": "m. neživ.", "categories": [] },
  { "noun": "staveniště", "gender": "s.", "categories": ["site"] },
  { "noun": "stěna", "gender": "ž.", "categories": ["thing"] },
  { "noun": "stigma", "gender": "s.", "categories": [] },
  { "noun": "století", "gender": "s.", "categories": ["time"] },
  { "noun": "strach", "gender": "m. neživ.", "categories": ["trouble"] },
  { "noun": "stroj", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "strom", "gender": "m. neživ.", "categories": ["plant", "tree"] },
  { "noun": "strop", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "strýc", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "středa", "gender": "ž.", "categories": ["time", "day"] },
  { "noun": "Středoevropan", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "střecha", "gender": "ž.", "categories": ["thing"] },
  { "noun": "střih", "gender": "m. neživ.", "categories": [] },
  { "noun": "student", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "studentka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "studie", "gender": "ž.", "categories": ["work"] },
  { "noun": "studium", "gender": "s.", "categories": [] },
  { "noun": "stůl", "gender": "m. neživ.", "categories": ["thing"] },
  {
    "noun": "stupeň",
    "gender": "m. neživ.",
    "categories": ["term", "measure"]
  },
  { "noun": "stupínek", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "subjekt", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "substantivum", "gender": "s.", "categories": ["term"] },
  { "noun": "sukně", "gender": "ž.", "categories": ["clothing"] },
  { "noun": "sůl", "gender": "ž.", "categories": ["food"] },
  { "noun": "supermarket", "gender": "m. neživ.", "categories": ["building"] },
  { "noun": "svačina", "gender": "ž.", "categories": ["food", "dish"] },
  { "noun": "sval", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "svatba", "gender": "ž.", "categories": ["event"] },
  { "noun": "svátek", "gender": "m. neživ.", "categories": ["time", "day"] },
  { "noun": "svět", "gender": "m. neživ.", "categories": [] },
  { "noun": "svetr", "gender": "m. neživ.", "categories": ["clothing"] },
  { "noun": "svíčka", "gender": "ž.", "categories": ["thing"] },
  { "noun": "svoboda", "gender": "ž.", "categories": ["idea"] },
  {
    "noun": "symfonie",
    "gender": "ž.",
    "categories": ["work", "artwork", "sound"]
  },
  { "noun": "sympozium", "gender": "s.", "categories": ["event"] },
  { "noun": "syn", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "sýr", "gender": "m. neživ.", "categories": ["food"] },
  { "noun": "sytost", "gender": "ž.", "categories": [] },
  { "noun": "šablona", "gender": "ž.", "categories": ["thing"] },
  { "noun": "šampaňské", "gender": "s.", "categories": ["drink"] },
  { "noun": "šatna", "gender": "ž.", "categories": ["building"] },
  { "noun": "šaty", "gender": "m. neživ.", "categories": ["clothing"] },
  { "noun": "šelest", "gender": "m. neživ.", "categories": ["sound"] },
  { "noun": "šibal", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "šifra", "gender": "ž.", "categories": [] },
  { "noun": "šíje", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "škoda", "gender": "ž.", "categories": [] },
  {
    "noun": "škola",
    "gender": "ž.",
    "categories": ["group", "building", "site"]
  },
  { "noun": "školitel", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "šťáva", "gender": "ž.", "categories": ["drink"] },
  { "noun": "štěně", "gender": "s.", "categories": ["animal"] },
  { "noun": "štěstí", "gender": "s.", "categories": [] },
  { "noun": "šťoural", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "šunka", "gender": "ž.", "categories": ["food"] },
  { "noun": "švagr", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "tabule", "gender": "ž.", "categories": ["thing"] },
  { "noun": "tabulka", "gender": "ž.", "categories": ["work"] },
  { "noun": "tah", "gender": "m. neživ.", "categories": [] },
  { "noun": "táhlo", "gender": "s.", "categories": ["thing"] },
  { "noun": "tajemnice", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "taktika", "gender": "ž.", "categories": ["idea"] },
  {
    "noun": "talíř",
    "gender": "m. neživ.",
    "categories": ["thing", "container"]
  },
  { "noun": "taška", "gender": "ž.", "categories": ["thing", "container"] },
  { "noun": "tatínek", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "taxík", "gender": "m. neživ.", "categories": ["vehicle"] },
  { "noun": "technika", "gender": "ž.", "categories": ["field"] },
  { "noun": "telefon", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "televize", "gender": "ž.", "categories": ["thing"] },
  { "noun": "tělocvična", "gender": "ž.", "categories": ["building"] },
  { "noun": "tělocvik", "gender": "m. neživ.", "categories": ["field"] },
  { "noun": "tenis", "gender": "m. neživ.", "categories": ["event", "field"] },
  { "noun": "terárium", "gender": "s.", "categories": ["thing", "container"] },
  { "noun": "tesař", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "test", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "teta", "gender": "ž.", "categories": ["person"] },
  { "noun": "text", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "tchyně", "gender": "ž.", "categories": ["person"] },
  { "noun": "tiára", "gender": "ž.", "categories": ["thing"] },
  { "noun": "tíha", "gender": "ž.", "categories": [] },
  { "noun": "ticho", "gender": "s.", "categories": [] },
  { "noun": "tisíc", "gender": "m. neživ.", "categories": ["measure"] },
  { "noun": "tiskárna", "gender": "ž.", "categories": ["thing", "building"] },
  { "noun": "titul", "gender": "m. neživ.", "categories": [] },
  { "noun": "tlusťoch", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "tón", "gender": "m. neživ.", "categories": ["sound"] },
  { "noun": "touha", "gender": "ž.", "categories": [] },
  { "noun": "trám", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "tramvaj", "gender": "ž.", "categories": ["vehicle"] },
  { "noun": "tráva", "gender": "ž.", "categories": ["plant"] },
  { "noun": "trest", "gender": "m. neživ.", "categories": [] },
  { "noun": "tričko", "gender": "s.", "categories": ["clothing"] },
  { "noun": "trn", "gender": "m. neživ.", "categories": ["plant"] },
  { "noun": "trojúhelník", "gender": "m. neživ.", "categories": [] },
  { "noun": "trolejbus", "gender": "m. neživ.", "categories": ["vehicle"] },
  { "noun": "trpaslík", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "tuha", "gender": "ž.", "categories": ["thing", "substance"] },
  { "noun": "turista", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "tužka", "gender": "ž.", "categories": ["thing"] },
  { "noun": "tvar", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "tvář", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "tvor", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "tvorba", "gender": "ž.", "categories": ["work", "artwork"] },
  { "noun": "tvrz", "gender": "ž.", "categories": ["building", "site"] },
  { "noun": "tvůrce", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "týden", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "typ", "gender": "m. neživ.", "categories": [] },
  { "noun": "ubytování", "gender": "s.", "categories": [] },
  { "noun": "učebnice", "gender": "ž.", "categories": ["thing", "work"] },
  { "noun": "účet", "gender": "m. neživ.", "categories": [] },
  { "noun": "učitel", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "učitelka", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "uhlí", "gender": "s.", "categories": ["substance"] },
  { "noun": "úhor", "gender": "m. neživ.", "categories": ["site"] },
  { "noun": "úkol", "gender": "m. neživ.", "categories": ["work"] },
  { "noun": "úl", "gender": "m. neživ.", "categories": ["thing", "container"] },
  { "noun": "ulice", "gender": "ž.", "categories": ["area", "site"] },
  { "noun": "umělec", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "umění", "gender": "s.", "categories": ["field"] },
  { "noun": "únava", "gender": "ž.", "categories": ["trouble"] },
  { "noun": "unie", "gender": "ž.", "categories": ["group"] },
  { "noun": "univerzita", "gender": "ž.", "categories": ["group", "site"] },
  { "noun": "únor", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "úraz", "gender": "m. neživ.", "categories": [] },
  { "noun": "úroveň", "gender": "ž.", "categories": [] },
  {
    "noun": "úřad",
    "gender": "m. neživ.",
    "categories": ["group", "building", "site"]
  },
  { "noun": "úřednice", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "úředník", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "úspěch", "gender": "m. neživ.", "categories": [] },
  {
    "noun": "ústav",
    "gender": "m. neživ.",
    "categories": ["group", "building"]
  },
  { "noun": "útěcha", "gender": "ž.", "categories": [] },
  { "noun": "úterý", "gender": "s.", "categories": ["time", "day"] },
  { "noun": "utrpení", "gender": "s.", "categories": ["trouble"] },
  { "noun": "útvar", "gender": "m. neživ.", "categories": [] },
  { "noun": "úvěr", "gender": "m. neživ.", "categories": ["measure"] },
  { "noun": "uzávěr", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "vada", "gender": "ž.", "categories": [] },
  { "noun": "Valach", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "válenda", "gender": "ž.", "categories": ["thing"] },
  { "noun": "válka", "gender": "ž.", "categories": ["event", "trouble"] },
  { "noun": "vandr", "gender": "m. neživ.", "categories": ["event"] },
  { "noun": "Vánoce", "gender": "ž.", "categories": ["time"] },
  { "noun": "varianta", "gender": "ž.", "categories": [] },
  { "noun": "vaření", "gender": "s.", "categories": [] },
  { "noun": "váza", "gender": "ž.", "categories": ["thing", "container"] },
  { "noun": "věc", "gender": "ž.", "categories": ["thing"] },
  { "noun": "večer", "gender": "m. neživ.", "categories": ["time", "day"] },
  { "noun": "večeře", "gender": "ž.", "categories": ["food", "dish", "event"] },
  { "noun": "vejce", "gender": "s.", "categories": ["food"] },
  { "noun": "velehora", "gender": "ž.", "categories": ["site"] },
  { "noun": "veletrh", "gender": "m. neživ.", "categories": ["event"] },
  { "noun": "velryba", "gender": "ž.", "categories": ["animal"] },
  { "noun": "věnec", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "verbum", "gender": "s.", "categories": ["term"] },
  { "noun": "vernisáž", "gender": "ž.", "categories": ["event"] },
  { "noun": "ves", "gender": "ž.", "categories": ["area", "site"] },
  { "noun": "veselka", "gender": "ž.", "categories": ["event"] },
  { "noun": "vesnice", "gender": "ž.", "categories": ["area", "site"] },
  { "noun": "věšák", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "věta", "gender": "ž.", "categories": ["term"] },
  {
    "noun": "veterinář",
    "gender": "m. živ.",
    "categories": ["person", "role"]
  },
  { "noun": "vetřelec", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "veverka", "gender": "ž.", "categories": ["animal"] },
  { "noun": "vchod", "gender": "m. neživ.", "categories": ["building"] },
  { "noun": "vid", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "video", "gender": "s.", "categories": ["work"] },
  { "noun": "vidlička", "gender": "ž.", "categories": ["thing"] },
  { "noun": "víkend", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "víko", "gender": "s.", "categories": ["thing"] },
  { "noun": "vila", "gender": "ž.", "categories": ["building"] },
  { "noun": "víla", "gender": "ž.", "categories": ["person"] },
  { "noun": "vinař", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "víno", "gender": "s.", "categories": ["food", "drink"] },
  { "noun": "vítr", "gender": "m. neživ.", "categories": ["phenomenon"] },
  { "noun": "vlak", "gender": "m. neživ.", "categories": ["vehicle"] },
  { "noun": "vlčák", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "vlk", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "vlna", "gender": "ž.", "categories": ["substance"] },
  { "noun": "vnouče", "gender": "s.", "categories": ["person"] },
  { "noun": "voda", "gender": "ž.", "categories": ["drink", "water"] },
  { "noun": "voják", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "vokál", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "vokativ", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "volba", "gender": "ž.", "categories": [] },
  { "noun": "volno", "gender": "s.", "categories": ["time"] },
  { "noun": "volnomyšlenkář", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "vosa", "gender": "ž.", "categories": ["animal"] },
  { "noun": "vous", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "vrátnice", "gender": "ž.", "categories": ["building", "site"] },
  { "noun": "vražda", "gender": "ž.", "categories": [] },
  { "noun": "vrch", "gender": "m. neživ.", "categories": ["site"] },
  { "noun": "vstup", "gender": "m. neživ.", "categories": [] },
  { "noun": "vůz", "gender": "m. neživ.", "categories": ["vehicle"] },
  { "noun": "vyhlídka", "gender": "ž.", "categories": [] },
  { "noun": "výhrada", "gender": "ž.", "categories": ["idea"] },
  { "noun": "východisko", "gender": "s.", "categories": [] },
  { "noun": "výjimka", "gender": "ž.", "categories": [] },
  { "noun": "vykání", "gender": "s.", "categories": [] },
  { "noun": "výlet", "gender": "m. neživ.", "categories": ["event"] },
  { "noun": "výmysl", "gender": "m. neživ.", "categories": [] },
  { "noun": "výraz", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "vysavač", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "výsledek", "gender": "m. neživ.", "categories": [] },
  { "noun": "výslovnost", "gender": "ž.", "categories": [] },
  { "noun": "vysočina", "gender": "ž.", "categories": ["site"] },
  {
    "noun": "vysokoškolačka",
    "gender": "ž.",
    "categories": ["person", "role"]
  },
  {
    "noun": "vysokoškolák",
    "gender": "m. živ.",
    "categories": ["person", "role"]
  },
  { "noun": "výstava", "gender": "ž.", "categories": ["event"] },
  { "noun": "vyšetření", "gender": "s.", "categories": [] },
  { "noun": "výtah", "gender": "m. neživ.", "categories": ["vehicle"] },
  { "noun": "vyučování", "gender": "s.", "categories": ["event"] },
  { "noun": "význam", "gender": "m. neživ.", "categories": [] },
  { "noun": "vzdělání", "gender": "s.", "categories": [] },
  { "noun": "vzor", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "whisky", "gender": "ž.", "categories": ["drink"] },
  { "noun": "zábava", "gender": "ž.", "categories": ["event"] },
  { "noun": "začátek", "gender": "m. neživ.", "categories": [] },
  { "noun": "zadání", "gender": "s.", "categories": ["work"] },
  { "noun": "záhada", "gender": "ž.", "categories": [] },
  { "noun": "zahození", "gender": "s.", "categories": [] },
  { "noun": "zahrada", "gender": "ž.", "categories": ["area", "site"] },
  { "noun": "zájem", "gender": "m. neživ.", "categories": [] },
  { "noun": "zajíc", "gender": "m. živ.", "categories": ["animal"] },
  { "noun": "zajímavost", "gender": "ž.", "categories": [] },
  { "noun": "zájmeno", "gender": "s.", "categories": ["term"] },
  { "noun": "zakončení", "gender": "s.", "categories": [] },
  { "noun": "záliv", "gender": "m. neživ.", "categories": ["water"] },
  { "noun": "zámek", "gender": "m. neživ.", "categories": ["thing", "site"] },
  { "noun": "západ", "gender": "m. neživ.", "categories": [] },
  { "noun": "zápas", "gender": "m. neživ.", "categories": ["event"] },
  { "noun": "záplava", "gender": "ž.", "categories": [] },
  { "noun": "zápočet", "gender": "m. neživ.", "categories": [] },
  { "noun": "zápor", "gender": "m. neživ.", "categories": ["term"] },
  { "noun": "záře", "gender": "ž.", "categories": ["phenomenon"] },
  { "noun": "září", "gender": "s.", "categories": ["time"] },
  { "noun": "zásoba", "gender": "ž.", "categories": [] },
  { "noun": "zastávka", "gender": "ž.", "categories": ["site"] },
  { "noun": "zatmění", "gender": "s.", "categories": ["phenomenon"] },
  { "noun": "zátoka", "gender": "ž.", "categories": ["water"] },
  { "noun": "závaží", "gender": "s.", "categories": ["thing"] },
  { "noun": "závěs", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "závorka", "gender": "ž.", "categories": ["term"] },
  { "noun": "zboží", "gender": "s.", "categories": ["thing"] },
  { "noun": "zeď", "gender": "ž.", "categories": ["thing"] },
  { "noun": "zeleň", "gender": "ž.", "categories": [] },
  { "noun": "zelenina", "gender": "ž.", "categories": ["food"] },
  { "noun": "zelí", "gender": "s.", "categories": ["food"] },
  { "noun": "zelinář", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "země", "gender": "ž.", "categories": ["area", "site"] },
  { "noun": "zeměkoule", "gender": "ž.", "categories": [] },
  { "noun": "zima", "gender": "ž.", "categories": ["time", "trouble"] },
  { "noun": "zkouška", "gender": "ž.", "categories": ["event"] },
  { "noun": "zločin", "gender": "m. neživ.", "categories": ["trouble"] },
  { "noun": "změna", "gender": "ž.", "categories": [] },
  { "noun": "zmrzlina", "gender": "ž.", "categories": ["food"] },
  { "noun": "známka", "gender": "ž.", "categories": [] },
  { "noun": "znělost", "gender": "ž.", "categories": ["term"] },
  { "noun": "zobák", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "zodpovědnost", "gender": "ž.", "categories": [] },
  { "noun": "zoolog", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "zpěv", "gender": "m. neživ.", "categories": ["field", "sound"] },
  { "noun": "zpráva", "gender": "ž.", "categories": ["work", "sound"] },
  { "noun": "způsob", "gender": "m. neživ.", "categories": ["term", "idea"] },
  { "noun": "zrcadlo", "gender": "s.", "categories": ["thing"] },
  { "noun": "zrcátko", "gender": "s.", "categories": ["thing"] },
  { "noun": "zub", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "zubař", "gender": "m. živ.", "categories": ["person", "role"] },
  { "noun": "zvíře", "gender": "s.", "categories": ["animal"] },
  { "noun": "žákyně", "gender": "ž.", "categories": ["person", "role"] },
  { "noun": "žaludek", "gender": "m. neživ.", "categories": ["body-part"] },
  { "noun": "žebříček", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "žebřík", "gender": "m. neživ.", "categories": ["thing"] },
  { "noun": "želatina", "gender": "ž.", "categories": ["food"] },
  { "noun": "železnice", "gender": "ž.", "categories": ["site"] },
  { "noun": "železo", "gender": "s.", "categories": ["substance"] },
  { "noun": "želva", "gender": "ž.", "categories": ["animal"] },
  { "noun": "žena", "gender": "ž.", "categories": ["person"] },
  { "noun": "židle", "gender": "ž.", "categories": ["thing"] },
  { "noun": "žirafa", "gender": "ž.", "categories": ["animal"] },
  { "noun": "žito", "gender": "s.", "categories": ["plant"] },
  { "noun": "život", "gender": "m. neživ.", "categories": [] },
  { "noun": "žízeň", "gender": "ž.", "categories": ["trouble"] },
  { "noun": "žížala", "gender": "ž.", "categories": ["animal"] },
  { "noun": "žurnalistika", "gender": "ž.", "categories": ["field"] },
  { "noun": "žvanění", "gender": "s.", "categories": ["sound"] }
]
```

The 10 held nouns, with their proposed categories, for when they are cleared:

```json
[
  { "noun": "černoušek", "gender": "m. živ.", "categories": ["person"] },
  { "noun": "míra", "gender": "ž.", "categories": ["measure"] },
  { "noun": "noha", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "nožička", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "rok", "gender": "m. neživ.", "categories": ["time"] },
  { "noun": "ruka", "gender": "ž.", "categories": ["body-part"] },
  { "noun": "sen", "gender": "m. neživ.", "categories": [] },
  { "noun": "tucha", "gender": "ž.", "categories": [] },
  { "noun": "vepř", "gender": "m. živ.", "categories": ["animal"] },
  {
    "noun": "výklad",
    "gender": "m. neživ.",
    "categories": ["work", "idea", "sound"]
  }
]
```

### Sources: categories

The repo, read at `55472ae` on branch `spec/4-noun-remarks`:

- `docs/agents/domain.md`, `GLOSSARY.md`, `AGENTS.md`: the domain words and the decisions to respect.
- `docs/sentence-categories.md`: the 32 categories, their tests, the rule for places, *when unsure, tag less*, and
  *A noun with no category* (38 nouns).
- `README.md`: *Adding verbs and nouns* (a new noun needs an adjective that fits it), *Data*, *Adjectives with nouns*
  (what the join refuses: genders, ids, `plural-gender`, the `dual` in `ins-pl`, a noun no adjective fits; the joins
  drop `non-final` variants and every remark), *Words known to fail* (homonyms).
- `docs/research/noun-categories-review.md` (#30): the grades, part C (5 hits and 10%), question 10 (no second place
  category for another sense), `stát před Evropou` kept.
- `docs/research/governing-verb-categories-corpus-check.md` (#32): *Outcome* (poetic and unusual pairs stay; `kolo`
  loses `vehicle`; `Jedu letadlem`, `Jím mouku` kept) and findings 1, 2, 6 and 7.
- `docs/research/adjective-categories-review.md` and `docs/research/adjective-categories-draft-check.md` (#35):
  *Outcome*.
- `src/quizzes/adjective-noun-declension/governing-verbs.cs.ts`: each governing verb's categories.
- `lists/cs/sentence-nouns.json` (642 nouns, the precedents) and `lists/cs/sentence-adjectives.json` (426 adjectives).
- `data/cs/prirucka/noun-declension.json` at `HEAD` and at `842d90e~1`: the items, their genders, cells, variants and
  remarks.
- `source-material/cs/prirucka/noun-declension.json`: the příručka's lines (examples, notes) for each noun.
- `source-material/cs/prirucka/noun-declension.dictionaries.json`: SSČ, SČS and SSJČ for each noun, as the příručka
  shows them.
- GitHub issue #4 (remarks: `dual`, `meaning`, `non-final`).

The corpus SYN2020 (Czech National Corpus, through KonText, `corpname=syn2020`), all on 2026-12-23. Hits are the size
of the concordance:

- **Q1** (cat-vna), `v`/`ve` against `na` straight before the locative of the place candidates: `[lc="v|ve|na"][lemma="přehrada|schodiště|ulice|ústav|sekretariát|zahrada|vysočina|tvrz|seník|vrátnice|úřad|univerzita|vesnice|ves|galerie|bazén|patro|kabina|půda|zámek|železnice|scéna|svět|země|příroda|prostor|oblast|republika|říše|čtvrť|farma|sídliště|stanice|zastávka|pódium|staveniště|úhor|pažit|hůrka|vrch|velehora|zeměkoule|fronta|muzeum|škola|sál|skleník|samota|jih|sever|západ|severovýchod|severozápad|vchod|vstup|kanál|střecha|ordinace|solárium|tiskárna|šatna|sklep|skladiště|kontrola|stanice|pastva" & tag="N...6.*"]`. 93,145 hits; fcrit `lc/e 0<0 lemma/e 0>0`; 2026-12-23.
- **Q2** (cat-vna2), the same by word form, for lemmas Q1 missed or mixed: `[lc="v|ve|na"][lc="velehoře|velehorách|hůrce|hůrkách|pódiu|podiu|pódiích|podiích|bazénu|seníku|vrátnici|tvrzi|kabině|výtahu|vchodu|stupínku|úhoru|pažitu|pastvě|samotě"]`. 3,322 hits; fcrit `lc/e 0<0 lc/e 0>0`; 2026-12-23.
- **Q3** (cat-ucast), `účastnit se` (`zúčastnit se`) with the genitive: the first half of the `event` test: `[lemma="účastnit|zúčastnit"][lc="se"]?[tag="[AP].*"]{0,2}[lemma="procházka|výlet|svatba|pohřeb|přednáška|seminář|schůze|schůzka|zápas|soutěž|válka|vernisáž|výstava|diskotéka|diskuse|diskuze|rozhovor|vyučování|kurz|zkouška|test|představení|sympozium|sňatek|veselka|shromáždění|kroužek|vandr|zábava|veletrh|snídaně|večeře|svačina|víkend|Vánoce|svátek|tělocvik|tenis|ping-pong|sport|volba|vyšetření|kontrola|přestávka|večer|příprava|studium|čtení|fronta|referát|zápočet|projekt|seriál|komedie|scéna|koncert|oběd" & tag="N...2.*"]`. 657 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q4** (cat-vratit), `vrátit se z` (`vracet se z`): the second half of the `event` test: `[lemma="vrátit|vracet"][]{0,2}[lc="z|ze"][tag="[AP].*"]{0,2}[lemma="procházka|výlet|svatba|pohřeb|přednáška|seminář|schůze|schůzka|zápas|soutěž|válka|vernisáž|výstava|diskotéka|diskuse|rozhovor|vyučování|kurz|zkouška|test|představení|sympozium|sňatek|veselka|shromáždění|kroužek|vandr|zábava|veletrh|snídaně|večeře|svačina|víkend|Vánoce|svátek|tělocvik|tenis|ping-pong|sport|volba|vyšetření|kontrola|přestávka|večer|příprava|studium|čtení|fronta|referát|zápočet|projekt|seriál|komedie|scéna|koncert|oběd" & tag="N...2.*"]`. 230 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q5** (cat-proti), `bojovat proti`: the first half of the `trouble` test: `[lemma="bojovat"][lc="proti"][tag="[AP].*"]{0,2}[lemma="únava|strach|alergie|horečka|zima|žízeň|zločin|předsudek|utrpení|cholera|mor|válka|protivítr|vítr|záplava|smetí|samota|pýcha|smrt|vada|úraz|škoda|trest|dilema|prohra|vražda|déšť|bouřka|demokracie|nálada|stav|situace|změna|krev|výjimka|kontrola|správa|zájem|láska|touha|potřeba|únava|zodpovědnost|nepřítomnost|výsledek|úspěch|alergie|stigma|tíha|ticho|povyk|škoda|řádění|vetřelec|diktátor|protivník|rival|vlk|vosa|moucha|komunismus|nacismus|realismus|romantismus|sionismus|průmysl|internet|televize|rádio" & tag="N...3.*"]`. 54 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q6** (cat-nad), `zvítězit nad` (`vítězit nad`): the second half of the `trouble` test: `[lemma="zvítězit|vítězit"][lc="nad"][tag="[AP].*"]{0,2}[lemma="únava|strach|alergie|horečka|zima|žízeň|zločin|předsudek|utrpení|cholera|mor|válka|protivítr|vítr|záplava|smetí|samota|pýcha|smrt|vada|úraz|škoda|trest|dilema|prohra|vražda|déšť|bouřka|demokracie|nálada|stav|situace|změna|krev|výjimka|kontrola|zájem|láska|touha|potřeba|zodpovědnost|nepřítomnost|výsledek|úspěch|stigma|tíha|ticho|povyk|řádění|vetřelec|diktátor|protivník|rival|vlk|vosa|moucha|komunismus|nacismus|rozum|cit|osud|čas|život|příroda|svět" & tag="N...7.*"]`. 33 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q7** (cat-jet), `jet` (`jezdit`, `odjet`, `přijet`) with the instrumental: `vehicle`: `[lemma="jet|jezdit|odjet|přijet"][tag="[AP].*"]{0,2}[lemma="rogalo|ponorka|výtah|přípoj|taxík|taxi|trolejbus|tramvaj|vlak|vůz|snowboard|kabina|stroj|železnice|spoj" & tag="N...7.*"]`. 610 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q8** (cat-freq), the frequency of the 670 nouns as nouns: `[lemma="bratr|dělník|dělo|…|Valach|Nor|lékařka" & tag="N.*"]`. 4,901,263 hits; fcrit `lemma/e 0>0`; 2026-12-23. The lemma list is the 670 nouns of this note in the dataset's order (4,914 characters in full).
- **Q9** (cat-house), the forms of `house` (the gosling): `[lemma="house|housě" | lc="housata|housat|housete|houseti|housatům|housaty|housatech|housátko|housátka"]`. 277 hits; fcrit `lc/e 0>0 lemma/e 0>0`; 2026-12-23.
- **Q10** (cat-souhl), `souhlasit s`: the `idea` test: `[lemma="souhlasit"][lc="s|se"][tag="[AP].*"]{0,2}[lemma="demokracie|svoboda|taktika|rozvrh|návrh|projekt|výhrada|přikázání|řád|způsob|výklad|recenze|formulace|zadání|úkol|příklad|seznam|text|zpráva|rozhovor|referát|přehled|varianta|změna|volba|kontrola|plán|kombinace|realismus|romantismus|sionismus|předsudek|směr|smysl|výsledek|stav|situace|řešení|výjimka|zápor|trest|cyklus|kurz|test|výraz|význam|tvorba|komedie|poezie|umění" & tag="N...7.*"]`. 115 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q11** (cat-stud), `studovat` (`vystudovat`): `field`: `[lemma="studovat|vystudovat"][tag="[AP].*"]{0,2}[lemma="pravopis|výslovnost|azbuka|technika|umění|medicína|tělocvik|sport|žurnalistika|sociologie|realismus|romantismus|sionismus|disciplína|specializace|průmysl|zpěv|poezie|němčina|ruština|staročeština|staroslověnština|tenis|řeč|slovo|vaření|demokracie|příroda|svět|život|text|rozvrh|seznam|zpráva|recenze|tabulka|přehled|učebnice|skripta|slovník|technika" & tag="N...4.*"]`. 334 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q12** (cat-posl), `poslouchat` (`vyslechnout`, `poslechnout`): the `sound` test: `[lemma="poslouchat|vyslechnout|poslechnout"][tag="[AP].*"]{0,2}[lemma="smích|šelest|řinkot|povyk|jásot|žvanění|zpěv|melodie|tón|ticho|déšť|bouřka|rádio|televize|přednáška|rozhovor|výklad|symfonie|poezie|zpráva|flétna|klavír|filharmonie|vítr|řeč|text|seriál|komedie|horor|román|video|referát|přízvuk|výslovnost|vlna|internet|telefon" & tag="N...4.*"]`. 517 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q13** (cat-jist), `jíst` (`sníst`, `najíst`): `food`: `[lemma="jíst|sníst|najíst"][tag="[AP].*"]{0,2}[lemma="víno|kakao|olej|sůl|želatina|pepř|koření|sádlo|smetana|rýže|žito|knedlík|zelí|rajče|vejce|perníček|porce|zmrzlina|šunka|salám|sýr|rohlík|sendvič|pizza|pečeně|řízek|dort|zelenina|sardinka|zajíc|salát|svačina|snídaně|večeře|krev|led|tráva|zrno|med" & tag="N...4.*"]`. 305 hits; fcrit `lemma/e 0>0`; 2026-12-23.
- **Q14** (cat-vzast), a concordance of `v zastávce` (first page, 20 lines read): `[lc="v|ve"][lemma="zastávka" & tag="N...6.*"]`. 43 hits; view, page 1 of 3 (20 lines); 2026-12-23.

## Remarks on the new nouns

The noun dataset has 670 nouns that are not on `lists/cs/sentence-nouns.json`. Of these, 49 should get remarks, 111 in
all: 104 are firm and 7 are flagged for the owner. Every proposal uses a code that already exists. This note proposes
no new code.

| Code | Remarks | Nouns | Explanation needed |
|---|---|---|---|
| `non-final` | 86 | 43 | no, the code has a shared one |
| `dual` | 9 | 4 (`noha`, `ruka`, `nožička`, `rameno`) | no, the code has a shared one |
| `meaning`, firm | 9 | 2 (`manžel`, `bratr`) | yes, 2 |
| `meaning`, flagged | 7 | 3 (`míra`, `vepř`, `rameno`) | yes, 3 |

`manžel` and `bratr` are also among the 43 `non-final` nouns, and `rameno` is also a `dual` noun, so the total is 49
nouns, not 52.

The current codes cannot express three things, so they are left as questions:

- forms the dictionaries allow only after one preposition (`do roka`, `ze sna`, `ve snách`);
- style labels on noun variants (`rodičové`, `turisti`, `sousedi`, `Řeci`);
- style labels on verb variants (`kupuju`, `píši`).

Until the owner decides, these variants carry no remark.

### How it was checked

- **Which nouns.** The 670 are the noun dataset's items whose prompt is not on the noun list; the other 642 are on it.
  They arrived in four commits:
  - `a8d6ba2` (2026-12-03): 35 nouns;
  - `b17a26c` (2026-12-13): 171 nouns;
  - `2ec0255` (2026-12-13): 53 nouns;
  - `842d90e` (2026-12-22, the rescrape): 411 nouns.

  The Origin column below names these commits.
- **Candidates.** A script read every noun's source material and listed four sorts of candidates:
  - **`non-final`:** an `-u` variant in `dat-sg` and `loc-sg` of a noun whose two cells have a footnote to article 224.
    It found 86 variants among the new nouns and 150 among the old.
  - **`dual`:** any of the following:
    - a footnote to article 202 on `gen-pl`, `loc-pl` or `ins-pl`;
    - an `ins-pl` ending in `-ma`;
    - a `gen-pl` or `loc-pl` ending in `-ou` on a feminine or neuter noun.

    It found 13 variants among the new nouns and none among the old. Article 202 is also footnoted on the `nom-pl` of
    mass nouns and of nouns with no singular. Those cells were left out, because their forms are not duals.
  - **`meaning`:** an entry note (`poznámky k heslu`) that names one of the noun's variants. It found 23 new nouns and
    13 old ones.
  - **Dictionary labels:** an SSČ or SSJČ entry that puts `řidč.`, `kniž.`, `zast.`, `hovor.`, `ob.`, `expr.` or
    `bás.` next to a form that is one of the noun's variants. It found 94 new variants and 69 old ones.
- **Reading.** I read each candidate against four sources: the entry's lines; articles 202, 224 and 226; and the SSČ
  and SSJČ entries in `source-material/cs/prirucka/noun-declension.dictionaries.json`. The dictionaries decide what is
  correct. SYN2020 only shows how the forms are used.
- **The owner's precedent.** On the noun list, 74 nouns of the `pán` pattern have a footnote to article 224 and carry
  `non-final` on the `-u` variant of both cells. `člověk` carries no remark, on purpose (#4). The new nouns follow the
  same line.
- **Corpus.** All SYN2020 counts are in Sources, each with its query:
  - the `-u` and `-ovi` forms of all 118 `pán`-pattern nouns that have a footnote to article 224 (the 75 list nouns
    and the 43 new ones), all with the same breakdown;
  - the `nom-pl` doublets;
  - the forms tied to one preposition;
  - the new verbs.

### `non-final` (86 remarks)

Every row gets the same proposal: `non-final` on the `-u` variant of both `dat-sg` and `loc-sg`. Every noun here
follows the `pán` pattern and has a footnote to article 224 on both cells, where its two variants are `-ovi` and `-u`.

Article 224 says two things that settle these rows:

- "Koncovku ‑u mají pouze jména vzoru „pán“ (doktoru, inženýru, profesoru), a to obvykle ve spojení s osobním jménem".
- "U několikaslovného výrazu … se koncovka ‑ovi připojuje zpravidla jen k poslednímu členu".

The article exempts only `člověk` and `bůh`, which "mívají obvykle koncovku ‑u i tehdy, stojí‑li samostatně". No
entry and no dictionary treats any of the 43 that way.

The Source column gives three SYN2020 counts per noun, all for forms tagged as dative or locative masculine animate
singular: hits of `-ovi`, hits of `-u`, and hits of `-u` with a dative or locative noun right after it. The queries
are `nf-ovi`, `nf-all` and `nf-nonfinal`.

| Noun | Origin | Cell | Variant | Proposal | Source |
|---|---|---|---|---|---|
| `syn` | b17a26c | dat-sg, loc-sg | `synu` | `non-final` | art. 224; SYN2020 1535 / 306 / 48 |
| `manžel` | a8d6ba2 | dat-sg, loc-sg | `manželu` | `non-final` | art. 224; SYN2020 1162 / 19 / 13 |
| `bratr` | a8d6ba2 | dat-sg, loc-sg | `bratru` | `non-final` | art. 224; SYN2020 819 / 278 / 151 |
| `tatínek` | 2ec0255 | dat-sg, loc-sg | `tatínku` | `non-final` | art. 224; SYN2020 389 / 19 / 1 |
| `divák` | 842d90e | dat-sg, loc-sg | `diváku` | `non-final` | art. 224; SYN2020 231 / 7 / 0 |
| `režisér` | b17a26c | dat-sg, loc-sg | `režiséru` | `non-final` | art. 224; SYN2020 182 / 35 / 28 |
| `soused` | 842d90e | dat-sg, loc-sg | `sousedu` | `non-final` | art. 224; SYN2020 206 / 9 / 3 |
| `voják` | 842d90e | dat-sg, loc-sg | `vojáku` | `non-final` | art. 224; SYN2020 181 / 18 / 5 |
| `protivník` | a8d6ba2 | dat-sg, loc-sg | `protivníku` | `non-final` | art. 224; SYN2020 140 / 5 / 1 |
| `student` | b17a26c | dat-sg, loc-sg | `studentu` | `non-final` | art. 224; SYN2020 110 / 13 / 7 |
| `vlk` | 842d90e | dat-sg, loc-sg | `vlku` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 69 / 38 / 0 |
| `úředník` | 842d90e | dat-sg, loc-sg | `úředníku` | `non-final` | art. 224; SYN2020 85 / 17 / 3 |
| `pták` | b17a26c | dat-sg, loc-sg | `ptáku` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 28 / 44 / 6 |
| `rival` | b17a26c | dat-sg, loc-sg | `rivalu` | `non-final` | art. 224; SYN2020 69 / 0 / 0 |
| `řezník` | b17a26c | dat-sg, loc-sg | `řezníku` | `non-final` | art. 224; SYN2020 62 / 5 / 3 |
| `spolužák` | b17a26c | dat-sg, loc-sg | `spolužáku` | `non-final` | art. 224; SYN2020 65 / 2 / 0 |
| `švagr` | 2ec0255 | dat-sg, loc-sg | `švagru` | `non-final` | art. 224; SYN2020 63 / 2 / 2 |
| `tvor` | 2ec0255 | dat-sg, loc-sg | `tvoru` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 35 / 29 / 0 |
| `sedlák` | 842d90e | dat-sg, loc-sg | `sedláku` | `non-final` | art. 224; SYN2020 43 / 4 / 1 |
| `diktátor` | a8d6ba2 | dat-sg, loc-sg | `diktátoru` | `non-final` | art. 224; SYN2020 42 / 4 / 3 |
| `slon` | b17a26c | dat-sg, loc-sg | `slonu` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 31 / 13 / 0 |
| `rektor` | b17a26c | dat-sg, loc-sg | `rektoru` | `non-final` | art. 224; SYN2020 38 / 3 / 2 |
| `dělník` | a8d6ba2 | dat-sg, loc-sg | `dělníku` | `non-final` | art. 224; SYN2020 23 / 5 / 0 |
| `tlusťoch` | 842d90e | dat-sg, loc-sg | `tlusťochu` | `non-final` | art. 224; SYN2020 22 / 0 / 0 |
| `diplomat` | a8d6ba2 | dat-sg, loc-sg | `diplomatu` | `non-final` | art. 224; SYN2020 13 / 4 / 1 |
| `trpaslík` | 842d90e | dat-sg, loc-sg | `trpaslíku` | `non-final` | art. 224; SYN2020 12 / 2 / 1 |
| `četník` | 842d90e | dat-sg, loc-sg | `četníku` | `non-final` | art. 224; SYN2020 12 / 1 / 0 |
| `Srb` | b17a26c | dat-sg, loc-sg | `Srbu` | `non-final` | art. 224; SYN2020 12 / 0 / 0 |
| `vlčák` | 842d90e | dat-sg, loc-sg | `vlčáku` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 6 / 3 / 1 |
| `pštros` | b17a26c | dat-sg, loc-sg | `pštrosu` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 7 / 0 / 0 |
| `Řek` | b17a26c | dat-sg, loc-sg | `Řeku` | `non-final` | art. 224; SYN2020 7 / 0 / 0 |
| `vysokoškolák` | 842d90e | dat-sg, loc-sg | `vysokoškoláku` | `non-final` | art. 224; SYN2020 6 / 0 / 0 |
| `Valach` | 842d90e | dat-sg, loc-sg | `Valachu` | `non-final` | art. 224; SYN2020 5 / 0 / 0 |
| `Nor` | 842d90e | dat-sg, loc-sg | `Noru` | `non-final` | art. 224; SYN2020 4 / 1 / 1 |
| `pudl` | b17a26c | dat-sg, loc-sg | `pudlu` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 3 / 0 / 0 |
| `zoolog` | 842d90e | dat-sg, loc-sg | `zoologu` | `non-final` | art. 224; SYN2020 3 / 0 / 0 |
| `šibal` | b17a26c | dat-sg, loc-sg | `šibalu` | `non-final` | art. 224; SYN2020 1 / 1 / 0 |
| `Středoevropan` | b17a26c | dat-sg, loc-sg | `Středoevropanu` | `non-final` | art. 224; SYN2020 1 / 0 / 0 |
| `černoušek` | 842d90e | dat-sg, loc-sg | `černoušku` | `non-final` | art. 224; SYN2020 1 / 0 / 0 |
| `ptakopysk` | b17a26c | dat-sg, loc-sg | `ptakopysku` | none, an animal: see *Animals and `non-final`* | art. 224; SYN2020 0 / 0 / 0 |
| `rentiér` | b17a26c | dat-sg, loc-sg | `rentiéru` | `non-final` | art. 224; SYN2020 0 / 0 / 0 |
| `šťoural` | b17a26c | dat-sg, loc-sg | `šťouralu` | `non-final` | art. 224; SYN2020 0 / 0 / 0 |
| `bídník` | 842d90e | dat-sg, loc-sg | `bídníku` | `non-final` | art. 224; SYN2020 0 / 0 / 0 |

**What the counts say.**

- **No new noun behaves like `člověk`.** `člověk` has 9 hits of `člověkovi` against 4807 of `člověku`, so 100% `-u`.
  The highest `-u` shares among the new nouns are lower: `pták` 61%, `tvor` 45%, `vlk` 36%, `slon` 30% and `bratr` 25%.
- **What the lone `-u` hits are.** A further query took the `-u` forms of `syn`, `tatínek`, `bratr`, `vlk`, `pták`,
  `tvor` and `slon` without a dative or locative noun after them (`nf-synu-final`, 521 hits). I read their frequency
  list and one page of examples. The lone `-u` comes from three sources: older literary text, idioms (`vlku` in the
  proverb about the wolf), and vocatives that the tagger read as datives or locatives (`synu`, `tatínku`, `ptáku`).
  This reading is judgment.
- **The same counts for the owner's nouns.** The appendix gives the same three counts for all 75 list nouns. Several of
  the owner's remarked nouns have a higher `-u` share than any new noun: `čert` 96% (mostly `k čertu`), `osel` 93%,
  `docent` 80%, `host` 73%, `ekonom` 70%, `ďábel` 55% and `pán` 51%. Two of these counts are noisy: most `oslu` hits
  are `v Oslu`, the city, tagged as the noun, and much of `pánu` is `Pánu`, the Lord. So the `-u` share does not
  separate the owner's 74 from `člověk` either. What separates them is the article's sentence on `člověk` and `bůh`.
  The 43 new nouns follow the 74.
- **The count "with a noun right after" is too low.** It misses a genitive after the noun (`ministru zahraničí`) and an
  adjective before the next noun. So it undercounts the non-final use.

**No remark, on purpose.**

- **`muž` and `soudce` pattern, `-i` and `-ovi`.** Article 224 says that in these patterns `-i` is the more common
  ending for common nouns ("U měkkých typů … je u obecných jmen běžnější koncovka ‑i"). The owner put no remark on the
  same pairs on the list. The new nouns with such a pair:
  - `rodič`, `ředitel`, `řezbář`, `řidič`, `soudce`, `příjemce`, `přítel`, `školitel`, `tesař`, `tvůrce`, `učitel`;
  - `umělec`, `vepř` (its `vepřovi` is under `meaning`), `veterinář`, `vinař`, `volnomyšlenkář`, `zajíc`, `zelinář`, `malíř`, `strýc`, `zubař`;
  - `chlapec`, `otec`, `novinář`, `kuchař`, `prarodič`, `legionář`, `milionář`, `pastevec`, `sourozenec`;
  - `vetřelec`, `samotář`, `lakomec`, `kupec`, `princ`, `stařec`.
- **`předseda` pattern, `-ovi` only.** `předseda`, `recidivista`, `sluha` and `turista` have nothing to remark.

### Animals and `non-final`: a follow-up check

Added on 2026-12-23 at the owner's request, after the rest of this note. The question: on an animal noun, is the `-u` of
the dative and locative singular the form for a noun before another one, as the `non-final` remark says, or an ordinary
variant at the end of a phrase too? Today the 20 `pán`-pattern animals on the noun list carry `non-final` (`bobr`,
`brouk`, `býk`, `hroch`, `hýl`, `chrt`, `jezevčík`, `klokan`, `kocour`, `králík`, `krtek`, `lichokopytník`, `medvěd`,
`medvídek`, `motýl`, `mravenečník`, `osel`, `páv`, `pejsek`, `pes`), and the table above adds it to 8 more (`vlk`,
`pták`, `tvor`, `slon`, `vlčák`, `pštros`, `pudl`, `ptakopysk`). The `muž`-pattern animals (`mravenec`, `ohař`,
`zajíc`, …) have no `-u` and are not concerned.

**Verdict.** On animals, `-u` is a standard variant at the end of a phrase as well, not a form for a noun before another
one. It is not colloquial, and it is not the majority either: in written Czech `-ovi` is still more common for most
animals. The `non-final` remark misdescribes it, so the proposal is to take the remark off all 28 (below). Five pieces of
evidence, the same for animals and for people:

1. **Article 224 is about people.** All its examples are people, and its sentence on `-u` ties the ending to a name:
   "Koncovku ‑u mají pouze jména vzoru „pán“ (doktoru, inženýru, profesoru), a to obvykle ve spojení s osobním jménem".
   It says nothing about animals. Even for people it describes a tendency, not a rule: a noun standing alone "mívá
   koncovku delší".
2. **The dictionaries use final `-u` with animals, unlabelled.** In the entries kept in
   `source-material/cs/prirucka/noun-declension.dictionaries.json`: SSČ and SSJČ "jet na slonu", SSČ "jet na oslu",
   SSJČ "jezdit na oslu", and the proverb "my o vlku a vlk za humny" in both. The same search over the entries of the
   people finds final `-u` only in set phrases and dated or literary uses ("k čertu", "čiň čertu dobře", "dej čertu
   prst", "je v pánu" marked "zast. ob.", Erben's "nedejž mne ďáblu do moci"); in free sentences they use `-ovi`
   ("předat záležitost advokátovi", "napovídat sousedovi", "pro maso k řezníkovi"). Vocatives (`brouku`, `ptáku`,
   `synu`) were left out of both searches. Only three animals have such examples, so this is suggestive, not proof.
3. **The construction the remark names hardly exists for animals.** In SYN2020, 25 of the 1,238 dative and locative
   uses of the animals (2%) have a noun in the same case right after them (`o medvědu baribalovi`, `psu Alíkovi`),
   against 1,157 of 11,667 for the people (10%).
4. **At the end of a phrase, animals take `-u` more often than people, above all in the locative.** Counted as "final"
   is every use not followed by a noun in the same case:

| Group | Nouns | Dative, final: `-u` / `-ovi` | Locative, final: `-u` / `-ovi` | Before a noun: `-u` / `-ovi` |
|---|---|---|---|---|
| Animals | 27 | 150 / 645 (19%) | 138 / 280 (33%) | 18 / 7 |
| Animals whose `-u` is not also the vocative | 13 | 100 / 465 (18%) | 66 / 183 (27%) | 12 / 4 |
| Animals whose `-u` is also the vocative | 14 | 50 / 180 (22%) | 72 / 97 (43%) | 6 / 3 |
| People | 87 | 1,101 / 7,525 (13%) | 220 / 1,664 (12%) | 692 / 465 |
| People whose `-u` is not also the vocative | 51 | 749 / 4,410 (15%) | 179 / 849 (17%) | 606 / 297 |
| People whose `-u` is also the vocative | 36 | 352 / 3,115 (10%) | 41 / 815 (5%) | 86 / 168 |

   Left out of the groups, with their counts in the tables below: `člověk` (exempt by article 224), `pán` (`Pánu`, the
   Lord, and `panu`), `čert` (mostly `k čertu` and other set phrases) and `osel` (mostly `v Oslu`, the city: 255 of its
   265 locatives are `-u`). Where `-u` is also the vocative (`ptáku`, `vlku`, `synu`), the tagger may have read some
   vocatives as datives or locatives, so those rows are given apart; the rows without them show the same picture.
5. **The corpus's own morphology marks `-u` as an equal variant, not a colloquial one.** Every `-u` form of both groups
   (`člověku` aside, which is the main form) has `1` in the 15th position of its tag, which the ÚČNK's list of tags
   defines as "varianta víceméně rovnocenná"; a colloquial ending would have `6`, "varianta stylisticky příznaková,
   hovorová". The same page warns that this marking is "značně subjektivní", so this is the weakest of the five.

**What the `-u` at the end of a phrase is.** 20 shuffled lines of each group and case were read (judgment):

- **Animals:** about 32 of the 40 are free uses in ordinary sentences: "nebezpečí, které psu hrozí", "pán svému psu
  věří", "zmáčenému psu nasadil náhubek", "neublížil živému tvoru", "informace o psu", "o žádném psu nevím", "jízdě na
  slonu". The other 8 are names (`v Šedém psu`, a pub; `na Neviditelném psu`, a magazine), two idioms (`o slonu v
  porcelánu`, `zákon o silnějším psu`), a name the tagger did not tag as a noun (`o medvědu baribalovi`), a genitive
  after the noun (`v podivném tvoru rejnoka`), one line whose sense is unclear (`po druhým pávu`) and one acronym
  (`PSU`).
- **People:** about 11 of the 40 are free uses ("každému hostu přistane panák", "jeho bratru v paláci", "po příštím
  mistru"). The others are a title followed by a genitive, which the count calls final because no noun in the same case
  follows ("dopis ministru spravedlnosti", "o ministru vnitra": 11 lines), a title before a name the tagger did not tag
  as a noun ("doktoru Cahanovi", "o doktoru Bracamontem": 6), set phrases, poems and quotations ("od čerta k ďáblu",
  "bratr proti bratru", "lhát ďáblu není hřích": 8) and names of things (`Ekonomu`, `Pohřbeném obru`: 4).

So for people the remark describes what the corpus shows: their `-u` stands mostly in a several-word title, the
construction article 224 is about, and the people's 13% and 12% "final" `-u` overstate their free use. For animals it
does not: their `-u` stands free, in plain sentences, in a fifth of the datives and a third of the locatives, and the
dictionaries use it so.

**The owner's impression.** The owner remembered that Czech mostly uses `-u` with animals even at the end of a phrase.
In written Czech that holds for a few nouns in the locative (`pták` 69%, `vlk` 56%, `býk` 79%; all three have an `-u`
that is also their vocative) and for `tvor` and `pták` in the dative, not for the group: `pes`, the most frequent, has
`-u` in 17% of its final datives and 33% of its final locatives, `medvěd` 11% and 12%, `kocour` 4% and 7%. SYN2020 is
written Czech; spoken Czech was not checked.

**Proposal.**

- Take `non-final` off the `-u` of the 20 animals on the noun list (40 remarks), and do not add it to the 8 new ones.
  The `non-final` table above then holds 70 remarks on 35 nouns, and the 8 rows say so.
- The `-u` stays an accepted variant with no remark. The noun quiz shows `psu` with no chip. The joins keep it, so the
  sentence quizzes accept `psu` and `slonu` at the end of a phrase, which the dictionaries support. Run the four joins
  after the change.
- "Animal" here means the noun list's `animal`, and for the new nouns the category the categories part proposes. A
  creature that is not an animal on the list keeps the remark.
- People keep the remark as they have it (remarks question 11 stays as it is).

The counts for every noun, animals and people alike:


**Animals**

| Noun | `-u` is also the vocative | Dative, final: `-u` / `-ovi` | Locative, final: `-u` / `-ovi` | Before a noun: `-u` / `-ovi` |
|---|---|---|---|---|
| `pes` |  | 64 / 313 (17%) | 36 / 74 (33%) | 4 / 2 |
| `osel` (left out: mostly `v Oslu`, the city) |  | 15 / 10 (60%) | 255 / 10 (96%) | 0 / 0 |
| `vlk` | yes | 14 / 50 (22%) | 24 / 19 (56%) | 0 / 0 |
| `medvěd` |  | 7 / 55 (11%) | 4 / 28 (12%) | 2 / 0 |
| `kocour` |  | 2 / 51 (4%) | 2 / 27 (7%) | 5 / 1 |
| `pták` | yes | 18 / 17 (51%) | 24 / 11 (69%) | 2 / 0 |
| `tvor` |  | 22 / 20 (52%) | 7 / 15 (32%) | 0 / 0 |
| `pejsek` | yes | 1 / 34 (3%) | 0 / 26 (0%) | 0 / 1 |
| `slon` |  | 0 / 7 (0%) | 13 / 24 (35%) | 0 / 0 |
| `býk` | yes | 5 / 17 (23%) | 15 / 4 (79%) | 0 / 0 |
| `králík` | yes | 0 / 28 (0%) | 0 / 8 (0%) | 1 / 0 |
| `brouk` | yes | 5 / 13 (28%) | 6 / 9 (40%) | 1 / 1 |
| `medvídek` | yes | 1 / 8 (11%) | 1 / 10 (9%) | 0 / 1 |
| `motýl` |  | 5 / 6 (45%) | 2 / 4 (33%) | 1 / 0 |
| `krtek` | yes | 1 / 3 (25%) | 0 / 5 (0%) | 0 / 0 |
| `vlčák` | yes | 2 / 5 (29%) | 0 / 1 (0%) | 1 / 0 |
| `bobr` |  | 0 / 3 (0%) | 0 / 3 (0%) | 0 / 1 |
| `pštros` |  | 0 / 6 (0%) | 0 / 1 (0%) | 0 / 0 |
| `jezevčík` | yes | 1 / 2 (33%) | 1 / 1 (50%) | 1 / 0 |
| `hroch` | yes | 0 / 2 (0%) | 0 / 3 (0%) | 0 / 0 |
| `páv` |  | 0 / 1 (0%) | 2 / 1 (67%) | 0 / 0 |
| `chrt` |  | 0 / 2 (0%) | 0 / 1 (0%) | 0 / 0 |
| `klokan` |  | 0 / 0 (–) | 0 / 3 (0%) | 0 / 0 |
| `mravenečník` | yes | 2 / 0 (100%) | 1 / 0 (100%) | 0 / 0 |
| `pudl` |  | 0 / 1 (0%) | 0 / 2 (0%) | 0 / 0 |
| `lichokopytník` | yes | 0 / 1 (0%) | 0 / 0 (–) | 0 / 0 |
| `hýl` |  | 0 / 0 (–) | 0 / 0 (–) | 0 / 0 |
| `ptakopysk` | yes | 0 / 0 (–) | 0 / 0 (–) | 0 / 0 |

**People**

| Noun | `-u` is also the vocative | Dative, final: `-u` / `-ovi` | Locative, final: `-u` / `-ovi` | Before a noun: `-u` / `-ovi` |
|---|---|---|---|---|
| `člověk` (left out: exempt by article 224) |  | 3832 / 9 (100%) | 966 / 0 (100%) | 9 / 0 |
| `syn` | yes | 230 / 1192 (16%) | 29 / 260 (10%) | 47 / 83 |
| `manžel` |  | 2 / 926 (0%) | 4 / 199 (2%) | 13 / 37 |
| `bratr` |  | 103 / 645 (14%) | 24 / 134 (15%) | 151 / 40 |
| `doktor` |  | 86 / 491 (15%) | 23 / 36 (39%) | 139 / 16 |
| `pán` (left out: `Pánu`, the Lord, and `panu`) |  | 254 / 333 (43%) | 63 / 53 (54%) | 84 / 1 |
| `čert` (left out: mostly `k čertu` and other set phrases) |  | 716 / 21 (97%) | 4 / 9 (31%) | 2 / 2 |
| `autor` |  | 22 / 383 (5%) | 6 / 176 (3%) | 1 / 12 |
| `kluk` | yes | 4 / 378 (1%) | 0 / 111 (0%) | 0 / 4 |
| `ministr` |  | 153 / 196 (44%) | 26 / 21 (55%) | 34 / 11 |
| `kamarád` |  | 2 / 352 (1%) | 2 / 38 (5%) | 8 / 35 |
| `tatínek` | yes | 18 / 295 (6%) | 0 / 81 (0%) | 1 / 13 |
| `profesor` |  | 45 / 160 (22%) | 8 / 26 (24%) | 130 / 12 |
| `dědeček` | yes | 7 / 207 (3%) | 1 / 133 (1%) | 1 / 16 |
| `mistr` |  | 57 / 122 (32%) | 13 / 20 (39%) | 47 / 7 |
| `divák` | yes | 7 / 189 (4%) | 0 / 42 (0%) | 0 / 0 |
| `režisér` |  | 7 / 114 (6%) | 0 / 19 (0%) | 28 / 49 |
| `soused` |  | 6 / 186 (3%) | 0 / 13 (0%) | 3 / 7 |
| `voják` | yes | 10 / 151 (6%) | 3 / 29 (9%) | 5 / 1 |
| `host` |  | 94 / 45 (68%) | 37 / 4 (90%) | 1 / 0 |
| `ďábel` |  | 86 / 58 (60%) | 10 / 19 (34%) | 0 / 0 |
| `protivník` | yes | 4 / 123 (3%) | 0 / 16 (0%) | 1 / 1 |
| `student` |  | 5 / 86 (5%) | 2 / 21 (9%) | 6 / 3 |
| `občan` |  | 17 / 78 (18%) | 4 / 13 (24%) | 2 / 1 |
| `Čech` | yes | 7 / 72 (9%) | 0 / 29 (0%) | 2 / 3 |
| `politik` | yes | 10 / 59 (14%) | 1 / 29 (3%) | 1 / 5 |
| `úředník` | yes | 12 / 69 (15%) | 2 / 14 (12%) | 3 / 2 |
| `advokát` |  | 3 / 66 (4%) | 1 / 8 (11%) | 6 / 16 |
| `chudák` | yes | 6 / 50 (11%) | 1 / 5 (17%) | 16 / 14 |
| `rival` |  | 0 / 61 (0%) | 0 / 3 (0%) | 0 / 5 |
| `spolužák` | yes | 1 / 56 (2%) | 1 / 4 (20%) | 0 / 5 |
| `řezník` | yes | 1 / 55 (2%) | 1 / 4 (20%) | 3 / 3 |
| `švagr` |  | 0 / 53 (0%) | 0 / 3 (0%) | 2 / 7 |
| `Američan` |  | 2 / 37 (5%) | 0 / 11 (0%) | 0 / 11 |
| `Fin` |  | 1 / 52 (2%) | 0 / 2 (0%) | 1 / 1 |
| `génius` |  | 17 / 19 (47%) | 5 / 6 (45%) | 1 / 0 |
| `obr` |  | 7 / 30 (19%) | 3 / 8 (27%) | 0 / 0 |
| `sedlák` | yes | 2 / 33 (6%) | 1 / 10 (9%) | 1 / 0 |
| `diktátor` |  | 1 / 29 (3%) | 0 / 9 (0%) | 3 / 4 |
| `rektor` |  | 1 / 31 (3%) | 0 / 4 (0%) | 2 / 3 |
| `Polák` | yes | 1 / 29 (3%) | 0 / 5 (0%) | 1 / 1 |
| `kmotr` |  | 0 / 17 (0%) | 4 / 11 (27%) | 2 / 1 |
| `Ital` |  | 1 / 24 (4%) | 0 / 5 (0%) | 1 / 3 |
| `Angličan` |  | 2 / 20 (9%) | 0 / 7 (0%) | 0 / 4 |
| `hoch` | yes | 15 / 17 (47%) | 0 / 1 (0%) | 0 / 0 |
| `hudebník` | yes | 0 / 15 (0%) | 1 / 9 (10%) | 1 / 4 |
| `dělník` | yes | 5 / 17 (23%) | 0 / 6 (0%) | 0 / 0 |
| `chemik` | yes | 8 / 8 (50%) | 0 / 2 (0%) | 1 / 6 |
| `docent` |  | 5 / 5 (50%) | 1 / 0 (100%) | 14 / 0 |
| `gentleman` |  | 1 / 17 (6%) | 0 / 6 (0%) | 0 / 0 |
| `děkan` |  | 2 / 17 (11%) | 0 / 1 (0%) | 1 / 2 |
| `ekonom` |  | 13 / 4 (76%) | 2 / 2 (50%) | 1 / 1 |
| `hříšník` | yes | 1 / 20 (5%) | 0 / 0 (–) | 0 / 1 |
| `tlusťoch` | yes | 0 / 20 (0%) | 0 / 1 (0%) | 0 / 1 |
| `fyzik` | yes | 1 / 12 (8%) | 0 / 2 (0%) | 0 / 5 |
| `magistr` |  | 4 / 7 (36%) | 2 / 3 (40%) | 2 / 0 |
| `diplomat` |  | 1 / 8 (11%) | 2 / 2 (50%) | 1 / 3 |
| `pirát` |  | 0 / 9 (0%) | 0 / 4 (0%) | 2 / 1 |
| `profesionál` |  | 0 / 13 (0%) | 0 / 2 (0%) | 0 / 1 |
| `idiot` |  | 1 / 9 (10%) | 0 / 5 (0%) | 0 / 0 |
| `trpaslík` | yes | 1 / 6 (14%) | 0 / 6 (0%) | 1 / 0 |
| `četník` | yes | 1 / 10 (9%) | 0 / 2 (0%) | 0 / 0 |
| `generálmajor` |  | 1 / 3 (25%) | 0 / 0 (–) | 2 / 4 |
| `biolog` | yes | 0 / 5 (0%) | 0 / 3 (0%) | 1 / 0 |
| `Maďar` |  | 0 / 6 (0%) | 0 / 2 (0%) | 0 / 0 |
| `lektor` |  | 0 / 6 (0%) | 0 / 1 (0%) | 1 / 0 |
| `Řek` | yes | 0 / 6 (0%) | 0 / 1 (0%) | 0 / 0 |
| `Egypťan` |  | 0 / 6 (0%) | 0 / 0 (–) | 0 / 0 |
| `horník` | yes | 0 / 6 (0%) | 0 / 0 (–) | 0 / 0 |
| `kominík` | yes | 0 / 3 (0%) | 0 / 3 (0%) | 0 / 0 |
| `poštmistr` |  | 0 / 5 (0%) | 0 / 1 (0%) | 0 / 0 |
| `vysokoškolák` | yes | 0 / 4 (0%) | 0 / 2 (0%) | 0 / 0 |
| `Nor` |  | 0 / 3 (0%) | 0 / 1 (0%) | 1 / 0 |
| `Valach` | yes | 0 / 2 (0%) | 0 / 3 (0%) | 0 / 0 |
| `lotr` |  | 0 / 4 (0%) | 0 / 0 (–) | 0 / 0 |
| `hypochondr` |  | 0 / 3 (0%) | 0 / 0 (–) | 0 / 0 |
| `zoolog` | yes | 0 / 3 (0%) | 0 / 0 (–) | 0 / 0 |
| `maniak` | yes | 0 / 0 (–) | 0 / 2 (0%) | 0 / 0 |
| `morous` |  | 0 / 1 (0%) | 0 / 1 (0%) | 0 / 0 |
| `šibal` |  | 1 / 0 (100%) | 0 / 1 (0%) | 0 / 0 |
| `Srb` |  | 0 / 1 (0%) | 0 / 0 (–) | 0 / 0 |
| `Středoevropan` |  | 0 / 1 (0%) | 0 / 0 (–) | 0 / 0 |
| `dominikán` |  | 0 / 0 (–) | 0 / 1 (0%) | 0 / 0 |
| `harlekýn` |  | 0 / 1 (0%) | 0 / 0 (–) | 0 / 0 |
| `heretik` | yes | 0 / 1 (0%) | 0 / 0 (–) | 0 / 0 |
| `paranoik` | yes | 0 / 1 (0%) | 0 / 0 (–) | 0 / 0 |
| `černoušek` | yes | 0 / 1 (0%) | 0 / 0 (–) | 0 / 0 |
| `bídník` | yes | 0 / 0 (–) | 0 / 0 (–) | 0 / 0 |
| `rentiér` |  | 0 / 0 (–) | 0 / 0 (–) | 0 / 0 |
| `šťoural` |  | 0 / 0 (–) | 0 / 0 (–) | 0 / 0 |

### `dual` (9 remarks)

| Noun | Origin | Cell | Variant | Proposal | Source |
|---|---|---|---|---|---|
| `noha` | a8d6ba2 | gen-pl | `nohou` (beside `noh`) | `dual` | entry note: "ve významu ‚končetina‘ se ve 2. a 6. pádě mn. č. užívá spíše tvar nohou, v 7. pádě mn. č. výhradně tvar nohama"; SSČ "v 1. význ. častěji 2., 6. -ou, 7. jen -ama"; SSJČ "o lidských údech a o podobné dvojici mn. 2., 6. čast. nohou, 7. jen nohama" |
| `noha` | a8d6ba2 | loc-pl | `nohou` (beside `nohách`) | `dual` | the same |
| `noha` | a8d6ba2 | ins-pl | `nohama` (beside `nohami`) | `dual` | the same; a footnote to article 202 |
| `ruka` | b17a26c | gen-pl | `rukou` (the only variant) | `dual` | footnote to article 202; SSČ "2. -ou" |
| `ruka` | b17a26c | loc-pl | `rukou` (beside `rukách`) | `dual` | footnote to article 202; SSČ "6. -ou, -ách" |
| `ruka` | b17a26c | ins-pl | `rukama` (the only variant) | `dual` | footnote to article 202; SSČ "7. -ama" |
| `nožička` | 842d90e | ins-pl | `nožičkama` (beside `nožičkami`) | `dual` | entry note: "Tvar nožičkama používáme při označení částí těla. V případě, že se jedná o přenesený význam, užíváme tvar nožičkami." |
| `rameno` | 842d90e | gen-pl | `ramenou` (beside `ramen`) | `dual` | SSČ "2. -menou, -men"; SSJČ the same; article 202 (`ramenou`, "i z ramen") |
| `rameno` | 842d90e | loc-pl | `ramenou` (beside `ramenech`) | `dual` | footnote to article 202; SSČ "6. -ou, -ech" |

- **The shared explanation fits all four nouns.** It says the dual form is the usual one for the body part and the
  plain plural is used in the other senses, as the entries show (`stůl s válcovými nohami`, `podložky s gumovými
  nožičkami`).
- **`ruka` adds a point the shared text does not make.** Its entry note says that a mechanical or hydraulic hand keeps
  the body-part forms ("O mechanických rukou/rukách", "S pěti mechanickýma rukama"). The shared text does not
  contradict that.
- **`ruka` has the dual form as its only variant in two cells, `gen-pl` and `ins-pl`.** Its entry note calls `ruk`
  regional, and `ruk` is not in the data. Whether `dual` belongs on an only variant is question 3.
- **`rameno` has no dual `ins-pl`.** The data has `rameny` only, and SSJČ marks `-oma` with †, which means obsolete.
  So `rameno` would not stop the joins.
- **`nom-pl` `ruce` gets no remark.** It is the only form, and article 202 does not treat it as a variant.
- **`nožička` has `noha`'s dictionary entries.** The SSČ and SSJČ entries kept for `nožička` in the side file are the
  ones for `noha`.
- **The joins.** If `noha`, `ruka` or `nožička` goes onto the noun list, its `dual` remark in `ins-pl` stops the joins.
  The README lists among the join's refusals "a noun's `ins-pl` has a variant with the `dual` remark (the dual is not
  designed for this quiz yet)". This is question 4.

### `meaning` (16 remarks, 7 of them flagged)

| Noun | Origin | Cell | Variant | Proposal | Source |
|---|---|---|---|---|---|
| `manžel` | a8d6ba2 | nom-pl | `manželové` | `meaning` | entry note: "bez významového rozlišení kromě 1. pádu. V něm tvar manželové znamená ‚ženatí muži‘, tvar manželé označuje ‚manželské páry‘, řidčeji i ‚ženaté muže‘"; SSČ "2. manželé mn. manželská dvojice"; article 226 "manželé ‚manželská dvojice‘"; SYN2020 `manželé` 2156, `manželové` 3. The README's own example of `meaning` is this variant |
| `manžel` | a8d6ba2 | voc-pl | `manželové` | `meaning` | the vocative plural repeats the nominative plural form; that the difference in meaning carries over is judgment |
| `bratr` | a8d6ba2 | nom-pl | `bratří` | `meaning` | entry note: "tvary bratří, -ím, -ích, -ími jsou významu hromadného, označovali se jimi bratři jako komunita, v některých spojeních žijí dodnes"; SSČ "bratří Čapkové", "(čeští) bratří, bratři jednota bratrská"; SSJČ "kniž. a zast. 1., 2., 4. -ří, 3. -řím, 6. -řích, 7. -řími"; SYN2020 `bratři` 2041, `bratří` 14 (as `nom-pl`) |
| `bratr` | a8d6ba2 | gen-pl | `bratří` | `meaning` | the same |
| `bratr` | a8d6ba2 | dat-pl | `bratřím` | `meaning` | the same |
| `bratr` | a8d6ba2 | acc-pl | `bratří` | `meaning` | the same |
| `bratr` | a8d6ba2 | voc-pl | `bratří` | `meaning` | the same; SSJČ names cases 1, 2 and 4 only, so the vocative is judgment as for `manžel` |
| `bratr` | a8d6ba2 | loc-pl | `bratřích` | `meaning` | the same |
| `bratr` | a8d6ba2 | ins-pl | `bratřími` | `meaning` | the same |
| `míra` | a8d6ba2 | ins-sg | `měrou` | `meaning`, flagged | SSČ "řidč. 7. j. měrou", and "(přispět, podílet se) velkou měrou velmi značně"; SSJČ "ve význ. ,měřice' a v někt. ust. spoj. 7. j. měrou, mn. 3. měrám atd."; SYN2020 858 hits. In all but a few dozen, the word before is an adjective or a pronoun (`stejnou` 177, `velkou` 122, `významnou` 83, `výraznou` 50) |
| `míra` | a8d6ba2 | dat-pl | `měrám` | `meaning`, flagged | SSČ gives only "mn. 3. mírám"; SSJČ restricts it as above; SYN2020 0 hits |
| `míra` | a8d6ba2 | loc-pl | `měrách` | `meaning`, flagged | SSČ gives only "6. mírách"; SSJČ as above; SYN2020 0 hits |
| `vepř` | 842d90e | dat-sg | `vepřovi` | `meaning`, flagged | entry note: "3. a 6. j. č. vepřovi jen při personifikaci"; SSČ and SSJČ give no form for these cells |
| `vepř` | 842d90e | loc-sg | `vepřovi` | `meaning`, flagged | the same |
| `rameno` | 842d90e | acc-sg | `rámě` | `meaning`, flagged | entry note: "tvar rámě je knižní"; SSČ "(v 1., 4. j. řidč. kniž.) rámě" and, in sense 2, "(nabídnout někomu) rámě paži k zavěšení"; SSJČ "kniž. a zast. rámě", and the phrase `nabídnout někomu rámě` as the common use |
| `rameno` | 842d90e | voc-sg | `rámě` | `meaning`, flagged | the entry's table has it; no dictionary names the vocative |

**Why three are flagged:**

- **`míra`:** `měrou` is tied to set phrases more than to another meaning. It could instead join the forms of question
  1. `měrám` and `měrách` have no hits at all: question 8.
- **`vepř`:** personification is not quite another meaning, but `meaning` is the only code that carries an explanation
  of the noun's own.
- **`rameno`:** `rámě` is bookish first and tied to one phrase second, so a style code (question 2) may fit better. The
  `nom-sg` `rámě` is in the given cell and gets no remark.

### Explanations to write

Each noun with a `meaning` remark needs an `explanation` with an `en` and a `cs` text, in HTML. The drafts below are
plain, and every claim in them comes from the sources in the table above.

The cs drafts number the cases, as the cs UI already does: its case labels read "3. pád – dativ", and its shared
`non-final` explanation says "ve 3. a 6. pádě jednotného čísla". Data never numbers cases, but an explanation is the
one place where data holds UI text (README, Noun remarks and explanations). If the owner prefers case names in the cs
text too, the change is mechanical.

**`manžel`**

- en: `In the nominative and vocative plural the two forms differ in meaning: <em>manželé</em> is used of married couples (<em>manželé Novákovi</em>), less often of married men, while <em>manželové</em> means only married men (<em>Oba její manželové zemřeli.</em>). In the other cases of the plural the forms do not differ in meaning.`
- cs: `V 1. a 5. pádě množného čísla se tvary liší významem: <em>manželé</em> označuje manželské páry (<em>manželé Novákovi</em>), řidčeji i ženaté muže, <em>manželové</em> jen ženaté muže (<em>Oba její manželové zemřeli.</em>). V ostatních pádech množného čísla se tvary významem neliší.`

**`bratr`**

- en: `<em>Bratří</em>, <em>bratřím</em>, <em>bratřích</em> and <em>bratřími</em> are older forms with a collective meaning: they name brothers as a community. They live on in set phrases and names (<em>čeští bratří</em>, the Unity of the Brethren; <em>bratří Čapkové</em>; <em>ulice Bratří Čapků</em>) and sound bookish elsewhere. Otherwise the plural is <em>bratři</em>, <em>bratrů</em>, <em>bratrům</em>, <em>bratry</em>, <em>bratrech</em>.`
- cs: `Tvary <em>bratří</em>, <em>bratřím</em>, <em>bratřích</em> a <em>bratřími</em> jsou starší a mají význam hromadný: označovali se jimi bratři jako společenství. Žijí v ustálených spojeních a názvech (<em>čeští bratří</em> – Jednota bratrská, <em>bratří Čapkové</em>, <em>ulice Bratří Čapků</em>), jinde působí knižně. Jinak se užívají tvary <em>bratři</em>, <em>bratrů</em>, <em>bratrům</em>, <em>bratry</em>, <em>bratrech</em>.`

**`míra`** (if taken)

- en: `<em>Měrou</em> is used in set phrases with an adjective, such as <em>velkou měrou</em> ("to a great extent"), <em>stejnou měrou</em>, <em>značnou měrou</em>. Otherwise the instrumental is <em>mírou</em> (<em>všeho s mírou</em>). <em>Měrám</em> and <em>měrách</em> belong to the same phrases and to the old meaning "a dry measure"; they are hardly used today, and the usual forms are <em>mírám</em> and <em>mírách</em>.`
- cs: `Tvar <em>měrou</em> se užívá v ustálených spojeních s přídavným jménem, jako <em>velkou měrou</em> (‚velmi značně‘), <em>stejnou měrou</em>, <em>značnou měrou</em>. Jinak je 7. pád <em>mírou</em> (<em>všeho s mírou</em>). Tvary <em>měrám</em> a <em>měrách</em> patří k týmž spojením a ke staršímu významu ‚měřice‘; dnes se téměř neužívají a běžné jsou <em>mírám</em> a <em>mírách</em>.`

**`vepř`** (if taken)

- en: `<em>Vepřovi</em> is used only when the pig is personified, for example as a character in a story; for the animal itself the dative and locative singular are <em>vepři</em>.`
- cs: `Tvar <em>vepřovi</em> se užívá jen tehdy, když je vepř zosobněn, například jako postava v pohádce; o zvířeti samém se ve 3. a 6. pádě jednotného čísla užívá tvar <em>vepři</em>.`

**`rameno`** (if taken)

- en: `<em>Rámě</em> is a bookish form of <em>rameno</em> in the nominative and accusative singular, and so in the vocative. It is the usual form in <em>nabídnout někomu rámě</em>, to offer someone one's arm; otherwise the form is <em>rameno</em>.`
- cs: `<em>Rámě</em> je knižní podoba slova <em>rameno</em> v 1. a 4. pádě jednotného čísla, a tedy i v 5. pádě. Obvyklá je ve spojení <em>nabídnout někomu rámě</em> (paži, aby se mohl zavěsit); jinak se užívá tvar <em>rameno</em>.`

`rameno`'s `dual` remarks are covered by the shared explanation, so its own explanation is only about `rámě`.

### Variants the dictionaries restrict

None of these is an error by the dictionaries. Each is codified somewhere, usually in the příručka's own table. So the
recommendation is to keep each one, and to decide on a style code once (question 2).

| Noun | Cell | Variant | Dictionaries | SYN2020 (`nom-pl` query) | Recommendation |
|---|---|---|---|---|---|
| `rodič` | nom-pl, voc-pl | `rodičové` | SSČ "rodiče (řidč. rodičové)"; SSJČ "kniž. rodičové" | 54, against `rodiče` 11654 | keep |
| `turista` | nom-pl, voc-pl | `turisti` | SSČ "1. mn. -é, hovor. -i"; SSJČ "-é" only; article 226 on `-ista`: "Podoba s ‑i – pokud se vyskytuje – se hodnotí jako hovorová" | 99, against `turisté` 1369 | keep |
| `soused` | nom-pl, voc-pl | `sousedi` | SSČ "1. mn. -é" only; SSJČ "1. mn. -é, ob. -i"; article 226 gives the pair as a doublet: "ve dvojici s koncovkou … ‑é (sousedi/sousedé)" | 410, against `sousedé` 1198 | keep on the příručka's word; `ob.` is the strongest label in this list (question 7) |
| `Řek` | nom-pl, voc-pl | `Řeci` (listed first) | SSJČ "mn. 1. -kové, zast. -ci"; no SSČ entry is kept | 2, against `Řekové` 553 | keep; the rule looks dead (question 8) |
| `soudce` | nom-pl, voc-pl | `soudcové` | article 226 on `-ce` nouns: "je tato podoba pociťována spíše jako knižní" | 31, against `soudci` 656 | keep |
| `tvůrce` | nom-pl, voc-pl | `tvůrcové` | article 226, as for `soudce` | 5, against `tvůrci` 1332 | keep |
| `otec` | nom-pl, voc-pl | `otci` | SSČ and SSJČ "1. mn. -ové" only; the příručka's table has both | 10, against `otcové` 524; the tagger reads many `otci` as singular | keep; only the příručka has it (question 10) |
| `švagr` | nom-pl, voc-pl | `švagrové` | SSJČ "1. mn. -ři, řidč. -rové" | 11, against `švagři` 21 | keep |
| `taxík` | gen-sg, acc-sg | `taxíka` | SSČ "hovor. -a"; SSJČ "j. 4. -k, expr. -a" | not queried | keep |
| `bídník` | voc-sg | `bídníče` | SSČ "5. j. -ku, expr. -če" | not queried | keep |
| `století` | every plural cell | `staletí` | SSČ "1. mn. i sta-"; SSJČ "mn. expr. též staletí" | the tags do not separate the numbers (59 and 8) | keep |
| `tráva` | ins-sg | `travou` | SSJČ "7. j. trávou" only; entry note: "Přestože kodifikace uvádí … pouze dlouhý tvar trávou, ve spisovném úzu se vyskytuje i krátký tvar travou. I tuto podobu považujeme za přijatelnou." | not queried | keep |
| `vítr`, `protivítr` | voc-sg | `větre` | SSČ and SSJČ "5. j. větře"; entry note: "SSČ uvádí pouze tvar vokativu větře" | not queried | keep; the příručka's table has both |
| `sklep` | gen-sg | `sklepa`, `sklepu` | entry note: "SSČ uvádí v 2. p. podobu sklepu, PČP sklepa, v praxi jednoznačně převažuje podoba sklepa"; SSJČ "sklep, -a" | not queried | keep both |
| `sklep` | loc-pl | `sklepích` | SSČ "6. mn. -ech, -ích"; SSJČ "poněk. zast. -ích" | not queried | keep |
| `pták` | voc-pl | `ptákové` | not in `nom-pl`, which has `ptáci` only; neither dictionary gives `-ové` | not queried | a data question (question 9) |

The table leaves out two groups of variants on purpose:

- **Codified doublets with no label.** These need nothing:
  - `diplomat`: `diplomaté` 199, `diplomati` 27. Article 226 says "převažující jsou však podoby se zakončením ‑é".
  - `tatínek`: `tatínkové` 98, `tatínci` 19.
  - `strýc`: `strýcové` 74, `strýci` 5. Article 226 says "podoba strýcové je vhodnější".
  - `Valach`: `Valaši` 110, `Valachové` 0 in the tagged count.
  - `pudl`, `ptakopysk` and `černoušek`: each has very few hits.
- **Rare but standard forms.** These are rare in use but standard, and need no remark either: `zeleni`, `ruble` (2,
  against `rubly` 2), `subjektě`, `sešitu`, `úkole`, `přívale`, `trně`, `výraze`, `projektě`, `žitu`, `čtvrti` (4).
  Three more have an entry note on their rarity: `východisk` and `východiskách` ("je řídký") and `vchodě` ("je
  řidší").

### Forms tied to one preposition

There is no code for these forms. Until the owner decides (question 1), they carry no remark.

| Noun | Cell | Variant | Source | SYN2020 (`phrase`) |
|---|---|---|---|---|
| `rok` | gen-sg | `roka` | SSČ and SSJČ "rok, -u (ale do roka)" | 860 of 876 hits right after `do`; the rest are noise or foreign text |
| `sen` | gen-sg | `sna` | entry note: "podoba sna se používá ve spojení s předložkou ze"; SSČ and SSJČ "sen, snu (ale ze sna)" | 168 of 203 hits right after `ze` |
| `sen` | loc-pl | `snách` | entry note: "podoba snách se používá ve spojení s předložkou ve"; SSČ and SSJČ "6. mn. snech, ale ve snách" | 81 of 85 hits right after `ve`, 3 after `v` |

Outside the phrase, these forms are not what the dictionaries give. The noun quiz accepts them with no word, and a join
would accept them too: `bez roka` or `o snách` would count as correct in a sentence quiz.

### No remark, on purpose

- **`manžel`'s other plural doublets** (`manžele`/`manžely`, `manželech`/`manželích`, `manželi`/`manžely`): the entry
  note says "bez významového rozlišení".
- **`noha`'s `noh`, `nohách` and `nohami`:** these are the plain plural forms, and they stay unremarked next to the dual
  ones.
- **`železo`:** the entry note gives the plural two meanings ("železná pouta", "železná past"), but no cell has a pair
  of variants that differ in meaning.
- **`tisíc`:** `gen-pl` `tisíc` and `tisíců` are both in SSČ.
- **`Valach`:** a possible difference in meaning between `Valaši` and `Valachové` rests on judgment only.
- **`kousek`:** the form `kouska` is not in the data.
- **`vandr`:** `vandře` is a proper vocative. The entry's "regionální tvar 6. p." is about the locative, which the data
  does not have.
- **`přítel`:** the entry note's `přítelové` ("partneři") is not in the data. Its `-i`/`-ovi` pair is the `muž` case
  above.
- **`tvor`:** the inanimate forms that SSJČ lists as rare are not in the data.
- **The frequency notes on loc-sg, gen-pl and loc-pl** of `příval`, `pytel`, `řád`, `stůl` and `žákyně`: an entry that says one form is more frequent does not restrict the other.
- **`čtvrť`, `zeď`, `oblast`, `video` and `Vánoce`:** I read each and found nothing a remark could say.

## The new verbs

The verb rescrape `a9a9bb7` (2026-12-21) took the verb dataset from 484 to 573 verbs, all 89 of them new and none
removed.

- **Drop two:** `chtít se` and `navštěvovat se` are not Czech as six-cell verbs. Both were built by the prirucka
  adapter, which adds `se` or `si` to every form of the plain verb when only the plain verb's entry exists (README, The
  prirucka adapter). All the new reflexive verbs except `ujmout se` were made this way.
- **Owner's call on two:** `uhadovat` and `zesinat` are correct but rare or bookish.
- **The other 85 are fine.** 16 of them have colloquial or bookish doublets, which are codified and match what the older
  verbs already accept.

| Verb | Cells | Problem | Source | Recommendation |
|---|---|---|---|---|
| `chtít se` | all six | Only the impersonal form exists (`chce se mi spát`). `chci se`, `chceš se`, `chceme se`, `chcete se` and `chtějí se` are not forms of this verb, and `chce se` has no subject the six-cell shape could show. | SSČ "chtít se ned. neos. chce se mi"; SSJČ the same. SYN2020 `chtit-se-all` has 1766 hits; `chtit-se-noinf` keeps the 182 with no infinitive in the next three words. In the page of those I read, `se` belongs to a later infinitive or is the preposition (`se všemi`): judgment | drop; `chtít` is already in the verb dataset |
| `navštěvovat se` | 1sg, 2sg; 3sg reads only as a passive (judgment) | The verb is reciprocal only, with a plural subject (`navštěvujeme se`, `navštěvují se`). `navštěvuji se` and `navštěvuješ se` have no reading. | SSČ "vzájemně se navštěvují"; SSJČ "často se vzájemně navštěvují". SYN2020 `navst-sg-se`: 6 hits of `navštěvovat` in the 1sg or 2sg with `se` within three words, and in none does `se` belong to the verb (judgment, from the view) | drop; `navštěvovat` is already in the verb dataset |
| `uhadovat` | all six | correct but rare | Only SSJČ has an entry. The entry note: "toto sloveso se užívá zřídka, častější je dokonavý protějšek uhádnout / uhodnout". SYN2020 9 hits | owner's call; keeping it is correct, and `uhádnout` is already in the dataset |
| `zesinat` | all six | correct but bookish | SSČ "z(e)sinat dok. kniž."; the entry: "podoba zesinat je běžnější". SYN2020 46 hits | owner's call |
| `pamatovat`, `existovat`, `zopakovat`, `sledovat`, `časovat`, `diskutovat`, `vyslovovat`, `skloňovat`, `zatelefonovat`, `pochodovat`, `operovat` | 1sg, 3pl | `-uju`, `-ujou` beside `-uji`, `-ují` | article 500, `kupovat` pattern: `-i`/`-í` neutral, `-u`/`-ou` "hovorové"; SSČ "hovor. -ju" | keep; the older verbs accept the same pairs (question 13) |
| `zakrýt si`, `pokrýt`, `ohřát si` | 1sg, 3pl | `zakryju`, `pokryju`, `ohřeju` and their `-jou` forms | article 500, `krýt` pattern: `-u`/`-ou` "hovorové" | keep |
| `přepsat`, `opsat` | 1sg, 3pl | `přepíši`, `přepíší`, `opíši`, `opíší` | article 500, `mazat` pattern: `-i`/`-í` "zastarávající, příp. poněkud knižní" | keep |

**More checks that found nothing wrong:**

- **Third-person plural pairs.** `přemýšlejí`/`přemýšlí`, `vyprávějí`/`vypráví`, `odcházejí`/`odchází`,
  `stavějí`/`staví` and `myslí si`/`myslejí si` are stylistically equal by article 540.
- **`skřípat`:** `skřípám` and `skřípu` are both in SSČ.
- **`slíbit si` and `šeptat si` in the singular.** Both occur in the corpus: "si v duchu slíbím", "si znovu slíbím",
  "si šeptám", "si pro sebe šeptám" (`refl-sg-before`, `refl-sg-after`). SSČ has "celá ves si o tom šeptá". Keep.
- **Reflexives in the dictionaries.**
  - SSČ: `dát se` ("dát se do práce"), `zavinit si` ("zavinit si zranění"), `objednat si` ("objednat si večeři"),
    `koupit si` ("koupit (si) něco k jídlu"), `lehnout si`, `pověsit si`.
  - SSJČ: `obouvat se` ("o. se do holínek"), `uříznout si` ("uřízl si kus slaniny").
- **Free reflexive datives (judgment).** `uklidit si`, `otevřít si`, `vyčistit si`, `vyřídit si`, `ohřát si` and
  `zakrýt si` are ordinary reflexive datives.
- **`časovat`:** it is two verbs with the same forms ("set the time" and "conjugate"), so nothing needs telling apart.

Verbs found fine: `pamatovat`, `existovat`, `zopakovat`, `přemýšlet`, `procvičit`, `vyprávět`, `objednávat si`,
`potkávat`, `nosit`, `dusit`, `zpívat si`, `točit`, `sbírat`, `přepínat`, `sledovat`, `časovat`, `zůstávat`,
`otevřít si`, `koupit si`, `uklidit si`, `objednat si`, `nakoupit`, `vzít si`, `odcházet`, `diskutovat`, `mívat`,
`dát se`, `myslet si`, `vyslovit`, `vyslovovat`, `skloňovat`, `nalepit`, `zavařit`, `utajit`, `stavět`, `přinést`,
`zakrýt si`, `pokrýt`, `ohřát si`, `ohladit`, `zatelefonovat`, `pochodovat`, `zavinit si`, `uříznout si`, `otočit se`,
`přihlásit`, `přepsat`, `vyčistit si`, `vyřídit si`, `poradit si`, `vytáhnout`, `položit`, `pověsit si`, `lehnout si`,
`založit`, `vynést`, `patřit`, `odhadnout`, `vrtat`, `obouvat se`, `vydělat si`, `opsat`, `vzniknout`, `operovat`,
`živit se`, `chytat`, `spočítat`, `představit si`, `domluvit se`, `uspořádat`, `uškodit`, `točit se`, `stačit`,
`slíbit si`, `doufat`, `zvednout`, `vystoupit`, `šeptat si`, `zapomenout`, `svěsit`, `nechat si`, `skřípat`,
`proplétat se`, `sklapnout`, `ujmout se` (85).

## Questions for the owner: remarks and verbs

1. **Forms tied to one preposition.** `roka`, `sna` and `snách` (and perhaps `měrou`) are not the dictionary forms
   outside `do roka`, `ze sna` and `ve snách`. Yet the noun quiz and the joins accept them anywhere. Three ways out:
   - a new code that the joins drop, as they drop `non-final`;
   - `meaning` with an explanation, though the meaning is the same;
   - no remark, which is what this note does for now.
2. **Style labels on noun variants.** The personal pronoun and numerals quizzes have a `less-commonly-used` remark
   ("less common"); nouns have none. Every variant in the restricted table is accepted now without a word. Should nouns
   get a style code, and which?
3. **`dual` on an only variant.** `ruka`'s `rukou` (`gen-pl`) and `rukama` (`ins-pl`) are the only variants of their
   cells. The label would tell the learner why the form looks odd. But the shared explanation's last sentence ("Where a
   noun has both…") does not apply to them.
4. **`dual` and the joins.** A `dual` remark in `ins-pl` of a listed noun stops the joins. Should `noha`, `ruka` and
   `nožička` stay off the noun list, or should their `ins-pl` stay unremarked until the dual is designed?
5. **`meaning` and the joins.** The joins drop every remark but keep the variant. So `bratřím` and `bratří` would be
   accepted in sentence quizzes with no word, and so would `měrou` and `vepřovi` if those remarks are taken. Should the
   joins drop `meaning` variants, as they drop `non-final` ones?
6. **The three flagged `meaning` nouns:** `míra` (or question 1), `vepř` (personification) and `rameno` (or question
   2).
7. **`sousedi`.** SSJČ labels it `ob.` and SSČ leaves it out, but article 226 names `sousedi/sousedé` as a doublet.
   This note keeps it on the příručka's word.
8. **Rules that look dead in SYN2020:** `Řeci` (2 hits against 553) and `měrám`/`měrách` (0 hits). No dictionary calls
   them errors. Keep them?
9. **`pták`:** `voc-pl` has `ptákové`, but `nom-pl` has `ptáci` only and neither dictionary has `-ové`. Leave it as the
   entry's table has it, add it to `nom-pl`, or remove it?
10. **`otec`:** `nom-pl` `otci` comes only from the příručka's table. SSČ and SSJČ give `-ové` only.
11. **Lone `-u` in the owner's own nouns.** By the same counts, `čertu`, `hostu`, `docentu`, `ekonomu` and `ďáblu`
    often stand with no noun after them. Article 224 exempts only `člověk` and `bůh`, so this note keeps the 74 as
    they are. It is raised only so the owner knows.
12. **Verbs.** Drop `chtít se` and `navštěvovat se`? Keep `uhadovat` and `zesinat`?
13. **Style labels on verb variants.** Verb variants cannot carry remarks, so these colloquial and bookish forms are
    accepted with no word, as on the older verbs:
    - `-uju` and `-ujou`, which article 500 and SSČ call hovorové;
    - `zakryju`, `pokryju` and `ohřeju`, which article 500 calls hovorové;
    - `přepíši` and `opíši`, which article 500 calls zastarávající.

14. **Animals and `non-final`.** Take the remark off the 20 animals on the noun list and leave it off the 8 new ones,
    as *Animals and `non-final`* proposes? People keep it.

## Appendix: remark candidates among the other 642 nouns

This appendix lists candidates and decides nothing.

- **`non-final`:** the 74 remarked nouns and `člověk`'s two unremarked cells match the owner's decision in #4. Nothing
  new.
- **`dual`:** none.
- **Entry notes and dictionary labels.** These are the old nouns' variants with a note or a label. None of them is an
  error by the dictionaries.

| Noun | Cell | Variant | Source |
|---|---|---|---|
| `dáma` | gen-pl | `dám` | entry note: "Pokud jde o ženu, užívá se ve 2. p. mn. č. pouze tvar dam. V ostatních významech je možné užít dubletní podobu dám i dam." This is a clear `meaning` candidate |
| `kuchyně` | gen-pl | `kuchyň` | entry note: "pro způsob úpravy pokrmů se užívá jen podoba kuchyně"; SSJČ "řidč. (a zprav. jen ve význ. 1, 3) kuchyň". A `meaning` candidate |
| `člověk` | nom-pl, voc-pl | `lidi` | entry note: "…s hovorovou variantou lidi" |
| `břemeno` | acc-sg, voc-sg | `břímě` | entry note: "tvar břímě je knižní"; SSČ and SSJČ "kniž. břímě"; `nom-sg` is the given cell |
| `neteř` | every cell with `neť` forms | `neť`, `neti`, `netí`, … | entry note: "tvary od základu neť jsou zastaralé, zřídka užívané"; SSJČ "kniž. neť"; `nom-sg` is the given cell |
| `den` | dat-sg, loc-sg, plural | `dni`, `dnu`, `dny` | entry note on `ve dne`, and on an animate `dnové` that the data does not have; SSJČ "dnu (ve dne)", "bás. a kniž. dnové" |
| `hříbek` | gen-sg, acc-sg, nom-pl, voc-pl, loc-pl | `hříbka`, `hříbci`, `hříbcích` | entry note: "Životné podoby názvů hub nemusejí být vždy vnímány jako zcela neutrální, ve formálnějších projevech proto doporučujeme používat spíše tvary neživotné" |
| `hřib` | gen-sg, acc-sg | `hřiba` | SSJČ "expr. též 2., 4. j. -a" |
| `lžíce` | ins-sg, dat-pl, loc-pl, ins-pl | `lžicí`, `lžicím`, `lžicích`, `lžicemi` | entry note: "výrazně méně frekventované" |
| `ovce` | gen-pl | `ovec` | entry note: "se v dnešních textech užívá jen sporadicky" |
| `odjezd` | loc-sg | `odjezdě` | entry note: "výrazně řidší" |
| `kout` | gen-sg | `koutu` | SSJČ "kout, -a, zast. -u" |
| `nit` | gen-sg, nom-pl, acc-pl, voc-pl | `niti` | SSJČ "řidč. -i" |
| `občan` | nom-pl, voc-pl | `občani` | SSJČ "1. mn. -é" only |
| `morous` | most cells | the `muž`-pattern forms | SSJČ "1. mn. -i, -ové" |
| `hlas`, `obchod`, `dům`, `důl` | loc-sg | `hlasu`, `obchodu`, `domu`, `dolu` | SSJČ "řidč. -u" |
| `jaro` | — | — | entry note on a rare plural meaning "rok, léto"; no variant pair |
| `chrám` | loc-sg | `chrámu` | entry note: "frekventovanější"; nothing to remark |
| `pán` | — | — | entry note on `pan` before a name and `Pán` for God; `pan` is not a variant, and `non-final` is already there |

The `non-final` counts for all 75 list nouns follow. They are the same three counts as in the `non-final` table (hits
of `-ovi`, hits of `-u`, and hits of `-u` with a dative or locative noun right after it), plus the `-u` share. The
section on what the counts say reads them.

| Noun | `-ovi` | `-u` | `-u` + noun | `-u` share |
|---|---|---|---|---|
| `člověk` | 9 | 4807 | 10 | 100% |
| `doktor` | 543 | 248 | 139 | 31% |
| `pán` | 387 | 401 | 85 | 51% |
| `čert` | 32 | 722 | 2 | 96% |
| `autor` | 571 | 29 | 1 | 5% |
| `kluk` | 493 | 4 | 0 | 1% |
| `pes` | 389 | 104 | 5 | 21% |
| `ministr` | 228 | 213 | 34 | 48% |
| `kamarád` | 425 | 12 | 9 | 3% |
| `profesor` | 198 | 183 | 131 | 48% |
| `dědeček` | 356 | 9 | 1 | 2% |
| `osel` | 20 | 270 | 0 | 93% |
| `mistr` | 149 | 117 | 47 | 44% |
| `host` | 49 | 132 | 1 | 73% |
| `ďábel` | 77 | 96 | 0 | 55% |
| `občan` | 92 | 23 | 2 | 20% |
| `Čech` | 104 | 9 | 2 | 8% |
| `politik` | 93 | 12 | 1 | 11% |
| `advokát` | 90 | 10 | 6 | 10% |
| `medvěd` | 83 | 13 | 3 | 14% |
| `chudák` | 69 | 23 | 16 | 25% |
| `kocour` | 79 | 9 | 5 | 10% |
| `pejsek` | 61 | 1 | 0 | 2% |
| `Američan` | 59 | 2 | 0 | 3% |
| `Fin` | 55 | 2 | 1 | 4% |
| `génius` | 25 | 23 | 1 | 48% |
| `obr` | 38 | 10 | 0 | 21% |
| `býk` | 21 | 20 | 0 | 49% |
| `králík` | 36 | 1 | 1 | 3% |
| `Polák` | 35 | 2 | 1 | 5% |
| `brouk` | 23 | 12 | 2 | 34% |
| `kmotr` | 29 | 6 | 2 | 17% |
| `Ital` | 32 | 2 | 1 | 6% |
| `Angličan` | 31 | 2 | 0 | 6% |
| `hoch` | 18 | 15 | 0 | 45% |
| `hudebník` | 28 | 2 | 1 | 7% |
| `docent` | 5 | 20 | 14 | 80% |
| `chemik` | 16 | 9 | 1 | 36% |
| `gentleman` | 23 | 1 | 0 | 4% |
| `děkan` | 20 | 3 | 1 | 13% |
| `ekonom` | 7 | 16 | 1 | 70% |
| `hříšník` | 21 | 1 | 0 | 5% |
| `medvídek` | 19 | 2 | 0 | 10% |
| `fyzik` | 19 | 1 | 0 | 5% |
| `magistr` | 10 | 8 | 2 | 44% |
| `motýl` | 10 | 8 | 1 | 44% |
| `pirát` | 14 | 2 | 2 | 12% |
| `profesionál` | 16 | 0 | 0 | 0% |
| `idiot` | 14 | 1 | 0 | 7% |
| `generálmajor` | 7 | 3 | 2 | 30% |
| `biolog` | 8 | 1 | 1 | 11% |
| `krtek` | 8 | 1 | 0 | 11% |
| `lektor` | 7 | 1 | 1 | 12% |
| `Maďar` | 8 | 0 | 0 | 0% |
| `bobr` | 7 | 0 | 0 | 0% |
| `Egypťan` | 6 | 0 | 0 | 0% |
| `horník` | 6 | 0 | 0 | 0% |
| `jezevčík` | 3 | 3 | 1 | 50% |
| `kominík` | 6 | 0 | 0 | 0% |
| `poštmistr` | 6 | 0 | 0 | 0% |
| `hroch` | 5 | 0 | 0 | 0% |
| `lotr` | 4 | 0 | 0 | 0% |
| `páv` | 2 | 2 | 0 | 50% |
| `hypochondr` | 3 | 0 | 0 | 0% |
| `chrt` | 3 | 0 | 0 | 0% |
| `klokan` | 3 | 0 | 0 | 0% |
| `mravenečník` | 0 | 3 | 0 | 100% |
| `maniak` | 2 | 0 | 0 | 0% |
| `morous` | 2 | 0 | 0 | 0% |
| `dominikán` | 1 | 0 | 0 | 0% |
| `harlekýn` | 1 | 0 | 0 | 0% |
| `heretik` | 1 | 0 | 0 | 0% |
| `lichokopytník` | 1 | 0 | 0 | 0% |
| `paranoik` | 1 | 0 | 0 | 0% |
| `hýl` | 0 | 0 | 0 | - |

## Sources: remarks and verbs

All checks were made on 2026-12-23. Nothing outside the repo was read except SYN2020.

**Repo**

- `data/cs/prirucka/noun-declension.json` (1312 items, 148 `non-final` remarks, no explanations) and
  `data/cs/prirucka/verb-present-tense.json`.
- `source-material/cs/prirucka/noun-declension.json` and `noun-declension.dictionaries.json`, with the entry lines,
  the footnotes and the articles. The verb side files are `verb-present-tense.json` and
  `verb-present-tense.dictionaries.json`. The dictionary blocks quoted are `ssc` (SSČ) and `ssjc` (SSJČ). A third
  block, `scs`, has no title kept by the scraper, and nothing here rests on it.
- `lists/cs/sentence-nouns.json`, which holds the 642 listed nouns.
- `src/quizzes/noun-declension/remarks.ts`, which defines `NOUN_REMARK_CODES` and `meaning` as the code with no shared
  explanation.
- `src/quizzes/noun-declension/texts.en.ts` and `texts.cs.ts`, for the labels and the shared explanations.
- `src/quizzes/personal-pronoun-declension/texts.en.ts` and `src/quizzes/numerals/texts.en.ts`, for
  `less-commonly-used`.
- `README.md`: Data (noun remarks and explanations, what the noun contract refuses), the joins (dropping `non-final`
  and every remark; stopping on `dual` in `ins-pl`), and The prirucka adapter.
- `GLOSSARY.md`.
- Issue #4, read and not changed.
- Commits: `a8d6ba2`, `b17a26c`, `2ec0255` and `842d90e` for the nouns, `a9a9bb7` for the verbs.

**Articles of the Internetová jazyková příručka**, as kept in the side files:

- 202: dual forms of body parts.
- 224: `-u`, `-ovi` and `-i` in the dative and locative singular of masculine animate nouns.
- 226: the nominative plural of masculine animate nouns.
- 500: verb patterns and their `-i`/`-u` doublets.
- 540: `-ejí`/`-í` in the third person plural.

**Český národní korpus, SYN2020**, through the shared client
`/private/tmp/claude-501/s/766003181097/scratchpad/corpus/kt.py`, 2026-12-23. This note used 27 requests (log lines
3–27, 30 and 31), and none was refused. `(118 -u forms)` stands for the `-u` forms of the 118 `pán`-pattern nouns
that have a footnote to article 224, and `(118 -ovi forms)` for their `-ovi` forms.

| Name | CQL | Hits | Query id | fcrit or view |
|---|---|---|---|---|
| `nf-all` | `[lc="(118 -u forms)" & tag="NNMS[36].*"]` | 8519 | `~9SycG4aOOeeS` | `lc/e 0~0>0` |
| `nf-nonfinal` | `[lc="(118 -u forms)" & tag="NNMS[36].*"][tag="N...[36].*"]` | 818 | `~GkQOgKk42Sgs` | `lc/e 0<0` |
| `nf-oslu` | `[lc="oslu" & tag="NNMS[36].*"]` | 270 | `~pukMkaYssOi0` | view, page 1 |
| `nf-synu-final` | `[lc="synu\|tatínku\|bratru\|vlku\|ptáku\|tvoru\|slonu" & tag="NNMS[36].*"][tag!="N...[36].*"]` | 521 | `~Kw0QyQ0m4WsQ` | `lc/e 0<0`; view, page 1 |
| `nf-ovi` | `[lc="(118 -ovi forms)" & tag="NNMS[36].*"]` | 11045 | `~vw2MmKQGGy4G` | `lc/e 0~0>0` |
| `nompl` | `[lc="(bratři\|bratří\|diplomati\|diplomaté\|manželové\|manželé\|otci\|otcové\|ptakopysci\|ptakopyskové\|pudli\|pudlové\|rodiče\|rodičové\|ruble\|rubly\|soudci\|soudcové\|sousedi\|sousedé\|staletí\|století\|strýci\|strýcové\|tatínci\|tatínkové\|turisti\|turisté\|tvůrci\|tvůrcové\|valachové\|valaši\|černoušci\|černouškové\|čtvrti\|čtvrtě\|řeci\|řekové\|švagrové\|švagři)" & tag="NN.P1.*"]` | 22768 | `~nsWCuoguqWsU` | `lc/e 0~0>0` |
| `phrase` | `[lc="roka\|sna\|snách\|měrou\|měrám\|měrách"]` | 2022 | `~s2ocEOMU4W4K` | `lc/e 0<0 lc/e -1<0` |
| `chtit-se-all` | `[lc="chci\|chceš\|chceme\|chcete\|chtějí"][lc="se"]` | 1766 | `~9YyiYm2AgsqE` | none |
| `chtit-se-noinf` | `[lc="chci\|chceš\|chceme\|chcete\|chtějí"][lc="se"][tag!="Vf.*"][tag!="Vf.*"][tag!="Vf.*"]` | 182 | `~OiEIISsC2AiC` | view, page 1 |
| `refl-sg-before` | `[lc="se\|si"][]{0,3}[lemma="navštěvovat\|slíbit\|šeptat" & tag="VB-S---[12].*"]` | 26 | `~16AU0kqUYweM` | view, pages 1–2 |
| `refl-sg-after` | `[lemma="navštěvovat\|slíbit\|šeptat" & tag="VB-S---[12].*"][]{0,3}[lc="se\|si"]` | 57 | `~MOaQEeUsakU4` | `lemma/e 0<0 lc/e 0>0`: `slíbit`+`se` 16, `šeptat`+`si` 14, `šeptat`+`se` 9, `slíbit`+`si` 7, `navštěvovat`+`se` 6, `navštěvovat`+`si` 1 |
| `navst-sg-se` | `[lemma="navštěvovat" & tag="VB-S---[12].*"][]{0,3}[lc="se"]` | 6 | `~N6I4e6ycaGIk` | view, page 1 |
| `vfreq` | `[lemma="(the 93 corpus lemmas of the new verbs, with myslit and zsinat)" & tag="V.*"]` | 1048787 | `~Qyu4O6meGuAi` | `lemma/e 0~0>0` |

Some of the tags these counts rely on are wrong:

- `NNMS[36]` catches vocatives that the tagger took for datives or locatives (`synu`, `tatínku`, `ptáku`).
- `oslu` is mostly the city of Oslo, and `pánu` is often the Lord.
- `otci` is read as singular as often as plural.
- `století` and `staletí` are not split by number.

The counts quoted above come from these files:

- `vfreq`: `chtít` 192375, `uhadovat` 9, `zesinat` 46, `časovat` 28, `skřípět` 44 (not in the data), `ohladit` 21.
- `phrase`: `roka` 876, of which 860 are after `do`; `sna` 203, of which 168 are after `ze`; `snách` 85, of which 81
  are after `ve`; `měrou` 858; `měrám` and `měrách` 0.

**The follow-up on animals** (2026-12-23). `(236 forms)` stands for the `-u` and `-ovi` variants of `dat-sg` and
`loc-sg` of the 118 `pán`-pattern nouns that have a footnote to article 224, lower-cased. `(13 animal -u forms)` and
`(51 people -u forms)` are the `-u` forms of the animals and the people whose `-u` is not also their vocative, without
`člověk`, `pán`, `čert` and `osel`. A use counts as "before a noun" when the next token is a noun in the same case
(the 5th position of both tags), and as final otherwise. `srbovi` was dropped wherever its lemma is `Srba`, a surname.

| Name | CQL | Hits | Query id | fcrit or view |
|---|---|---|---|---|
| `an-all` | `[lc="(236 forms)" & tag="NNMS[36].*"]` | 19564 | `~gIos0wWyOkOO` | `lemma/e 0>0 lc/e 0>0 tag/e 0>0` |
| `an-nonfinal` | `[lc="(236 forms)" & tag="NNMS[36].*"] [tag="NN..[36].*"]` | 1300 | `~lmuOmaKayocG` | `lc/e 0<0 tag/e 0<0 tag/e 0>0` |
| `s-an3` | `[lc="(13 animal -u forms)" & tag="NNMS3.*"] [tag!="NN..3.*"]`, shuffled | 100 | `~YCUoEGWqkCIq` | view, page 1 (20 lines) |
| `s-an6` | `[lc="(13 animal -u forms)" & tag="NNMS6.*"] [tag!="NN..6.*"]`, shuffled | 66 | `~6gmusAY2sMkU` | view, page 1 (20 lines) |
| `s-pe3` | `[lc="(51 people -u forms)" & tag="NNMS3.*"] [tag!="NN..3.*"]`, shuffled | 749 | `~Rkw0IcmqsWG6` | view, page 1 (20 lines) |
| `s-pe6` | `[lc="(51 people -u forms)" & tag="NNMS6.*"] [tag!="NN..6.*"]`, shuffled | 179 | `~diSqEkAsAO0Q` | view, page 1 (20 lines) |

The meaning of the tag's 15th position: ÚČNK, *Příručka ČNK*, "seznamy:tagy", section "Pozice 15 - Varianta (stylový
příznak)", https://wiki.korpus.cz/doku.php/seznamy:tagy, read 2026-12-23. Since `syn_v9` the position holds only `-`,
`1`, `2` and `6`.
