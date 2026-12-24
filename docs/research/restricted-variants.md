# Restricted variants: what #41 has to cover

Research note, 2026-12-24. Issue #41 asks what to do with noun variants that the dictionaries restrict to a set phrase,
a sense or a style. The owner wants it turned into a task an agent can implement, in the shape of #40. This note
sweeps every dataset for such variants, says what each quiz does with them today, picks out what a remark cannot fix,
and proposes the remark codes. It ends with a draft of #41's body. It changes nothing in the repo: every design point
below is a proposal for the owner, who judges the Czech.

The standard is the owner's, as in `docs/research/new-nouns-categories-and-remarks.md`. The dictionaries decide what
is correct: SSČ, SSJČ and the příručka, as kept in `source-material/cs/prirucka/`. SYN2020 only shows use. A form the
corpus barely uses stays correct. A form the dictionaries call wrong stays wrong however common it is. Corpus evidence
used against one form is applied to every comparable form. Every call that rests on reading the Czech rather than on a
source says "judgment".

## Outcome

Decided with the owner on 2026-12-24, in a grilling session held after this note and its section *The lists under
the owner's source order* were written. #41's body now holds every decision and the full list of remarks. Where #41
and this note differ, #41 is right. The draft of #41's body at the end of this note is out of date.

- **The source order** is applied as *The lists under the owner's source order* applies it, with these calls:
  - the four other grammar terms take `archaic` by analogy with `genitiv`;
  - `hřiba`, `hříbka` and `hříbci` are `colloquial`, because article 201 speaks of register. So `expressive` covers
    only `bídníče`;
  - `hosti` is `colloquial`, by SSČ's sense 1;
  - `staletí` has no remark;
  - the notes' "řidší", "řídký" and "méně frekventované" are frequency labels;
  - an article decides only when it names the word, or a class it defines by ending.
- **The corpus rule** is the note's, with one change: a locative is counted by its hits right after a preposition
  (*The locative recount*, below). A vocative takes its nominative's remark where the two forms are the same (`dni`,
  `mistrové`, `ďábli`).
- **The remarks** come to 189 variants:
  - `set-phrase`: 6, with the phrase's preposition (`set-phrase:do`, `set-phrase:z`, `set-phrase:v`), or none for
    `míra`'s three;
  - `meaning`: 3 more, on `výkladě` and on both cells of `vepřovi`;
  - `bookish` 12, `colloquial` 19, `expressive` 1, `archaic` 23 and `less-commonly-used` 125.
- **The sentence quizzes** accept every variant that is right in their sentence, `meaning` and `archaic` included, and
  show its chip. They refuse three kinds of variant:
  - a `non-final` one;
  - a plain `set-phrase`;
  - a `set-phrase:<preposition>` in a sentence without its preposition. After that preposition both variants are
    right: SYN2020 has `ze snu` 102 times and `ze sna` 168, `ve snech` 228 and `ve snách` 81.

  Four rules go with that:
  - a right field shows the chips of the form typed;
  - a noun's own explanation goes into the sentence datasets when the noun keeps a `meaning` or
    `set-phrase:<preposition>` variant;
  - a remark may sit on the given cell;
  - personal pronouns writes the first variant that has no remark but `dual`.
- **The noun list** takes `rok`, `sen`, `míra`, `výklad` and `vepř`.
- **New issues and comments:**
  - #45: a whole number that a source restricts;
  - #46: `Fini` and `ptákové`, `ready-for-human`;
  - #47: set phrases without a preposition;
  - the verb findings are a comment on #39.
- **Later nouns** get their remarks the same way, by hand, before they join the noun list.

### The locative recount

Every locative cell of the noun dataset with more than one variant was counted again: 364 cells, 731 forms. Each form
was counted by its hits right after `v`, `ve`, `na`, `o`, `při` or `po`, with no tag filter. The locative always
follows a preposition, and the tags often give a syncretic `-u` or `-ovi` the wrong case. The CQL was
`[lc="v|ve|na|o|při|po"][lc="(forms)"]`, in three batches of up to 250 forms, with the frequency list `lc/e 1<0`.

- Queries `~N20WiSMcWuoG` (34,102 hits), `~vCm6I2Ii80A0` (111,199) and `~BMamcsUwM2KE` (33,614), on 2026-12-24, one
  request at a time, 7 s apart.
- Also queried: `~isGKKGGO2Soq` (`jaře` 4,981, `jaru` 25, `pádu` 1,143, `pádě` 1), `~ZoaQEgWUSaSQ` (`ze snu` 102),
  `~JWs4OU8KCUs2` (`ze sna` 168), `~fMOIMm4Ao0es` (`ve snech` 228) and `~9YOawUq44EOm` (`ve snách` 81).
- Left out because the hits cannot be told apart:
  - `ústavě` and `létech`, as before;
  - `den`'s locative `dni`, which is also its accusative plural;
  - `hrncích`, which `hrnek` shares with `hrnec`;
  - `neti`, which also is `neteř`'s accusative plural, and is `archaic` anyway;
  - `Řekovi`, whose rest is `Řeku`, the accusative of `řeka`.

58 variants fall under the rule. 48 of them get `less-commonly-used` from the corpus. The rest already had a remark
from a source, or are `výkladě`. `stoletích` falls under the rule because `ve staletích` is far more frequent.
`staletí` has no remark, and the rule is applied to `století` as to any other noun.

| Noun | Cell | Variant | Hits | Rest | Remark | In the note's 80 |
|---|---|---|---|---|---|---|
| `auto` | `loc-sg` | `autu` | 22 | 2,742 | `less-commonly-used` | no |
| `byt` | `loc-sg` | `bytu` | 8 | 2,326 | `less-commonly-used` | yes |
| `čas` | `loc-sg` | `času` | 43 | 4,314 | `less-commonly-used` | no |
| `člověk` | `loc-sg` | `člověkovi` | 0 | 678 | `less-commonly-used` | yes |
| `divadlo` | `loc-sg` | `divadlu` | 1 | 1,957 | `less-commonly-used` | yes |
| `drát` | `loc-sg` | `drátu` | 9 | 74 | `less-commonly-used` | no |
| `důl` | `loc-sg` | `dolu` | 8 | 201 | `less-commonly-used` | no |
| `dům` | `loc-sg` | `domu` | 48 | 5,080 | `less-commonly-used` | no |
| `fyzik` | `loc-sg` | `fyzikovi` | 0 | 51 | `less-commonly-used` | no |
| `hrot` | `loc-sg` | `hrotě` | 2 | 118 | `less-commonly-used` | yes |
| `chléb` | `loc-sg` | `chlebě` | 6 | 93 | `less-commonly-used` | no |
| `jaro` | `loc-sg` | `jaru` | 25 | 4,981 | `less-commonly-used` | no |
| `jídlo` | `loc-sg` | `jídlu` | 10 | 1,117 | `less-commonly-used` | no |
| `kámen` | `loc-sg` | `kamenu` | 6 | 345 | `less-commonly-used` | no |
| `kino` | `loc-sg` | `kinu` | 8 | 701 | `less-commonly-used` | no |
| `letadlo` | `loc-sg` | `letadlu` | 1 | 601 | `less-commonly-used` | yes |
| `léto` | `loc-sg` | `létu` | 7 | 6,576 | `less-commonly-used` | no |
| `město` | `loc-sg` | `městu` | 25 | 7,350 | `less-commonly-used` | yes |
| `muž` | `loc-sg` | `mužovi` | 0 | 308 | `less-commonly-used` | yes |
| `oběť` | `loc-pl` | `obětích` | 1 | 99 | `less-commonly-used` | yes |
| `odjezd` | `loc-sg` | `odjezdě` | 0 | 204 | `less-commonly-used` | no |
| `okno` | `loc-sg` | `oknu` | 4 | 1,076 | `less-commonly-used` | yes |
| `osel` | `loc-sg` | `oslovi` | 9 | 232 | `less-commonly-used` | no |
| `pád` | `loc-sg` | `pádě` | 1 | 1,143 | `less-commonly-used` | no |
| `podíl` | `loc-sg` | `podíle` | 0 | 56 | `less-commonly-used` | yes |
| `prádlo` | `loc-sg` | `prádlu` | 0 | 55 | `less-commonly-used` | yes |
| `pytel` | `loc-pl` | `pytlech` | 4 | 63 | `less-commonly-used` | no |
| `rok` | `loc-sg` | `roku` | 79 | 67,551 | `less-commonly-used` | yes |
| `rozdíl` | `loc-sg` | `rozdíle` | 0 | 72 | `less-commonly-used` | yes |
| `řád` | `loc-sg` | `řádě` | 1 | 1,071 | `less-commonly-used` | yes |
| `Řek` | `loc-sg` | `Řekovi` | 0 | 209 | excluded | no |
| `sádlo` | `loc-sg` | `sádlu` | 0 | 83 | `less-commonly-used` | yes |
| `seriál` | `loc-sg` | `seriále` | 0 | 769 | `less-commonly-used` | yes |
| `severovýchod` | `loc-sg` | `severovýchodu` | 3 | 183 | `less-commonly-used` | no |
| `severozápad` | `loc-sg` | `severozápadu` | 2 | 135 | `less-commonly-used` | no |
| `století` | `loc-pl` | `stoletích` | 8 | 55 | `less-commonly-used` | no |
| `stůl` | `loc-sg` | `stolu` | 5 | 3,500 | `less-commonly-used` | yes |
| `trám` | `loc-sg` | `trámě` | 0 | 50 | `less-commonly-used` | yes |
| `týden` | `loc-sg` | `týdni` | 0 | 1,586 | `less-commonly-used` | yes |
| `víkend` | `loc-sg` | `víkendě` | 0 | 2,756 | `less-commonly-used` | yes |
| `vůz` | `loc-sg` | `vozu` | 9 | 465 | `less-commonly-used` | no |
| `výklad` | `loc-sg` | `výkladě` | 1 | 194 | `meaning` | no |
| `zeď` | `loc-pl` | `zdích` | 6 | 623 | `less-commonly-used` | yes |
| `zrcadlo` | `loc-sg` | `zrcadlu` | 2 | 921 | `less-commonly-used` | yes |
| `vchod` | `loc-sg` | `vchodě` | 4 | 135 | `less-commonly-used` | no |
| `kurz` | `loc-sg` | `kurze` | 1 | 501 | `less-commonly-used` | yes |
| `projekt` | `loc-sg` | `projektě` | 0 | 1,225 | `less-commonly-used` | no |
| `chlapec` | `loc-sg` | `chlapcovi` | 0 | 76 | `less-commonly-used` | yes |
| `otec` | `loc-sg` | `otcovi` | 0 | 501 | `less-commonly-used` | yes |
| `výraz` | `loc-sg` | `výraze` | 2 | 108 | `less-commonly-used` | no |
| `dort` | `loc-sg` | `dortě` | 2 | 274 | `less-commonly-used` | yes |
| `patro` | `loc-sg` | `patru` | 3 | 672 | `less-commonly-used` | yes |
| `příjezd` | `loc-sg` | `příjezdě` | 0 | 774 | `less-commonly-used` | yes |
| `závěs` | `loc-sg` | `závěse` | 0 | 235 | `less-commonly-used` | yes |
| `oblast` | `loc-pl` | `oblastích` | 0 | 865 | `less-commonly-used` | no |
| `hnízdo` | `loc-sg` | `hnízdu` | 1 | 198 | `less-commonly-used` | no |
| `rameno` | `loc-sg` | `rameně` | 7 | 1,097 | `less-commonly-used` | yes |
| `rameno` | `loc-sg` | `ramenu` | 5 | 1,099 | `less-commonly-used` | yes |

15 of the note's 80 drop out, because the rest of their cell has under 50 hits:

| Noun | Cell | Variant | Hits | Rest |
|---|---|---|---|---|
| `herec` | `loc-sg` | `hercovi` | 0 | 23 |
| `hráč` | `loc-sg` | `hráčovi` | 0 | 17 |
| `lékař` | `loc-sg` | `lékařovi` | 0 | 19 |
| `lístek` | `loc-pl` | `lístkách` | 1 | 13 |
| `průkaz` | `loc-sg` | `průkaze` | 2 | 41 |
| `přítel` | `loc-sg` | `přítelovi` | 0 | 20 |
| `ředitel` | `loc-sg` | `ředitelovi` | 0 | 23 |
| `salát` | `loc-sg` | `salátě` | 0 | 41 |
| `učitel` | `loc-sg` | `učitelovi` | 1 | 26 |
| `žebříček` | `loc-pl` | `žebříčkách` | 0 | 48 |
| `malíř` | `loc-sg` | `malířovi` | 0 | 33 |
| `hrnek` | `loc-pl` | `hrnkách` | 1 | 20 |
| `video` | `loc-pl` | `videech` | 0 | 19 |
| `samet` | `loc-sg` | `sametě` | 0 | 19 |
| `vrch` | `loc-pl` | `vrchách` | 0 | 4 |

## In short

- **Nouns: 133 variants in 67 nouns are restricted by a dictionary.** By kind:
  - 8 are tied to a set phrase or one preposition (`roka`, `sna`, `snách`, `měrou`, `měrám`, `měrách`, `jaře`, `létu`);
  - 13 are tied to one sense (`výkladě`, `vepřovi`, `dám`, the 7 `bratří` forms, `manželové` twice);
  - 64 carry a style label (kniž., hovor., ob., zast., expr. and the příručka's own words for them);
  - 33 carry a frequency label (řidč., zř.) or a note that they are rare or no longer used;
  - 15 are in the příručka's table only, and SSČ and SSJČ give another form.

  Only 10 of the 133 have a remark today (`meaning` on `dám`, `bratří` and `manželové`). 124 are on nouns of the noun
  list, and all four sentence quizzes accept every one of them that the quiz asks, with no chip.
- **New since the earlier note.** Its tables and appendix hold most of the labelled forms; every one of them was
  checked again and is here. The sweep found these more:
  - `jaře` and `létu` (SSJČ "ale na jaře", "ale též po létu");
  - the `-ani` plurals of `Američan` and `Angličan`, `občani` with article 226's "hovorová", and `Čechové` (article
    226);
  - `host`'s `hosti` and `hostí`;
  - `čich`'s `čiších`;
  - the `loc-sg` `-ě`/`-e` of the grammar terms `genitiv`, `nominativ`, `vokativ`, `plurál` and `vokál`, which the
    příručka says are no longer used;
  - `Fini`, `oblastím`, `oblastích`, `koutu` (locative) and `chutě`, which no dictionary but the příručka's table gives;
  - the 80 barely used forms, and what personal pronouns does with a cell's first variant (both below).

  The earlier note's appendix is wrong on one point: `nit`'s `gen-sg` `niti` is unlabelled ("nit, -i, -ě"). SSJČ's
  "řidč. -i" is about the nominative and accusative plural only.
- **80 more variants are barely used and have no dictionary label.** The threshold is under 1% of their cell's tokens,
  or under 10 tokens in any reading, against at least 50 for the rest of the cell. Most are `loc-sg` `-ě`/`-e` of
  loanwords and abstracts (`víkendě` 0 against 3,215, `seriále` 0 against 1,253), the `-ovi` of soft animate nouns
  (`hráčovi` 0, `soudcovi` 0), and the neuters' `loc-sg` `-u` (`divadlu`, `městu`). The příručka's articles 223, 224,
  228 and 260 say the same about these groups in general terms.
- **A cell's first variant means nothing, but personal pronouns shows it.** 518 of the 590 cells with two or more
  plain variants list them in Czech alphabetical order. Yet the sentence with the noun in personal pronouns uses the
  first variant. So it shows `O projektě`, `O víkendě`, `O člověkovi`, `Řeci`, `Fini` and `Čechové`. 49 cells on the
  noun list put a restricted or barely used variant first: 23 from the dictionaries' list and 26 from the corpus.
- **Verbs (#39).** 164 of the 571 verbs have a cell with two or more variants:
  - 226 colloquial variants in 112 verbs: `-uju`/`-ujou`, the `krýt` pattern's `-ju`/`-jou`, `můžu`/`můžou`;
  - 22 bookish variants in 9 verbs: `píši`/`píší` and the rest of the `mazat` pattern, and `jest`;
  - 37 verbs with `-í`/`-ejí`, which article 540 calls "stylově rovnocenné";
  - 7 verbs with two whole sets of forms (`hýbám`/`hýbu`).

  The sentence quizzes show only neutral first forms of their governing verbs (`je`, `děkuji`, `piji`), so nothing
  there needs #39.
- **Nothing to report** for adjectives, demonstratives, personal and possessive pronouns and numerals. The repo keeps
  no dictionary entries for them. Their few variants come from the owner's handouts and generator and already carry
  remarks (`less-commonly-used`, `unstressed-not-sentence-initial`, `ijp-animate-only`).
- **The proposal, in short.** Add five noun codes:
  - `set-phrase`, which the joins drop;
  - `bookish`, `colloquial` and `expressive`, which the joins keep with a chip and an ⓘ, as #40 does for `dual`;
  - `archaic`, which the joins drop.

  The same proposal reuses `less-commonly-used` for the frequency labels, which the joins keep with a chip. The joins
  drop `meaning` variants too. Personal pronouns shows the first variant without one of these remarks. `bookish` and
  `colloquial` are the two codes #39 needs. Whether the 80 corpus-only variants get `less-commonly-used` is the one big
  question left (question 5).

## How it was checked

- **The sweep.** Every one of the 1312 nouns of `data/cs/prirucka/noun-declension.json`. For each cell with more than
  one variant (783 cells in 397 nouns), I read:
  - the entry's lines in `source-material/cs/prirucka/noun-declension.json`: *poznámky k heslu* in 137 entries,
    *lze i*, *jiné je*, *význam* and *frazeologie*;
  - the cell's footnotes and the articles they lead to;
  - the SSČ and SSJČ blocks in `noun-declension.dictionaries.json`, both the grammar head and the grammar inside a
    sense.

  A variant is in the inventory when one of them restricts it. A suffix check then listed every variant whose ending
  neither dictionary names, and each flag was read by hand. The third dictionary block, `scs`, has no title kept by
  the scraper and sometimes differs from `ssc` (its `turista` lacks "hovor. -i"). Nothing here rests on it.
- **Quotes.** Entry notes are quoted as "note", articles by their global id ("art. 226"), and dictionary heads as the
  side file holds them.
- **SYN2020.** The queries were sent through KonText's JSON endpoints: one request at a time, at least 6 s apart,
  with a generic User-Agent. That made 25 requests, none refused. Every form was matched by `lc`, never by lemma.
  A cell's count is the form's tokens whose tag has that cell's case and number and the noun's gender, with masculine
  animate and inanimate taken together. It is written "variant / rest of the cell": `rodičové` 54 / 11,654 means 54
  tokens of `rodičové` against 11,654 of the cell's other variants.

  Tags fail on syncretic forms (a `-u` can be a genitive, dative or locative), so the `-u` and `-ě` forms of the
  genitive and locative were counted a second time. That count takes only the form right after a preposition that
  governs that case alone: `z`, `do`, `od`, `u`, `bez`, `kolem`, `podle` or `vedle` for the genitive, `v`, `na`, `o`
  or `při` for the locative. These are hits in the glossary's sense. Where the two counts differ, the hits are the
  better guide: `koutu` is tagged genitive 261 times, but has 6 hits after a genitive preposition, against 562 for
  `kouta`.
- **Not countable.** A few forms are homographs or are tagged wrongly:
  - `dám` is lemmatised as `dát`;
  - `čtvrtě` is tagged as the numeral `čtvrt`;
  - `Valachové` is mostly the surname `Valachová`;
  - `husí` is the adjective;
  - `ústavě` is mostly `ústava`;
  - `staletí` is a lemma of its own;
  - `letech` is mostly `rok`'s plural.

  The tagger's position-15 variant mark is weak evidence. It calls `Řekové` a variant and `Řeci` the base form, the
  opposite of SSJČ, and it is not used here.
- **What each quiz does** was read from the joined datasets in `data/cs/language-trainer/`, `scripts/joins/sentence.ts`
  and the README's *Page behaviour in short*. Only the code was read: no page was opened, and nothing was run but
  read-only scripts.

## The inventory

Each table ends with these columns:

- *Listed*: whether the noun is on `lists/cs/sentence-nouns.json`.
- *First in*: the cells where the variant comes first.
- *Remark today*: the variant's remark in the noun dataset.

Cells are counted outside the vocative; the corpus barely has vocatives.

### Tied to a set phrase or one preposition (8 variants)

| Noun | Cell | Variant | Restriction | Source | SYN2020 | Listed | First in | Remark today |
|---|---|---|---|---|---|---|---|---|
| `rok` | `gen-sg` | `roka` | only in `do roka` | SSČ, SSJČ "rok, -u (ale do roka)" | 876 / 68,574; 860 of the 876 right after `do` | no | `gen-sg` | none |
| `sen` | `gen-sg` | `sna` | only after `ze` | SSČ, SSJČ "sen, snu (ale ze sna)"; note "podoba sna se používá ve spojení s předložkou ze" | 195 / 1,070; 168 after `ze` | no | `gen-sg` | none |
| `sen` | `loc-pl` | `snách` | only after `ve` | SSČ, SSJČ "(6. mn. snech, ale ve snách)"; note "podoba snách se používá ve spojení s předložkou ve" | 85 / 585; 81 after `ve` | no | `loc-pl` | none |
| `míra` | `ins-sg`, `dat-pl`, `loc-pl` | `měrou`, `měrám`, `měrách` | set phrases, and the old measure "měřice" | SSJČ "ve význ. ‚měřice' a v někt. ust. spoj. 7. j. měrou, mn. 3. měrám atd."; SSČ "(… řidč. 7. j. měrou …)"; art. 250 "Řada zkrácených nebo změněných tvarů se udržuje v ustálených spojeních: … značnou měrou" | `měrou` 858 / 1,044, nearly all after an adjective (`stejnou` 177, `velkou` 122, `významnou` 83); `měrám` 0 / 10; `měrách` 0 / 19 | no | all three | none |
| `jaro` | `loc-sg` | `jaře` | `na jaře`; otherwise `jaru` | SSJČ "jaro, -a s. (6. j. -u, ale na jaře)"; art. 260 "na jaře / o jaru" | 4,989 / 169; 4,979 of 4,990 after `na`, none after `o` (`o jaru` 9) | yes | | none |
| `léto` | `loc-sg` | `létu` | after `po`; otherwise `létě` | SSJČ "léto, -a s. (6. j. -ě, ale též po létu …)"; art. 260 "v létě / po létu" | 25 / 6,898; 5 hits after a locative preposition (`o` 3, `na` 1, `v` 1), `po` 2 | yes | | none |

Article 260 gives `na jaře / o jaru` and `v létě / po létu` as pairs, of which "často však bývá jedna z koncovek
frekventovanější". SSJČ is stricter. In the sentence quizzes the locative comes after `o`, `na` or `v`. `Mluvím o jaře`
is what SSJČ rules out, and the corpus has no `o jaře`.

### Tied to one sense (13 variants)

| Noun | Cell | Variant | Restriction | Source | SYN2020 | Listed | First in | Remark today |
|---|---|---|---|---|---|---|---|---|
| `výklad` | `loc-sg` | `výkladě` | the shop window only | SSJČ has two entries: the shop window "6. j. -ě, -u", the explanation "6. j. -u"; art. 223 "ve výkladě × při výkladu"; the příručka's example "Při výkladu dávejte pozor. Ve výkladě je módní zboží." | 1 / 447; 1 hit against 192 for `výkladu` | no | `loc-sg` | none |
| `vepř` | `dat-sg`, `loc-sg` | `vepřovi` | a personified pig only | note "3. a 6. j. č. vepřovi jen při personifikaci" | 3 tokens in all | no | | none |
| `dáma` | `gen-pl` | `dám` | not for a woman | note "Pokud jde o ženu, užívá se ve 2. p. mn. č. pouze tvar dam" | not countable | yes (`person`) | | `meaning` |
| `bratr` | 7 plural cells | `bratří`, `bratřím`, `bratřích`, `bratřími` | collective, set phrases | SSJČ "kniž. a zast."; the noun's explanation | `nom-pl` 14 / 2,041 | yes | | `meaning` |
| `manžel` | `nom-pl`, `voc-pl` | `manželové` | husbands, not couples | art. 220 "manželé (‚manželské páry') nebo manželé, manželové (‚ženatí muži')" | 3 / 2,156 | yes | | `meaning` |

`bobr` and `králík` have a second sense (the fur, the meat) with "j. 3., 6. jen -u" in SSČ. The `-u` they keep is
right for the animal too, so nothing is restricted. `hříbek`'s darning tool takes no animate form. Its animate forms
are under style, below.

### With a style label (64 variants)

| Noun | Cell | Variant | Label | Source | SYN2020 | Listed | First in | Remark today |
|---|---|---|---|---|---|---|---|---|
| `rodič` | `nom-pl`, `voc-pl` | `rodičové` | kniž. (SSJČ), řidč. (SSČ) | SSJČ sense 1 "rodiče, kniž. rodičové"; SSČ "rodiče (řidč. rodičové)" | 54 / 11,654 | yes | | none |
| `soudce` | `nom-pl`, `voc-pl` | `soudcové` | bookish | art. 226 on `-ce` nouns: "je tato podoba pociťována spíše jako knižní" | 31 / 656 | yes | | none |
| `tvůrce` | `nom-pl`, `voc-pl` | `tvůrcové` | bookish | art. 226, as `soudce` | 5 / 1,332 | yes | | none |
| `Čech` | `nom-pl`, `voc-pl` | `Čechové` | bookish | art. 226 "Čech → Češi/Čechové (varianta Čechové je pociťována jako knižní)" | 53 / 4,427 | yes | **both** | none |
| `host` | `gen-pl` | `hostí` | kniž. | SSČ, SSJČ "2. -ů, kniž. -í" | 253 / 2,065 | yes | | none |
| `břemeno` | `nom-sg`, `acc-sg`, `voc-sg` | `břímě` | kniž. | SSČ, SSJČ "břemeno, kniž. břímě"; note "tvar břímě je knižní" | `nom-sg` 81 / 165; `acc-sg` 157 / 237 | yes | | none |
| `rameno` | `nom-sg`, `acc-sg`, `voc-sg` | `rámě` | kniž., and mostly in one phrase | SSČ "(v 1., 4. j. řidč. kniž.) rámě", sense 2 "(nabídnout někomu) rámě"; SSJČ "kniž. a zast. rámě"; note "tvar rámě je knižní" | `nom-sg` 12 / 345; `acc-sg` 145 / 4,198 | yes | | none |
| `turista` | `nom-pl`, `voc-pl` | `turisti` | hovor. | SSČ "(1. mn. -é, hovor. -i)"; art. 226 "Podoba s ‑i – pokud se vyskytuje – se hodnotí jako hovorová" | 99 / 1,369 | yes | | none |
| `Američan` | `nom-pl` | `Američani` | hovor. | art. 226 on `-an`, `-tel`, `-ita`, `-ista`, `-asta`, as `turista`, and "podoby svatebčani, Slovani se hodnotí jako hovorové"; SSJČ "-é" only | 270 / 1,674 | yes | | none |
| `Angličan` | `nom-pl`, `voc-pl` | `Angličani` | hovor. | as `Američan` | 61 / 371 | yes | | none |
| `občan` | `nom-pl`, `voc-pl` | `občani` | hovor. | as `Američan` | 7 / 2,153 | yes | | none |
| `soused` | `nom-pl`, `voc-pl` | `sousedi` | ob. | SSJČ "(1. mn. -é, ob. -i)"; SSČ "-é" only | 410 / 1,198 | yes | | none |
| `host` | `nom-pl`, `voc-pl` | `hosti` | ob. (SSJČ), hovor. (SSČ) | SSJČ "mn. 1. -é, ob. -i"; SSČ sense 1 "(hovor. 1. mn. i -i)" | 51 / 3,838 | yes | | none |
| `člověk` | `nom-pl`, `voc-pl` | `lidi` | hovor. | note "s hovorovou variantou lidi" | 6,747 / 50,327 | yes | | none |
| `taxík` | `gen-sg`, `acc-sg` | `taxíka` | hovor. (SSČ), expr. (SSJČ) | SSČ "taxík, -u, hovor. -a … j. 4. -k, hovor. -a"; SSJČ "j. 4. -k, expr. -a" | `gen-sg` 4 hits against 215 for `taxíku`; `acc-sg` 146 / 319 | yes | `gen-sg` | none |
| `Řek` | `nom-pl`, `voc-pl` | `Řeci` | zast. | SSJČ "(mn. 1. -kové, zast. -ci …)" | 2 / 553 | yes | **both** | none |
| `neteř` | all 14 cells | `neť`, `neti`, `netí`, `netím`, `netích`, `neťmi` | kniž.; zastaralé | SSJČ "neteř, -e, kniž. neť"; note "tvary od základu neť jsou zastaralé, zřídka užívané" | 2 tokens in all (`neť`, acc-sg); `neti`, `netí`, `netích`, `neťmi` none | yes | | none |
| `kout` | `gen-sg` | `koutu` | zast. | SSJČ "kout, -a, zast. -u"; SSČ "kout, -a" | 6 hits against 562 for `kouta` | yes | | none |
| `sklep` | `loc-pl` | `sklepích` | poněk. zast. | SSJČ "6. mn. -ech, poněk. zast. -ích"; SSČ "6. mn. -ech, -ích" unlabelled | 90 / 59 | yes | | none |
| `čich` | `loc-pl` | `čiších` | archaic | art. 228 on `sluch` and `čich`: "vedle tvarů na ‑ích …, které vnímáme jako archaické, lze přijmout i varianty na ‑ách" | none, and none for `čichách` | yes | `loc-pl` | none |
| `hřib` | `gen-sg`, `acc-sg` | `hřiba` | expr. (SSJČ) | SSJČ "expr. též 2., 4. j. -a"; SSČ "(než./živ., j. 2., 4. i -a)" unlabelled | `gen-sg` 13 hits against 19 for `hřibu`; `acc-sg` 15 / 35 | yes | `gen-sg` | none |
| `hříbek` | `gen-sg`, `acc-sg`, `nom-pl`, `voc-pl`, `loc-pl` | `hříbka`, `hříbci`, `hříbcích` | not quite neutral | note "Životné podoby názvů hub nemusejí být vždy vnímány jako zcela neutrální, ve formálnějších projevech proto doporučujeme používat spíše tvary neživotné. Pro náčiní na látání se životné tvary neužívají." | 7 / 39 over four cells; `hříbci` and `hříbcích` none | yes | `loc-pl` | none |
| `bídník` | `voc-sg` | `bídníče` | expr. | SSČ "(5. j. -ku, expr. -če)"; art. 225 "při užití expresivním: … bídníče (vedle neutrálního … bídníku)" | 2 tokens | yes | `voc-sg` | none |
| `století` | the 7 plural cells | `staletí` and its cases | expr. | SSJČ "(mn. expr. též staletí)" | not countable | yes | | none |

The labels map onto four groups, used in *Remarks needed*:

- **bookish**: `rodičové`, `soudcové`, `tvůrcové`, `Čechové`, `hostí`, `břímě`, `rámě`. That makes 15 variants.
- **colloquial**: `turisti`, the `-ani` plurals, `sousedi`, `hosti`, `lidi`, `taxíka`. That makes 15. SSJČ's "ob." is
  *obecná čeština*, which sits lower than SSČ's "hovor.". But the příručka's table accepts both kinds, and article 226
  calls the same `-i` "hovorová". Putting them together is judgment.
- **archaic**: `Řeci`, the `neť` forms, `koutu`, `sklepích`, `čiších`. That makes 19.
- **expressive**: `hřiba`, the animate `hříbek` forms, `bídníče`, `staletí`. That makes 15. `hříbek` is here because the
  příručka calls its animate forms not quite neutral and SSJČ calls `hřib`'s "expr."; that is judgment.

`rodičové` (SSČ řidč., SSJČ kniž.), `taxíka` (SSČ hovor., SSJČ expr.) and `rámě` (also a phrase) each have two labels,
and are put by the newer SSČ, or by the label both share. That is judgment too.

### With a frequency label or a note on rarity (33 variants)

| Noun | Cell | Variant | Label | Source | SYN2020 | Listed | First in | Remark today |
|---|---|---|---|---|---|---|---|---|
| `hlas` | `loc-sg` | `hlasu` | řidč. | SSJČ "6. j. -e, řidč. -u" | 41 hits against 782 for `hlase` | yes | | none |
| `obchod` | `loc-sg` | `obchodu` | řidč. | SSJČ "6. j. -ě, řidč. -u" | 186 hits against 1,748 | yes | | none |
| `dům` | `loc-sg` | `domu` | řidč. | SSJČ "6. j. -ě, řidč. -u" | 38 hits against 4,731 | yes | | none |
| `důl` | `loc-sg` | `dolu` | řidč. | SSJČ "6. j. -e, řidč. -u" | 8 hits against 201 | yes | | none |
| `sešit` | `loc-sg` | `sešitu` | řidč. | SSJČ "6. j. -ě, řidč. -u" | 16 hits against 30 | yes | | none |
| `projekt` | `loc-sg` | `projektě` | řidč. | SSJČ "6. j. -u, řidč. -ě" | 0 hits against 1,220 | yes | `loc-sg` | none |
| `subjekt` | `loc-sg` | `subjektě` | řidč. | SSJČ "6. j. -u, řidč. -ě" | 0 / 38 | yes | `loc-sg` | none |
| `úkol` | `loc-sg` | `úkole` | řidč. | SSJČ "6. j. -u, řidč. -e" | 1 / 197 | yes | `loc-sg` | none |
| `výraz` | `loc-sg` | `výraze` | řidč. | SSJČ "6. j. -u, řidč. -e" | 4 / 287 | yes | `loc-sg` | none |
| `rubl` | `gen-sg` | `ruble` | řidč. (SSJČ) | SSJČ "rubl, -u, řidč. -e"; SSČ "rubl, -u, -e" | 2 / 102 | yes | `gen-sg` | none |
| `švagr` | `nom-pl`, `voc-pl` | `švagrové` | řidč. | SSJČ "1. mn. -ři, řidč. -rové" | 11 / 21 (6 of the 11 tagged feminine) | yes | | none |
| `nit` | `nom-pl`, `acc-pl`, `voc-pl` | `niti` | řidč. | SSJČ "(mn. 1., 4. -ě, řidč. -i …)"; SSČ no plural ending | `nom-pl` 0 / 70; `acc-pl` 1 / 64 | yes | | none |
| `příval` | `loc-sg` | `přívale` | zř. | SSJČ "6. j. -u, zř. -e" | 0 / 53, no token at all | yes | `loc-sg` | none |
| `trn` | `loc-sg` | `trně` | zř. | SSJČ "6. j. -u, zř. -ě Šír" | 0 / 9 | yes | `loc-sg` | none |
| `žito` | `loc-sg` | `žitu` | zř. | SSJČ "6. j. -ě, zř. -u" | 9 / 51 | yes | | none |
| `zeleň` | `gen-sg` | `zeleni` | zř. | SSJČ "zeleň, -ně, zř. -ni" | 1 hit against 106 | yes | | none |
| `ovce` | `gen-pl` | `ovec` | rare (note) | note "Tvar 2. p. mn. č. ovec se v dnešních textech užívá jen sporadicky." | 3 / 518 | yes | | none |
| `odjezd` | `loc-sg` | `odjezdě` | rare (note) | note "Varianta odjezdě je v 6. p. j. č. výrazně řidší." | 0 / 347, no token at all | yes | `loc-sg` | none |
| `vchod` | `loc-sg` | `vchodě` | rare (note) | note "Tvar 6. pádu vchodě je řidší." | 15 / 179 | yes | | none |
| `východisko` | `gen-pl`, `loc-pl` | `východisk`, `východiskách` | rare (note) | note "2. p. mn. č. východisk je řídký; 6. p. mn. č. východiskách je řídký" | `gen-pl` 0 / 139; `loc-pl` 1 / 26 | yes | | none |
| `lžíce` | `ins-sg`, `dat-pl`, `loc-pl`, `ins-pl` | `lžicí`, `lžicím`, `lžicích`, `lžicemi` | rare (note) | note "Tvary lžicí, lžicím, lžicích, lžicemi jsou výrazně méně frekventované než tvary s í." | `ins-sg` 15 / 477; the plural ones none | yes | | none |
| `genitiv` | `loc-sg` | `genitivě` | no longer used | note "V 6. pádě j. č. se dnes užívá jen podoba se zakončením -u."; SSJČ "6. j. -u, -ě" | none (`genitivu` 3 hits) | yes | `loc-sg` | none |
| `nominativ`, `vokativ`, `plurál`, `vokál` | `loc-sg` | `nominativě`, `vokativě`, `plurále`, `vokále` | no longer used (art. 223, applied alike) | art. 223 "SSJČ sice u řady slov v 6. p. obě koncovky uvádí, ale u mnoha z nich se dnes podoba s ‑ě(e) neužívá (např. … o infinitivu)", and "U abstrakt a u nově utvořených a přejatých … jednoznačně převládá koncovka ‑u"; SSJČ "6. j. -u, -ě" or "-u, -e" | none of the four (`nominativu` 29 hits, `vokativu` 11, `plurálu` 15, `vokálu` 1) | yes | `loc-sg` (all four) | none |

Applying `genitiv`'s note to its four siblings is judgment. Article 223 names `infinitiv`, and the corpus has no token
of any of the five `-ě`/`-e` forms. The příručka's own tables are not even consistent across these words. `dativ`,
`akuzativ`, `instrumentál`, `infinitiv`, `konsonant` and `singulár` have `-u` alone, though SSJČ gives most of them
"-u, -ě" too. `lokál` keeps both, rightly: `v lokále` (the pub) has 59 hits against 20 for `lokálu`. `pád` keeps both
too, but its first variant, `pádě`, has 1 hit against 431 for `pádu`. It has 19 tokens tagged locative, just over the
corpus threshold below, so it is not among the 80.

Notes that only say one form is more frequent do not restrict the other, and are left out. They are on `chléb`,
`chrám`, `jméno`, `příval`, `pytel`, `řád`, `stůl`, `žákyně`, `žito` and `časopis`.

### Only in the příručka's table (15 variants)

SSČ and SSJČ list the case and give another form. The příručka is one of the three dictionaries, so none of these is
wrong by the standard. But for three of them the příručka's own article says otherwise.

| Noun | Cell | Variant | What the others say | SYN2020 | Listed | First in | Remark today |
|---|---|---|---|---|---|---|---|
| `otec` | `nom-pl`, `voc-pl` | `otci` | SSČ, SSJČ "1. mn. -ové" | 10 / 524 (the tagger reads many `otci` as singular) | yes | | none |
| `Fin` | `nom-pl`, `voc-pl` | `Fini` | SSJČ "(1. mn. -ové)"; art. 226 "Jednoslabičná jména mají z rytmických důvodů koncovku ‑ové" | 0 / 167; 5 tokens in any reading | yes | **both** | none |
| `pták` | `voc-pl` | `ptákové` | its own `nom-pl` has only `ptáci`; neither dictionary gives `-ové` | no token at all | yes | | none |
| `oblast` | `dat-pl`, `loc-pl` | `oblastím`, `oblastích` | SSČ "(mn. 3. -em, 6. -ech, 7. -mi)" | no token at all, against 228 and 4,515 | yes | | none |
| `kout` | `loc-sg` | `koutu` | SSJČ "(6. j. -ě)" | 14 hits against 611 for `koutě` | yes | | none |
| `chuť` | `gen-sg` | `chutě` | SSČ, SSJČ "chuť, -ti" | 6 hits against 854 for `chuti` | yes | `gen-sg` | none |
| `chuť` | `nom-pl`, `acc-pl`, `voc-pl` | `chutě` | SSJČ "(mn. 1., 4. -ti …)", only in sense 4 "(1. mn. ob. též -tě) chtění"; SSČ gives no plural ending | `nom-pl` 197 / 5; `acc-pl` 303 / 15 | yes | **all three** | none |
| `vítr`, `protivítr` | `voc-sg` | `větre`, `protivětre` | SSČ, SSJČ "5. j. větře" | no token at all, and 6 for `větře` | yes | `voc-sg` | none |
| `tráva` | `ins-sg` | `travou` | SSJČ "7. j. trávou"; the note accepts it: "Přestože kodifikace uvádí v 7. p. j. č. pouze dlouhý tvar trávou, ve spisovném úzu se vyskytuje i krátký tvar travou. I tuto podobu považujeme za přijatelnou." | 105 / 534 | yes | | none |

`chuť`'s plural goes against the dictionaries in use: the corpus prefers `chutě` (tastes) by far. So it is no case for
a remark: it is first, and it is the usual form (judgment). The inanimate `-re`/`-ře` vocatives (`bagr`, `cukr`,
`filtr`, `kanystr`, `kufr`, `kutr`, `litr`, `lustr`, `semestr`, `svetr`, `vandr`) are given by no dictionary either.
But article 225 says of every inanimate vocative "tvary uváděné ve slovníkové části IJP jsou systémově náležité, ale v
praxi se většinou neuplatňují". So nothing is proposed for them, nor for `větre`.

### Barely used, with no label (80 variants)

These variants pass none of the dictionaries' restrictions, but SYN2020 has them under 1% of their cell, or under 10
tokens in any reading, against at least 50 tokens for the rest of the cell. The rule is applied to every multi-variant
cell alike. Left out:

- the forms that cannot be counted (`čtvrtě`, `Valachové`, `husí`, `ústavě`, `létech`);
- `kuchyně`'s `kuchyň`, decided on 2026-12-23;
- every variant that already has a remark.

All but `rok`'s `roku` are on nouns of the noun list. 26 come first in their cell; they are in bold.

| Group | What the příručka says of the group | Variants (variant / rest of the cell, or hits) |
|---|---|---|
| `loc-sg` `-ě`/`-e` of masculine inanimate loanwords and abstracts (14) | art. 223 "U abstrakt a u nově utvořených a přejatých neživotných podstatných jmen rodu mužského jednoznačně převládá koncovka ‑u" | **`víkendě`** 0 hits / 2,670, **`příjezdě`** 0 / 1,006, **`seriále`** 0 / 1,253, **`kurze`** 1 hit / 493, **`závěse`** 0 / 361, **`dortě`** 3 / 329, **`rozdíle`** 0 / 123, **`podíle`** 0 / 120, **`hrotě`** 2 / 127, **`průkaze`** 5 / 110, **`řádě`** 5 / 1,473, **`trámě`** 1 / 82, **`salátě`** 1 / 75, **`sametě`** 0 / 50 |
| `dat-sg`, `loc-sg` `-ovi` of soft animate nouns (33) | art. 224 "U měkkých typů („muž“, „soudce“) je u obecných jmen běžnější koncovka ‑i"; and of `člověk`: "Podstatná jména člověk a bůh mívají obvykle koncovku ‑u i tehdy, stojí‑li samostatně" | **`člověkovi`** 9 / 3,838 and 0 hits / 632, `hráčovi` 0 / 324 and 0 / 61, `soudcovi` 0 / 217, `lékařovi` 3 / 1,079 and 0 / 58, `mužovi` 19 / 2,642 and 0 hits / 235, `otcovi` 0 hits / 161, `chlapcovi` 0 hits / 61, `posluchačovi` 0 / 115, `příjemcovi` 0 / 96, `cizincovi` 0 / 84, `tvůrcovi` 0 / 69, `veterinářovi` 0 / 62, `ředitelovi` 8 / 533 and 0 / 69, `učitelovi` 1 / 295 and 1 / 66, `přítelovi` 1 / 710 and 1 / 114, `malířovi` 2 / 125 and 0 / 54, `hercovi` 5 / 156 and 0 / 57, `rodičovi` 1 / 111, `novinářovi` 3 / 127, `princovi` 4 / 107, `starcovi` 2 / 94, `zubařovi` 1 / 88, `bratrancovi` 1 / 69, `holičovi` 2 / 50 |
| `loc-sg` `-u` where `-ě`/`-e` is usual (12) | art. 260 for the neuters ("často však bývá jedna z koncovek frekventovanější"); art. 223 "Původem stará frekventovaná jména (často s významem místa)" for `byt`, `stůl` | `divadlu` 1 hit / 1,931, `městu` 10 / 6,561, `oknu` 3 / 1,055, `zrcadlu` 1 / 920, `letadlu` 0 / 595, `prádlu` 0 / 52, `sádlu` 0 / 80, **`patru`** 1 / 656, `bytu` 5 / 2,042, `stolu` 4 / 3,303, `ramenu` 4 / 684 (and **`rameně`** 4 / 684), `roku` (off the list) |
| `loc-pl` `-ách` or `-ích` (7) | art. 228 "Koncovka ‑ách se dnes považuje (vedle koncovky ‑ích) za rovnocennou variantu u slov expresivních … Běžná je u neživotných zdrobnělin" | **`hrnkách`** 2 / 51, **`videech`** 0 / 57, **`vrchách`** 0 / 62, `žebříčkách` 0 / 84, `lístkách` 1 / 55, `zdích` 7 / 820, `obětích` 5 / 184 |
| other cells (13) | nothing specific | **`týdni`** 0 / 146 and 0 hits / 1,178 (SSČ "j. 3., 6. -u, -i" unlabelled), **`dni`** (`den`, `nom-pl` 3 / 2,627, `acc-pl` 97 / 9,905), **`louk`** 1 / 375, `kamenu` 0 hits / 551, `sklepu` 0 hits / 986, `mistrové` 5 / 636, `ďábli` 3 / 80, `pozicí` 4 / 1,199, `obětím` 5 / 507, `odpovědmi` 0 / 113, `krávám` 3 / 72 |

The earlier note called some of these "rare but standard forms" that need no remark. That is still true by the
dictionaries. Whether the corpus alone earns them a remark is question 5.

### Checked, nothing to report

- **Nouns.** None of these needs anything. They are either codified doublets with no label, or an article calls both
  variants equal:
  - `diplomat`, `tatínek`, `strýc`, `Valach`, `pudl`, `ptakopysk`, `černoušek`, `pán`, `muž`, `ďábel`, `osel`, `hýl`,
    `mistr`, `kmotr` in `nom-pl`. Article 226: "Koncovky ‑i/‑ové jako stylově neutrální jsou typické pro domácí jména
    na ‑ek … a pro přejatá jména na ‑ik", and for animals only "převažuje koncovka ‑i".
  - `děkan`'s `děkanové`. SSČ and SSJČ give "1. mn. -i, -ové" unlabelled, and article 226 says only "zpravidla ‑i" of
    `-án` loans. Its "spíše jako knižní" is about the `-ce` nouns alone.
  - `kámen` (SSČ "kamene, -nu"), `kořen`, `trojúhelník`, `sýr`, `kráva` (SSČ "kra- i krá-"), `láhev`, `pozice`,
    `hrách`, `huť`, `past`, `pomoc`, `zeď`, `odpověď`, `louka`, `obyvatel`, `čtvrť`, `pouť`, `jeskyně`, `tisíc`,
    `husa`, `loď`, `oběť`.
  - the `-ovi`/`-u` and `-u`/`-ě` doublets as a type (articles 223, 224 and 260).
  - `manžel`'s other plural doublets, `noha`'s plain plural forms, `železo`, `kousek`, `vandr`, `přítel` and `tvor`, as
    in the earlier note.
  - `morous`'s forms of both patterns. Article 220 names it among the nouns where the `muž` forms "se prosadily", with
    no label.
- **Adjectives.** The owner's generator gives one ending per cell. The only pair is the possessive adjectives'
  `loc-sg` `-ě`/`-u` (`otcově`/`otcovu`, from IJP), and none of the 426 adjectives of `lists/cs/sentence-adjectives.json`
  is possessive. There are no dictionary entries for adjectives in the repo.
- **Demonstratives** (`pointing-pronouns.ts`). One form per cell: no variants.
- **Personal pronouns** (`base-pronouns.ts`, from the teacher's Handout 3). The variants already have remarks, from
  the handout: `less-commonly-used`, `unstressed-not-sentence-initial`, `ijp-animate-only`. The quiz shows them as
  chips. There is no dictionary entry to check them against.
- **Possessive pronouns** (`possessive-pronouns.ts`, from Handout 5). `mí`, `tví` and `sví` have `less-commonly-used`,
  from SSJČ as the file's comment quotes it ("moji, řidč. mí", "svoji, zř. sví"). The pairs `má`/`moje`, `mé`/`moje`
  and `mou`/`moji` are plain, and nothing in the repo restricts them.
- **Numerals.** Versions, not variants, from the owner's generator, with their own remarks and legend. No source
  material.
- **What the four sentence quizzes accept.** Their joined datasets hold the noun cells above, with `non-final`
  variants dropped and every remark dropped. They also hold the governing verbs, which carry one form per person:
  - each form is the verb dataset's first variant or the one the entry names: `je` for `být`, whose first variant is
    `jest`;
  - all 48 distinct governing verbs show a neutral form: `děkuji`, `piji`, `směji`, `hýbám`, `bydlí`, `myslí`,
    `rozumějí`;
  - the learner never types a verb, and the adjectives' and pronouns' forms come from the tables above.

  So the only restricted forms the sentence quizzes accept are the nouns'.

### Verbs, for #39

Listed only; #39 designs them. Since #39 was written, `chtít se` and `navštěvovat se` left the verb dataset, so the
count is 164 of 571 verbs, not 165 of 573. The groups overlap (`týkat se`, `lít`, `odepsat`).

| Group | Verbs | Variants | Source | Fits code |
|---|---|---|---|---|
| `-uji`/`-uju`, `-ují`/`-ujou` | 83 (78 in `-ovat`, and `kout`, `obeplout`, `plout`, `proslout`, `zout`) | 166 colloquial | art. 500 on `kupovat`: "neutrální ‑i a ‑í vedle hovorových ‑u a ‑ou" | `colloquial` |
| `krýt` pattern, `-ji`/`-ju`, `-jí`/`-jou` (`bít`, `hrát`, `mýt`, `pít`, `přát`, `smát se`, `žít` …) | 27 | 56 colloquial | art. 500 "U vzoru „krýt“ jsou koncovky ‑i a ‑í neutrální, koncovky ‑u a ‑ou považujeme za hovorové"; SSČ `hrát` "1. j. hraji, hovor. -u, 3. mn. hrají, hovor. -ou" | `colloquial` |
| `moct`, `pomoct` | 2 | 4 colloquial | SSČ "1. j. mohu, hovor. můžu … 3. mn. mohou, hovor. můžou" | `colloquial` |
| `mazat` pattern, `-i`/`-u`, `-í`/`-ou` (`psát`, `napsat`, `opsat`, `odepsat`, `podepsat se`, `přepsat`, `přepsat se`, `týkat se`) | 8 | 21 bookish | art. 500 "zastarávající, příp. poněkud knižní koncovky ‑i a ‑í"; SSČ `psát` "1. j. píšu, kniž. -ši, 3. mn. -šou, kniž. -ší" | `bookish` |
| `být` | 1 | `jest` | SSČ "3. je, kniž. jest"; SSJČ "(v urč. spoj. jako např. to jest, zkr. tj., jinak kniž.)" | `bookish` |
| `-í`/`-ejí` in `3pl` (`bydlí`/`bydlejí`, `musí`/`musejí`) | 37 | none restricted | art. 540 "Koncovky ‑ejí a ‑í jsou stylově rovnocenné" | none |
| two whole sets (`česat se`, `hýbat`, `koupat se`, `pohoupat`, `rozhoupat`, `skřípat`, `týkat se`) | 7 | unlabelled | SSJČ gives both sets unlabelled | none, unless #39 wants `less-commonly-used` |
| stem doublets (`lít`: `leji`/`liji`; `odepsat`, `podepsat se`: `odepíšu`/`odpíšu`) | 3 | `odpíšu` and the like | SSJČ "řidč." on `odp-`; nothing kept on `lít`'s pair | `less-commonly-used` for `odp-` |

So #39 can share `colloquial` (226 verb variants) and `bookish` (22) with the nouns, and `less-commonly-used` with
nouns, pronouns and numerals.

## What happens to them today

- **The noun quiz** accepts every variant. Only `meaning` shows a chip, *other meaning*, with an ⓘ that opens the
  noun's own explanation. Every other restricted variant is shown as plain, and next to its neutral partner it looks
  equally good: `lidé / lidi`, `neteř / neť`, `Řeci / Řekové`.
- **Adjectives with nouns, demonstratives with nouns and possessives with nouns** accept every variant of the cells they
  ask. Only adjectives with nouns asks the vocative: 29 of the 124 listed variants are vocative. A wrong field's answer
  line lists every variant joined by ` / `, with no chip. So `dám` is accepted for ladies (`Bojím se těch dám`), and
  `neť` and `Řeci` are offered as right answers with nothing to mark them.
- **Personal pronouns** never asks the learner for the noun, but writes the sentence with the noun in its cell's first
  variant, and reads the preposition rule off that variant. The order is not a preference: of the 590 cells whose
  variants carry no remark and number two or more, 518 list them in Czech alphabetical order (`týdni, týdnu`;
  `člověkovi, člověku`; `projektě, projektu`). 49 cells on the noun list put first a variant that is restricted or
  barely used:
  - 23 from the dictionaries' list: `Řeci`, `Čechové`, `Fini`, `chutě` (`gen-sg`), `taxíka`, `hřiba`, `ruble`,
    `čiších`, `hříbcích`, `projektě`, `subjektě`, `úkole`, `výraze`, `přívale`, `trně`, `odjezdě` and the five grammar
    terms. `chutě` in `nom-pl` and `acc-pl` is first too, but it is the usual form;
  - 26 from the corpus list: `týdni` twice, `člověkovi` twice, `víkendě`, `seriále`, `příjezdě` and the rest in bold
    above.

  So a sentence can read `O víkendě mluvím.` or `To jsou Řeci.`. This is not a remark question: it happens whatever
  the noun quiz shows.

## Separate treatment

These are the items a remark alone does not fix. Each needs a rule in the joins, a data decision or an issue of its
own.

1. **Forms that must never reach a sentence quiz.** A sentence gives no set phrase and no sense. These forms are wrong
   in almost every sentence the quizzes build:
   - `roka`, `sna`, `snách`, `měrou`, `měrám`, `měrách`, `jaře`, `létu`, which are correct only in their phrase;
   - `dám` (`dáma` is `person`), `vepřovi` (`vepř` is `animal`) and `výkladě` (`výklad`'s proposed categories,
     `work`, `idea`, `sound`, are the explanation's).

   A remark marks them, and the joins drop them as they drop `non-final` (proposal). Dropping needs no change to the
   contracts; keeping a remark does, as #40 shows for `dual`. `bratří` and `manželové` are not wrong in a sentence,
   only bookish or ambiguous, so whether the joins drop all `meaning` variants is question 3.
2. **Nouns kept off the noun list.** `rok`, `sen`, `míra`, `výklad` and `vepř` wait for #41. Once the joins drop their
   phrase and sense forms, no variant a dictionary restricts is left in them, and they can join:
   - `rok` as `time`, `míra` as `measure`, `výklad` as `work`, `idea`, `sound` and `vepř` as `animal`, as the earlier
     note proposed;
   - `sen` with no category, named by `zlý`, `krásný` and `dávný`.

   `výklad` is right only if its locative is `výkladu` alone, that is, if the joins drop `výkladě`.
3. **Data that looks wrong, which no remark makes right.** These are the owner's to check against the příručka, which
   only the owner fetches:
   - `Fini`. The příručka's own article 226 gives monosyllabic names `-ové`, SSJČ has "1. mn. -ové", and the corpus has
     no tagged plural `Fini`. It is first in `nom-pl`.
   - `pták`'s `voc-pl` `ptákové`. Its `nom-pl` has only `ptáci`, no dictionary gives `-ové`, and there is no token.
   - `oblast`'s `oblastím` and `oblastích`. SSČ gives "-em, -ech", and there is no token against 228 and 4,515.
   - `otec`'s `otci` and `kout`'s locative `koutu`: in the table only, rare in use.
   - `chuť`'s `gen-sg` `chutě`, first in its cell: in no dictionary, 6 hits against 854.
   - the five grammar terms' `loc-sg` `-ě`/`-e`, which `genitiv`'s own note says are no longer used, while the
     příručka's tables for six sibling terms already leave them out.

   The data cannot simply be edited. A forced scrape takes forms and their order from the page, and the carry-over
   keeps only remarks and explanations ("everything else (forms, their order, the gender) is the page's"; "There is no
   overrides file for now"). So a remark is the only per-variant mark that lasts, and the joins act on it. That is why
   these get a remark below, though a remark is not what they need.
4. **The first variant in personal pronouns.** Its order cannot be fixed in the data, for the same reason. The joins
   or the page have to pick another variant: proposal, the first variant that carries none of #41's codes. `dual` does
   not count, so `Hýbu nohama.` stays as #40 has it. That covers 21 of the 23 dictionary-restricted first variants once
   they have remarks; the other two are `chuť`'s plural `chutě`, which is the usual form. The 26 corpus ones get a
   remark only if question 5 says so.
5. **Forms whose fitness depends on the sentence.** Article 223 ties `loc-sg` `-ě` to place and `-u` to an object
   ("na hradě – o hradu", "ve výkladě × při výkladu"). The quizzes' locative verbs mix both (`bydlet v`, `mluvit o`).
   Both variants are accepted, so no learner is marked wrong. Only `jaře`, `létu` and `výkladě` are strict enough to
   matter, and they are in item 1. Proposal: nothing more, out of scope.
6. **Cells, not variants.** Some entries' notes restrict a whole number, which no variant remark can say:
   - `volno` (on the list, `time`): "v mn. č. se neužívá", yet it has seven plural cells;
   - `prach` (`substance`): "Mn. č. prachy má expresivní obecně český význam ‚peníze'";
   - `pravice`: "ve významu ‚politická orientace' se množné číslo neužívá";
   - `právo`: "v množném čísle má význam ‚právnické studium'";
   - `železo`: the plural only for "železná pouta" and "železná past na zvěř";
   - `hmota`: "v abstraktním významu jen č. j.";
   - `hazard`, `praxe`, `vaření`, `čest` ("obvykle" or "zpravidla v j. č.").

   A sentence quiz can ask `Bojím se volen`. Proposal: a new issue, outside #41.

## Remarks needed

### The codes

| Code | Label (en / cs) | Covers | Explanation | Joins | Shared with |
|---|---|---|---|---|---|
| `set-phrase` (new) | *set phrase* / *ustálené spojení* | 8: `roka`, `sna`, `snách`, `měrou`, `měrám`, `měrách`, `jaře`, `létu` | none shared; the noun's own, required, which names the phrase (like `meaning`) | drop | none |
| `meaning` (exists) | *other meaning* / *jiný význam* | 10 today, plus 3: `výkladě`, `vepřovi` twice | the noun's own (exists for `bratr`, `dáma`, `manžel`; to write for `výklad`, `vepř`) | drop (proposal; question 3) | none |
| `bookish` (new) | *bookish* / *knižní* | 15 nouns' variants | shared | keep, chip and ⓘ | #39: `píši`, `píší`, `jest` (22) |
| `colloquial` (new) | *colloquial* / *hovorové* | 15 | shared | keep, chip and ⓘ | #39: `-uju`, `-ujou`, `-ju`, `-jou`, `můžu`, `můžou` (226) |
| `expressive` (new) | *expressive* / *expresivní* | 15 | shared | keep, chip and ⓘ | none |
| `archaic` (new) | *archaic* / *zastaralé* | 24: the 19 of the table, and the five grammar terms' `-ě`/`-e` | shared | drop (proposal; question 4) | none |
| `less-commonly-used` (the pronouns' and numerals' code, new to nouns) | *less common* / *méně časté*, as there | 28 frequency-labelled, and 9 table-only (`otci` ×2, `Fini` ×2, `ptákové`, `oblastím`, `oblastích`, `koutu`, `chutě` in `gen-sg`); 80 more if question 5 says so | shared | keep, chip and ⓘ | personal pronouns, possessives, numerals; #39 for `odpíšu` |
| none | | 6: `větre`, `protivětre`, `travou`, `chutě` in `nom-pl`, `acc-pl`, `voc-pl` | | as today | |

All 133 are covered: 8 + 13 + 15 + 15 + 15 + 24 + 37 + 6.

Why these, and the alternatives:

- **`set-phrase`, not `meaning`.** `meaning` says "other meaning", which `do roka` and `na jaře` are not. An alternative
  is to stretch `meaning` to "this form is special, the note says how", with its label changed to *special use*. That
  would be one code fewer, but it would move the label of 10 existing remarks.

  Making `set-phrase` a code with no shared explanation means the contract forces the noun's own explanation. That is
  how `meaning` works (`WITHOUT_SHARED_EXPLANATION`), and every phrase gets named. The alternative, a shared sentence
  plus an optional own one, can leave a phrase unnamed.
- **Four style codes, not one.** One `stylistic` code would need an own explanation on all 23 nouns to say which style.
  `less-commonly-used` for everything is wrong for `lidi` (6,747 tokens) and `sousedi` (410), which are common, only
  informal. Four codes cover the dictionaries' labels without a note per noun, and two of them are exactly what #39's
  verbs need. A smaller alternative is two codes: `bookish` for kniž., zast. and archaic, and `colloquial` for hovor.,
  ob. and expr. It merges *archaic* with *bookish*, which the dictionaries keep apart, and *expressive* with
  *colloquial*.
- **`less-commonly-used`, shared by name.** The code string and its labels already mean "correct, but used less often"
  in three quizzes (the numerals' legend: "correct, but used less often than the other forms"). The noun quiz needs its
  own label and a shared explanation in `texts.en.ts`/`texts.cs.ts`, since every noun chip has an ⓘ. Codes stay per
  quiz in the code (`NOUN_REMARK_CODES`, `PRONOUN_REMARKS`). Only the string and the words are shared. A code shared in
  the code itself, across quizzes, would be a refactor with no gain here.
- **Drop or keep in the joins.** The rule proposed is: drop what is wrong in the sentences the quizzes build
  (`set-phrase`, `meaning`, `archaic`), and keep what is right but marked (`bookish`, `colloquial`, `expressive`,
  `less-commonly-used`), with #40's chip and ⓘ. A kept code needs only a shared explanation, so no noun's own
  explanation has to enter the sentence datasets. #40's "A noun's `explanation` stays out of the sentence datasets"
  stays true. The alternative, keeping `meaning` with a chip (question 3), is the one case that would bring
  explanations in.
- **Personal pronouns** shows the first variant with none of these codes; it shows no chip for the noun. The
  alternative is to drop those variants from its dataset, which comes to the same, since the noun is never typed there.

### Shared explanations to write

These are drafts. The Czech is the owner's to judge.

- `bookish`
  - en: `A bookish form: correct, but it belongs to formal or literary writing. In everyday Czech the other variant is used.`
  - cs: `Knižní tvar: je správný, ale patří spíše do odborných nebo uměleckých textů. V běžné češtině se užívá druhý tvar.`
- `colloquial`
  - en: `A colloquial form: usual in speech and informal writing, and the dictionaries accept it, but formal writing uses the other variant.`
  - cs: `Hovorový tvar: běžný v mluvené řeči a v neformálních textech a slovníky ho uznávají, ve formálních textech se však užívá druhý tvar.`
- `expressive`
  - en: `An expressive form: it carries a feeling (fondness, scorn, playfulness) and is not neutral. Neutral Czech uses the other variant.`
  - cs: `Expresivní tvar: vyjadřuje citový postoj (zálibu, pohrdání, žert) a není neutrální. V neutrálních textech se užívá druhý tvar.`
- `archaic`
  - en: `An old form. The dictionaries still list it, but it is hardly used today: use the other variant.`
  - cs: `Zastaralý tvar. Slovníky ho ještě uvádějí, dnes se ale téměř neužívá: užívá se druhý tvar.`
- `less-commonly-used`
  - en: `Correct, but used less often than the other variant of this form.`
  - cs: `Správný tvar, ale užívá se méně často než druhý tvar.`

### Explanations of nouns to write

These are drafts too, quoting the sources above. `set-phrase` and `meaning` need them, because neither has a shared
explanation.

- `rok`
  - en: `<em>Roka</em> is used only in <em>do roka</em> (within a year). Otherwise the genitive is <em>roku</em>.`
  - cs: `Tvar <em>roka</em> se užívá jen ve spojení <em>do roka</em>. Jinak má 2. pád tvar <em>roku</em>.`
- `sen`
  - en: `<em>Sna</em> is used only after <em>ze</em> (<em>probudit se ze sna</em>), and <em>snách</em> only after <em>ve</em> (<em>ve snách</em>). Otherwise the forms are <em>snu</em> and <em>snech</em>.`
  - cs: `Tvar <em>sna</em> se užívá jen po předložce <em>ze</em> (<em>probudit se ze sna</em>) a tvar <em>snách</em> jen po předložce <em>ve</em> (<em>ve snách</em>). Jinak se užívají tvary <em>snu</em> a <em>snech</em>.`
- `míra`
  - en: `<em>Měrou</em>, <em>měrám</em> and <em>měrách</em> are older forms. They live on in set phrases (<em>velkou měrou</em>, <em>značnou měrou</em>) and in the old sense of a grain measure. Otherwise the forms are <em>mírou</em>, <em>mírám</em> and <em>mírách</em>.`
  - cs: `Tvary <em>měrou</em>, <em>měrám</em> a <em>měrách</em> jsou starší. Žijí v ustálených spojeních (<em>velkou měrou</em>, <em>značnou měrou</em>) a ve starém významu ‚měřice'. Jinak se užívají tvary <em>mírou</em>, <em>mírám</em> a <em>mírách</em>.`
- `jaro`
  - en: `<em>Jaře</em> is used in <em>na jaře</em> (in spring). Otherwise the locative is <em>jaru</em> (<em>o jaru</em>).`
  - cs: `Tvar <em>jaře</em> se užívá ve spojení <em>na jaře</em>. Jinak má 6. pád tvar <em>jaru</em> (<em>o jaru</em>).`
- `léto`
  - en: `<em>Létu</em> is used after <em>po</em> (<em>po létu</em>). Otherwise the locative is <em>létě</em> (<em>v létě</em>, <em>o létě</em>).`
  - cs: `Tvar <em>létu</em> se užívá po předložce <em>po</em> (<em>po létu</em>). Jinak má 6. pád tvar <em>létě</em> (<em>v létě</em>, <em>o létě</em>).`
- `výklad`
  - en: `<em>Výkladě</em> is for a shop window (<em>ve výkladě</em>). For an explanation the locative is only <em>výkladu</em> (<em>při výkladu</em>).`
  - cs: `Tvar <em>výkladě</em> se užívá jen ve významu ‚výloha' (<em>ve výkladě</em>). Ve významu ‚vysvětlení' má 6. pád jen tvar <em>výkladu</em> (<em>při výkladu</em>).`
- `vepř`
  - en: `<em>Vepřovi</em> is used only when the pig is personified, as in a fable. Otherwise the form is <em>vepři</em>.`
  - cs: `Tvar <em>vepřovi</em> se užívá jen tehdy, když je vepř zosobněn (např. v bajce). Jinak se užívá tvar <em>vepři</em>.`

## Questions for the owner

1. **The code for phrase-tied forms.** Is it a new `set-phrase`, with no shared explanation and a required own one,
   or `meaning` stretched to cover it? *Proposal:* `set-phrase`.
2. **Style codes.** Are they four codes (`bookish`, `colloquial`, `expressive`, `archaic`), two, or one with own
   explanations? And are SSJČ's "ob." (`sousedi`, `hosti`) and SSČ's "hovor." both `colloquial`? *Proposal:* four,
   and yes. `colloquial` and `bookish` then serve #39 as they are.
3. **`meaning` in the sentence quizzes.** Do the joins drop every `meaning` variant, or keep them with a chip and an ⓘ
   that opens the noun's own explanation, which would then enter the sentence datasets? `dám` and `vepřovi` are wrong
   for the nouns' listed senses, while `manželové` (husbands) and `bratří` (bookish) are not. *Proposal:* drop them
   all. It is one rule, a refused `manželové` costs little, and no explanation has to enter the sentence datasets.
4. **`archaic` in the sentence quizzes.** Do the joins drop it, or keep it with a chip? `Řeci` has 2 tokens against
   553, the `neť` forms 2 in all, `čiších` none, the grammar terms' `-ě` none. *Proposal:* drop. The noun quiz still
   shows them with the chip.
5. **The 80 barely used variants with no label.** Are they left plain, or do they get `less-commonly-used` by the
   threshold of this note (under 1%, or under 10 tokens, against at least 50), applied to every cell alike? If they
   get it, the threshold goes in the README so that a later scrape can be checked the same way. *Proposal:* give
   them the remark. It says what the corpus shows without calling them wrong, it stops personal pronouns showing
   `O víkendě` and `O člověkovi`, and remarks are the only per-variant mark a forced scrape keeps. Alternative: give it
   only to the 26 first variants. That fixes the sentences, but breaks the corpus-symmetry rule.
6. **The table-only forms.** `Fini` and `ptákové` look like errors in the příručka's table. `otci`, `oblastím`,
   `oblastích`, locative `koutu` and `gen-sg` `chutě` are only rare. Is it `less-commonly-used` on all nine for now,
   until the owner checks the příručka? Or are the joins to drop `Fini` and `ptákové` (a code such as
   `unconfirmed`)? *Proposal:* `less-commonly-used` on all nine, and a note on the issue to check `Fini` and
   `ptákové` against the live entry (`ready-for-human`).
7. **Personal pronouns' sentence.** Does it show the first variant with none of #41's codes, or does its join drop
   those variants? *Proposal:* the first variant without a code. `dual` does not count, so #40's `Hýbu nohama.`
   stands.
8. **The held nouns.** Do `rok`, `sen`, `míra`, `výklad` and `vepř` join the noun list in #41's second commit, with
   the earlier note's categories? *Proposal:* yes, once the joins drop their `set-phrase` and `meaning` forms.
9. **Cells, not variants** (`volno`'s plural and the others). Is this a new issue? *Proposal:* yes, outside #41.
10. **Order of work.** Is #41 done after #40, whose chips, ⓘ and contract changes it extends? *Proposal:* yes. #41's
    agent starts from `main` with #40 merged.

## Sources

All checks were made on 2026-12-24. Nothing outside the repo and its issues was read except SYN2020. No dictionary
site and no příručka page was fetched.

**Repo**

- `data/cs/prirucka/noun-declension.json`: 1312 items, 783 cells with more than one variant in 397 nouns, 178
  `non-final`, 10 `meaning` and 9 `dual` remarks, explanations on `bratr`, `dáma` and `manžel`. Also
  `data/cs/prirucka/verb-present-tense.json`: 571 items, 164 with such a cell.
- `source-material/cs/prirucka/noun-declension.json`, with its lines, cell footnotes and the 99 articles, and
  `noun-declension.dictionaries.json`, with the `ssc` and `ssjc` blocks. The verb side files are the same shape. The
  articles quoted: 202, 220, 223, 224, 225, 226, 228, 250 and 260 for nouns; 500 and 540 for verbs.
- `lists/cs/sentence-nouns.json` (1302 nouns) and `lists/cs/sentence-adjectives.json` (426 adjectives).
- `data/cs/language-trainer/*.json`, the four joined datasets: 1302 nouns each, and 55 governing verb items with 48
  distinct verbs.
- `scripts/joins/sentence.ts`: `non-final` dropped, every remark dropped, the `dual` refusal.
  `src/quizzes/adjective-noun-declension/sentence-items.ts`: the shared noun contract, which refuses any remark.
  `src/quizzes/adjective-noun-declension/governing-verbs.cs.ts`: the locative verbs `mluvit o`, `vědět o`, `slyšet o`,
  `číst o`, `pracovat na`, `trvat na`, `bydlet v`, `pracovat v`.
- `src/quizzes/noun-declension/remarks.ts`: `NOUN_REMARK_CODES`, `WITHOUT_SHARED_EXPLANATION`. Also its `texts.en.ts`
  and `texts.cs.ts`.
- `src/quizzes/personal-pronoun-declension/tables.ts` and `base-pronouns.ts`,
  `src/quizzes/possessive-noun-declension/tables.ts` and `possessive-pronouns.ts`,
  `src/quizzes/demonstrative-noun-declension/pointing-pronouns.ts`,
  `src/quizzes/adjective-noun-declension/declension-of-adjectives_with_nouns.ts`, and `src/quizzes/numerals/cs.ts`,
  `versions.ts` and `texts.en.ts`.
- `README.md`: *Data*, *The prirucka adapter* (the carry-over: "everything else (forms, their order, the gender) is
  the page's"; "There is no overrides file for now") and *Page behaviour in short*. `GLOSSARY.md`, read and not
  changed.
- Issues #4, #39, #40 and #41, read and not changed. `docs/research/new-nouns-categories-and-remarks.md`.

**Český národní korpus, SYN2020**, through KonText (`https://www.korpus.cz/kontext/`), 2026-12-24. 25 requests, one at
a time, at least 6 s apart, with a generic User-Agent; none was refused.

`(N forms)` stands for lists built from the noun dataset:

- `(78 nom-pl forms)` holds every variant of the 39 `nom-pl` cells that have two variants and a footnote to article
  226.
- `(1007 forms)` holds every variant of every cell with more than one, split into four queries in Python's code-point
  order.
- `(505 forms)` holds those of them under 5% of a cell of at least 20 tokens, or under 3 tokens in a smaller cell, in
  two queries with no tag filter, to count every reading.
- `(140 forms)` was a first pass over the inventory, whose counts the full pass repeats.

| Name | CQL | Size | Query id | fcrit |
|---|---|---|---|---|
| `nompl` | `[lc="(78 nom-pl forms)" & tag="NN.P1.*"]` | 111,147 | `~EGKQeSMeSugM` | `lc/e 0~0>0`; `lc/e 0~0>0 tag/e 0~0>0` |
| `other` | `[lc="(140 forms)" & tag="N.*"]` | 186,996 | `~KKWoiY6u4g4G` | `lc/e 0~0>0 tag/e 0~0>0` |
| `all0` | `[lc="(1007 forms, part 1: 267)" & tag="N.*"]` | 202,441 | `~pMa6Mam0Iu4Q` | `lc/e 0~0>0 tag/e 0~0>0` |
| `all1` | `[lc="(part 2: 264)" & tag="N.*"]` | 267,398 | `~nCAYqs20YWuq` | as above |
| `all2` | `[lc="(part 3: 254)" & tag="N.*"]` | 336,330 | `~tqqiaUaWMq64` | as above |
| `all3` | `[lc="(part 4: 222)" & tag="N.*"]` | 136,867 | `~H8k2w4qU2osS` | as above |
| `test` | `[lc="(čtvrtě\|týdni\|oblastích\|hráčovi\|projektě\|víkendě)"]` | 814, all `čtvrtě` | `~TeQQ6Wc6uqe6` | `lc/e 0~0>0 tag/e 0~0>0` |
| `low0` | `[lc="(505 forms, part 1: 258)"]` | 102,091 | `~COsGgyAAEoKw` | `lc/e 0~0>0 tag/e 0~0>0` |
| `low1` | `[lc="(part 2: 247)"]` | 207,575 | `~0AYokaau4a0e` | as above |
| `phrase2` | `[lc="(jaře\|jaru\|létu\|roka\|sna\|snách\|měrou)" & tag="NN.*"]` | 7,404 | `~s0Koi2y4QIAu` | `lc/e 0<0 lc/e -1<0` |
| `locprep` | `[lc="(v\|ve\|na\|o\|při)"][lc="(71 loc forms)"]` | 52,926 | `~RA4QSgUmcIS8` | `lc/e 1<0` |
| `genprep` | `[lc="(z\|ze\|do\|od\|ode\|u\|bez\|kolem\|podle\|vedle\|zpod\|zpoza)"][lc="(kamenu\|kamene\|sklepu\|sklepa\|koutu\|kouta\|roka\|roku\|taxíka\|taxíku\|hřiba\|hřibu\|ruble\|rublu\|zeleni\|zeleně\|chutě\|chuti\|nitě\|niti)"]` | 31,810 | `~LmIG4yWua0EY` | `lc/e 1<0` |

The 71 locative forms of `locprep` are `bytu`, `bytě`, `divadlu`, `divadle`, `domu`, `domě`, `letadlu`, `letadle`,
`městu`, `městě`, `oknu`, `okně`, `stolu`, `stole`, `zrcadlu`, `zrcadle`, `prádlu`, `prádle`, `sádlu`, `sádle`,
`patru`, `patře`, `ramenu`, `rameni`, `rameně`, `roku`, `kurzu`, `kurze`, `ústavu`, `ústavě`, `chlapcovi`, `chlapci`,
`otcovi`, `otci`, `mužovi`, `muži`, `létech`, `letech`, `hlasu`, `hlase`, `obchodu`, `obchodě`, `dolu`, `dole`,
`sešitu`, `sešitě`, `koutu`, `koutě`, `jaru`, `jaře`, `létu`, `létě`, `výkladu`, `výkladě`, `týdnu`, `týdni`,
`člověku`, `člověkovi`, `projektu`, `projektě`, `víkendu`, `víkendě`, `lokálu`, `lokále`, `pádu`, `pádě`,
`genitivu`, `nominativu`, `vokativu`, `plurálu` and `vokálu`.

The counts the note relies on agree with the earlier note's where both have them: `rodičové` 54, `turisti` 99,
`sousedi` 410, `Řeci` 2, `roka` 860 after `do`. Caveats on the tags:

- syncretic `-u` forms are often given the wrong case, which is why the `locprep` and `genprep` hits were taken;
- `čtvrtě` is read as the numeral;
- `Valachové` is read as feminine;
- `otci` is read as singular as often as plural;
- `pánu` is often the Lord, and `oslu` the city.

Nothing could be checked against a spoken corpus, which would favour the colloquial forms.

**Not checked**

- The live příručka, SSČ and SSJČ: the side files are as the last scrape left them.
- `oko` and `ucho`, which do not scrape.
- The pronoun and adjective forms against any dictionary: the repo keeps none for them.

## The lists under the owner's source order (2026-12-24)

On 2026-12-24 the owner decided which source wins when the sources disagree. This section applies that order to each of
the 133 variants again and gives the lists that follow from it. Nothing was queried or fetched for it. Every SYN2020 count
below is the note's own, and a variant whose count the note lacks is left open.

### How the order was applied

- **The order.** First the příručka: the entry's own note (*poznámky k heslu*, *lze i*), and the articles the entry's
  footnotes lead to. Then SSČ, then SSJČ. The first of them that gives the variant's ending for that cell decides its
  remark. SSČ's "kout, -a" does not mention `koutu`, so it decides nothing for it. A source that gives the form with no
  label gives no label-based remark, and the corpus rule applies.
- **When an article counts.** An article decides when it names the word or the form (`na jaře / o jaru`,
  `ve sklepech/sklepích`). It also decides when it puts a label on a class it defines by ending and pattern, as article
  226 does for the `-ce` nouns of the `soudce` pattern, the `-an` names of inhabitants and the `-ista` names. A statement
  about a looser class that does not name the word decides nothing, and the next source is read. That covers "u
  většiny", "převládá", "u některých" and "z rytmických důvodů". Examples are article 223's paragraphs on `-s` and `-l`,
  article 226's monosyllabic names and article 201's "Expresivní platnost má užití životných koncovek u některých
  podstatných jmen neživotných". Where reading such a statement the other way would change a result, *Left open* says
  so.
- **Rarity in a note.** A note that names the form and calls it rare is read as a frequency label: "řidší", "řídký",
  "jen sporadicky", "výrazně méně frekventované". A note that only names the other variant as the more common one puts no
  label on this one. That is the case for `příval`, `žito` and `hříbek`'s `loc-pl`.
- **The corpus rule** (decision 2) is read as the note words it: the rest of the cell has at least 50 tokens, and the
  variant has under 1% of the cell or under 10 tokens. As in the note, hits are used for the syncretic `-u` and `-ě`
  forms where the note has them.
- **The vocative** takes its nominative's call where the two share the form, as the note did for the 133. The corpus
  barely has vocatives.

**What "4,989 / 169" means in the `jaro` row.** It is the note's "variant / rest of the cell" in tokens, not hits. 4,989
tokens of `jaře` are tagged as a noun in the locative singular. Against them stand 169 tokens of `jaru`, the cell's other
variant, with the same tag. The figures after it come from two other queries. `phrase2` matched `jaře` with any noun tag
(4,990 tokens), and 4,979 of them stand right after `na`. `locprep` found no `o jaře` and 9 `o jaru`. The note gives no
other hits for `jaru`. So `jaře` gets no remark by any count. `jaru`'s 169 tokens are 3.3% of the cell, above the rule.
But `jaru` is also the dative (`k jaru`), so its tag count is the weaker one, and its hit count is incomplete (*Left
open*).

### `set-phrase` (6 variants)

The sentence quizzes are to accept these after their own preposition, so each row names it.

| Noun | Cell | Variant | Deciding source | Phrase; preposition and case | SYN2020 | Listed |
|---|---|---|---|---|---|---|
| `rok` | `gen-sg` | `roka` | SSČ "rok, -u (ale do roka)" (SSJČ the same); article 221 does not name `rok` | `do roka`; `do`, genitive | 876 / 68,574; 860 of the 876 right after `do` | no |
| `sen` | `gen-sg` | `sna` | note "podoba sna se používá ve spojení s předložkou ze" | `ze sna`; `ze`, genitive | 195 / 1,070; 168 after `ze` | no |
| `sen` | `loc-pl` | `snách` | note "podoba snách se používá ve spojení s předložkou ve" | `ve snách`; `ve`, locative | 85 / 585; 81 after `ve` | no |
| `míra` | `ins-sg` | `měrou` | art. 250 "Řada zkrácených nebo změněných tvarů se udržuje v ustálených spojeních: plnou parou, pustit žilou, značnou měrou, šetřit silami" | `značnou měrou` (SSČ also "velkou měrou"); none, instrumental | 858 / 1,044, nearly all after an adjective | no |
| `míra` | `dat-pl` | `měrám` | SSJČ "ve význ. ‚měřice‘ a v někt. ust. spoj. 7. j. měrou, mn. 3. měrám atd."; article 250 does not name it, and SSČ gives only "mn. 3. mírám" | none named; none known | 0 / 10 | no |
| `míra` | `loc-pl` | `měrách` | SSJČ, as `měrám` ("atd."); SSČ gives only "6. mírách" | none named; none known | 0 / 19 | no |

`jaře` and `létu` have left this list. Article 260 gives "na jaře / o jaru" and "v létě / po létu" as pairs of which
"můžeme užít obě koncovky; často však bývá jedna z koncovek frekventovanější". SSČ's `jaro` gives "na jaře … o jaru" as
examples. Both now go by the corpus rule (*No remark* and *less-commonly-used*).

### `meaning` (13 variants)

| Noun | Cell | Variant | Deciding source | SYN2020 | Listed |
|---|---|---|---|---|---|
| `výklad` | `loc-sg` | `výkladě` | art. 223 "Koncovkami se mohou diferencovat různé významy, … ale též konkréta od abstrakt (ve výkladě × při výkladu)" | 1 / 447; 1 hit against 192 | no |
| `vepř` | `dat-sg`, `loc-sg` | `vepřovi` | note "3. a 6. j. č. vepřovi jen při personifikaci" | 3 tokens in all | no |
| `dáma` | `gen-pl` | `dám` | note "Pokud jde o ženu, užívá se ve 2. p. mn. č. pouze tvar dam." | not countable | yes |
| `bratr` | `nom-pl`, `gen-pl`, `dat-pl`, `acc-pl`, `voc-pl`, `loc-pl`, `ins-pl` | `bratří`, `bratřím`, `bratřích`, `bratřími` | note "tvary bratří, -ím, -ích, -ími jsou významu hromadného, označovali se jimi bratři jako komunita, v některých spojeních žijí dodnes"; art. 227 on the `gen-pl` "v určitých spojeních tvar bratří, např. bratří Čapků, českých bratří" | `nom-pl` 14 / 2,041 | yes |
| `manžel` | `nom-pl`, `voc-pl` | `manželové` | note "tvar manželové znamená ‚ženatí muži‘, tvar manželé označuje ‚manželské páry‘, řidčeji i ‚ženaté muže‘" | 3 / 2,156 | yes |

### `bookish` (12 variants)

| Noun | Cell | Variant | Deciding source | SYN2020 | Listed |
|---|---|---|---|---|---|
| `soudce` | `nom-pl`, `voc-pl` | `soudcové` | art. 226 "pro jména na ‑ce (vzor „soudce“), např. … soudce → soudci … Pokud se u některého z výše uvedených podstatných jmen vyskytne i zakončení ‑ové, je tato podoba pociťována spíše jako knižní" | 31 / 656 | yes |
| `tvůrce` | `nom-pl`, `voc-pl` | `tvůrcové` | art. 226, the same class: a `-ce` noun of the `soudce` pattern, which the article does not name. SSČ's "1. mn. -i, -ové" comes later. | 5 / 1,332 | yes |
| `Čech` | `nom-pl`, `voc-pl` | `Čechové` | art. 226 "Čech → Češi/Čechové (varianta Čechové je pociťována jako knižní)" | 53 / 4,427 | yes |
| `břemeno` | `nom-sg`, `acc-sg`, `voc-sg` | `břímě` | note "tvar břímě je knižní" | `nom-sg` 81 / 165; `acc-sg` 157 / 237 | yes |
| `rameno` | `nom-sg`, `acc-sg`, `voc-sg` | `rámě` | note "tvar rámě je knižní" (SSČ's "řidč. kniž." comes later) | `nom-sg` 12 / 345; `acc-sg` 145 / 4,198 | yes |

### `colloquial` (13 variants)

| Noun | Cell | Variant | Deciding source | SYN2020 | Listed |
|---|---|---|---|---|---|
| `turista` | `nom-pl`, `voc-pl` | `turisti` | art. 226 on the `-ista` names: "Pozn.: Podoba s ‑i – pokud se vyskytuje – se hodnotí jako hovorová" (SSČ agrees: "hovor. -i") | 99 / 1,369 | yes |
| `Američan` | `nom-pl` | `Američani` | art. 226, the same remark on the `-an` names of inhabitants ("podoby svatebčani, Slovani se hodnotí jako hovorové") | 270 / 1,674 | yes |
| `Angličan` | `nom-pl`, `voc-pl` | `Angličani` | as `Američan` | 61 / 371 | yes |
| `občan` | `nom-pl`, `voc-pl` | `občani` | art. 226, which names "občan → občané", and the same remark | 7 / 2,153 | yes |
| `host` | `nom-pl`, `voc-pl` | `hosti` | SSČ sense 1 "(hovor. 1. mn. i -i)". Article 226 does not name `host`. SSČ's head "mn. 1. -é, -i" has no label. That sense 1 decides is judgment. | 51 / 3,838 | yes |
| `člověk` | `nom-pl`, `voc-pl` | `lidi` | note "s hovorovou variantou lidi" | 6,747 / 50,327 | yes |
| `taxík` | `gen-sg`, `acc-sg` | `taxíka` | SSČ "taxík, -u, hovor. -a … j. 4. -k, hovor. -a"; articles 221 and 201 do not name `taxík` | `gen-sg` 4 hits against 215; `acc-sg` 146 / 319 | yes |

### `expressive` (7 variants)

| Noun | Cell | Variant | Deciding source | SYN2020 | Listed |
|---|---|---|---|---|---|
| `hřib` | `gen-sg`, `acc-sg` | `hřiba` | art. 201, to which the `acc-sg` footnote leads: "objevují se ve 4. p. j. č. běžně tvary obojí (živ. i neživ.), např. … hřib i hřiba … Životné podoby názvů hub nemusejí být vždy vnímány jako zcela neutrální, ve formálnějších projevech proto doporučujeme používat spíše tvary neživotné". It is the sentence of `hříbek`'s note. Reading it as `expressive` is judgment, and so is applying it to the `gen-sg`. | `gen-sg` 13 hits against 19; `acc-sg` 15 / 35 | yes |
| `hříbek` | `gen-sg`, `acc-sg`, `nom-pl`, `voc-pl` | `hříbka`, `hříbci` | note "Životné podoby názvů hub nemusejí být vždy vnímány jako zcela neutrální, ve formálnějších projevech proto doporučujeme používat spíše tvary neživotné" (judgment, as for `hřiba`) | 7 / 39 over four cells, all of them `hříbka`; `hříbci` none | yes |
| `bídník` | `voc-sg` | `bídníče` | art. 225 "Starší podobu koncovky mohou mít některá jména při užití expresivním: nešťastníče, falešníče, bídníče (vedle neutrálního nešťastníku, falešníku, bídníku)" | 2 tokens | yes |

### `archaic` (19 variants, or 23 by analogy)

| Noun | Cell | Variant | Deciding source | SYN2020 | Listed |
|---|---|---|---|---|---|
| `Řek` | `nom-pl`, `voc-pl` | `Řeci` | SSJČ "(mn. 1. -kové, zast. -ci …)". Article 226 does not name `Řek`; its rule for monosyllabic names gives `-ové` "z rytmických důvodů" and no label. The repo keeps no SSČ entry for `Řek`. | 2 / 553 | yes |
| `neteř` | all 14 cells | `neť`, `neti`, `netí`, `netím`, `netích`, `neťmi` | note "tvary od základu neť jsou zastaralé, zřídka užívané" | 2 tokens in all | yes |
| `kout` | `gen-sg` | `koutu` | SSJČ "kout, -a, zast. -u"; SSČ "kout, -a" and article 221 do not give it | 6 hits against 562 | yes |
| `čich` | `loc-pl` | `čiších` | art. 228 "vedle tvarů na ‑ích (výslovně kodifikován je však jen tvar 6. p. mn. č. sluších), které vnímáme jako archaické, lze přijmout i varianty na ‑ách" | none, and none for `čichách` | yes |
| `genitiv` | `loc-sg` | `genitivě` | note "V 6. pádě j. č. se dnes užívá jen podoba se zakončením -u." Calling "only `-u` is used today" `archaic` rather than `less-commonly-used` is judgment, the note's proposal. | none; `genitivu` 3 hits | yes |
| `nominativ`, `vokativ`, `plurál`, `vokál` | `loc-sg` | `nominativě`, `vokativě`, `plurále`, `vokále` | only by analogy with `genitiv` (judgment): see the next table | none | yes |

### The five grammar terms, one by one

Only `genitiv` has a note on the cell. For the other four the entry has no note on the locative. Article 223, to which
their `loc-sg` footnote leads, names only `infinitiv`: "SSJČ sice u řady slov v 6. p. obě koncovky uvádí, ale u mnoha z
nich se dnes podoba s ‑ě(e) neužívá (např. na jasanu, o jasmínu, o infinitivu)". "U mnoha" is not "u všech", so it
decides nothing for them. SSČ gives none of the four a locative. The decision falls to SSJČ, which gives the form with no
label, and then to the corpus rule. Every one of the five is first in its cell.

| Noun | Variant | Deciding source | With no analogy | By analogy with `genitiv` (judgment) |
|---|---|---|---|---|
| `genitiv` | `genitivě` | note "V 6. pádě j. č. se dnes užívá jen podoba se zakončením -u." | `archaic` | `archaic` |
| `nominativ` | `nominativě` | SSJČ "(6. j. -u, -ě)", no label | no remark: 0 against 29 hits for `nominativu`, under the 50 the rule needs | `archaic` |
| `vokativ` | `vokativě` | SSJČ "(6. j. -u, -ě)", no label | no remark: 0 against 11 | `archaic` |
| `plurál` | `plurále` | SSJČ "(6. j. -u, -e)", no label | no remark: 0 against 15 | `archaic` |
| `vokál` | `vokále` | SSJČ "(6. j. -u, -e)", no label | no remark: 0 against 1 | `archaic` |

The analogy rests on the příručka's tables rather than on a source for these words. Those tables give `dativ`,
`akuzativ`, `instrumentál`, `infinitiv`, `konsonant` and `singulár` the `-u` alone, though SSJČ lists `-ě` for most of
them. The owner decides between the two columns.

### `less-commonly-used` (40 of the 133, and the 80)

| Noun | Cell | Variant | Deciding source | SYN2020 | Listed |
|---|---|---|---|---|---|
| `rodič` | `nom-pl`, `voc-pl` | `rodičové` | SSČ "rodiče (řidč. rodičové)". Article 226 does not name `rodič`, whose `rodiče` puts it outside the `-i` classes its "knižní" sentence covers. SSJČ's "kniž." comes later. | 54 / 11,654 | yes |
| `hlas` | `loc-sg` | `hlasu` | SSJČ "6. j. -e, řidč. -u". SSČ gives no locative. Article 223's paragraph on `-s` ("U většiny … dvojí možné zakončení") does not name `hlas`. | 41 hits against 782 | yes |
| `obchod` | `loc-sg` | `obchodu` | SSJČ "6. j. -ě, řidč. -u"; SSČ no locative | 186 hits against 1,748 | yes |
| `dům` | `loc-sg` | `domu` | SSJČ "6. j. -ě, řidč. -u"; SSČ "dům, domu", no locative | 38 hits against 4,731 | yes |
| `důl` | `loc-sg` | `dolu` | SSJČ "6. j. -e, řidč. -u"; SSČ no locative | 8 hits against 201 | yes |
| `sešit` | `loc-sg` | `sešitu` | SSJČ "6. j. -ě, řidč. -u"; SSČ no locative | 16 hits against 30 | yes |
| `projekt` | `loc-sg` | `projektě` | SSJČ "6. j. -u, řidč. -ě"; SSČ no locative | 0 hits against 1,220 | yes |
| `subjekt` | `loc-sg` | `subjektě` | SSJČ "6. j. -u, řidč. -ě"; SSČ no locative | 0 / 38 | yes |
| `úkol` | `loc-sg` | `úkole` | SSJČ "6. j. -u, řidč. -e"; SSČ no locative | 1 / 197 | yes |
| `výraz` | `loc-sg` | `výraze` | SSJČ "6. j. -u, řidč. -e"; SSČ no locative | 4 / 287 | yes |
| `rubl` | `gen-sg` | `ruble` | art. 221 "Ve 2. p. j. č. mohou tedy mít koncovky ‑u i ‑e (do této skupiny patří např. … rubl …)", no label (article 220 and SSČ's "rubl, -u, -e" as well). The corpus rule decides. | 2 / 102 | yes |
| `švagr` | `nom-pl`, `voc-pl` | `švagrové` | SSJČ "1. mn. -ři, řidč. -rové"; SSČ gives no plural, and article 226 does not name `švagr` | 11 / 21 | yes |
| `nit` | `nom-pl`, `acc-pl`, `voc-pl` | `niti` | art. 251, where the `nom-sg` footnote leads: its table gives `nit` "‑tě / ‑ti" in "1., 4., 5. p. mn. č.", no label. The corpus rule decides, and the vocative follows the nominative. | `nom-pl` 0 / 70; `acc-pl` 1 / 64 | yes |
| `příval` | `loc-sg` | `přívale` | The note "v 6. p. j. č. je běžnější tvar přívalu" names only the other variant, so SSJČ's "6. j. -u, zř. -e" decides. Read as unlabelled, the corpus rule gives the same. | 0 / 53 | yes |
| `trn` | `loc-sg` | `trně` | SSJČ "6. j. -u, zř. -ě Šír"; SSČ no locative | 0 / 9 | yes |
| `žito` | `loc-sg` | `žitu` | The note "v 6. pádě j. č. je častější podoba s koncovkou -ě" names only the other variant, so SSJČ's "6. j. -ě, zř. -u" decides. Read as unlabelled, the corpus rule gives the same. | 9 / 51 | yes |
| `zeleň` | `gen-sg` | `zeleni` | SSJČ "zeleň, -ně, zř. -ni"; SSČ "zeleň, -ně" | 1 hit against 106 | yes |
| `ovce` | `gen-pl` | `ovec` | note "Tvar 2. p. mn. č. ovec se v dnešních textech užívá jen sporadicky." (SSČ's unlabelled "ovcí, ovec" comes later) | 3 / 518 | yes |
| `odjezd` | `loc-sg` | `odjezdě` | note "Varianta odjezdě je v 6. p. j. č. výrazně řidší." | 0 / 347 | yes |
| `vchod` | `loc-sg` | `vchodě` | note "Tvar 6. pádu vchodě je řidší." | 15 / 179 | yes |
| `východisko` | `gen-pl`, `loc-pl` | `východisk`, `východiskách` | note "2. p. mn. č. východisk je řídký; 6. p. mn. č. východiskách je řídký" (article 262's "koncovka ‑ích převažuje u … východisko" and SSČ come later) | `gen-pl` 0 / 139; `loc-pl` 1 / 26 | yes |
| `lžíce` | `ins-sg`, `dat-pl`, `loc-pl`, `ins-pl` | `lžicí`, `lžicím`, `lžicích`, `lžicemi` | note "Tvary lžicí, lžicím, lžicích, lžicemi jsou výrazně méně frekventované než tvary s í." | `ins-sg` 15 / 477; the plural ones none | yes |
| `léto` | `loc-sg` | `létu` | art. 260 "v létě / po létu" among the pairs of which "můžeme užít obě koncovky", no label. The corpus rule decides. | 25 / 6,898; 5 hits after `v`, `na`, `o`, and 2 after `po` | yes |
| `otec` | `nom-pl`, `voc-pl` | `otci` | decision 3 (table only: SSČ, SSJČ "1. mn. -ové"; article 226 does not name `otec`) | 10 / 524 | yes |
| `Fin` | `nom-pl`, `voc-pl` | `Fini` | decision 3 (SSJČ "1. mn. -ové"; no SSČ entry kept) | 0 / 167 | yes |
| `pták` | `voc-pl` | `ptákové` | decision 3 | no token | yes |
| `oblast` | `dat-pl`, `loc-pl` | `oblastím`, `oblastích` | decision 3 (SSČ "mn. 3. -em, 6. -ech"; article 251 does not list `oblast`) | none, against 228 and 4,515 | yes |
| `kout` | `loc-sg` | `koutu` | decision 3 (SSJČ "6. j. -ě") | 14 hits against 611 | yes |
| `chuť` | `gen-sg` | `chutě` | art. 251, where the `nom-sg` footnote leads: its table gives `chuť` "‑ti / ‑tě" in the "2. p. j. č.", no label. So it is not in the table alone. The corpus rule gives what decision 3 gives. | 6 hits against 854 | yes |

The 80 variants of *Barely used, with no label* keep `less-commonly-used` by decision 2, with the counts of that table.
No source puts a label on any of them. Some are named with no label: article 220's "týdni, týdnu" and "dni, dny",
article 228's "vrchách i vrších" and "hrncích i hrnkách", and `sklep`'s note on `sklepu`. That makes 120 noun variants
with `less-commonly-used`, 119 of them listed (all but `roku`).

### No remark (19 variants, or 23 with no analogy)

| Noun | Cell | Variant | Deciding source | SYN2020 | Listed |
|---|---|---|---|---|---|
| `jaro` | `loc-sg` | `jaře` | art. 260 "na jaře / o jaru", no label; SSČ "na jaře … o jaru" | 4,989 / 169 | yes |
| `soused` | `nom-pl`, `voc-pl` | `sousedi` | art. 226 "Koncovka ‑i se vyskytuje nejčastěji, a to jako podoba jediná nebo ve dvojici s koncovkou ‑ové (páni/pánové) či ‑é (sousedi/sousedé)", no label. SSJČ's "ob. -i" comes later. | 410 / 1,198 | yes |
| `host` | `gen-pl` | `hostí` | art. 227, where the `gen-pl` footnote leads: "host (vzor „pán“) – vedle pravidelného tvaru hostů i tvar hostí (podle typu „kost“ – kostí)", no label. SSČ's and SSJČ's "kniž. -í" come later. | 253 / 2,065 | yes |
| `sklep` | `loc-pl` | `sklepích` | art. 228 "ojediněle též po ‑p: ve sklepech/sklepích … u výrazu sklep převažují naopak tvary na ‑ích", no label; SSČ "(6. mn. -ech, -ích)" | 90 / 59 | yes |
| `století` | the 7 plural cells | `staletí` and its cases | SSČ "století, -í s (1. mn. i sta-)", no label. Reading "1. mn." as the whole plural, as SSJČ's "mn." is, is judgment. | not countable | yes |
| `hříbek` | `loc-pl` | `hříbcích` | The note "Varianta 6. p. mn. č. hříbkách v úzu velmi výrazně převažuje" names only the other variant. Article 228 makes `-ích` the base ending and `-ách` equal for inanimate diminutives, and SSJČ gives "6. mn. -bcích, -bkách", both unlabelled. `-cích` is not an animate form, so the note's sentence on animate forms does not cover it. | none, against at most 39: under 50 | yes |
| `chuť` | `nom-pl`, `acc-pl`, `voc-pl` | `chutě` | art. 251's table "‑tě / ‑ti", `-tě` first, no label; decision 3 | `nom-pl` 197 / 5; `acc-pl` 303 / 15 | yes |
| `vítr`, `protivítr` | `voc-sg` | `větre`, `protivětre` | decision 3 (notes "SSČ uvádí pouze tvar vokativu větře"; art. 225 on inanimate vocatives) | no token | yes |
| `tráva` | `ins-sg` | `travou` | note "I tuto podobu považujeme za přijatelnou."; decision 3 | 105 / 534 | yes |
| `nominativ`, `vokativ`, `plurál`, `vokál` | `loc-sg` | `nominativě`, `vokativě`, `plurále`, `vokále` | with no analogy only: see *The five grammar terms* | none | yes |

### What changed from the note's proposal

| Noun | Cell | Variant | Note's remark | New remark | Why |
|---|---|---|---|---|---|
| `jaro` | `loc-sg` | `jaře` | `set-phrase` | none | Article 260 makes "na jaře / o jaru" a pair with no label, and the corpus rule gives nothing (4,989 / 169). SSJČ's "ale na jaře" comes later. |
| `léto` | `loc-sg` | `létu` | `set-phrase` | `less-commonly-used` | Article 260's "v létě / po létu" is a pair with no label, so the corpus rule decides: 25 / 6,898. |
| `rodič` | `nom-pl`, `voc-pl` | `rodičové` | `bookish` | `less-commonly-used` | SSČ "řidč." comes before SSJČ "kniž.". |
| `host` | `gen-pl` | `hostí` | `bookish` | none | Article 227 names it with no label, and it has 253 / 2,065. |
| `soused` | `nom-pl`, `voc-pl` | `sousedi` | `colloquial` | none | Article 226 names "sousedi/sousedé" with no label, and it has 410 / 1,198. |
| `sklep` | `loc-pl` | `sklepích` | `archaic` | none | Article 228 names it with no label, as SSČ does, and it has 90 / 59. |
| `hříbek` | `loc-pl` | `hříbcích` | `expressive` | none | It is not an animate form, and no source labels it. |
| `století` | 7 plural cells | `staletí` | `expressive` | none | SSČ "1. mn. i sta-" comes before SSJČ "expr." (judgment on "1. mn."). |
| `nominativ`, `vokativ`, `plurál`, `vokál` | `loc-sg` | the `-ě`/`-e` | `archaic` | none, or `archaic` by analogy | Only `genitiv` has a note. SSJČ gives the four with no label, and their cells are under 50 tokens. The owner decides. |

That is 16 variants, and 20 if the four grammar terms take no analogy. Some remarks stay, but on another source:

- `ruble` (article 221), the three `niti` and `gen-sg` `chutě` (article 251) are named with no label. They keep
  `less-commonly-used` by the corpus rule, and `chutě` is no longer "only in the příručka's table".
- `měrou` is decided by article 250's "značnou měrou", before SSČ's "řidč.". `měrám` and `měrách` are decided by SSJČ
  alone, which names no phrase.
- `přívale` and `žitu` are decided by SSJČ, or by the corpus rule if their notes count as unlabelled. Either way they get
  `less-commonly-used`.
- `hřiba` is decided by article 201, before SSČ. The brief expected SSČ's unlabelled "(než./živ., j. 2., 4. i -a)" to
  leave it with no remark. But `hřib`'s `acc-sg` footnote leads to article 201, which names "hřib i hřiba" and adds the
  sentence of `hříbek`'s note. So `hřiba` keeps `expressive` here, as `hříbka` and `hříbci` do (*Left open*).

### Totals

| Code | Of the 133 | On the noun list | Note's proposal |
|---|---|---|---|
| `set-phrase` | 6 | 0 | 8 |
| `meaning` | 13 | 10 | 13 |
| `bookish` | 12 | 12 | 15 |
| `colloquial` | 13 | 13 | 15 |
| `expressive` | 7 | 7 | 15 |
| `archaic` | 19, or 23 by analogy | 19, or 23 | 24 |
| `less-commonly-used` | 40, and 80 by the corpus: 120 | 40, and 79: 119 | 37, and 80 if question 5 said so |
| no remark | 23, or 19 by analogy | 23, or 19 | 6 |

The 133 add up to 6 + 13 + 12 + 13 + 7 + 19 + 40 + 23. 124 of them are on nouns of the noun list. The 9 that are not
belong to `rok`, `sen`, `míra`, `výklad` and `vepř`: all six `set-phrase` and three `meaning`.

### Personal pronouns: cells whose first variant has a remark

The sentence must pick another variant in these cells: the first one with no remark, where `dual` does not count. The
cells are on the noun list and outside the vocative, as the note's 49 were. There are 42 with no analogy, and 46 by
analogy.

From the dictionaries, 16, or 20:

| Noun | Cell | First variant | Its remark | The sentence shows |
|---|---|---|---|---|
| `Řek` | `nom-pl` | `Řeci` | `archaic` | `Řekové` |
| `Čech` | `nom-pl` | `Čechové` | `bookish` | `Češi` |
| `Fin` | `nom-pl` | `Fini` | `less-commonly-used` | `Finové` |
| `chuť` | `gen-sg` | `chutě` | `less-commonly-used` | `chuti` |
| `taxík` | `gen-sg` | `taxíka` | `colloquial` | `taxíku` |
| `hřib` | `gen-sg` | `hřiba` | `expressive` (judgment) | `hřibu` |
| `rubl` | `gen-sg` | `ruble` | `less-commonly-used` | `rublu` |
| `čich` | `loc-pl` | `čiších` | `archaic` | `čichách` |
| `projekt`, `subjekt`, `úkol`, `výraz`, `příval`, `trn`, `odjezd` | `loc-sg` | `projektě`, `subjektě`, `úkole`, `výraze`, `přívale`, `trně`, `odjezdě` | `less-commonly-used` | the `-u` |
| `genitiv` | `loc-sg` | `genitivě` | `archaic` | `genitivu` |
| `nominativ`, `vokativ`, `plurál`, `vokál` | `loc-sg` | the `-ě`/`-e` | `archaic` by analogy only | the `-u` |

From the corpus, the note's 26, unchanged:

- `loc-sg`: `víkendě`, `příjezdě`, `seriále`, `kurze`, `závěse`, `dortě`, `rozdíle`, `podíle`, `hrotě`, `průkaze`,
  `řádě`, `trámě`, `salátě`, `sametě`, `patru` and `rameně` (the sentence shows `rameni`);
- `dat-sg` and `loc-sg`: `člověkovi` and `týdni`;
- `nom-pl` and `acc-pl`: `dni`;
- `loc-pl`: `hrnkách`, `videech`, `vrchách`;
- `gen-pl`: `louk`.

These leave the note's list:

- `hříbcích`, which has no remark now;
- `chutě` in `nom-pl` and `acc-pl`, which had none before either;
- with no analogy, the four grammar terms, so the sentence would read `Mluvím o nominativě.`.

Three cells are open. `jaro`'s `jaru` is first. If it gets `less-commonly-used`, the sentence shows `jaře` and reads
`Mluvím o jaře.`, the one use SSJČ rules out. `pád`'s `pádě` is first too. A change to `hřiba` would take `hřib` off the
list.

### Left open

1. **The four grammar terms**: no analogy (no remark) or `genitiv`'s analogy (`archaic`). This is the owner's call.
2. **`jaru`.** By tokens it is above the corpus rule (169 of 5,158). By hits, the note gives only `o jaru` 9. If those 9
   are all its locative hits, it falls under the rule (9 against at least 4,979) and gets `less-commonly-used`. Its
   hits after `v`, `ve`, `na` and `při` are needed.
3. **`hřiba` and `hříbek`'s animate forms.** Their deciding sentence is "nemusejí být vždy vnímány jako zcela
   neutrální". It is read here as `expressive`, which is judgment; `colloquial` is the other reading. If the owner
   reads it as no label, all six variants go to the corpus rule and get no remark, since their rests are 19, 35 and at
   most 39. Article 201 speaks of the accusative. Applying it to `hřiba`'s genitive treats it like `hříbka`'s genitive.
4. **`hosti`.** SSČ's head lists `-i` with no label, while its sense 1 (the visitor) has "hovor.". It gets `colloquial`
   here, by sense 1.
5. **`staletí`.** SSČ's "1. mn. i sta-" is read as the whole plural. Read strictly, `nom-pl` gets no remark and the
   other six cells get `expressive` from SSJČ. The corpus cannot count it.
6. **`měrám` and `měrách`.** SSJČ ties them to "někt. ust. spoj." without naming one, and to the sense ‚měřice‘. As
   `set-phrase` they have no preposition, so a sentence quiz would never accept them. `meaning` would fit the sense,
   but it would add two to the list the owner gave for `meaning`. Similarly `měrou`'s phrase has no preposition. Read
   literally, the rule would accept it after any instrumental governing verb without a preposition, which is not its
   phrase.
7. **Rarity in notes.** The notes' "řidší", "řídký" and "výrazně méně frekventované" are read as labels. Without that
   reading, `vchodě` (15 / 179), `lžicí` (15 / 477) and `východiskách` (1 / 26) would get no remark by the corpus rule.
   `lžicím`, `lžicích` and `lžicemi` would be open, since the note has no count for the rest of their cells.
8. **Class statements.** Suppose article 223's paragraphs did decide, with no label: those on `-s`, on `-l`, on the
   endings `-g` to `-n` ("většinou zakončení ‑u"), and on loanwords and abstracts. Then `hlasu` (41 / 782), `obchodu`
   (186 / 1,748), `sešitu` (16 / 30), `subjektě` (0 / 38) and `trně` (0 / 9) would get no remark. `projektě`, `úkole`,
   `přívale` and `dolu` would come out the same. If article 201's "Expresivní platnost má užití životných koncovek u
   některých podstatných jmen neživotných" decided, `taxíka` in `acc-sg` would be `expressive` rather than
   `colloquial`.
9. **`pádě`** (`pád`, `loc-sg`, first in its cell). It has 1 hit against 431 for `pádu`, under the rule by the hits the
   note prefers. The note left it out by its 19 tokens tagged locative. Counting it would make 81 corpus variants.
10. **Vocatives among the 80.** `voc-pl` `dni`, `mistrové` and `ďábli` share their nominative's form, but the 80 count
    only the nominative. Following the nominative, as the 133 do, adds 3. `voc-sg` `dni` and `týdni` have no count.

---

## Draft of #41's body

This draft follows #40. Everything marked **Undecided** waits for the owner's `/grill-with-docs` session, and the
proposal next to it is this note's, not a decision. The issue is not `ready-for-agent` until none is left.

> ## Why
>
> The noun dataset accepts every variant the příručka's table gives. Some are correct only in a set phrase or one sense
> (`roka` only in `do roka`, `jaře` in `na jaře`, `dám` not for a woman), and some carry a style or frequency label in
> SSČ, SSJČ or the příručka (`lidi` hovor., `Řeci` zast., `břímě` kniž., `projektě` řidč.). The noun quiz shows all but
> the `meaning` ones as plain variants. The sentence quizzes accept all of them in any sentence, with no chip, and
> personal pronouns writes its sentence with a cell's first variant, which is first only by the alphabet (`O víkendě
> mluvím.`, `To jsou Řeci.`).
>
> The research is in `docs/research/restricted-variants.md`: 133 dictionary-restricted variants in 67 nouns, 80 more
> that SYN2020 barely uses, and the cells of personal pronouns that show one of them. Where this issue and that note
> differ, this issue is right.
>
> ## The decisions
>
> 1. **`set-phrase`**, a new noun remark with no shared explanation: the noun's own explanation names the phrase. On
>    `roka`, `sna`, `snách`, `měrou`, `měrám`, `měrách`, `jaře`, `létu`. **Undecided** (note, question 1): a new code,
>    or `meaning` stretched.
> 2. **Four style codes**, each with a shared explanation: `bookish` (15 variants), `colloquial` (15), `expressive` (15),
>    `archaic` (24). The note's tables say which variant takes which. **Undecided** (question 2): four codes, or fewer.
> 3. **`less-commonly-used` for nouns**, the same code and labels as personal pronouns', possessives' and numerals', with
>    a shared explanation in the noun quiz's texts. It goes on the 28 frequency-labelled variants and the 9 table-only
>    ones. **Undecided** (question 5): also on the 80 variants under the corpus threshold. **Undecided** (question 6):
>    whether `Fini` and `ptákové` get a code the joins drop instead.
> 4. **`meaning`** goes on `výkladě` and `vepřovi` too, with explanations for `výklad` and `vepř`.
> 5. **The joins drop** `set-phrase` and `meaning` variants, as they drop `non-final`. **Undecided** (question 3): keep
>    `meaning` with a chip and an ⓘ instead, which would bring the noun's explanation into the sentence datasets.
>    **Undecided** (question 4): whether they drop `archaic` too.
> 6. **The joins keep** `bookish`, `colloquial`, `expressive` and `less-commonly-used` on the noun's variant, as #40
>    keeps `dual`, and the three quizzes where the learner types the noun show a chip and an ⓘ for them.
> 7. **Personal pronouns** writes its sentence with the first variant of the cell that carries no remark but `dual`.
>    If every variant carries one, it uses the first. **Undecided** (question 7): or its join drops them.
> 8. **The held nouns** `rok`, `sen`, `míra`, `výklad` and `vepř` join the noun list. **Undecided** (question 8).
>
> ## 1. The noun dataset
>
> - `NOUN_REMARK_CODES` gets `set-phrase`, `bookish`, `colloquial`, `expressive`, `archaic` and `less-commonly-used`.
>   `WITHOUT_SHARED_EXPLANATION` gets `set-phrase`. **Undecided** as in decisions 1–3.
> - The remarks go on the variants the note lists, by hand, in a `chore:` commit: 8 `set-phrase`, 3 more `meaning`,
>   15 `bookish`, 15 `colloquial`, 15 `expressive`, 24 `archaic`, 37 `less-commonly-used` (or 117). The carry-over
>   keeps them on a forced scrape, and nothing else needs to.
> - Explanations, `{ en, cs }`, for `rok`, `sen`, `míra`, `jaro`, `léto`, `výklad` and `vepř`, from the note's drafts,
>   in the Czech the owner approves.
>
> ## 2. The joined datasets
>
> - `scripts/joins/sentence.ts` drops a variant with `non-final`, `set-phrase` or `meaning` (**Undecided**: and
>   `archaic`). It keeps `dual` (#40), `bookish`, `colloquial`, `expressive` and `less-commonly-used` on the variant,
>   and drops every other remark. A noun's explanation stays out (**Undecided**, decision 5).
> - A cell left with no variant after dropping stops the join with a message naming the noun and cell. None does with
>   the note's list.
> - The shared noun contract in `src/quizzes/adjective-noun-declension/sentence-items.ts` allows the kept codes and
>   refuses the rest.
> - The personal pronoun join, or its page, picks the sentence's variant by decision 7. The preposition rule reads the
>   variant that is shown.
>
> ## 3. The page
>
> - **Noun quiz:** the new codes show as chips with an ⓘ, as `dual` and `non-final` do. The dialog shows the shared
>   explanation of each code that has one, then the noun's own (`set-phrase` and `meaning` show only that).
> - **Adjectives with nouns, demonstratives with nouns, possessives with nouns:** in a wrong field's answer line, a form
>   with a kept code is followed by its chip and one ⓘ, which opens the noun quiz's explanation dialog with the shared
>   explanation, exactly as #40 does for `dual`. A field checked right still shows only its ✓.
> - **Personal pronouns:** no chips for the noun; only decision 7.
>
> ## 4. Texts
>
> - Labels (`remark.<code>`) and shared explanations (`remark-explanation.<code>`) for the new codes, in
>   `src/quizzes/noun-declension/texts.en.ts` and `texts.cs.ts`. The labels are `set phrase` / `ustálené spojení`,
>   `bookish` / `knižní`, `colloquial` / `hovorové`, `expressive` / `expresivní`, `archaic` / `zastaralé`,
>   `less common` / `méně časté`. The explanations are the note's drafts, in the words the owner approves.
> - Every new text exists in both UI languages.
>
> ## 5. The docs
>
> - **README**, *Data*: the new codes, which the joins drop and which they keep, the contract, and personal pronouns'
>   variant. If decided, the corpus threshold for `less-commonly-used`. *Page behaviour in short*: the chips in the
>   noun quiz and the three sentence quizzes.
> - **`GLOSSARY.md`**, *Remark*: the new chips in its list of what a noun's variant can say.
>
> ## 6. The nouns, in a second commit
>
> **Undecided** (decision 8). If decided, add to `lists/cs/sentence-nouns.json`, in Czech alphabetical order:
>
> ```json
> { "noun": "míra", "gender": "ž.", "categories": ["measure"] },
> { "noun": "rok", "gender": "m. neživ.", "categories": ["time"] },
> { "noun": "sen", "gender": "m. neživ.", "categories": [] },
> { "noun": "vepř", "gender": "m. živ.", "categories": ["animal"] },
> { "noun": "výklad", "gender": "m. neživ.", "categories": ["work", "idea", "sound"] }
> ```
>
> with `zlý`, `krásný` and `dávný` naming `sen` in `lists/cs/sentence-adjectives.json`. Then run the four joins.
>
> ## Out of scope
>
> - Cells that a note restricts as a whole (`volno`'s plural, `prach`'s, `pravice`'s): a new issue.
> - Verb variants: #39, which can reuse `colloquial`, `bookish` and `less-commonly-used`.
> - The `loc-sg` `-u`/`-ě` split by sentence function (article 223). Both stay accepted.
> - Changing a variant or its order in the data. A forced scrape would undo it, and there is no overrides file.
> - Checking `Fini` and `ptákové` against the live příručka: the owner's (`ready-for-human`).
>
> ## Rules
>
> - Nothing is fetched: no scrapes, no corpus queries. All the data needed is in the repo and the note.
> - Work on `spec/41-restricted-variants`, from `main` with #40 merged. Make two commits, plus one for the list if
>   decided:
>   - a `feat:` with the code, the tests, the texts and the README, and `Closes #41` in its body;
>   - a `chore:` with the remarks and explanations in the noun dataset and the four joined datasets.
>
>   Commit, don't push.
>
> ## Done when
>
> - The noun dataset has exactly the note's remarks, as decided, and the noun contract accepts them.
> - The four joins give no new warning. Their datasets have no `set-phrase` or `meaning` variant (and no `archaic`, if
>   decided), and keep the kept codes on exactly the noun dataset's variants.
> - Tests show the chips and ⓘ in the noun quiz and the three sentence quizzes, the dialog's text in both UI languages,
>   the contract allowing the kept codes and refusing the rest, and personal pronouns' sentence using `Řekové`,
>   `projektu` and `Češi` where the first variant is `Řeci`, `projektě` and `Čechové`.
> - `npm test` and `npm run build` pass.
> - The report lists every warning of the joins, and anything that differs from this issue.
