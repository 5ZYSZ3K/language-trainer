# Lists of the most used German words

Research note, 2026-12-27. The two German word quizzes ([#77](https://github.com/5ZYSZ3K/language-trainer/issues/77),
[#78](https://github.com/5ZYSZ3K/language-trainer/issues/78)) need a vocabulary: nouns, verbs, adjectives and adverbs. The
owner wants the most used words as a reference point. Neither authority nor exact order matters, since every word is
looked up in the German Wiktionary anyway. This builds on section 3 of [Sources for German word
quizzes](german-vocabulary-sources.md), "the first note" below.

The licence parts are a lay reading, not legal advice. "Unverified" marks what was not confirmed from a primary source,
"search excerpt" what was read only as quoted by a search engine, and "judgment" what is ours.

## Outcome

**Recommendation: count Tatoeba's German sentences ourselves, and turn the forms into dictionary forms with the German
Wiktionary.** The trial took 1,500 nouns, 700 verbs, 500 adjectives and 250 adverbs; the owner has since
chosen up to 6,000 words (_At 6,000 words_). Read the list through once, and commit it as
`lists/de/vocabulary/`.

- **It fits the quizzes best.** Of the 2,950 words in the trial list, 2,780 (94%) have both a usable definition and three
  sentences.
- **It is the closest to what learners are taught.** It has 62% of the Goethe A1 to B1 words, and 79% of those for A1.
  The other three routes have 53 to 57%.
- **It has no licence problem.** A count is ours, and the list holds none of Tatoeba's text (lay reading).
- **It is not clean without reading.** Two of 100 random words were odd (`Ga`, `Real`). Tatoeba's own habits show too:
  `Französisch` is its 12th noun, and `Berberisch` and `Tatarisch` are in the list.

**Second find: dlexDB**, which the first note missed. It has 100 million words of the 20th century, already with
dictionary form and part of speech, under CC BY-SA 4.0 from the people who made it. It is the best open list as such, but
its words are those of old newspapers and books: `Regierung` is noun 10, `Handy` noun 14,463. Use it to check, not as the
list.

**Merging lists is not worth it.** Words that two routes agree on were no cleaner in a way 100 words can show, and the
merge drops `Handy` and `Supermarkt`.

**Parts of speech:** keep the four, but let in as adverbs the words that Wiktionary files as particles, such as `sehr`,
`nur` and `sogar`. Prepositions and conjunctions could join words from sentences later. Nothing else should.

## Comparison

"List", "selection" and "consult" are the three uses: committing the list, committing a selection from it, and only looking
at it while the committed list is ours.

| Source                         | Unit                                         | Size               | Text                        | Licence                                     | List           | Selection      | Consult | Verdict               |
| ------------------------------ | -------------------------------------------- | ------------------ | --------------------------- | ------------------------------------------- | -------------- | -------------- | ------- | --------------------- |
| **Our count of Tatoeba**       | form, made a lemma by us                     | 521,068 sentences  | short everyday sentences    | ours                                        | yes            | yes            | yes     | **use**               |
| **dlexDB** (Zenodo)            | lemma, part of speech                        | 1.8 million lemmas | books, papers, 1900 to 2000 | CC BY-SA 4.0                                | share alike    | share alike    | yes     | **check against**     |
| Google Books, 10,000 words     | form, capitals kept                          | 10,000             | books, 2010 to 2019         | CC BY 3.0                                   | with credit    | with credit    | yes     | too short alone       |
| FrequencyWords                 | form, lower case                             | 50,000             | film subtitles              | CC BY-SA 4.0 by its label                   | class 3        | class 3        | yes     | consult at most       |
| Leipzig Corpora                | form                                         | not seen           | news, web                   | CC BY for downloads (search excerpt)        | by its label   | by its label   | yes     | server did not answer |
| Wikipedia counts               | form                                         | whole wiki         | encyclopedia                | CC BY-SA 4.0 by its label                   | share alike    | share alike    | yes     | wrong kind of text    |
| UD German-HDT                  | lemma, part of speech                        | 3.8 million words  | computer news, 1996 to 2001 | annotation CC BY-SA 4.0, text academic only | doubtful       | doubtful       | yes     | wrong kind of text    |
| UD German-GSD                  | lemma, part of speech                        | 292,756 words      | news, reviews, wiki         | CC BY-SA 4.0                                | share alike    | share alike    | yes     | too small             |
| wordfreq                       | form                                         | not measured       | mixed                       | CC BY-SA 4.0, author objects to plain files | no             | no             | yes     | no                    |
| DeReWo and DeReKo-2014 lists   | lemma, or form with lemma and part of speech | 30,000 to 326,946  | mostly press                | CC BY-NC 3.0                                | non-commercial | non-commercial | yes     | consult at most       |
| SUBTLEX-DE                     | form                                         | not seen           | subtitles                   | CC BY-NC-ND 3.0 (search excerpt)            | no             | no             | yes     | no                    |
| English Wiktionary's lists     | form                                         | 2,000 and 10,000   | subtitles, web              | CC BY-SA 4.0                                | share alike    | share alike    | yes     | raw forms, no gain    |
| Routledge frequency dictionary | lemma                                        | 5,000              | mixed, 20 million words     | reserved (a book on sale)                   | no             | no             | by hand | for the owner's shelf |
| Decks and lists on GitHub      | mixed                                        | 1,000 to 5,684     | from Goethe or subtitles    | labels that do not cover their sources      | no             | no             | by hand | no                    |

## 1. Which sources exist

### By dictionary form

- **dlexDB.** Database of the University of Potsdam and the DWDS project, now on
  [Zenodo](https://zenodo.org/records/15264903), version 2 of 2025-04-22, 2.2 GB. "License Creative Commons Attribution
  Share Alike 4.0 International". The text is the DWDS core corpus: about 28% fiction, 27% newspapers, 23% scholarship and
  21% functional prose, spread evenly over the 20th century, 100 million words (its `doc-corpus.md`). `lem.tsv` lists
  1,818,745 lemmas, but without part of speech. `typposlem.tsv` has form, tag and lemma, sorted by frequency, so its start is
  enough. The zip can be read in parts: 12.5 MB for the first table and 150 MB for the 252,000 most frequent rows of the
  second. The record also names a newer list at DWDS, which was not opened, because DWDS refuses scripts.
- **DeReWo.** [IDS Mannheim](https://www.ids-mannheim.de/en/s/corpus-linguistics/projects/methods-of-analysis/corpus-based-lemma-and-word-form-lists/)
  has lemma lists of 30,000 (2007) to 326,946 entries (2012), and one of 100,000 forms with lemma and part of speech
  (DeReKo-2014, 7 billion words). The readme of the last says "Creative Commons License Attribution-NonCommercial 3.0
  Unported", and so do the [general remarks](https://www.ids-mannheim.de/fileadmin/kl/derewo/derewo-general-remarks.pdf) for
  the series. **This corrects the first note**, which had CC BY-NC-ND from a search excerpt and saw no lemma list with part
  of speech.
- **Universal Dependencies.** [HDT](https://universaldependencies.org/treebanks/de_hdt/index.html) has lemmas and parts of
  speech made by hand, but only from heise.de, 1996 to 2001, "from formulaic periodic updates on new BIOS revisions" on. Its
  [licence file](https://github.com/UniversalDependencies/UD_German-HDT/blob/master/LICENSE.txt) opens only the
  annotation: "The text can be distributed for academic use."
  [GSD](https://universaldependencies.org/treebanks/de_gsd/index.html) is small, and its lemmas are "assigned by a program,
  not checked manually". Neither was counted.
- **Routledge**, [A Frequency Dictionary of
  German](https://www.routledge.com/A-Frequency-Dictionary-of-German-Core-Vocabulary-for-Learners/Tschirner-Mohring/p/book/9781138659780):
  5,000 words from 20 million. A book on sale; no open licence.
- **Kelly** has no German list. Its [page](https://ssharoff.github.io/kelly/) names Arabic, Chinese, Russian, English, Greek,
  Italian, Norwegian, Polish and Swedish.
- **DWDS frequency classes** were judged in the first note: no scripts. **childLex** (children's books, lemmatised) exists;
  no licence was found (search excerpts).

### By word form

- **FrequencyWords**: see the first note. Lower case only, and class 3 in the Czech note: the label comes from the person
  who counted, not from the owners of the subtitles.
- **Google Books.** The [dataset](https://storage.googleapis.com/books/ngrams/books/datasetsv3.html) is "licensed under a
  Creative Commons Attribution 3.0 Unported License", in many large files, with a part of speech but no lemma. A
  [ready list](https://github.com/orgtre/google-books-ngram-frequency) of the 10,000 most used German words of 2010 to 2019
  has the same licence, last changed 2023-08-14. Its tags are removed. This one was used.
- **Leipzig Corpora.** The three servers did not answer again, as in the first note.
- **Wikipedia.** [dewiki-wordrank](https://github.com/gambolputty/dewiki-wordrank) (lower case, 2021, CC BY-SA 4.0) and
  [wikipedia-word-frequency](https://github.com/IlyaSemenov/wikipedia-word-frequency) (updated this week). Not measured. For
  Czech, Wikipedia agreed with spoken language much less than Tatoeba did (0.48 against 0.83, in the [Czech
  note](vocabulary-open-sources.md#4-frequency-and-difficulty)).
- **wordfreq.** Its [README](https://github.com/rspeer/wordfreq) still answers "No" to turning the data into a CSV, and the
  data is no longer updated.
- **SUBTLEX-DE.** Its [page](https://crr.ugent.be/archives/534) is gone (404).
- **Wiktionary.** The [English edition's page](https://en.wiktionary.org/wiki/Wiktionary:Frequency_lists/German) links lists
  hosted there (from subtitles of 2009, and a member's 10,000 words) and others. The 10,000 begin with `25-jährige`, `80er
Jahre` and `Behinderten`, so they are raw forms. The Leeds lists (CC BY 2.5) are "not available outside the University of
  Leeds". The German edition's [index of word lists](https://de.wiktionary.org/wiki/Verzeichnis:Deutsch) has
  frequency lists of surnames and first names only.

### Decks and lists on GitHub

Those looked at go back to Goethe or to FrequencyWords, whatever their label.
[deutsch-karten](https://github.com/hasharmujahid/deutsch-karten) (5,684 words, A1 to C2) takes A1 to B2 from a "Goethe
5000" deck and the rest under CC BY-NC. [german-frequency-deck](https://github.com/Mohith-akash/german-frequency-deck)
(5,009 words, "MIT") names Hermit Dave's subtitles. [german-cefr-wordlist](https://github.com/ph98/german-cefr-wordlist) puts
levels on the same subtitles with a language model.

## 2. What may be done with each

- **A single word, or how common it is, belongs to nobody** (lay reading). What can be protected is the collection.
- **The EU database right** protects a collection that took a substantial investment. Its maker alone may copy or publish
  "die Datenbank insgesamt oder einen nach Art oder Umfang wesentlichen Teil" ([§ 87b
  UrhG](https://www.gesetze-im-internet.de/urhg/__87b.html), [§ 87a](https://www.gesetze-im-internet.de/urhg/__87a.html)).
  Repeated, systematic taking of small parts counts too. Whether the top 3,000 of 300,000 lemmas are "wesentlich" is open.
  They are the part people want, so assume they may be.
- **Committing a list or a selection from it:** dlexDB, GSD and the Wikipedia counts allow it under CC BY-SA 4.0, which
  covers database rights. The file would need its own notice, as [the Wiktionary
  data](../../data/cs/wiktionary/LICENSE.md) has, since `lists/` is under MIT. Google Books needs a credit only.
- **Non-commercial lists** (DeReWo) could be used on this free page, but would tie the file to that condition.
- **Only consulting** a list, for example to flag words that it lacks, takes nothing from it. All sources that may be read
  allow it (lay reading). A list "checked" word by word until it equals the source would be a copy.
- **No problem at all:** our own count of Tatoeba. Its sentences are CC BY 2.0 FR and already a source of the page, and no
  sentence is in the list. Wiktionary (CC BY-SA 4.0) only says which word a form belongs to, and dlexDB's tags only helped
  to tell nouns from names; about 2,950 words of its
  155,266 are not a substantial part (lay reading).

## 3. From word forms to dictionary forms

**The Wiktionary export does this well if capitals are kept.** Checked against dlexDB, which gives form, tag and lemma for
each row. Counted were nouns, verbs, adjectives and adverbs whose dlexDB lemma has an entry: 43.6 million occurrences,
117,687 different rows.

| Result                                       | Of occurrences | Of different rows |
| -------------------------------------------- | -------------- | ----------------- |
| the right word is among the candidates       | 98.6%          | 97.6%             |
| there is only one candidate                  | 90.7%          | 95.0%             |
| the same, if the list were in lower case     | **68.3%**      | 87.8%             |
| the right word is picked by our rule (below) | 97.0%          | 96.7%             |
| the right word and part of speech            | 91.6%          | 96.5%             |

dlexDB's tags were set by a program, so this measures agreement, not truth.

**Our rule:** a form's count is shared among the words it can belong to, in proportion to how likely each is, given all its
other forms. So `heute` goes to `heute`, not to `heuen`, whose other forms never occur.

**What goes wrong:**

- **Capitals.** In a lower-cased list `sie`, `gut` or `sehen` could be nouns. Without a correction FrequencyWords' top nouns
  were `Sie`, `Ist`, `Du`. It was corrected by how Tatoeba writes each word inside a sentence.
- **Separable verbs.** A form list sees `rufe` and `an`. In sentences the pair can be found: 29,642 were. `anrufen` is verb 61
  by our count and 753 in dlexDB; `einschalten` 442 and 1,189.
- **Adjectives read as verbs.** `süßen`, `schnellen`, `stillen` and `einigen` are verbs in Wiktionary, but in text nearly
  always forms of `süß`, `schnell`, `still` and `einige`. A verb was dropped if under 5% of its count came from forms of its
  own.
- **Participles.** `verrückt`, `geschlossen` and `bekannt` are adjectives with an entry and also verb forms. No rule was right
  for all. Ours loses the verbs `beschäftigen` and `enttäuschen`, which have to be added by hand.
- **Nominalised adjectives.** `Neues`, `Böses`, `Ganzes`, `Große` have entries and come out high.
- **Names.** `Boston` is also a noun (a dance) and would be among the top 30. A noun that is also a name, and in Tatoeba
  seldom stands after an article, was dropped, unless dlexDB tags it as a plain noun (`Obst`, `Stahl`).
- **Old spelling** in dlexDB: `daß`, `muß`, `Prozeß`. Easy to map.
- **Particles.** 28 of dlexDB's 250 top adverbs have no adverb entry in Wiktionary: `nur`, `sehr`, `selbst`, `sogar`,
  `ziemlich`, `nämlich`. See question 5.

## 4. What we would get

Four routes, each cut to 1,500 nouns, 700 verbs, 500 adjectives and 250 adverbs. That is close to the Czech lists,
with somewhat more of each. All went through the same filters: an entry
with that part of speech, no word that is also a pronoun, preposition or number word, no names.

| Route                       | Usable definition | 3 or more sentences | Both    | Goethe A1 / A2 / A1 to B1 | Odd in 100                               |
| --------------------------- | ----------------- | ------------------- | ------- | ------------------------- | ---------------------------------------- |
| **Tatoeba**, our count      | 97.5%             | 96.5%               | **94%** | **79 / 79 / 62%**         | 2: `Ga`, `Real`                          |
| Subtitles (FrequencyWords)  | 97.1%             | 94.2%               | 92%     | 74 / 73 / 57%             | 6: `Scheiße`, `Ethan`, `rechen`, `Ga`    |
| Google Books, 10,000 forms  | 98.2%             | 94.5%               | 93%     | 67 / 63 / 55%             | 0, but about 6 are academic              |
| dlexDB                      | 98.3%             | 93.8%               | 92%     | 65 / 62 / 53%             | 3, and 5 dated: `Sowjet`, `Oberleutnant` |
| In Tatoeba and dlexDB       | 97.8%             | 97.3%               | 95%     | 71 / 69 / 59%             | 1: `Zeitlang`                            |
| In at least two of the four | 98.2%             | 96.7%               | 95%     | 76 / 74 / 61%             | 2: `Sir`, `Außerirdischer`               |
| In Tatoeba and subtitles    | 97.6%             | 96.5%               | 94%     | 77 / 78 / 61%             | 2: `Ganzes`, `link`                      |

"Both" for the recommended list, by part of speech: nouns 95%, verbs 98%, adjectives 92%, adverbs 87%. The rules for crude
words and the word family were not applied, so the quiz will have fewer. The odd ones were judged by reading, by a language
model; with 100 words, a difference of two or three means nothing.

**Overlap.** Of 2,950 words, Tatoeba shares 74% with the subtitles, 62% with Google Books and 61% with dlexDB. Google Books
and dlexDB share 75%. So there are two kinds of German here, spoken and written.

**Does merging clean the list?** Hardly.

- Errors of the method are made by all lists of forms alike. `Ga` is in the top 1,500 of three of them.
- Agreement with dlexDB does remove them, but one has to go down to verb 1,059 and noun 2,544 of both lists to find
  enough, and modern words go: `Handy`, `Supermarkt`, `Banane`, `Fernseher`.
- Better: use the others as a flag. Only 65 of the 2,950 words are in neither dlexDB nor the subtitles at three times the
  size. They are a reading list: mostly good words (`Bushaltestelle`, `Reisepass`), and Tatoeba's quirks (`Fuji`,
  `Französischlehrerin`, `Sitzungszimmer`).

**One member's taste** shows little: in 41 of the 2,950 words more than 60% of the sentences belong to a single member (30 of
them to one).

**Where the quality drops.** Definitions and sentences hold up in the Tatoeba count: still 95% at nouns 5,001 to 6,000. In
dlexDB they fall from 95% to 86% by noun 1,500 and to 66% by 3,000. What drops is usefulness, measured as the share of
Goethe words:

| Tatoeba count | Goethe share by rank                                               | Beyond it, by reading                                | Stop at        |
| ------------- | ------------------------------------------------------------------ | ---------------------------------------------------- | -------------- |
| Nouns         | 83% to 500, 56% to 1,000, 40% to 1,500, 28% to 2,000, 19% to 2,500 | `Holm`, `Kimono`, `Gassi`, `Laib`                    | 1,500 to 2,000 |
| Verbs         | 86% to 350, 49% to 700, 22% to 1,000, 13% to 1,300                 | `entlanggehen`, `dalassen`, `bewerfen`               | 700 to 1,000   |
| Adjectives    | 76% to 250, 37% to 500, 16% to 750, 8% to 1,000                    | `unbeaufsichtigt`, `zweitgrößte`, `slawisch`, `hold` | 500 to 750     |
| Adverbs       | 87% to 100, 48% to 200, 40% to 250, 26% to 300, 7% to 400          | `gleichsam`, `instand`, `empor`, `ansatzweise`       | 250 to 300     |

A third more words of every kind (3,923) would cover 70% of the Goethe words, and twice as many 79%.

### At 6,000 words

Measured after the owner chose this size, on the same ranking. One cut-off for all four parts of speech, by how often a word
is counted, needs no shares set by hand. It falls at 18 occurrences.

| Part of speech | Words     | Usable definition | 3 or more sentences | Both    | Goethe A1 to B1 covered |
| -------------- | --------- | ----------------- | ------------------- | ------- | ----------------------- |
| Nouns          | 3,044     | 98.1%             | 96.3%               | 94.5%   | 74%                     |
| Verbs          | 1,803     | 98.7%             | 97.7%               | 96.4%   | 92%                     |
| Adjectives     | 829       | 95.4%             | 96.3%               | 92.4%   | 76%                     |
| Adverbs        | 341       | 93.3%             | 93.0%               | 87.4%   | 83%                     |
| **All**        | **6,017** | **97.6%**         | **96.5%**           | **94.4%** | **79%**               |

The 6,017 entries are 6,000 spellings. 5,678 entries have both, and 99.8% have at least one of the two. The odd words were
not counted again at this size. Keeping the shares of the smaller list instead would take 508 adverbs, down to 4
occurrences.

## 5. More parts of speech

Counted for the 40 most frequent words of each kind in Tatoeba.

| Part of speech           | Usable definition | 3 or more sentences | From definitions                                                           | From sentences                                       |
| ------------------------ | ----------------- | ------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------- |
| Prepositions             | 36                | 36                  | no: `entgegen` is defined by its case only, `in` by "auf die Frage mit wo" | **later**: `wegen`, `außer`, `durch` come out        |
| Conjunctions             | 37                | 35                  | no: grammar, and `entweder` refers to itself                               | **later**: `bis`, `damit`, `entweder` come out       |
| Pronouns                 | 40                | 17                  | no: `mir` is "Dativ der ersten Person Singular"                            | no: a form, not a word, and most forms are shared    |
| Particles                | 37                | 31                  | only those of degree: `sehr` is "in hohem Maße"                            | the same; `doch`, `halt`, `mal` fit nearly anywhere  |
| Numerals                 | 40                | 35                  | no: "Kardinalzahl zwischen vierzehn und sechzehn" is arithmetic            | no: any number fits "Seine Mutter ist ___ Jahre alt" |
| Interjections, greetings | 36                | 23                  | no: `ui` is "Ausdruck des Bestaunens", like many others                    | no: often another word is meant (`angenehm`, `so`)   |

"Usable" only means three words or more outside the blanks, so the high counts say little; the definitions were read.

**A small trial of the blanks.** 60 words, six of each of ten kinds, three blanked sentences each. A language model that had
seen the 40-word lists guessed all prepositions, conjunctions, pronouns and particles, but only three of six numerals. That
shows that such blanks have one natural answer. It does not show that a learner would find them.

**Judgment.** For definitions, stay with four. For sentences, prepositions and conjunctions are a small closed set that B1
learners do practise (`weil`, `obwohl`, `trotz`), so they are worth a later issue with a filter of their own. Particles need
a decision now: without one, `sehr`, `nur`, `selbst` and `sogar` are missing, because an adverb needs an adverb entry.

## Making the list

1. Take Tatoeba's sentences of 4 to 12 words by native owners. Find split verbs first, then map the other forms with the
   Wiktionary export and share out the ambiguous ones.
2. Apply the filters of question 3 and cut to size.
3. **Read it once**, starting with the 65 flagged words. Expect to drop a few dozen: nominalised adjectives, wrong nouns
   (`Ga`, `Real`, `Mach`), verb forms taken for adjectives (`gewusst`), languages. The words the quiz cannot ask anyway
   (103 have fewer than three sentences) can stay, as in the Czech vocabulary.
4. Add by hand what the owner misses.

The scripts were throwaway. If the count is to be repeatable, it needs a script in the repo; otherwise the list is made once
and then edited by hand, like the Czech one.

## Open decisions for the owner

1. ~~Go with the Tatoeba count?~~ **Decided by the owner on 2026-12-27: yes.**
2. ~~Size?~~ **Decided by the owner on 2026-12-27: up to 6,000 words**, more than this note recommends. See _At 6,000 words_.
3. **Particles as adverbs** (`sehr`, `nur`, `sogar`): yes or no?
4. **Nominalised adjectives** (`Erwachsene`, `Verwandte`, `Neues`): the first note found that the shared-form rule loses
   their sentences. Keep, drop, or only those with a meaning of their own?
5. **Grim words:** `Mord`, `Selbstmord`, `töten` and `Leiche` are common in Tatoeba. Does the German list of crude words take
   them out, as the Czech one does?
6. **Who reads it through?** Judging German is for a person.

## Unverified

- The Leipzig terms and files; SUBTLEX-DE's licence; childLex's licence. The pages were gone, silent or not opened.
- Whether the texts' owners agreed to dlexDB's release. Its makers include the DWDS, whose corpus it is.
- Wikipedia counts, HDT, GSD, wordfreq and SUBTLEX-DE were judged from their descriptions, not measured.
- Whether anything here is a "substantial part" of a database in the legal sense.
- The odd words and the blanks were judged by a language model, not by a German speaker or a learner.

## How the numbers were computed

Counted on 2026-12-27 with throwaway scripts that are not in the repo.

- **Data:** the Wiktionary export, Tatoeba export and FrequencyWords file of the first note; dlexDB's `typposlem.tsv` down to
  words seen 10 times; the 10,000 words from Google Books.
- **Usable definition** and **three sentences** as in the first note: three or more words that are not forms of the answer,
  and sentences with a form that no other word has. Split forms of separable verbs were not counted as sentences.
- **Sharing out ambiguous forms:** 30 rounds of expectation maximisation, each word spreading its count evenly over its
  forms.
- **Goethe words:** read from the layout of the three PDFs: 642 for A1, 1,095 for A2 and 2,824 for B1, 2,942 in all, each a word
  with a part of speech. Wider than the first note's sample, which had no adjectives or adverbs. Some split headwords are
  missed. Used only to measure.
- **Merged routes:** words ordered by the rank at which they have been seen in two of the lists.
- **Random 100:** drawn from each list in alphabetical order with seed 42. "Odd" means a name, a foreign or crude word, a wrong
  dictionary form, or a nominalised adjective that is not a word of its own (`Gutes`, but not `Gelehrte`).
- **Tuning.** The filters were improved after looking at earlier results, and then applied to every route alike. They were
  written with Tatoeba in mind, and two of them use its sentences, which may favour it.
- **Goethe and Tatoeba both like everyday words**, so the coverage partly measures the kind of text.

## Sources

- dlexDB: [version 2](https://zenodo.org/records/15264903), [version 1](https://zenodo.org/records/15097664)
- Tatoeba, German Wiktionary, FrequencyWords, Goethe: linked in the [first note](german-vocabulary-sources.md)
- Google Books: [datasets](https://storage.googleapis.com/books/ngrams/books/datasetsv3.html), [10,000
  words](https://github.com/orgtre/google-books-ngram-frequency)
- IDS: [DeReWo](https://www.ids-mannheim.de/en/s/corpus-linguistics/projects/methods-of-analysis/corpus-based-lemma-and-word-form-lists/)
- Universal Dependencies: [HDT](https://universaldependencies.org/treebanks/de_hdt/index.html),
  [GSD](https://universaldependencies.org/treebanks/de_gsd/index.html)
- Others: [Kelly](https://ssharoff.github.io/kelly/), [wordfreq](https://github.com/rspeer/wordfreq), [English
  Wiktionary's lists](https://en.wiktionary.org/wiki/Wiktionary:Frequency_lists/German)
- Law: [§ 87a](https://www.gesetze-im-internet.de/urhg/__87a.html) and [§ 87b
  UrhG](https://www.gesetze-im-internet.de/urhg/__87b.html)
