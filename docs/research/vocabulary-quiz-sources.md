# Sources for vocabulary quizzes

**Continued in [Openly licensed sources for vocabulary quizzes](vocabulary-open-sources.md).** After reading this note the
owner ruled out every source without a clear open licence, so what is said here about using SSČ and SSJČ is history (their entries have since been taken out of the repo). The
second note also has a better test of how well the clues work.

Research note, 2026-12-24. The owner wants vocabulary quizzes for Czech: (A) a monolingual dictionary entry is shown and
the user types the word; (B) two or three sentences with the word blanked are shown and the user types it. This note
asks which sources could feed them, what may be republished, and which other quizzes a source would support. It changes
nothing else in the repo.

The test for a source is the project's own shape: data is fetched once by hand, committed to a public repo and shown on a
public page. So a source must be downloadable, and its terms must allow **redistribution**, not just use. Reading a
licence here is a lay reading, not legal advice. "Unverified" marks what could not be confirmed from a primary source.

## Outcome

- **Definitions: the Czech Wiktionary**, through the kaikki.org extract. It is the only source found that has Czech
  definitions at scale, is machine-readable, and may be redistributed (CC BY-SA 4.0). It defines **2,594 of our 3,116
  list entries (83%)**. Quality is uneven, and about a quarter of the defined words have a definition that gives the
  word's stem away, so entries need a filter and a human look.
- **Sentences: Tatoeba** (CC BY 2.0 FR, author named per sentence). 69,161 Czech sentences have 4 to 15 words. **1,766
  of 3,116 entries (57%) have at least three.** Wiktionary's own examples raise that a little. The gap is mostly rarer
  nouns, adjectives and proper nouns.
- **Etalon** (CC BY-NC-SA 4.0) is the one corpus of real published prose found that is lemmatised, small and
  redistributable. Added to Tatoeba it brings the count to 2,332 (75%), but the sentences are harder and the licence is
  non-commercial.
- **The academic dictionaries (SSČ, SSJČ, ASSČ) are not openly licensed.** The sites state that copying needs the
  author's consent. They would need written permission from the institute, and for SSČ perhaps from its publisher. The repo already holds SSČ and
  SSJČ entries for nearly all the nouns and verbs, in public.
- **SYN2020 and SkELL cannot be the sentence source.** The Czech National Corpus restricts use to non-commercial study
  and bars redistribution of its downloadable data; no reuse licence was found for SkELL.
- **The two quiz ideas** work best as one quiz: definitions first, sentences as hints (_The quizzes, assessed_).
- **Other quizzes with data behind them:** aspect pairs and verb frames (VALLEX), opposites and synonyms (Wiktionary),
  word families (DeriNet).

## Comparison

"Ours" is how many of the 3,116 entries in `lists/cs/vocabulary/` the source covers. How each was counted is in the
section on the source.

| Source                          | Gives                                                   | Licence             | Republish?             | Ours                                            |
| ------------------------------- | ------------------------------------------------------- | ------------------- | ---------------------- | ----------------------------------------------- |
| Czech Wiktionary (kaikki.org)   | definitions, examples, synonyms, antonyms, translations | CC BY-SA 4.0        | yes, share alike       | 2,594 defined                                   |
| Wikidata lexemes                | short Czech glosses                                     | CC0                 | yes, freely            | 818                                             |
| Czech WordNet 1.9 PDT           | synonym sets, hypernyms; few definitions                | CC BY-NC-SA 3.0     | yes, non-commercial    | not a definition source                         |
| SSČ, SSJČ (already in the repo) | full entries                                            | all rights reserved | only with consent      | 1,827 (SSČ), 1,794 (SSJČ), nouns and verbs only |
| ASSČ                            | full modern entries, A to L only                        | all rights reserved | only with consent      | not measured                                    |
| Tatoeba                         | short sentences, English links                          | CC BY 2.0 FR        | yes, naming the author | 1,766 with 3 or more                            |
| Etalon                          | real prose, lemmatised                                  | CC BY-NC-SA 4.0     | yes, non-commercial    | 2,224 with 3 or more                            |
| CWC2011                         | 2.65 billion words of web text                          | CC BY 3.0           | yes, by its label      | not measured                                    |
| SYN2020, SYN2025, SYN v14       | real prose                                              | CNC agreements      | no                     | not measured                                    |
| SkELL for Czech                 | scored web sentences                                    | none found          | no basis found         | not measured                                    |
| VALLEX 4.5                      | verb frames, aspect pairs, examples                     | CC BY-NC-SA 4.0     | yes, non-commercial    | 462 of 581 verbs                                |
| DeriNet 2.3                     | word families                                           | CC BY-NC-SA 4.0     | yes, non-commercial    | not measured                                    |
| A1/A2 reference description     | graded word list                                        | all rights reserved | no                     | 1,083 listed                                    |

## The entries already in the repo

The příručka does ship word explanations: its pages embed the SSČ and SSJČ entries, and the scraper keeps them in
`source-material/cs/prirucka/*.dictionaries.json`. Whether they may be shown is a separate question (section 1).

|                                          | Nouns | Verbs |
| ---------------------------------------- | ----- | ----- |
| Words in the file                        | 1,312 | 571   |
| With an SSČ entry                        | 1,260 | 567   |
| With an SSJČ entry                       | 1,243 | 551   |
| First SSČ definition passes the filter   | 849   | 287   |
| Of those, with 2 or more example phrases | 585   | 250   |

The filter is rough. It keeps an entry whose headword is the word itself, and whose first definition has three words or
more and does not repeat the word's stem. It only looks at the first sense.

- **SSČ suits a quiz better than SSJČ.** It is shorter and more modern, and it writes the headword out in its examples,
  where SSJČ abbreviates it (`j-y` for `jahody`).
- **The markup separates the parts.** Definitions are in italics, senses are numbered, and labels are in small type. An
  italic run may also explain an example phrase, so a parser has to tell the two apart.
- **The entry may be another word's.** For 159 nouns and 113 verbs the headword differs: `spaní` sits under `spát`,
  `herečka` under `herec`, `kupovat` under `koupit`. For 75 reflexive verbs the entry is headed by the plain verb.
- **The filter misses homonyms.** The verbs `kout` and `hnát` have the entries of the nouns (a corner, a limb bone).
- **The examples are mostly phrases, not sentences:** `stádo slonů`, `jet na slonu`.
- Only nouns and verbs are covered. Adjectives, adverbs and the rest were never scraped.

## 1. Definitions

### Czech Wiktionary (Wikislovník)

**Access.** kaikki.org does extract the Czech edition: its page says the data has "glosses and other metadata in Czech".
The extract used here was made on 2026-12-19 from the dump of 2026-12-01; the raw file is 37.6 MB compressed
([raw data page](https://kaikki.org/cswiktionary/rawdata.html)). kaikki.org labels its non-English extracts "work in
progress" that "may still contain many errors or omissions" ([home page](https://kaikki.org/)). Its per-language,
post-processed files are marked deprecated, so a scraper should read the raw file. The original dumps are on
[dumps.wikimedia.org](https://dumps.wikimedia.org/cswiktionary/latest/).

**Licence.** The wiki's own API reports "Creative Commons Attribution-Share Alike 4.0"
([siteinfo](https://cs.wiktionary.org/w/api.php?action=query&meta=siteinfo&siprop=rightsinfo&format=json)). kaikki.org
says "both CC-BY-SA and GFDL". In practice: credit Wikislovník, link to the entry and to the licence, say that the text
was changed, and offer the derived data file under CC BY-SA. Longer examples are often quotations from books and
articles, with a reference. Those are other people's texts, so the examples without a reference are the safer ones.

**Structure.** One JSON object per word and part of speech, with numbered senses. Each sense has a definition and may have
examples and labels. The object also carries inflected forms, synonyms, antonyms, related words, pronunciation, and
translations tied to a sense by number. The forms are useful for blanking a word in a sentence.

**Size.** Counted from the raw file: 74,690 Czech objects, 67,217 distinct words, 44,012 of them with at least one real
definition (63,123 senses), and 16,788 with a definition and an example. Entries that only point to another form were
left out.

**Coverage of our lists.** A word counts as defined when the extract has a Czech definition for it under any part of
speech. A reflexive verb falls back to the verb without `se` or `si`.

| List          | Words     | Defined   |
| ------------- | --------- | --------- |
| nouns         | 1,404     | 1,262     |
| verbs         | 581       | 469       |
| adjectives    | 413       | 323       |
| proper nouns  | 362       | 230       |
| adverbs       | 167       | 154       |
| numerals      | 62        | 35        |
| pronouns      | 45        | 43        |
| prepositions  | 29        | 29        |
| particles     | 22        | 22        |
| conjunctions  | 21        | 21        |
| interjections | 10        | 6         |
| **all**       | **3,116** | **2,594** |

Without proper nouns it is 2,364 of 2,754 (86%). Of the 517 distinct words with no definition in the extract, the live
wiki had no page for 469. For 42 it does have a definition list that the extract lost (`aktivní`, `třetí`, `později`,
`sebe`), so reading the wiki page directly would recover those.

**Quality.** Counted under the matching part of speech, where 2,579 words are defined:

- 2,388 have at least one definition of three or more words. Only 39 have nothing but one-word definitions, which are
  synonyms (`rival`: "protivník").
- 610 have a definition that repeats the word's stem: `ovocný` is "související s ovocem". The test compares the first
  letters of the words, so 610 is approximate. Prepositions inflate it, and it misses compounds such as `horolezec`,
  "člověk, který sportovně leze po horách".
- 2,159 have at least one definition of three or more words that does not repeat the stem. That is the realistic upper
  bound for quiz A.
- 1,395 have several senses.

**Wording.** A sample of 60 entries read well for concrete words: `kreslit` is "vytvářet obraz nebo znak tahy tužky,
pastelky, pera nebo křídy", `manželka` is "žena vdaná za daného muže". It is plain modern Czech, but written for native
speakers, so many definitions use rarer words than the one they define (`docent`: "vědeckopedagogický titul
habilitovaného vysokoškolského učitele"). Some entries list odd senses (`řezník`: also a dance and a kind of bean). This
is judgment, from one random sample.

### SSČ and SSJČ

**Rights.** The příručka's legal notice names one owner and refuses copying without consent: "Nositelem autorských práv k
těmto stránkám je ÚJČ AV ČR, v. v. i. Jakékoliv kopírování informací zde uvedených je možné pouze se souhlasem autora"
(the copyright holder of these pages is the Czech Language Institute; any copying of the information here is possible
only with the author's consent; [prirucka.ujc.cas.cz](https://prirucka.ujc.cas.cz/)).

**The entries are scans of printed books.** The institute says that SSJČ, SSČ and the dictionary of foreign words in the
příručka are "digitalizované skeny knižních publikací" (digitised scans of printed publications;
[ÚJČ answer](https://ujc.cas.cz/cs/zajimave-dotazy/nasel-jsem-chybu-v-prikladu-ve-slovniku-spisovneho-jazyka-ceskeho-ktery-je-uvedeny-pod-jednim-heslem-v-internetove-jazykove-prirucce-mohu-vam-ji-poslat-e-mailem/)).
It also warns that they date from decades ago and that some information may be out of date.

**Official access.**

- SSJČ (1960 to 1971) has its own search site, marked "© Ústav pro jazyk český, v. v. i. 2011", with no reuse terms and
  no download ([ssjc.ujc.cas.cz](https://ssjc.ujc.cas.cz/)).
- SSČ has almost 50,000 words, published by Academia (3rd edition 2003, reprinted to 2012). LEDA sold it on CD-ROM in
  1997, 2004 and 2005
  ([ÚJČ book page](https://ujc.cas.cz/cs/publikace/knizni-publikace/slovnik-spisovne-cestiny-pro-skolu-a-verejnost/)).
  No free-standing official site was found: the příručka is the only official online access seen. Whether Academia or
  LEDA hold rights beside the institute is unverified.
- Neither turned up on LINDAT in the searches made.

**What it means here.** The repo already holds these entries in `source-material/cs/prirucka/`, and it is public. The
README says the příručka's terms "still need to be reviewed" before the first publish. The notice above is those terms,
and it covers the committed copies as well as anything a quiz would show.

### Akademický slovník současné češtiny (ASSČ)

- **State:** "Aktuálně jsou zveřejněna hesla písmen A, B, C, Č, D, E, F, G, H, Ch, I, J, K a L", plus a few topical
  groups. 120,000 to 150,000 units are planned.
- **Structure:** the best of all: sense-by-sense definitions, rich examples, synonyms and antonyms, labels.
- **Audience:** "středoškolsky a vysokoškolsky vzdělaný rodilý mluvčí" (an educated native speaker).
- **Terms:** the same wording as the příručka; copying "je možné pouze se souhlasem autora". No download was found.

All from [slovnikcestiny.cz](https://slovnikcestiny.cz/o_slovniku.php). Half the alphabet is missing, so even with consent
it could not serve the whole list.

### Others

- **Wikidata lexemes.** CC0: "All structured data from the main, Property, Lexeme, and EntitySchema namespaces is
  available under the Creative Commons CC0 License"
  ([Wikidata](https://www.wikidata.org/wiki/Wikidata:Lexicographical_data)). A query on the day of this note found
  31,314 Czech lexemes, 17,378 with a Czech gloss. They cover 818 of our entries by spelling, 640 with a gloss of three
  or more words. Glosses are short ("druh obilniny"), often too vague to guess from. A fallback at best.
- **Czech WordNet 1.9 PDT.** CC BY-NC-SA 3.0, 23,094 synsets, 451 kB
  ([LINDAT](http://hdl.handle.net/11858/00-097C-0000-0001-4880-3)). In the file, only 745 synsets have a definition and
  7,028 have more than one word. It is a synonym source, not a definition source: 774 of our 1,404 nouns and 248 of 581
  verbs share a synset with another word.
- **Czech Lexico-Semantic Database 0.1.** Two thesauri (Haller, Klégr) digitised and aligned, CC BY-NC-SA 4.0, 44 MB
  ([LINDAT](http://hdl.handle.net/11234/1-4665)). Synonym groups by meaning. Not opened here.
- **PSJČ** (1935 to 1957) is searchable at [psjc.ujc.cas.cz](https://psjc.ujc.cas.cz/), marked "© Ústav pro jazyk český".
  Too old for a learner and not open.

## 2. Example sentences

### Tatoeba

**Licence.** "These files are released under CC BY 2.0 FR. A part of our sentences are also available under CC0 1.0"
([downloads](https://tatoeba.org/en/downloads)). The terms put the duty on whoever reuses a sentence: "in the case of a
CC-BY license, it is your responsibility to quote the author of the sentence"
([terms](https://tatoeba.org/en/terms_of_use)). The detailed export carries the user name, so each stored sentence can
keep its id and author. Only 4 Czech sentences are in the CC0 export.

**Size.** The weekly export of 2026-12-19 has 90,381 Czech sentences (1.7 MB). 84,933 belong to users who declare Czech
at native level. That flag is self-declared. One user owns 43,978 of them. Audio hardly exists: 418 sentences, one
speaker, CC BY-NC 4.0. 69,577 sentences are linked to an English one.

**Coverage.** Sentences of 4 to 15 words were lemmatised with MorphoDiTa and its Czech model 250909, then matched by lemma
and, for nouns, verbs, adjectives and adverbs, by part of speech. A reflexive verb also needs `se` or `si` in the
sentence. The tagger makes mistakes, so these are close estimates.

| List             | Words | 1 or more | 3 or more | 10 or more |
| ---------------- | ----- | --------- | --------- | ---------- |
| nouns            | 1,404 | 998       | 800       | 539        |
| verbs            | 581   | 469       | 418       | 321        |
| adjectives       | 413   | 263       | 210       | 137        |
| proper nouns     | 362   | 104       | 54        | 24         |
| adverbs          | 167   | 142       | 132       | 111        |
| all eleven lists | 3,116 | 2,136     | 1,766     | 1,277      |

- With native-level owners only, 1,728 entries have three or more.
- 1,908 have two or more, which is enough for the smaller version of quiz B.
- Matching only the exact form in the list gives 1,407 with three or more. That is what a scraper without a lemmatiser
  would find.
- Adding Wiktionary's examples of 4 to 15 words, without proper nouns: 1,800 of 2,754 have three or more and 1,950 have
  two or more. 1,742 have both a definition and three sentences.

**Suitability.** The best fit for this learner: short, everyday and complete ("Dal jsem si do kávy smetanu."). Three
cautions:

- Many sentences do not narrow the word down ("Je tenhle kov měď?").
- Some are unnatural, crude or sexual, and "Tom" is everywhere. A person has to pick.
- 77% are linked to an English sentence, so many are probably translations. The links do not say which came first.

MorphoDiTa's model is CC BY-NC-SA ([LINDAT](http://hdl.handle.net/11234/1-5985)). Whether using it at build time puts
conditions on the chosen sentences is an open point. The forms in Wiktionary, or the inflected forms already in `data/`,
could do the matching without it.

### Czech National Corpus: SYN2020 and KonText

**The conditions for access** ([korpus.cz/signup](https://www.korpus.cz/signup)):

- use "výhradně ke studijním, výzkumným, pedagogickým a podobným nekomerčním účelům" (only for study, research, teaching
  and similar non-commercial purposes);
- when publishing concordances, name the corpus as the source;
- "Použitá citace přitom nesmí být delší než 100 slov souvislého textu" (a quotation may not exceed 100 words of
  continuous text).

So quoting a single sentence with credit is foreseen. A systematic set of thousands is not addressed.

**The downloadable corpora are stricter.** The agreement for SYN2025 and SYN v14 says "The User agrees not to
re-distribute or otherwise make publicly available the CNCD, or any derivative work based on it"
([CNC data licence](https://lindat.mff.cuni.cz/repository/static/license-cnc-data.html)). The older agreement for
shuffled data also limits quotations to "1000 words per publication or series of publications on the same topic"
([CNC licence](https://lindat.mff.cuni.cz/repository/static/license-cnc.html)). SYN2020 itself did not appear on LINDAT.

**A trap:** the SYN2020 wiki page shows a "CC-BY 4.0" badge. It is in the sidebar of every page of that wiki, so it reads
as the wiki's licence, not the corpus's.

Verdict: keep using it for counts and as a check on Czech, not as a store of sentences, unless the CNC agrees in writing.

### SkELL for Czech

The Czech corpus behind SkELL (version 2.2) has 1,443,410,941 words, as sentences scored for how good an example they are,
mostly from web archives ([csSkELL](https://www.sketchengine.eu/cskell/)). Its idea suits quiz B well. But no download and
no licence for the sentences was found on the csSkELL, SkELL or terms pages, so there is no basis for republishing them.
Fine for a person looking for ideas.

### Examples in Wiktionary

1,703 of our entries have at least one example and 623 have three or more; with 4 to 15 words it is 1,414 and 417. They
belong to a sense, which no other sentence source offers. Too few to carry quiz B alone, good as a supplement.

### Open corpora

- **Etalon 1.0:** 153,789 sentences of fiction, professional texts and newspapers, lemmatised by hand, CC BY-NC-SA 4.0,
  18 MB ([LINDAT](http://hdl.handle.net/11234/1-3698)). It is annotated in the same way as SYN2020 but openly licensed.
  77,532 sentences have 4 to 15 words and end in `.`, `?` or `!`. 2,224 of our entries have three or more, matched by
  lemma without part of speech; with Tatoeba, 2,332. Real Czech, but harder, often needing its context, and with word
  spacing to repair.
- **CWC2011:** newspapers, blogs and discussions, CC BY 3.0, 6 GB compressed
  ([LINDAT](http://hdl.handle.net/11858/00-097C-0000-0006-B847-6)). It would cover nearly everything, but the text was
  crawled from other people's sites, so how far the label holds for single sentences is doubtful. It would need heavy
  filtering. Not downloaded.
- **FicTree** (12,760 sentences of fiction) and the **Prague Dependency Treebank 3.5** (115,844) are CC BY-NC-SA 4.0
  ([FicTree](http://hdl.handle.net/11234/1-2517), [PDT](http://hdl.handle.net/11234/1-2621)). Same trade as Etalon.

## 3. Structured resources and the quizzes they suggest

| Resource                                                              | Size                                  | Licence         | Quiz it would support                                                      |
| --------------------------------------------------------------------- | ------------------------------------- | --------------- | -------------------------------------------------------------------------- |
| [VALLEX 4.5](http://hdl.handle.net/11234/1-4756)                      | almost 4,700 verbs, over 11,080 units | CC BY-NC-SA 4.0 | give the other aspect of a verb; pick the case or preposition a verb takes |
| [PDT-Vallex 4.5](http://hdl.handle.net/11234/1-5814)                  | 12,998 words, 20,320 entries          | CC BY-NC-SA 4.0 | the same, less tidy for a learner                                          |
| [DeriNet 2.3](http://hdl.handle.net/11234/1-5846)                     | 1,040,126 words, 439 MB               | CC BY-NC-SA 4.0 | complete a word family (`učit`, `učitel`, `učebna`)                        |
| [Czech Wiktionary](https://kaikki.org/cswiktionary/rawdata.html)      | see above                             | CC BY-SA 4.0    | type the opposite; type a synonym                                          |
| [Czech WordNet](http://hdl.handle.net/11858/00-097C-0000-0001-4880-3) | 23,094 synsets                        | CC BY-NC-SA 3.0 | odd one out; name the category                                             |
| [Dependency bigrams from PDT](http://hdl.handle.net/11234/1-1457)     | not checked                           | CC BY-NC 3.0    | complete the collocation                                                   |

- **VALLEX** was opened. The verb file has 2,772 lexemes and 6,859 units, every unit with an example, and 6,741 with
  synonyms. 1,570 lexemes hold both an imperfective and a perfective verb. 462 of our 581 verbs are in it (some
  only without their `se` or `si`), and 225 of those sit in a lexeme with both aspects. Examples are short phrases ("dát něco někomu za odměnu"), not full sentences.
- **Opposites** need no new source: Wiktionary has an antonym for 490 of our entries, 162 of them adjectives and 135
  nouns. 1,678 have a synonym. Synonyms rarely have one right answer; opposites usually do.
- **DeriNet** links words by form, not by meaning, and most of its million words are rare, so it needs filtering against
  the lists.
- **CEFR-graded lists.** The closest is the official A1/A2 reference description for the permanent-residence exam. Its
  appendix marks each word A1 or A2 ([PDF](https://homepage.cestina-pro-cizince.cz/trvaly-pobyt/uploads/Dokumenty/referencni_popis_2014.pdf)).
  It says "Všechna práva vyhrazena" (all rights reserved), so it can guide the owner but not be committed. About 3,083
  rows could be parsed from it, and 1,083 of our entries appear among them, a lower bound because the layout breaks some
  rows. CEFRLex has no Czech ([site](https://cental.uclouvain.be/cefrlex)). No openly licensed graded list was found.

## 4. Translation data

- **Wiktionary translations.** 2,274 of our entries have an English translation, tied to a numbered sense, CC BY-SA 4.0.
  This is what makes a fairer translation quiz possible: show the Czech definition of _one sense_ with its English word,
  rather than a bare English word.
- **English Wiktionary's Czech entries** are extracted too: 70,105 word forms with English glosses, 235 MB
  ([kaikki.org](https://kaikki.org/dictionary/Czech/index.html)), CC BY-SA 4.0. A gloss often explains more than a
  translation does. Not measured.
- **Tatoeba pairs.** 1,647 of our entries have three or more sentences of 4 to 15 words linked to an English one, CC BY
  2.0 FR. A sentence pair fixes the meaning: show the English sentence and the Czech one with a gap.
- **Treq and InterCorp.** Treq lists equivalents by frequency from the parallel corpus, without senses
  ([Treq](https://treq.korpus.cz/)). Its data was deposited at CLARIN.SI
  ([record](http://hdl.handle.net/11356/1626)); no licence could be read there, so it is unverified. InterCorp holds
  copyrighted texts and gives them out only after a signed licence for non-profit purposes
  ([InterCorp](https://wiki.korpus.cz/doku.php/cnk:intercorp)). Not usable.
- **Svobodné slovníky.** An English-Czech word list under GNU FDL, 7 MB
  ([svobodneslovniky.cz](https://www.svobodneslovniky.cz/)). Bare word pairs, which is the kind of quiz the owner finds
  misleading.

## The quizzes, assessed

These are proposals. Remarks on how well a clue works are judgment, from 40 random words (20 nouns, 12 verbs, 8
adjectives) that have a Wiktionary definition and three Tatoeba sentences, with three sentences drawn at random for each.

### A. Definition to word: good, and the one to start with

It works well for concrete words. `žebřík` is "zařízení k překonávání strmých výškových rozdílů", and `koruna` with its
six senses (treetop, crown, monarchy, currency and so on) is a better clue than any single sense. So showing all the
meanings is right. It works badly where the definition is vague (`spaní`: "stav sníženého vědomí"; `pozorovat`: "dívat
se a vnímat"), circular (`polský`: "vztahující se k Polsku nebo polštině") or about grammar (`být`).

What it needs:

- a filter for definitions that contain the word's stem, by sense, so that one bad sense does not lose the word;
- the part of speech, and for a noun its gender, shown with the clue;
- a reply for a word that fits but is not the one meant: say so and let the user try again, not count it as wrong;
- a hand-checked list, because no filter catches vague or odd senses.

### B. Sentences to word: good only with chosen sentences

Random sentences are uneven. In roughly two thirds of the sample the three together pointed to the word. `týden`,
`vystoupit` and `lovit` are clear ("Kočky rády ___ myši."). `idiot`, `informovat`, `určitý`, `důležitý` and
`francouzština` are not: many words fit every gap. Three sentences help most when they show different meanings, as those
of `koruna` do.

What it needs:

- sentences picked by a person, perhaps from a shortlist a script makes; some of Tatoeba's are odd or crude;
- every form of the word blanked, so the inflected forms are needed (`data/` has them for nouns, Wiktionary for others);
- a decision on the answer: the base form tests vocabulary alone, the form in the gap tests declension too. The base form
  is the simpler start.

### Recommended: one quiz with both clues

The weak spots differ: `spaní` fails on its definition and is clear from "Můj otec měl ve zvyku mi číst před ___".
So: show the definitions first, and let the user reveal sentences one at a time as hints. At most 1,742 words have both
a Wiktionary definition and three sentences, before the filter and the hand check. A first version could take 200 to 300
common words, checked by hand.

### Other quizzes, in order of value

1. **Opposites:** the user types the opposite of a word. Wiktionary has data for 490 entries. Usually one right answer.
2. **Aspect pairs:** the user is given `kupovat` and types `koupit`. VALLEX has 225 of our verbs with both aspects.
   Non-commercial licence.
3. **Complete the phrase:** SSČ's example phrases with the word blanked (`lesní, zahradní ___; sbírat ___`). At least 835
   nouns and verbs have two or more phrases. Only with the institute's consent.

Synonyms and word families are weaker: too many right answers, or too many rare words.

### Translation, if at all

Not a bare word pair. Show a whole sentence in English with its Czech translation, the word blanked:

> She had a basket full of apples.
> Měla ___ plný jablek.

The sentence fixes the meaning, so the English is a hint, not something to translate word by word. (The Czech sentence is
from Tatoeba; the English one is written for this example.) 1,647 of our entries have three or more such pairs, though
the pairs are only as good as Tatoeba's translations. It fits best as another hint in the quiz above.

### What the repo would need first

The README lists other sources and other parts of speech as not designed. A design has to settle where the vocabulary list
of such a quiz lives (`lists/cs/vocabulary/` is raw material that nothing reads), how a sentence's author is credited, and
how two sources with two licences feed one quiz.

## Open points

- **Permission from ÚJČ** has not been asked for. It would decide whether SSČ and SSJČ can be used, and whether the copies
  already committed can stay public.
- **Mixing licences.** Wiktionary is share-alike, Tatoeba attribution-only, and Etalon and VALLEX non-commercial. Keeping
  each source in its own data file, with its own licence and credit, avoids having to combine them. The repo has no
  licence file of its own today.
- **Non-commercial.** Etalon, VALLEX, DeriNet and WordNet fit a free page with no advertising. They would limit what the
  project could become.
- **More than one right answer.** In both quizzes another word can fit. No source marks this. How often it happens was not
  measured.
- **Unverified:** Treq's licence; reuse terms for SkELL's sentences; whether Academia or LEDA hold rights in SSČ; whether
  CWC2011's CC BY label holds for single sentences; the contents of the Czech Lexico-Semantic Database.

## How the numbers were computed

Everything was counted on 2026-12-24 with throwaway scripts that are not in the repo. The lists hold 3,116 entries in
eleven files, 3,077 of them distinct; a word in two lists counts twice. Word counts of sentences are runs of letters or
digits.

## Sources

- Czech Wiktionary: [raw extract](https://kaikki.org/cswiktionary/rawdata.html),
  [language list and licence](https://kaikki.org/cswiktionary/),
  [wiki licence and statistics](https://cs.wiktionary.org/w/api.php?action=query&meta=siteinfo&siprop=statistics%7Crightsinfo&format=json),
  [wiktextract](https://github.com/tatuylonen/wiktextract)
- ÚJČ: [příručka](https://prirucka.ujc.cas.cz/), [SSJČ](https://ssjc.ujc.cas.cz/),
  [ASSČ](https://slovnikcestiny.cz/o_slovniku.php), [PSJČ](https://psjc.ujc.cas.cz/),
  [SSČ book page](https://ujc.cas.cz/cs/publikace/knizni-publikace/slovnik-spisovne-cestiny-pro-skolu-a-verejnost/)
- Tatoeba: [downloads](https://tatoeba.org/en/downloads), [terms](https://tatoeba.org/en/terms_of_use),
  [Czech exports](https://downloads.tatoeba.org/exports/per_language/ces/)
- Czech National Corpus: [access conditions](https://www.korpus.cz/signup),
  [SYN2020](https://wiki.korpus.cz/doku.php/cnk:syn2020),
  [data licence](https://lindat.mff.cuni.cz/repository/static/license-cnc-data.html),
  [shuffled-data licence](https://lindat.mff.cuni.cz/repository/static/license-cnc.html),
  [SYN2025](http://hdl.handle.net/11234/1-6110), [SYN v14](http://hdl.handle.net/11234/1-6111),
  [InterCorp](https://wiki.korpus.cz/doku.php/cnk:intercorp)
- SkELL: [about](https://www.sketchengine.eu/skell/), [Czech corpus](https://www.sketchengine.eu/cskell/),
  [terms](https://www.sketchengine.eu/terms-of-use/)
- LINDAT records are linked where they are used. Licences and sizes come from each record's metadata.
- Wikidata: [lexicographical data](https://www.wikidata.org/wiki/Wikidata:Lexicographical_data),
  [query service](https://query.wikidata.org/)
