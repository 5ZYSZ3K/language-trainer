# Sources for German word quizzes, and a German SYN2020

Research note, 2026-12-27. The owner wants words from definitions and words from sentences for German, and a corpus to
check German forms in, as SYN2020 is used for Czech. The Czech research is in [Sources for vocabulary
quizzes](vocabulary-quiz-sources.md) and [Openly licensed sources for vocabulary quizzes](vocabulary-open-sources.md).
What they established about the licences of Wiktionary, kaikki.org and Tatoeba is not repeated. The same test applies: a
source needs an explicit open licence that allows redistribution in a public repo.

The licence sections are a lay reading, not legal advice. "Unverified" marks what was not confirmed from a primary
source. "Search excerpt" marks a page that was read only as quoted by a search engine, because it refused or was not to
be fetched by a script. "Judgment" is ours.

## Outcome

- **Definitions: the German Wiktionary**, through the kaikki.org extract (CC BY-SA 4.0). It defines **1,929 of 1,964
  ordinary words (98%)** taken from the Goethe B1 list, and 1,892 (96%) have a meaning of three words or more outside
  the blanks. The Czech edition defined 83% of our Czech lists.
- **Sentences: Tatoeba** (CC BY 2.0 FR). 521,068 German sentences have 4 to 12 words and a self-declared native owner.
  **1,785 of the 1,964 words (91%) have three or more**, also after the rule against shared forms. 1,754 (89%) have
  both.
- **The words: this is the gap.** No list by level was found that may be republished. The Goethe lists are all rights
  reserved, and the other graded lists are non-commercial or state no licence. What can be used is the owner's own
  vocabulary, as for Czech, ordered by our own count from Tatoeba. One open starter list exists: 1,454 words on a
  project page of the German Wiktionary.
- **A German SYN2020: none is as good on every point.** The closest that can be used exactly as SYN2020 is used today
  are two German corpora **in the same KonText**: InterCorp (lemma, case, number, but mostly translations) and Araneum
  Germanicum (1.2 billion words of web text, no case). Both answered anonymous queries. **DWDS** has the best balanced
  corpus, but forbids scripts and has asked for a login since June 2026. **DeReKo through KorAP** is by far the largest,
  and its makers document counting without a login, but its `robots.txt` shuts out this kind of agent.
- **Which forms are correct: Duden and the official rules, read by a person**, with grammis for the reasons. None may be
  copied or read by a script. For a program, only **Wiktionary's own inflection tables** (CC BY-SA 4.0) are open,
  complete and current. They are not an authority.
- **The Czech rules do not carry over whole.** The largest differences: separable verbs split in 40% of their sentences,
  reflexive verbs have no entry of their own and a pronoun that changes, and 1.7% of the sentences use the spelling from
  before 1996 (_What German needs that Czech did not_).

## Comparison

| Source                            | Gives                                  | Licence                              | Republish?                    | Read by a program?   | Verdict                  |
| --------------------------------- | -------------------------------------- | ------------------------------------ | ----------------------------- | -------------------- | ------------------------ |
| German Wiktionary (kaikki.org)    | definitions, forms, synonyms, examples | CC BY-SA 4.0                         | yes, share alike              | yes, one file        | **use**                  |
| Tatoeba, German                   | short sentences with authors           | CC BY 2.0 FR                         | yes, naming the author        | yes, one file        | **use**                  |
| OdeNet 1.3                        | synonym sets, 1,136 definitions        | CC BY-SA 4.0                         | yes, share alike              | yes                  | synonyms at most         |
| OpenThesaurus                     | synonym sets                           | CC BY-SA 4.0 or LGPL                 | yes                           | yes                  | synonyms at most         |
| WikDict                           | translations                           | CC BY-SA 4.0                         | yes                           | yes                  | no German definitions    |
| GermaNet                          | word net                               | academic licence                     | no                            | after signing        | no                       |
| DWDS dictionary                   | full entries, examples                 | reserved                             | no                            | only with permission | look up by hand          |
| Duden                             | full entries, forms                    | reserved                             | no                            | paid API             | look up by hand          |
| Leipzig Corpora                   | sentences, word counts                 | CC BY for the downloads              | by its label                  | yes                  | doubtful, not measured   |
| Goethe lists A1 to B1             | words by level                         | reserved                             | no                            | PDF                  | guide for the owner only |
| DAFlex, GerVLPro                  | words by level                         | none stated; non-commercial research | no                            | partly               | no                       |
| DeReWo, DeReKoGram                | words by frequency                     | CC BY-NC-ND; DeReKo licence          | no                            | yes                  | no                       |
| KonText: InterCorp, Araneum       | counts by lemma, form and tag          | CNC conditions                       | counts, with the source named | as SYN2020           | **use for counts**       |
| KorAP: DeReKo                     | counts over 30 billion tokens          | scientific, non-commercial           | counts, with the source named | R and Python clients | by the owner, by hand    |
| UniMorph, Zmorge, german-pos-dict | inflected forms                        | CC BY-SA 3.0, 3.0 and 4.0            | yes, share alike              | yes                  | cross-check              |

## 1. Definitions

### German Wiktionary

**Access.** [Raw data page](https://kaikki.org/dewiktionary/rawdata.html), file
<https://kaikki.org/dewiktionary/raw-wiktextract-data.jsonl.gz>: 313,595,390 bytes compressed, 2.9 GB unpacked,
extracted on 2026-12-18 from the dump of 2026-12-01. The page says it is updated "usually at least once a week". It is
the same format as the Czech file, eight times larger. As for Czech, the per-language files are marked deprecated, so
read the raw file.

**Licence.** The wiki's API reports "Creative Commons Attribution-Share Alike 4.0"
([siteinfo](https://de.wiktionary.org/w/api.php?action=query&meta=siteinfo&siprop=rightsinfo%7Cstatistics&format=json)).
What that asks of this project is in the [Czech
note](vocabulary-open-sources.md#1-what-each-licence-asks-of-this-project).

**Size.** 1,349,311 records, 1,028,327 of them German. Most of those only name a form of another word. 155,266 German
spellings are a noun, verb, adjective or adverb of their own, and 154,459 of them have a definition.

**What a record holds:**

- **Glosses**, numbered, in German.
- **Labels**, as `tags` and `raw_tags`: `outdated`, `archaic`, `historical`, `regional`, `rare`, `colloquial`,
  `figurative`, `Austrian German` (1,882 meanings of the four parts of speech), `Swiss Standard German` (970). They need
  care. `Januar` has `Austrian German` and `rare` on its only meaning, so a rule like the Czech one for _out of use_
  would mark `Januar` as rare. Only 5 of the 1,929 words have nothing but meanings labelled so.
- **Forms**, with case, number, tense and person. Nouns have both genitives (`Buches`, `Buchs`), and `Junge` has the
  colloquial plurals `Jungs` and `Jungens`. A verb has up to several hundred, most of them compound tenses. The other
  gender's noun (`Musiker` under `Musikerin`), diminutives and notes (`Sg. 2. Pers.`) are in the same list and have to
  be filtered out.
- **Gender** as a tag, and the record of each homonym apart: `Bank` twice, with the plurals `Bänke` and `Banken`.
- **Separable verbs**: the label `trennbar`, and the split forms written out (`rufe an`, `rief an`).
- **Reflexive verbs**: only a label on the meaning. No verb has an entry beginning with `sich` (171 records do: all but
  one are phrases, such as `sich aufs Ohr hauen`).
- **Synonyms, antonyms, derived words**, tied to a meaning by number. As in the Czech export some phrases are broken
  into words: the synonyms of `erkälten` include `bekommen`, `kriegen` and `zuziehen`.
- **Examples**: 470,168 in all, 319,380 with a reference, so quotations. 813 of the 1,929 words have three or more
  unreferenced ones of 4 to 12 words.

**Coverage.** How the samples were chosen is in _How the numbers were computed_.

| Sample                                  | Words | Has a definition  | 3 or more words outside the blanks | Contains a form of the word |
| --------------------------------------- | ----- | ----------------- | ---------------------------------- | --------------------------- |
| Goethe B1, nouns                        | 1,638 | 1,604 (98%)       | 1,573 (96%)                        | 188                         |
| Goethe B1, verbs                        | 326   | 325 (99.7%)       | 319 (98%)                          | 30                          |
| Spoken-language rank 1 to 5,000, random | 500   | all, by selection | 475 (95%)                          | 71                          |
| Rank 5,001 to 20,000, random            | 500   | all, by selection | 479 (96%)                          | 34                          |

"Contains a form of the word" counts words of which any meaning does. The 35 missing words are mostly plurals entered
under their singular, country names, abbreviations, and Swiss or Austrian words.

**Quality** (judgment, from 40 random words). Good, and plainer than the Czech edition: `Cousine` is "Tochter von Onkel
oder Tante", `Tasse` "mit einem Henkel versehenes, kleines Trinkgefäß von mannigfaltiger Form". Weak ones exist:
`Freude` is only "positives Gefühl", `Montag` is defined by ISO 8601. Words have three meanings on average, many of them
technical, and some refer to others by number ("das unter [1] beschriebene Trinkgefäß"), as in Czech.

### The alternatives

- **DWDS.** The terms allow "Jegliche Nutzung der Inhalte des DWDS, einschließlich jedoch nicht beschränkt auf
  automatisierte Abfragen und Auswertungen (Crawlen, Parsen, Text- und Data-Mining) […] nur mit ausdrücklicher
  Genehmigung" ([terms](https://www.dwds.de/d/nutzungsbedingungen)). The [API](https://www.dwds.de/d/api) gives
  headwords, part of speech, a frequency from 0 to 6 and pronunciation, but no definitions. Good for looking a word up
  by hand.
- **Duden.** Sells an [API](https://www.duden.de/api) (search excerpt), and its `robots.txt` shuts out AI crawlers and
  points to a licence form. The terms of the free site could not be read. No open licence was found.
- **OdeNet.** CC BY-SA 4.0 ([repo](https://github.com/hdaSprachtechnologie/odenet)). Version 1.3 has 120,112 words in
  36,268 synonym sets, but only 1,136 definitions, counted in the file.
- **OpenThesaurus.** CC BY-SA 4.0 or LGPL, as a 1.6 MB text file
  ([download](https://www.openthesaurus.de/about/download)). Synonyms only. It could widen the near answers.
- **WikDict** converts translations from Wiktionary, CC BY-SA 4.0 ([about](https://www.wikdict.com/page/about)).
  **FreeDict** is a set of bilingual dictionaries too; it was not opened, so that is unverified.
- **GermaNet.** Free for academic institutions, for research, after signing; students go through their supervisor
  ([licences](https://uni-tuebingen.de/en/142828)). Not for this project.
- **Wikidata** has German glosses under CC0. How many was not measured. In Czech they were too short to guess from.

## 2. Example sentences

### Tatoeba

**Size.**
[`deu_sentences_detailed.tsv.bz2`](https://downloads.tatoeba.org/exports/per_language/deu/deu_sentences_detailed.tsv.bz2),
export of 2026-12-26, 17.8 MB: **790,323 sentences**, nearly nine times the Czech ones. 617,466 (78%) belong to one of
the 1,259 members who declare German at level 5 in `user_languages`. 47 have no owner. 521,068 of the native ones have 4
to 12 words.

**Coverage**, with sentences of 4 to 12 words by native owners:

| Sample                    | Words | 3 or more, any form | 3 or more, no shared form | Also a usable definition |
| ------------------------- | ----- | ------------------- | ------------------------- | ------------------------ |
| Goethe B1, nouns          | 1,638 | 1,500 (92%)         | 1,465 (89%)               | 1,440 (88%)              |
| Goethe B1, verbs          | 326   | 321 (98%)           | 320 (98%)                 | 314 (96%)                |
| Goethe B1, both           | 1,964 | 1,821 (93%)         | 1,785 (91%)               | 1,754 (89%)              |
| Wiktionary's starter list | 1,334 | 1,303 (98%)         | 1,261 (95%)               | 1,248 (94%)              |
| Rank 1 to 5,000           | 500   | 480 (96%)           | 417 (83%)                 | 404 (81%)                |
| Rank 5,001 to 20,000      | 500   | 393 (79%)           | 358 (72%)                 | 346 (69%)                |

The filter for crude words, the word family and hand exclusions were not applied, so the real figures will be lower. For
Czech, 1,364 of 2,553 words (53%) were left after all rules.

**Cautions.**

- **One member owns 183,454 sentences**, 30% of the native ones, and "Tom" or "Maria" is in 17% of the usable ones.
- **Old spelling.** 8,807 usable sentences (1.7%) have a word such as `daß`, `muß` or `Schloß`, which has been wrong
  since the spelling reform. 8,726 of them belong to one member, `Waldelfe`. The native flag does not catch it.

### The alternatives

- **Leipzig Corpora Collection.** The corpora offered for download are CC BY, and the rest of the project's data is CC
  BY-NC ([terms](https://wortschatz.uni-leipzig.de/en/usage), search excerpt; the server did not answer from here on
  2026-12-27). The sentences come from newspapers and web pages, so the label is given by the collector, not by the
  authors: the same doubt that ruled out CWC2011 for Czech. Its news sentences would also suit a learner less
  (judgment). Not measured.
- **DWDS examples.** Not possible. DWDS holds only a simple right to show the texts and says "Wir selbst dürfen dieses
  somit nicht vergeben". Only its blog corpus is CC BY-SA ([terms, FAQ](https://www.dwds.de/d/nutzungsbedingungen)).
- **Examples in Wiktionary.** Unreferenced ones could fill gaps, as noted above.
- Wikipedia, Wikinews and Common Voice were judged for Czech, and the reasons are the same. Not measured, since Tatoeba
  covers so much.

## 3. Where the words could come from

[Lists of the most used German words](german-frequency-lists.md) continues this section, with the owner's decision and a
correction to DeReWo's licence.

| List                                                                                                                                                                                                                                                              | Size                                  | What its licence allows                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Goethe-Zertifikat B1](https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf), [A2](https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_A2_Wortliste.pdf), [A1](https://www.goethe.de/pro/relaunch/prf/de/A1_SD1_Wortliste_02.pdf) | not counted in full                   | A2 and B1: "Das Werk und seine Teile sind urheberrechtlich geschützt", and may not be stored or put on a network without consent. The A1 file has no such notice, which is no permission |
| DWDS's version of them, as CSV and JSON                                                                                                                                                                                                                           | not opened                            | "urheberrechtlich (Goethe-Institut) geschützt" ([API page](https://www.dwds.de/d/api))                                                                                                   |
| [DAFlex](https://cental.uclouvain.be/cefrlex/daflex/), A1 to C2                                                                                                                                                                                                   | not stated                            | no licence stated                                                                                                                                                                        |
| [GerVLPro](https://github.com/noahmanu/gervlpro), A1 to C2                                                                                                                                                                                                        | 4,015                                 | "for noncommercial academic research" only                                                                                                                                               |
| DeReWo, by frequency                                                                                                                                                                                                                                              | up to 320,000                         | CC BY-NC-ND 3.0 DE for the 2009 list ([IDS record](https://ids-pub.bsz-bw.de/frontdoor/index/index/docId/5031), search excerpt); later versions unverified                               |
| DeReKoGram, by frequency                                                                                                                                                                                                                                          | from 43.2 billion tokens              | the DeReKo licence, non-commercial and academic ([paper](https://www.mdpi.com/2306-5729/8/11/170), search excerpt)                                                                       |
| [FrequencyWords](https://github.com/hermitdave/FrequencyWords), subtitles                                                                                                                                                                                         | 50,000                                | labelled CC BY-SA 4.0 by the person who counted; class 3 in the Czech note                                                                                                               |
| [Starter list on Wiktionary](https://de.wiktionary.org/wiki/Wiktionary:Projekt:Grundwortschatz_plus_Wiktionary_minimum)                                                                                                                                           | 1,454, of which 1,334 are ours to use | **CC BY-SA 4.0**                                                                                                                                                                         |
| Our own count from Tatoeba                                                                                                                                                                                                                                        | any                                   | **ours**: a count is not anyone's text (lay reading, as in the Czech note)                                                                                                               |

- **Nothing open says A1, A2 or B1.** Difficulty can only be approximated by frequency.
- **The starter list** is a discussion page last edited in 2016. It calls itself neither representative nor balanced,
  and it holds only 563 of the 1,964 Goethe words. OdeNet marks 1,385 entries as basic vocabulary, taken from a similar
  Wiktionary page. Either would put CC BY-SA text into `lists/`, which is under MIT today, so it would need a notice.
- **Looking a word up is not copying a list.** The owner may study from the Goethe lists and collect words from many
  places, as was done for Czech. Committing the lists, or a file made by filtering them, is what the notice forbids (lay
  reading).
- **What would do** (judgment): the owner's own German vocabulary in `lists/de/vocabulary/`, or, without one, the words
  that have a definition and three sentences, by our Tatoeba count, read through by hand.

## 4. A German SYN2020

|                           | SYN2020                                        | InterCorp v17ud, German | Araneum Germanicum Maius | DWDS core corpus      | DeReKo in KorAP                               |
| ------------------------- | ---------------------------------------------- | ----------------------- | ------------------------ | --------------------- | --------------------------------------------- |
| Size                      | 121.8 million tokens                           | 233 million             | 1.2 billion              | 121 million           | 30.4 billion                                  |
| Balanced                  | a third each of fiction, non-fiction and press | no: 55% subtitles       | no: web, 2013 to 2015    | **yes**, 1900 to 1999 | no, by design                                 |
| Originals or translations | not checked here                               | 8% German originals     | web pages                | German                | German                                        |
| Lemma and part of speech  | yes                                            | yes                     | yes                      | yes                   | yes, several taggers                          |
| Case, number, gender      | yes                                            | **yes**                 | no                       | not found             | yes, by two taggers                           |
| Counts by form and tag    | yes                                            | yes                     | yes                      | yes, `COUNT … #BY`    | yes, through the clients                      |
| Without an account        | yes                                            | **yes**                 | **yes**                  | no, since 2026-06-08  | counts yes, texts partly                      |
| Scripts                   | as used today                                  | the same                | the same                 | **forbidden**         | official clients; `robots.txt` refuses agents |
| Published limit           | 12 a minute, 5,000 a day                       | the same                | the same                 | none found            | none found                                    |

SYN2020's own page calls it representative, "but not claimed to be balanced"
([SYN2020](https://wiki.korpus.cz/doku.php/en:cnk:syn2020)).

### KonText: InterCorp and Araneum

These run on the site, the endpoints and the pacing already used for SYN2020. Every query below was `POST
https://www.korpus.cz/kontext/query_submit?format=json` with `corpname` set to `intercorp_v17ud_de` or
`arangerm_de_ar13__b_a`, then `GET …/freqs` with the `fcrit` shown, one at a time, 6 seconds apart, with no account.

| Question               | CQL and `fcrit`                                                                                       | InterCorp                                   | Araneum                                             |
| ---------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------- | --------------------------------------------------- |
| Genitive               | `[word="des"] [word="Buches"]`, then `"Buchs"`                                                        | 529 and 104                                 | 16,599 and 1,573                                    |
| Genitive, by tag       | `[lemma="Buch" & case="Gen" & number="Sing"]`, `lc/e 0<0`                                             | `buches` 1,211, `buchs` 256                 | no case tag                                         |
| Plural                 | `[lc="pizzas\|pizzen"]`, `lc/e 0<0`                                                                   | `pizzen` 128, `pizzas` 86                   | 1,187 and 234                                       |
| Weak noun              | `[lc="dem\|den"] [lc="präsident\|präsidenten"]`, `lc/e 0<0 lc/e 1<0`                                  | `dem präsidenten` 1,229, `dem präsident` 39 | not run                                             |
| Perfect of _schwimmen_ | InterCorp: `[lemma="haben\|sein" & upos="AUX"] []{0,6} [lc="geschwommen"] within <s/>`, `lemma/e 0<0` | `sein` 166, `haben` 18                      | 206 and 33, without the `upos` test and with `word` |
| Case after _wegen_     | `[lc="wegen"] [lc="des\|dem"] [upos="NOUN"]` (`tag="NN"` in Araneum), `lc/e 1<0`                      | `des` 4,515, `dem` 1,744                    | 10,814 and 2,539                                    |
| Split _anrufen_        | `[lemma="an" & deprel="compound:prt" & p_lemma="rufen\|anrufen"]`                                     | 17,744                                      | no such tag                                         |

- **All four things SYN2020 is used for work in InterCorp**: lemma, form, morphology, and counts by text type
  (`text.txtype 0`). It even finds a separable verb's particle by its verb. Its lemma does not join the two: the split
  forms are under `rufen`, and `[lemma="anrufen"]` finds only the 29,085 joined ones.
- **It is a translation corpus.** From the counts and rates of one query: subtitles about 129 million tokens, fiction
  44, laws 26, discussions 15, commentaries 8, non-fiction 5. Only about 19 million tokens were written in German;
  `within <text srclang="de" />` restricts a query to them, but `des Buches` or `des Buchs` then has just 82 hits.
- **Araneum** is the check from the other side: real web German, large, but unbalanced, about twelve years old and with
  plain part-of-speech tags.
- **Used together** they gave the same order for all four questions put to both (genitive, plural, perfect, _wegen_),
  though with different proportions. Where they agree that is fair evidence. For a rare form or a regional one, neither
  replaces SYN2020 (judgment).
- **One point about how SYN2020 is used today.** The documented API is another address, and "requires user
  authentication at all times" ([API page](https://wiki.korpus.cz/doku.php/en:manualy:api)). The anonymous endpoints are
  those of the web page. The limits quoted are the API's. The CNC's conditions (study, research, teaching and similar
  non-commercial use) are in the [first Czech
  note](vocabulary-quiz-sources.md#czech-national-corpus-syn2020-and-kontext).

### DWDS

- **The nearest equal in design.** The core corpus for 1900 to 1999 is balanced by decade and by fiction, functional
  texts, science and newspapers, with 121,494,241 tokens ([core corpus](https://www.dwds.de/d/korpora/kern), search
  excerpt). It ends in 1999. The one for 2000 to 2010 is not balanced yet (search excerpt, older source).
- **Query language.** `$l` for the lemma, `$p` for the part of speech, and `COUNT(…) #BY[…]` for frequencies ([corpus
  search](https://www.dwds.de/d/korpussuche), search excerpt).
- **Access.** "Ab sofort sind Recherchen in den Korpora des DWDS grundsätzlich nur noch nach Login möglich", since 8
  June 2026, because of unlawful automated queries ([news](https://www.dwds.de/d/korpora/neuigkeiten), search excerpt).
  An account is free.
- **Scripts are forbidden** without consent, in the terms and in [`robots.txt`](https://www.dwds.de/robots.txt), which
  also names Claude's crawlers. So no corpus query was run, and the pages read directly were the terms, the API page and
  `robots.txt`.
- **Verdict:** the best place for the owner to check a doubtful form by hand, with a free account. Not for an agent,
  unless DWDS agrees in writing.

### DeReKo: KorAP and COSMAS II

- **Size.** KorAP's own statistics gave 30,379,689,707 tokens in 92,830,170 texts for release 2026-III.
- **Not balanced.** IDS calls DeReKo a "primordial sample" from which users build their own corpora; most of it is
  newspapers ([2014
  paper](https://ids-pub.bsz-bw.de/files/3135/Kupietz_Luengen_Recent%20developements%20in%20DeReKo_2014.pdf), search
  excerpt).
- **Queries.** Six query languages, one of them close to KonText's CQL
  ([documentation](https://korap.ids-mannheim.de/doc)): `[base=Baum]`, `[tt/p=ADJA]`, `[marmot/m=tense:pres]`.
- **Access.** The IDS's R client says frequencies "are counted over the whole corpus either way, so `frequencyQuery()`,
  `corpusStats()` and `collocationScoreQuery()` need no authorization even on DeReKo"; only the text around a hit in
  copyrighted texts needs a login ([RKorAPClient](https://github.com/KorAP/RKorAPClient)). There is a Python client too.
- **Terms.** Registration is required for DeReKo, and use is "only for purely scientific and non-commercial purposes",
  within the right of quotation
  ([agreement](https://www2.ids-mannheim.de/cosmas2/projekt/register/license_agreement.html), search excerpt). Whether a
  hobby project counts as scientific is not ours to say. Nothing was found on scripts or limits.
- **`robots.txt` refuses.** It closes `/api/` to every crawler, and everything but `/doc/` to AI agents, Claude's by
  name.
- **What was run, and should not have been.** The check of `robots.txt` was sent in one batch with four requests, three
  of them to the API, before its answer was read. The one search was `GET
https://korap.ids-mannheim.de/api/v1.0/search?q=des Buches&ql=poliqarp&count=1`: 28,429 hits, in the openly licensed
  part alone, which an anonymous search is limited to. Nothing more was sent, so there is no count for `des Buchs`.
- **COSMAS II** is the older interface to DeReKo. It needs an account, so it was not tried.
- **Verdict:** the strongest evidence on rare variants, for the owner, by hand or with the official client, after
  reading the agreement. An agent should not query it unless IDS agrees.

## 5. Which forms are correct

German has no single free reference like the příručka that gives every form of every word.

| Source                                                                                         | Offers                                                                                                    | Terms                                                                                                                               | By a program?                |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| [Official rules and word list](https://www.rechtschreibrat.com/regeln-und-woerterverzeichnis/) | spelling, in force since 1 July 2024                                                                      | "© 2026 Rat für deutsche Rechtschreibung", no licence stated                                                                        | PDF                          |
| [Duden](https://www.duden.de/)                                                                 | spelling, gender, forms, usage notes                                                                      | reserved                                                                                                                            | only the paid API            |
| [grammis](https://grammis.ids-mannheim.de/) (IDS)                                              | grammar, the official rules, dictionaries of verb frames and prepositions, a database of genitive endings | "Jegliche Verwertung bedarf der vorherigen schriftlichen Zustimmung des IDS" ([imprint](https://grammis.ids-mannheim.de/impressum)) | no                           |
| DWDS                                                                                           | gender, genitive and plural in each entry                                                                 | reserved                                                                                                                            | no, see above                |
| LEO, formerly canoonet                                                                         | grammar, some inflection                                                                                  | not read: the site refused                                                                                                          | no                           |
| **German Wiktionary**                                                                          | full tables, with variants and regional notes                                                             | **CC BY-SA 4.0**                                                                                                                    | **yes**                      |
| [UniMorph German](https://github.com/unimorph/deu)                                             | 519,143 forms of 28,989 nouns, 4,857 adjectives, 6,810 verbs, from the English Wiktionary                 | CC BY-SA 3.0                                                                                                                        | yes                          |
| [Zmorge](https://pub.cl.uzh.ch/users/sennrich/zmorge)                                          | an analyser with a lexicon from the German Wiktionary, last built in 2023                                 | lexicon CC BY-SA 3.0, code GPL (search excerpt)                                                                                     | yes                          |
| [german-pos-dict](https://github.com/languagetool-org/german-pos-dict)                         | forms and tags from Morphy, extended by korrekturen.de                                                    | CC BY-SA 4.0                                                                                                                        | yes, a binary file           |
| [DEMorphy](https://github.com/DuyguA/DEMorphy)                                                 | an analyser                                                                                               | MIT for the code; the origin of its word data unverified                                                                            | yes, unmaintained since 2021 |

- **canoonet is gone.** It closed at the start of 2020 and LEO took over part of it, mainly the grammar
  ([Wikipedia](https://de.wikipedia.org/wiki/Canoonet), which cites LEO's announcement).
- **Zmorge and UniMorph are not independent of Wiktionary.** Agreement with them proves little. german-pos-dict comes
  from Morphy and is the only open cross-check found with another origin.
- **In practice** (judgment): take the forms from Wiktionary. Where it lists two, or a corpus disagrees, look in Duden
  and note what was decided, without copying the entry.

## 6. What German needs that Czech did not

The rules meant are those in the README under _Words from definitions_ and _Words from sentences_. This names what would
go wrong, not what to do about it.

**Separable verbs.** 100 of the 326 Goethe verbs are separable. Their usable sentences: 13,537 with the verb in one
piece (`anrufen`, `angerufen`), and 9,132 with the particle at the end of a clause (`Tom stimmte endlich zu.`), so **40%
are split**.

- _"It has a form of the word that no other word has"_ finds no split sentence, since `stimmte` belongs to `stimmen`.
  Coverage survives (99 of 100 verbs still have three), but the learner would never see the verb used in its commonest
  way.
- The same rule gives the split sentences to the wrong verb: 134 of 220 found for `schalten` end in a particle, so they
  are `einschalten`, `ausschalten` and the like, as are 172 of 571 for `hängen`. Over 207 plain verbs it is 1.2%, but it
  gathers in a few.
- _Every form as `___`_ assumes one blank. A split verb has two, and the second tells a lot.
- A particle is often just a preposition. `Es stand auf des Messers Schneide` is not `aufstehen`.
- _Right is any form that fills a blank_: what the learner should type for a split form is undefined.

**Reflexive verbs.** 88 of the Goethe verbs have a reflexive meaning.

- _"A reflexive verb needs an entry of its own"_ would leave out every one, since German has no entry `sich freuen`. The
  label is on the meaning, and `freuen` has both kinds.
- _"Its own particle is in it"_ fails, because the pronoun changes. For `freuen`, `beeilen`, `bedanken` and `bewerben`,
  1,011 of the 1,427 sentences with a pronoun (71%) have `mich`, `dich`, `uns` or another one and no `sich`.
- `mich` is also a plain object, so its presence proves nothing (`Das freut mich`).

**Capital letters.** 432 of the 1,638 Goethe nouns are, in lower case, a form of another word (`Arm`, `arm`; `Essen`,
`essen`).

- _An item is one spelling_: `kout` is one item as noun and verb. `Essen` and `essen` would be two, while the matching
  rules ignore capitals, so both have the same right answer.
- Nouns and surnames are both written with a capital, so the rule that keeps `Hora` from `hora` does not help. 219 of
  the nouns are also in the export as a name (`Berg`, `Bauer`, `Koch`).

**Shared forms.** The rule costs little for the Goethe words (36 of 1,964 fall below three sentences), but it hits very
common ones: 63 of 500 from the first 5,000 ranks. In one sample or another `heute` is lost to `heuen`, `leider` to
`leid`, `schon` to `schonen`, `Reise` to `Reis` (an old dative). Participles are entries of their own (`interessiert`).
Czech lost 128 of 2,553.

**Nominalised adjectives.** `Angestellte`, `Deutsche`, `Verwandte`, `Jugendliche` are lost by the same rule, since
`Angestellte` and `Angestellter` are two entries that share all their forms.

**Compounds.** In 204 of the 1,929 Goethe words a definition uses a noun that is part of the word, and in 110 every
definition does: `Zahnbürste` is "Bürste zum Putzen der Zähne", `Lastwagen` "zum Transport von Last gemachter
Kraftwagen". Only the answer's own forms are censored, so these stay readable. For Czech that was chosen on purpose,
after a test with blind guessers. In German such a clue can spell the answer out, so the Czech result should not be
assumed to hold.

**Gender.** 73 of the Goethe nouns have entries of different genders with one spelling (`der Band`, `das Band`, `die
Band`). They are one item under the present rule. In a sentence the article or an ending often shows the gender of the
blank, which helps the learner. Neither quiz tests the article.

**ß, umlauts and typing.** 244 of the 1,964 words have an umlaut or ß. The page forgives no missing diacritics, so `ae`
and `ss` would be wrong. German needs its own special characters and shortcuts, as every language file has.

**Swiss and Austrian German.** Swiss `gross` for `groß` is in the forms, tagged Switzerland and Liechtenstein, but few
sentences use it (11 have `gross`, `grosse` or `grossen`). Regional words have few sentences: `Jänner` 2, `Velo` 7,
`Januar` 79. They come up as synonyms: `Jänner` is one of `Januar`'s, so it would be a near answer, and a definition
that is just the German word (`parkieren`: "parken") would be shown.

**Rules without a German counterpart.** Aspect partners do not exist, so that near answer and the English Wiktionary
export are not needed. The word family rules, the brackets at the start of a definition and the crude words are written
for Czech.

**Rules that do carry over:** 4 to 12 words, native owners, meanings as written, own forms censored, weak meanings, one
file per source, credit per sentence.

## Open decisions for the owner

1. **Where the German words come from:** the owner's own list, the open Wiktionary starter list, or the most frequent
   words in Tatoeba. Everything else waits for this.
2. **What to do with separable and reflexive verbs:** leave the split sentences out at first, or design for two blanks.
3. **Whether `Essen` and `essen` are one item or two**, and whether capitals count.
4. **Which German:** Germany's standard only, or Austrian and Swiss words too, and what mark they get.
5. **Old spelling:** drop sentences with `daß` and the like, or only `Waldelfe`'s. Judging German is for a person.
6. **The corpus:** accept InterCorp and Araneum for daily checks. Whether to make a DWDS or IDS account, and whether to
   write to either about scripts, is the owner's to decide.
7. **The anonymous KonText endpoints**, for Czech too: go on as now, or ask the CNC, since the documented API wants a
   login.

## Unverified

- Duden's terms for its free pages, LEO's terms, FreeDict's contents, DEMorphy's word data.
- The Leipzig terms and files, DeReWo's later licences and DeReKoGram's: their servers refused or did not answer.
- Everything marked search excerpt, above all the DWDS login rule and the DeReKo agreement. Read them before relying on
  them.
- Whether the Tatoeba native flag is true, as for Czech.
- Whether clues made this way lead to one word. No test with guessers was made for German.

## How the numbers were computed

Counted on 2026-12-27 with throwaway scripts that are not in the repo.

- **Goethe B1 sample.** Read by a script from the B1 PDF: nouns after an article, and verbs followed by their third
  person on one line. That gives 1,638 nouns and 326 verbs, including Austrian and Swiss words. It misses verbs set out
  differently, and all adjectives and adverbs, so it is not the whole list. It was used only to measure and is not in
  the repo.
- **Frequency samples.** Wiktionary words whose spelling is in FrequencyWords' German list, 500 drawn at random from the
  3,247 up to rank 5,000 and from the 7,354 up to rank 20,000 (seed 1). The list is of word forms, so some are odd items
  (`weißen`, `Hängen`).
- **Starter list.** The 1,334 of its 1,454 linked words that have a definition as a noun, verb, adjective or adverb.
- **Usable definition:** at least one meaning, not a pointer to another word, with three or more words that are not
  forms of the answer. Stricter than the README, which also takes a short meaning without a blank.
- **Forms:** single words from the export's tables and from the entries that name a form. For nouns only those with a
  case. Two-word forms of separable verbs were kept as pairs.
- **Shared form:** as in the README, with names counted as words. A capitalised first word must be free both ways.
- **Split verbs:** a finite form, then its particle right before a punctuation mark. Some are wrong where a sentence has
  two verbs (`schaltete ich den Fernseher aus und schlief ein` counted for `einschalten`). For plain verbs, the last
  word of the sentence had to be a particle.
- **Compounds:** a noun of four letters or more in the definition whose dictionary form is inside the answer. Rough: it
  counts `Teil` in `Abteilung` and misses changed stems.
- **Shares in InterCorp:** size of a part = hits divided by hits per million, for `[lemma="Buch"]`.

## Sources

- German Wiktionary: [raw extract](https://kaikki.org/dewiktionary/rawdata.html), [licence at
  kaikki.org](https://kaikki.org/dewiktionary/), [wiki
  licence](https://de.wiktionary.org/w/api.php?action=query&meta=siteinfo&siprop=rightsinfo%7Cstatistics&format=json),
  [wiktextract](https://github.com/tatuylonen/wiktextract)
- Tatoeba: [downloads](https://tatoeba.org/en/downloads), [German
  exports](https://downloads.tatoeba.org/exports/per_language/deu/)
- Other lexical data: [OdeNet](https://github.com/hdaSprachtechnologie/odenet),
  [OpenThesaurus](https://www.openthesaurus.de/about/download), [WikDict](https://www.wikdict.com/page/about), [GermaNet
  licences](https://uni-tuebingen.de/en/142828)
- Word lists: linked in section 3
- DWDS: [terms](https://www.dwds.de/d/nutzungsbedingungen), [API](https://www.dwds.de/d/api),
  [robots.txt](https://www.dwds.de/robots.txt), [corpora](https://www.dwds.de/d/korpora)
- IDS: [KorAP documentation](https://korap.ids-mannheim.de/doc), [robots.txt](https://korap.ids-mannheim.de/robots.txt),
  [RKorAPClient](https://github.com/KorAP/RKorAPClient), [grammis](https://grammis.ids-mannheim.de/)
- Czech National Corpus: [KonText](https://www.korpus.cz/kontext/), [InterCorp
  17ud](https://wiki.korpus.cz/doku.php/en:cnk:intercorp:verze17ud),
  [API](https://wiki.korpus.cz/doku.php/en:manualy:api), [SYN2020](https://wiki.korpus.cz/doku.php/en:cnk:syn2020),
  [Aranea](http://ucts.uniba.sk/aranea_about/index.html)
- Spelling: [Rat für deutsche Rechtschreibung](https://www.rechtschreibrat.com/regeln-und-woerterverzeichnis/)
