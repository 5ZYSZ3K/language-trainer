# Does censoring make words from definitions impossible to guess?

Research note, 2026-12-25, for the pull request of #52. The owner suspected that censoring the word family sometimes
leaves a clue nobody could solve, and is weighing two options: stop censoring, or take out the words that cannot be
guessed. This tests both, and a third option between them.

## Decided after this note

The owner chose the recommended option on 2026-12-25: only the answer's own forms are censored, and the ten words not
found with Forms are excluded. The rest of the note describes the state before that, at `a0a3f32`.

Since #73 the page finds the blanks, no meaning is dropped for having fewer than two content words, and
`scripts/words/censor.ts` is gone: see *Words from definitions* in the README.

## Outcome

- **The suspicion is right.** 65 words of the 1,890 were not found once in nine guesses, and 62 of those were found by at
  least two of three guessers when nothing was censored. `Fin` is only "příslušník ___ národa".
- **Most of the harm comes from censoring the family, not the word itself.** Blanking only the answer's own forms is as
  easy to guess as blanking nothing: 93% against 94%, where today's rule gives 77%.
- **Recommended: censor only the answer's own forms,** then exclude the few words still not found. This keeps the answer
  off the screen, which stopping altogether does not do for 154 words, and it brings back 155 words left out today.
- **Taking words out while keeping today's censoring** solves less: it loses words that are fine with a readable clue, and
  the words that stay are still harder than they need to be.

## The three versions

Each is a full dataset, made with the command of #52 from the same exports and lists. The two other versions changed only
which words `scripts/words/censor.ts` censors; the rule that a meaning needs two content words left stayed.

| Version | `Fin` | Words | With a blank in the first five meanings |
| --- | --- | ---: | ---: |
| Family: as in #52 | příslušník ___ národa | 1,890 | 557 |
| Forms: only the answer's own forms | příslušník finského národa | 2,045 | 154 |
| None | příslušník finského národa | 2,050 | 0 |

Forms and None differ where a definition uses the word itself: `koš` is "___ určený pro odpadky" or "koš určený pro
odpadky".

## The test

805 words have a clue that differs between the versions: 645 of today's words, and 160 that are left out today. Nine
separate AI agents got numbered cards with the first five meanings as the page shows them, and nothing else: no part of
speech, no answer, no version. Each word was guessed by three agents in each version, and no agent saw a word twice. Each
gave three guesses, best first. 90 words whose clue is the same in every version were mixed in as controls.

All 7,020 cards were answered. The agents' logs show that each read no file but its own cards.

## Results

"First" is the first guess being the word: the quiz gives one try. "In three" is the word being among the three guesses.

| Words | Version | First | First, or a near answer | In three |
| --- | --- | ---: | ---: | ---: |
| 645 affected words of today's quiz | Family | 77% | 82% | 87% |
| | Forms | 93% | 97% | 98% |
| | None | 94% | 97% | 99% |
| Of those, the 252 with a blank in every meaning shown | Family | 61% | 67% | 76% |
| | Forms | 91% | 97% | 97% |
| | None | 91% | 96% | 98% |
| Words left out today | Forms (155) | 92% | 95% | 99% |
| | None (160) | 93% | 94% | 98% |
| 90 controls | same in all | 84% | 87% | 93% |

- **The gap is far larger than chance.** For the 557 words with a blank, the first guess is right in 79% (95% interval 75
  to 82) with Family and 94% (92 to 95) with Forms.
- **Dropping a meaning hurts too.** 88 affected words show no blank, but have lost a meaning that had too little left. They
  score 67%, against 89% with Forms. `zdravý` keeps only "v omezené míře dané osobě prospěšný", and `pračka` only the
  brawl. Of the 65 words nobody found, 26 had lost a meaning.
- **Adjectives suffer most** under Family (61%), then adverbs (65%), verbs (72%) and nouns (81%).

## Option 1: stop censoring

- Guessing is as good as it gets, and 160 words come back.
- **But 154 words show the answer itself** in a definition: `e-mail` is "zpráva zaslaná e-mailem". The learner copies it.
- Forms fixes exactly that, and costs one point.

With either, many clues show a relative of the answer (`zoolog`: "vědec zabývající se zoologií"). That is a real hint, and
for these words the quiz becomes one of word formation. Whether that is too easy for a learner is for the owner to judge.
The test cannot say.

## Option 2: take out the words that cannot be guessed

How many words go depends on where the line is:

| A word goes if | Family | Forms |
| --- | ---: | ---: |
| it was in none of the nine guesses | 65 | 10 |
| it was never a first guess | 111 | 36 |
| at most one of three agents had it first | 145 | 49 |

- **A simple rule does not find them.** Dropping each word whose every shown meaning has a blank takes out 252 words. It
  catches 45 of the 65, and loses 156 words that at least two of three agents got at once.
- So they would be **exclusions written by hand** in `lists/cs/vocabulary/word-quiz-changes.json`, taken from a list such as
  the one below.
- **Censoring is not the only cause.** Six of the 90 controls were never found either: `dát se`, `chvástat se`, `mráček`,
  `zde`, `shromáždění`, `konkrétní`. That suggests about 80 more among the 1,245 words the versions do not change (a rough
  figure: 6 of 90 is a small sample). Finding them needs the same test on all of those words.

Not found in nine guesses with **Family** (65): Angličan, bavit se, bělidlo, biolog, borovice, cukrkandl, dlouho, Egypťan,
estetický, Fin, generálmajor, grogy, hájovna, house, hudebník, hvězdný, hypochondr, Ital, kadeřnictví, klučina, kněžna,
kořenka, kouzelný, kožený, krůta, křovina, kupec, kuřecí, málo, nalepený, napřed, napsat, naznačit, nevysvětlitelný,
osobní, Polák, politik, pomoct, pracovní, pračka, prahový, pravidelně, procvičit, přelet, přijatelný, rohožka, Řek,
řadový, sbírat, scházet se, schodiště, sportovní, správa, Srb, stařec, tikat, tuha, uhánět, umělec, velehora, vypít,
zdravý, zeleň, zoolog, zvířecí.

Not found with **Forms** (10): estetický, grogy, klučina, křovina, kuřecí, množství, péro, přání, šťoural, zdravý. Some of
these are near misses rather than impossible: six of the ten had a near answer among the guesses.

## What the recommended option would change

- `scripts/words/censor.ts` would test for the answer's own forms only. The stem rules, the related words and most of the
  61 corrections added by hand would go.
- It reverses what #52 settled (its section "Meanings and censoring") and the **word family** and **censored** entries of
  `GLOSSARY.md`, so it needs the owner's decision. #53 uses the word family as well, to skip sentences that give the word
  away; that use can stay.
- The dataset would have about 2,035 words.

## Limits

- **The guessers know far more Czech than a learner.** What they cannot find, a learner almost surely cannot, so the lists
  are a minimum. That they find a word does not show that a learner would.
- They are nine runs of one model, so they share blind spots. Three runs a word is enough for the totals, but thin for
  the verdict on a single word.
- "Not found" is strict: `kupující` for `kupec` does not count, though the quiz replies to it as a near answer and the
  learner goes on. Of the 65 words, 17 had a near answer among the guesses.
- The 1,245 words the versions do not change were only sampled, by the 90 controls.

## Sources

- The definitions, forms and relations: the Czech Wiktionary export of
  [kaikki.org](https://kaikki.org/cswiktionary/raw-wiktextract-data.jsonl.gz), as of 2026-12-24.
- Today's rule: `scripts/words/censor.ts`, `scripts/words/word-family.cs.ts` and `scripts/words/definitions.ts`, at `a0a3f32`.

Since #73 the page finds the blanks, no meaning is dropped for having fewer than two content words, and
`scripts/words/censor.ts` is gone: see *Words from definitions* in the README.
- The rules as decided: [#52](https://github.com/5ZYSZ3K/language-trainer/issues/52).
- The earlier blind test, on 120 words whose definitions held no relative of the answer:
  [Openly licensed sources for vocabulary quizzes](vocabulary-open-sources.md), "Do the clues point to one word?". It gave
  86% for the first guess, close to the 84% of the controls here.
- The guesses and the scoring were made with throwaway scripts that are not in the repo.
