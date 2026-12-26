# Openly licensed sources for vocabulary quizzes

Research note, 2026-12-24. Round two, after [Sources for vocabulary quizzes](vocabulary-quiz-sources.md), which covers
Czech Wiktionary, Tatoeba, Etalon, VALLEX and others and is not repeated here. The owner has since decided to use only
sources that clearly may be used: an explicit open licence, given by whoever holds the rights, that allows
redistribution in a public repo and on a free public page. SSČ, SSJČ, ASSČ, PSJČ, SYN2020 and the other corpora of the
Czech National Corpus, SkELL and InterCorp are out.

The licence sections are a lay reading, not legal advice. "Unverified" marks what was not confirmed from a primary
source. "Ours" means the 3,116 entries in `lists/cs/vocabulary/`.

## Decided after this note

Settled with the owner on 2026-12-25. The issues hold the full design; where they and this note differ, they are right.

- **Two separate quizzes, not one with hints:** words from definitions (Czech Wiktionary) and words from sentences
  (Tatoeba). Listening, aspect pairs and opposites come later.
- **Definitions are censored, not dropped,** when they contain a word of the answer's family. A meaning with fewer than
  two real words left goes. Changed the same day: only the answer's own forms are censored, see
  [Does censoring make words from definitions impossible to guess?](censoring-and-guessing.md).
- **The words** are the nouns, verbs, adjectives and adverbs of `lists/cs/vocabulary/`: 2,553 words without `být`, `mít`
  and `moct`. With the rules above, 1,974 have a definition and 1,364 have three sentences. These replace the counts in
  _What the filters leave_, which dropped definitions instead.
- **Matching a sentence to a word:** a form that any other word in Wiktionary shares is never used. Of 6,556 matches
  checked against MorphoDiTa, 6,490 (99%) agreed. 128 words fall below three sentences because of this rule.

## Outcome

- **Czech Wiktionary and Tatoeba stay the base.** Nothing found replaces either.
- **English Wiktionary is the most useful addition** (CC BY-SA 4.0). It has an English gloss for 2,649 of our entries,
  227 of which have no Czech definition. It also has short examples with translations, and an aspect counterpart for 370
  of our 581 verbs, so aspect pairs no longer need the non-commercial VALLEX.
- **Audio is the best new quiz.** Wikimedia Commons has a recording of 1,865 of our entries. Of the 1,781 files checked,
  996 are CC0 or public domain, and the rest are CC BY or CC BY-SA.
- **Pictures work for concrete nouns only.** Wikidata leads to a picture for up to 776 of our 1,404 nouns. Each has its
  own licence, and some show the wrong thing, so a person has to pick them.
- **No other clear sentence source suits this learner as well as Tatoeba.** Wikipedia, Wikinews, Wikibooks and
  Wikivoyage raise the count of entries with three sentences from 1,880 to 2,554, but the sentences are encyclopedic.
- **Common Voice's CC0 label cannot be taken at face value.** One group of its Czech sentences, recorded as an old
  theatre play, comes from _Fight Club_. Only the sentences recorded as the contributor's own work are clear, and they
  add little.
- **Matching needs no non-commercial tool.** Wiktionary's inflected forms find three Tatoeba sentences for 1,864 entries,
  against 1,766 with MorphoDiTa, though with more false matches.
- **Words can be ordered by how often they occur in Tatoeba.** No further source or licence is needed.
- **Keep one data file per source.** It is the simplest way to keep each licence with its own data.

## The sources in three classes

### 1. Clear: credit, and for some share-alike

| Source                                 | Licence                       | Gives                                          | Ours                                  |
| -------------------------------------- | ----------------------------- | ---------------------------------------------- | ------------------------------------- |
| Czech Wiktionary, without quotations   | CC BY-SA 4.0                  | definitions, examples, forms, opposites        | 2,594 defined (round one)             |
| Tatoeba                                | CC BY 2.0 FR                  | everyday sentences, English pairs              | 1,766 with 3 or more (round one)      |
| English Wiktionary, without quotations | CC BY-SA 4.0                  | English glosses, examples, aspect, forms       | 2,649 with a gloss                    |
| Wikimedia Commons, audio               | per file, mostly CC0 or CC BY | one spoken word per file                       | 1,865                                 |
| Wikimedia Commons, pictures            | per file                      | a picture, found through Wikidata              | up to 776 nouns                       |
| Wikidata                               | CC0                           | short Czech descriptions, some inflected forms | 777 nouns with a description          |
| Czech Wikipedia                        | CC BY-SA 4.0                  | first sentence of an article; long texts       | 2,240 with 3 or more, from an extract |
| Wikibooks, Wikivoyage                  | CC BY-SA 4.0                  | non-fiction and travel sentences               | 1,760 and 732 with 3 or more          |
| Wikinews                               | CC BY 4.0                     | news sentences                                 | 1,220 with 3 or more                  |
| Global Voices in Czech                 | CC BY 3.0                     | translated news                                | 278 with 3 or more, from 30 posts     |
| Wikisource, works out of copyright     | public domain                 | old literature                                 | not measured                          |
| Common Voice, contributors' own work   | CC0                           | short everyday sentences                       | 364 with 3 or more                    |
| UniMorph Czech, the `ces` file         | CC BY-SA 3.0                  | inflected forms                                | 1,024 with forms                      |

### 2. Clear, but non-commercial

| Source                                        | Licence         | Note                                                      |
| --------------------------------------------- | --------------- | --------------------------------------------------------- |
| VALLEX, DeriNet, Czech WordNet                | CC BY-NC-SA     | round one                                                 |
| FicTree (also in Universal Dependencies)      | CC BY-NC-SA 4.0 | its README mentions agreements with the copyright holders |
| MorfFlex, the UniMorph file made from it      | CC BY-NC-SA 4.0 | forms                                                     |
| MorphoDiTa and UDPipe models                  | CC BY-NC-SA     | tools for matching                                        |
| Etalon                                        | CC BY-NC-SA 4.0 | its record does not say what the texts' owners agreed to  |
| Prague Dependency Treebank, PCEDT (UD copies) | CC BY-NC-SA     | PDT-C is 4.0, PCEDT is 3.0; the texts' owners not checked |

### 3. Labelled open, but doubtful: exclude

| Source                                         | Label                    | Why it is doubtful                                                                         |
| ---------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------ |
| Common Voice, "theatre play" sentences         | CC0                      | text of _Fight Club_ (see question 2)                                                      |
| Common Voice, Wikipedia extract                | CC0                      | the authors licensed it as CC BY-SA, and the file has no article links to credit them with |
| Common Voice, Europarl extract                 | CC0                      | the corpus says only "We are not aware of any copyright restrictions of the material"      |
| Common Voice, the rest of the collector's file | CC0                      | source missing, or only a general confirmation, or a news site                             |
| UD Czech-CAC                                   | CC BY-SA 4.0             | press articles of the 1970s and 1980s; its README does not mention the publishers' consent |
| UD Czech-PUD                                   | CC BY-SA 4.0             | partly translated news; its README does not mention the publishers' consent                |
| CWC2011                                        | CC BY 3.0                | text crawled from other people's sites (round one)                                         |
| Quotations in both Wiktionaries                | CC BY-SA 4.0 on the page | other people's texts, used there as quotations                                             |
| wordfreq, as a converted data file             | CC BY-SA 4.0             | the author says it may not be converted to a plain file (see question 4)                   |
| OpenSubtitles word counts (FrequencyWords)     | CC BY-SA 4.0             | the label is from the person who counted; the subtitles are other people's                 |

## 1. What each licence asks of this project

### Czech and English Wiktionary: CC BY-SA 4.0

**Credit by link is enough.** Wikimedia's terms say that whoever reuses a page agrees to credit its authors in one of
three ways, the first being "Through hyperlink (where possible) or URL to the page or pages that you are reusing (since
each page has a history page that lists all contributors, authors and editors)"
([Terms of Use, section 7](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)). So each definition needs a link
to its entry, not a list of names.

**Say that it was changed, and name the licence.** The same section: "you agree to clearly indicate that the original
work has been modified", and "For each copy or modified version that you distribute, you agree to include a licensing
notice stating which license the work is released under, along with either a hyperlink or URL to the text of the license
or a copy of the license itself." Leaving out senses or shortening a definition counts as a change.

**Share-alike covers what is made from the text, not the whole site.** The licence puts the duty on "Adapted Material You
produce" ([section 3(b)](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt)). Read plainly:

- **The data file: yes.** It is a modified selection of the entries. Section 4(b) adds that a database holding a
  substantial part of another one is itself adapted material, "but not its individual contents". Release the file under
  CC BY-SA 4.0.
- **The site's code: no.** It is not based on the dictionary text. It can have any licence, or none.
- **The page: only the text shown.** Creative Commons says that including licensed material in a collection "does not
  change the license applicable to the original material" ([FAQ](https://creativecommons.org/faq/)). The page has to show
  the credit and must not restrict copying of that text.
- **The built bundle** contains the data file, so the notice has to travel with it. A credit in the page does that.

**Leave quotations out.** English Wiktionary says that for outside material "copyright holders of that material retain
their rights", and gives "Quoting a sentence from a contemporary author" as an example of fair use
([Copyrights](https://en.wiktionary.org/wiki/Wiktionary:Copyrights), a page that calls itself an outdated draft). The
Czech edition has no such page of its own: its copyright page only points to Wikipedia. The filter is simple, because the
extract marks examples that have a reference: 13,540 of 28,248 Czech examples have one. A quotation entered without its
reference would still slip through.

### Tatoeba: CC BY 2.0 FR

**The author's name has to be given.** Tatoeba: "using, reusing, modifying and distributing the sentence is only allowed
if the name of the author is cited" ([terms, 6.2](https://tatoeba.org/en/terms_of_use)). The licence is in French
([legal code, article 4](https://creativecommons.org/licenses/by/2.0/fr/legalcode)) and asks for:

- the author's name or pseudonym: "Il doit communiquer le nom de l'Auteur Original ou son éventuel pseudonyme s'il est
  indiqué";
- the address of the work where one was given, "dans la mesure du possible";
- "une copie ou l'adresse Internet" of the licence with every copy;
- for a derived work, a note of how the original is used, such as "Traduction anglaise de l'Oeuvre par l'Auteur
  Original";
- all of it done "de manière raisonnable", but in a derived or collective work at least where, and as visibly as, similar
  information appears.

**Is a link enough?** Not safely. Version 4.0 says a link to a page with the details may do, but this version has no
such sentence and names the author's name first. Show the user name next to the sentence and link to the sentence.

**Is blanking a change to state?** The licence allows changes and has no separate duty to list small ones. Saying it
costs one line, so say it. Better still, store the sentence unchanged and blank it only on the page. Then the
data file holds the original text, and the full sentence can be shown after the answer.

**The name in the export is the sentence's current owner.** Whether that is always the person who wrote it is unverified.
One Czech sentence of 90,381 has no owner; skip it.

### The non-commercial ones: CC BY-NC-SA

They ask for the same credit, notice of changes and share-alike, and add one limit. Use must be "not primarily intended
for or directed towards commercial advantage or monetary compensation"
([CC BY-NC-SA 4.0, section 1](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.txt)). A free page without
advertising fits. Two effects outlast that:

- the data file has to be CC BY-NC-SA too, so nobody may reuse it commercially;
- such text cannot be merged into a text made from CC BY-SA material, because each licence demands itself for the result.

### One file or several

Creative Commons: "If the combination does not create an adaptation, then you may combine any CC-licensed content so long
as you provide attribution and comply with the NonCommercial restriction if it applies"
([FAQ](https://creativecommons.org/faq/)). A list of definitions and sentences side by side looks like such a
combination, so **one file with CC BY 2.0 FR and CC BY-SA 4.0 items appears to be allowed** if every item says which
licence it has. Even as an adaptation it should work, because CC BY material may go into a work under CC BY-SA.

**Separate files are still safer:** the share-alike file is plainly separate, nobody has to work out which line has which
licence, and a source can be dropped by deleting a file. The page can join them by word, as it already joins other
datasets.

### Proposed credit text and fields

`Source` in `src/sources/source.ts` has `license` and, for each pool, `credits`: the text that applies to all of its data.
What is missing is credit per item.

| File                 | Fields per item                                                                                                       |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Wiktionary, Czech    | `word`, `partOfSpeech`, `page` (title), `revision` or dump date, `definitions`                                        |
| Wiktionary, English  | the same, with glosses                                                                                                |
| Tatoeba              | `id`, `text` (unchanged), `author`, the span to blank, optionally the English sentence with its own `id` and `author` |
| Commons audio, image | `file`, `author`, `license`, `licenseUrl`, `changed` (converted or cropped)                                           |

Beside a definition:

> Source: [Wikislovník, "žebřík"](https://cs.wiktionary.org/wiki/žebřík), its authors,
> [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Shortened.

Beside a sentence:

> Tatoeba [#338163](https://tatoeba.org/en/sentences/show/338163), vinhan,
> [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/). A word is blanked.

On the page's sources section, and in a notice next to the data files:

> Definitions come from Wikislovník, the Czech Wiktionary, and were selected and shortened. The definitions file is
> available under CC BY-SA 4.0. Sentences come from Tatoeba, under CC BY 2.0 FR, each by the author named beside it. The
> quiz replaces one word with a gap.

An English sentence shown as a hint has its own author, who needs the same credit.

## 2. More sentences

Sentences of 4 to 15 words were matched as in round one, with MorphoDiTa. "With Tatoeba" is how many entries have three
or more from the two together. Tatoeba alone gives 1,766.

| Source                          | Sentences of 4 to 15 words | Ours, 3 or more | With Tatoeba | For this learner                             |
| ------------------------------- | -------------------------- | --------------- | ------------ | -------------------------------------------- |
| Common Voice, own work          | 1,249                      | 364             | see below    | good: short and colloquial, sometimes odd    |
| Wikipedia, through Common Voice | 332,774                    | 2,240           | 2,407        | poor: biographies, places, history           |
| Europarl, through Common Voice  | 94,691                     | 1,416           | 1,994        | poor: speeches in parliament                 |
| Wikibooks                       | 36,285                     | 1,760           | 2,156        | mixed: chemistry, recipes, games, tales      |
| Wikinews                        | 10,063                     | 1,220           | 1,980        | hard: news with many names                   |
| Wikivoyage                      | 4,784                      | 732             | 1,884        | fair: transport and sights, many names       |
| Global Voices, 30 posts         | 707                        | 278             | 1,784        | hard: politics, translated                   |
| UD CAC, training part           | 11,310                     | 1,273           | 1,978        | unsuitable: technical, 1970s politics        |
| UD PUD                          | 509                        | 220             | 1,784        | unsuitable: translated news and encyclopedia |

The last column is judgment from one random sample of 14 to 30 sentences per source.

**Added up, clear sources only, entries with three or more:**

| Sources                                                     | Entries |
| ----------------------------------------------------------- | ------- |
| Tatoeba                                                     | 1,766   |
| plus unreferenced examples from both Wiktionaries           | 1,863   |
| plus Common Voice, own work and named old works             | 1,880   |
| plus Wikinews, Wikibooks and Wikivoyage                     | 2,337   |
| plus Wikipedia, estimated from Common Voice's extract of it | 2,554   |

So the gain beyond Tatoeba is nearly all encyclopedic. Those sentences could fill gaps one word at a time, chosen by hand,
but should not be drawn at random.

### Mozilla Common Voice

- **Access.** The text is in the project's GitHub repo, in
  [`server/data/cs`](https://github.com/common-voice/common-voice/tree/main/server/data/cs), and needs no account. The
  release with recordings was not looked at.
- **Size.** 450,775 lines in three files: 342,052 from Wikipedia, 98,908 from Europarl and 9,815 from volunteers (the
  Sentence Collector, last exported in May 2023).
- **Licence.** "The majority of our sentence text in `/server/data` comes directly from user submissions in our Sentence
  Collector or they are scraped from Wikipedia using our extractor tool, and are released under a CC0 public domain
  Creative Commons license" ([README](https://github.com/common-voice/common-voice/blob/main/README.md)).
- **Wikipedia.** The extractor takes "max 3 sentences per article"
  ([cv-sentence-extractor](https://github.com/common-voice/cv-sentence-extractor)), and Mozilla speaks of "agreement from
  sources like Wikipedia"
  ([bulk submission guide](https://github.com/common-voice/common-voice/blob/main/docs/submitting-bulk-sentences.md)).
  Wikipedia's authors gave CC BY-SA, not CC0, and no document was found in which they agree to more. Take such sentences
  from Wikipedia itself, with a link.
- **Europarl.** The person who added it took it from the Europarl v7 corpus
  ([pull request](https://github.com/common-voice/common-voice/pull/2729)), whose page says only "We are not aware of any
  copyright restrictions of the material" ([statmt.org](https://www.statmt.org/europarl/)). Parliament's own notice does
  allow reuse, "provided that the entire item is reproduced and the source is acknowledged"
  ([legal notice](https://www.europarl.europa.eu/legal-notice/en/)). Single sentences are not entire items.

**The volunteers' sentences.** The current file has no sources, but an older export in the repo's history does
([October 2020](https://github.com/common-voice/common-voice/blob/461483c5/server/data/cs/sentence-collector.json)). It
covers 6,481 of the 9,815:

| Recorded source                                                  | Sentences | Use?                               |
| ---------------------------------------------------------------- | --------- | ---------------------------------- |
| the contributor's own work, invented sentences, own emails       | 1,375     | yes                                |
| named old works (Čapek, Karafiát and others), mostly "PD old 70" | 497       | yes, though the language is dated  |
| "theatre play (old enough to become public domain)"              | 672       | **no**                             |
| mozilla.cz and voice.mozilla.cz collections                      | 3,498     | no: no origin for single sentences |
| other or empty, including news sites                             | 439       | no                                 |
| not in the older export                                          | 3,334     | no: source unknown                 |

The "theatre play" group contains "První pravidlo Klubu rváčů je nemluvit o Klubu rváčů!", "Přichází Marla." and
"Moje krabice na klobouky Hemlig". That is _Fight Club_, a novel of 1996, so the recorded reason is wrong. It was noticed
only by reading a sample, and other groups may hide the same.

### Universal Dependencies

Each Czech treebank has a `LICENSE.txt` in [its repo](https://github.com/UniversalDependencies):

| Treebank | Licence         | Text                                                    |
| -------- | --------------- | ------------------------------------------------------- |
| PDTC     | CC BY-NC-SA 4.0 | the Prague Dependency Treebank                          |
| FicTree  | CC BY-NC-SA 4.0 | eight books, 1991 to 2007                               |
| PCEDT    | CC BY-NC-SA 3.0 | Wall Street Journal in Czech translation                |
| CAC      | CC BY-SA 4.0    | newspapers, administration, science, 1970s and 1980s    |
| CLTT     | CC BY-SA 4.0    | two accounting laws                                     |
| PUD      | CC BY-SA 4.0    | 1,000 translated sentences, news and Wikipedia          |
| Poetry   | CC BY-SA 4.0    | 29 poems of the 19th century                            |
| CzeSL    | CC BY-SA 4.0    | 1,600 sentences by learners of Czech, with their errors |

None suits a learner. CzeSL must not be used as model Czech.

### Wikimedia projects, Global Voices and old texts

- **Licences**, from each wiki's own API: CC BY-SA 4.0 for Wikipedia, Wikibooks, Wikivoyage and Wikisource, and CC BY 4.0
  for Wikinews (for example
  [Wikinews](https://cs.wikinews.org/w/api.php?action=query&meta=siteinfo&siprop=statistics%7Crightsinfo&format=json)).
  Whether older Wikinews articles have an earlier licence is unverified.
- **Size.** Wikinews has 9,267 articles, Wikibooks 1,578, Wikivoyage 664. Their
  [dumps](https://dumps.wikimedia.org/) are 1 to 6 MB. Czech Wikipedia's is 1.3 GB and was not downloaded.
- **Global Voices.** "Unless otherwise stated, all content created by Global Voices is published under a Creative Commons
  Attribution-Only license", with the author's name and a link to the story
  ([attribution policy](https://globalvoices.org/about/global-voices-attribution-policy/)). The site links to CC BY 3.0.
  The newest Czech post in its feed is from February 2022.
- **Wikisource** marks works out of copyright "PD old 70". A chapter of Karafiát's _Broučci_ has short sentences, but
  old-fashioned ones: "Však toho mnoho neměli.", "Maminka se za nimi dívala a srdce jí plesalo." Wrong model for a
  learner.

### Examples in English Wiktionary

732 of our entries have an unreferenced example with an English translation. 443 have one of 4 to 15 words, and only 69
have three. Few, but among the best found: short, natural and tied to a sense. "Stařec otevřel dveře do kuchyně." /
"The old man opened the kitchen door."

## 3. More definitions, pictures and sound

### English Wiktionary's Czech entries

Extract from [kaikki.org](https://kaikki.org/dictionary/Czech/index.html), 246 MB, dated 2026-10-30. The page marks this
file as deprecated, so a script should read the raw data instead. It has 70,105 words, of which 46,906 have a real gloss;
the others only point to a base form.

| List         | Words     | With a gloss | Gloss of 3 or more words |
| ------------ | --------- | ------------ | ------------------------ |
| nouns        | 1,404     | 1,278        | 551                      |
| verbs        | 581       | 488          | 355                      |
| adjectives   | 413       | 337          | 108                      |
| proper nouns | 362       | 231          | 225                      |
| adverbs      | 167       | 140          | 68                       |
| other lists  | 189       | 175          | 82                       |
| **all**      | **3,116** | **2,649**    | **1,389**                |

- **Quality.** These are translations with a short hint, not definitions: `hadice` is "hose (flexible tube conveying
  water or other liquid)", `výjimka` is just "exception". Clear and correct in a sample of 45, but a quiz made of them is a
  translation quiz.
- **Where it helps.** The hint in brackets separates meanings, which a bare word pair does not. For a beginner who cannot
  yet read a Czech definition it is a fair fallback. With the Czech edition, 2,821 entries have one or the other.
- **Aspect pairs.** 370 of our verbs have a counterpart named, 341 of them exactly one. In 66 pairs both verbs are in our
  list (`koupit`, `kupovat`). Some are not true pairs (`vědět` and `dovědět`, `točit` and `otočit`), so a person must
  check them. VALLEX has 225 of our verbs with both aspects.
- **Opposites.** 342 entries have one here and 503 in the Czech edition; 615 in either.
- **Effort:** small. It is the same format as the Czech extract.

### Wikidata

CC0: "All structured data (i.e. the main, Property, Lexeme, and EntitySchema namespaces) is released into the public
domain under Creative Commons Zero" ([Wikidata:Licensing](https://www.wikidata.org/wiki/Wikidata:Licensing)). Items were
looked up by Czech label, only those with 20 or more linked wiki pages, for the nouns.

- 877 of 1,404 nouns match an item, 777 with a Czech description, 606 with one of three or more words.
- Descriptions are short but often usable: `konev` "nádoba na zalévání rostlin", `průvodčí` "člen posádky autobusu, vlaku
  nebo jiného prostředku veřejné hromadné dopravy". Others are too vague: `banka` "finanční instituce", `samota` "pocit".
- The label can match the wrong thing. `pes` led to a genus of South American foxes.
- Better as a second clue than as the only one.

### First sentences of Czech Wikipedia

CC BY-SA 4.0, credited by link. In a sample of 40 nouns, about half gave a usable definition: "Křeslo je druh sedacího
nábytku, který slouží k odpočinku." Six led to a page listing meanings, one had no page, and automatic cutting broke
several at an abbreviation. The word always comes first and has to be blanked, and the style is harder than
Wiktionary's. Useful by hand for a word with no definition.

### Pictures

731 nouns have a picture by the label route and 776 when Wikidata's lexemes are added. Licences of 150 pictures drawn at
random:

| Licence                   | Of 150 |
| ------------------------- | ------ |
| public domain or CC0      | 53     |
| CC BY, any version        | 24     |
| CC BY-SA, any version     | 70     |
| other (GFDL, FAL, custom) | 3      |

- **What it takes.** Each file's author, licence and link have to be stored and shown. Commons warns that "the Wikimedia
  Foundation does not provide any warranty regarding the copyright status or correctness of licensing terms"
  ([reuse guide](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)). Photos of recognisable
  people raise questions beyond copyright, so avoid them. Using only public domain and CC0 files would leave about a
  third.
- **Fit.** Good for things, animals and food. Poor for abstract nouns: judging by the file names, `radost` is a photo of
  a woman and `zájem` one of workers. The pictures themselves were not looked at. Several names suggest historical
  photos or odd examples.
- **Effort:** large. Every picture needs a look, resizing, and room in the repo. A first set of 100 to 200 nouns is
  realistic.

### Audio

Commons has 6,621 files in
[Lingua Libre pronunciation-ces](https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-ces) and 3,220 in
[Czech pronunciation](https://commons.wikimedia.org/wiki/Category:Czech_pronunciation). Files were matched to our words by
name, together with those linked from English Wiktionary. A reflexive verb counts if the plain verb is recorded.

| List         | Words | With a recording |
| ------------ | ----- | ---------------- |
| nouns        | 1,404 | 918              |
| verbs        | 581   | 378              |
| adjectives   | 413   | 196              |
| proper nouns | 362   | 75               |
| adverbs      | 167   | 128              |
| other lists  | 189   | 170              |
| **all**      | 3,116 | **1,865**        |

One file per word was then checked, taking Lingua Libre first: 1,781 files.

| Licence            | Files |
| ------------------ | ----- |
| CC0, public domain | 996   |
| CC BY 2.0 FR       | 627   |
| CC BY-SA 4.0, 3.0  | 135   |
| CC BY 4.0          | 23    |

- **Credit.** Few people made nearly all of them, so one credits list on the page could name them, but keep author and
  licence per file.
- **Size.** 111 MB as uploaded, mostly WAV, 63 kB on average. They need converting to a small format, which has to be
  stated as a change. The size after that was not measured.
- **Sound quality was not checked.** Nobody has listened to them.
- **Quiz:** hear the word, type it. It tests spelling and hearing, has one right answer apart from words that sound
  alike, and needs no definition. The recording can also play after the answer in the other quizzes.
- **Effort:** medium.

## 4. Frequency and difficulty

- **Our own count from Tatoeba** is the cleanest. A count of words is not anyone's text (a lay reading), and Tatoeba is used already. Over
  the 2,135 entries that occur in it, the order agrees well with a list counted from film subtitles (rank correlation
  0.83; Wikipedia against the same list: 0.48). Its top nouns are `práce`, `dítě`, `kniha`, `den`, `auto`, and
  Wikipedia's are `město`, `doba`, `válka`, `rok`, `část`. 981 entries never occur and go last.
- **wordfreq.** Its README says it "includes data files that may be redistributed under a Creative Commons
  Attribution-ShareAlike 4.0 license", and it lists 3,020 of our entries. But under "Can I convert wordfreq to a more
  convenient form for my purposes, like a CSV file?" the author answers "No. The CSV format does not have any space for
  attribution or license information, and therefore does not follow the CC-By-SA license"
  ([README](https://github.com/rspeer/wordfreq/blob/master/README.md)). A committed file with the credit in it may well be
  allowed, but the author objects, so leave it out. The author also requires credit as "Robyn Speer", and the
  data stops at 2021.
- **FrequencyWords** counts OpenSubtitles 2018, "CC-by-sa-4.0 for content"
  ([README](https://github.com/hermitdave/FrequencyWords)). 2,186 of our entries are in its Czech list of 50,000. Used
  here only as a comparison.
- **Difficulty.** Still no openly licensed list with CEFR levels.

## 5. Matching inflected forms

| Data                       | Licence         | Ours with forms | 3 or more Tatoeba sentences |
| -------------------------- | --------------- | --------------- | --------------------------- |
| Czech Wiktionary           | CC BY-SA 4.0    | 2,345           | 1,791                       |
| English Wiktionary         | CC BY-SA 4.0    | 2,498           | 1,846                       |
| UniMorph, `ces` file       | CC BY-SA 3.0    | 1,024           | 1,569                       |
| the three together         |                 | 2,661           | 1,864                       |
| MorphoDiTa, for comparison | CC BY-NC-SA 4.0 | any             | 1,766                       |

- **Clearly open data is enough.** Of 2,867 entries in the lists that inflect, 2,562 have forms. Adding Wikidata's forms
  (CC0) brings entries with forms from any of these sources to about 2,700. The rest could be written by hand.
- **It makes more mistakes.** Of the matches made by forms alone, 76% agree with MorphoDiTa, and they find 85% of
  what it finds. A form often belongs to two words (`mysl`, "mind", and the forms of `myslet`). 1,791 entries share at
  least one form with another. As a person picks the sentences anyway, that is a nuisance, not a blocker.
- **Filter the extract.** English Wiktionary's form lists contain notes ("not used in present form") and compound forms.
  Taking them word by word put `the` and `byla` among the forms of a verb.
- **UniMorph** has two files. `ces` comes from Wiktionary, CC BY-SA. `ces.xz` comes from MorfFlex, CC BY-NC-SA
  ([README](https://github.com/unimorph/ces)). The first adds little to Wiktionary.
- **MorfFlex** ([record](http://hdl.handle.net/11234/1-3186)), **MorphoDiTa's**
  ([manual](https://ufal.mff.cuni.cz/morphodita/users-manual)) and **UDPipe's**
  ([models](https://ufal.mff.cuni.cz/udpipe/2/models)) Czech models are CC BY-NC-SA. Whether the licence of a tool reaches
  the sentences chosen with it stays open, and with the forms above it need not be settled.

## What the filters leave

Counted for the ten lists without proper nouns, 2,754 entries. Only Czech Wiktionary and Tatoeba were used, and
Wiktionary's own forms did the matching, so nothing here depends on a non-commercial tool.

### The funnel

| Step                                                      | Entries |
| --------------------------------------------------------- | ------- |
| Has its own Wiktionary entry, in the right part of speech | 2,283   |
| Has a usable definition                                   | 1,849   |
| Also has 3 or more sentences                              | 1,221   |
| Of those, nouns, verbs, adjectives and adverbs            | 1,127   |

- **A usable definition** has three words or more, does not contain the word's stem, and is not marked archaic, rare or
  regional. For 1,245 entries every current meaning is usable; for the rest, some meanings have to be left out.
- **A usable sentence** is a Tatoeba sentence of 4 to 12 words, owned by a self-declared native speaker, with no word from
  a short list of crude or grim ones, or an unreferenced Wiktionary example. A form that two Wiktionary words share is not
  used to match. That loses sentences but avoids wrong ones.
- 53 reflexive verbs have only the plain verb's entry (`koulet se` under `koulet`) and were left out.

### Do the clues point to one word?

A blind test: 120 random words (60 nouns, 30 verbs, 20 adjectives, 10 adverbs) from those that passed, three random
sentences each, the part of speech, and the gender or aspect. Three separate AI agents each saw one version of the cards
and gave up to three guesses, without looking anything up.

| Clue             | First guess right | Among three guesses |
| ---------------- | ----------------- | ------------------- |
| Definitions only | 103 (86%)         | 114 (95%)           |
| Sentences only   | 104 (87%)         | 113 (94%)           |
| Both             | 115 (96%)         | 120 (100%)          |

- **The two clues complete each other.** `spaní` and `pračka` were missed from the definitions and found with the
  sentences.
- **What stays ambiguous is near-synonyms.** With both clues the five misses were `matka` for `maminka`, `tančit` for
  `tancovat`, `velký` for `ohromný`, `psaný` for `napsaný` and `člověk` for `muž`. The quiz needs a reply for a word that
  fits but is not the one meant.
- **Wiktionary's synonyms help, but not fully.** They cover `tančit` but not `matka` or `velký`, so some have to be
  added by hand.
- **Adjectives are the weakest from definitions alone** (13 of 20).
- **Limits.** The guessers know far more Czech than a learner, and may know these public texts. So the test measures
  whether a clue is ambiguous, not how hard it is. It is one sample of 120. It also corrects round one, which judged from
  40 words that random sentences point to the word about two thirds of the time.

### A list to start from

885 of the 1,127 have six or more Tatoeba sentences, enough to choose from. These are the 300 of them that occur most
often in Tatoeba. 244 have a recording named in Wiktionary. A person still has to read each card: very general words
(`být`, `mít`, `dát`) make poor cards however many sentences they have.

- **Nouns (118):** člověk, práce, kniha, život, škola, čas, pravda, problém, přítel, jazyk, město, dům, věc, sestra, jídlo, místo, týden, doba, stůl, bratr, kočka, voda, rodič, dveře, rodina, film, noc, večer, vlak, otázka, dívka, rok, autobus, pomoc, ruka, muž, dopis, cesta, peníze, chyba, věta, slovo, angličtina, zima, jméno, francouzština, dcera, strom, zahrada, okno, oko, hlad, postel, žena, pes, dárek, zvíře, chlapec, den, televize, zkouška, hlava, hodina, místnost, oběd, kancelář, úkol, telefon, počítač, hudba, doktor, pondělí, ulice, zpráva, schůze, konec, obchod, chvíle, pravidlo, zub, odpověď, pták, letadlo, odpoledne, léto, neděle, číslo, smysl, krabice, láska, přítelkyně, hra, nádraží, policie, restaurace, soused, knihovna, říjen, vejce, klíč, brýle, manžel, pořádek, kamarád, chuť, kluk, déšť, jezero, loď, výsledek, právo, víkend, hotel, kůň, sklenice, potřeba, letiště, nůž
- **Verbs (125):** mít, být, chtít, udělat, jít, dělat, mluvit, dát, vidět, přijít, potřebovat, říkat, koupit, čekat, moct, stát se, pracovat, dostat, líbit se, začít, učit, vzít, chodit, zůstat, stát, učit se, zdát se, pomoct, věřit, myslet, vrátit se, vypadat, zapomenout, hrát, nechat, bát se, žít, jet, spát, zeptat se, dát se, umět, dělat se, slyšet, vzít si, jíst, napsat, číst, pocházet, podívat se, ukázat, připravit, rozhodnout, dívat se, cítit, počkat, zavolat, znát, sedět, trvat, navštívit, psát, vysvětlit, změnit, lhát, otevřít, hledat, pamatovat, dávat, pít, začínat, milovat, strávit, jezdit, půjčit, poslouchat, zaplatit, pamatovat si, narodit se, potkat, brát, hrát si, poslat, plavat, sníst, souhlasit, pomáhat, zjistit, držet, přemýšlet, bavit, kouřit, přečíst, pozvat, studovat, přát, zpívat, přinést, skončit, odpovědět, postavit, používat, platit, přesvědčit, běžet, chovat se, nosit, vyhodit, patřit, sledovat, vybrat, dojít, ležet, položit, umýt, vstávat, znamenat, bavit se, vyjít, vést, vyprávět, cestovat, volat, rozumět, těšit
- **Adjectives (27):** jiný, velký, poslední, krásný, dobrý, celý, důležitý, příští, špatný, minulý, dlouhý, bohatý, plný, unavený, hezký, oblíbený, mladý, možný, silný, drahý, ostatní, domácí, správný, hloupý, cizí, hotový, nerad
- **Adverbs (30):** už, ještě, tam, nikdy, tady, teď, hodně, včera, dlouho, příliš, zítra, pozdě, někdy, doma, dost, právě, zase, pouze, ven, hned, zde, spolu, mnohem, pryč, venku, proto, nakonec, konečně, poprvé, dovnitř

## Quizzes the clear sources support

1. **Definitions with sentences as hints:** Czech Wiktionary and Tatoeba, as in round one. The English gloss can be a last
   hint.
2. **Listening:** hear a word and type it. Commons audio, 1,865 entries.
3. **Aspect pairs:** English Wiktionary, at most 370 verbs, after a check by hand.
4. **Opposites:** both Wiktionaries, 615 entries, after a check by hand.
5. **Picture to word:** Commons, 100 to 200 concrete nouns to start with.
6. **Sentence with its translation:** Tatoeba pairs, with the examples from English Wiktionary.

## Open points

- **The repo has no licence file.** Share-alike data needs a notice beside it that says which files are CC BY-SA 4.0.
- **Etalon** is in class 2 on the strength of its label. Its record does not say what the publishers of the texts agreed
  to. It also resembles the corpora the owner ruled out, so it needs a decision before use.
- **Wikipedia** was measured only through Common Voice's extract, at most three sentences per article. The full text
  would cover more.
- **Unverified:** whether Tatoeba's export names the writer or a later owner; the address form of a Tatoeba sentence (the
  site did not serve the page to a script); older Wikinews licences; the sound quality of the recordings and their size
  after conversion; Lingua Libre's own licence page (the site did not answer).

## How the numbers were computed

Counted on 2026-12-24 with throwaway scripts that are not in the repo. The lists hold 3,116 entries; a word in two lists
counts twice.

- **Sentences:** split at sentence ends, duplicates removed, 4 to 15 words. Tagged with MorphoDiTa and its Czech model
  250909, matched by lemma and, for nouns, verbs, adjectives and adverbs, by part of speech. A reflexive verb also needs
  `se` or `si`. The same script gave round one's 1,766 for Tatoeba. Sentences from the Wikimedia dumps come from a
  rough removal of wiki markup.
- **Glosses:** matched under the same part of speech. Entries that only point to another form are left out.
- **Pictures:** the Wikidata query service, then Commons for the licences of a random 150.
- **Audio:** file names in the two categories plus the files in the English Wiktionary extract, then one Commons lookup
  per file for its licence.
- **Matching by form:** only single-word forms, compared without regard to capitals. The 76% and 85% are over nouns, verbs,
  adjectives, adverbs and proper nouns, without reflexive verbs.
- **Frequency:** Spearman's rank correlation over entries that occur in Tatoeba, summing each entry's forms in the
  subtitle list.

## Sources

- Licences: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt),
  [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/legalcode),
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.txt),
  [Creative Commons FAQ](https://creativecommons.org/faq/)
- Wikimedia: [Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use),
  [English Wiktionary copyrights](https://en.wiktionary.org/wiki/Wiktionary:Copyrights),
  [Wikidata licensing](https://www.wikidata.org/wiki/Wikidata:Licensing),
  [Commons reuse guide](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia),
  [dumps](https://dumps.wikimedia.org/)
- Tatoeba: [terms](https://tatoeba.org/en/terms_of_use), [downloads](https://tatoeba.org/en/downloads)
- Common Voice: [repo](https://github.com/common-voice/common-voice),
  [sentence extractor](https://github.com/common-voice/cv-sentence-extractor)
- Europarl: [corpus](https://www.statmt.org/europarl/),
  [Parliament's legal notice](https://www.europarl.europa.eu/legal-notice/en/)
- [Universal Dependencies](https://github.com/UniversalDependencies), [UniMorph Czech](https://github.com/unimorph/ces),
  [Global Voices](https://globalvoices.org/about/global-voices-attribution-policy/),
  [wordfreq](https://github.com/rspeer/wordfreq), [FrequencyWords](https://github.com/hermitdave/FrequencyWords)
- LINDAT records: [Etalon](http://hdl.handle.net/11234/1-3698), [FicTree](http://hdl.handle.net/11234/1-2517),
  [MorfFlex](http://hdl.handle.net/11234/1-3186), [MorphoDiTa models](http://hdl.handle.net/11234/1-5985)
