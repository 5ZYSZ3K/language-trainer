# What a source says is kept once, and quizzes join it

A word quiz's data was kept by quiz, so what Wikislovník says of a word was in the repo once for each quiz that asks it,
about 1,200 words twice. The copies could drift apart, since each had a command of its own, and every new word quiz would
have added another. So **what a source says is kept once, in a file named after its contents, and a quiz that needs it joins
that file and never copies it.** One command makes the word quizzes' four join files together: the facts of every word that
one of the quizzes may ask (`word-facts`), and what only one of them needs (`definitions`, `other-forms`, `example-sentences`).

**Considered options:** data by quiz, as before; one table of the facts and the other forms, for which words from
definitions would load about 68 kB more, compressed, for nothing.

**Consequences:** both word quizzes are joined datasets (ADR 1). What a quiz makes of what the source says, such as its
blanks and which meanings it shows, is found at run time and never stored (#73). Words from sentences loads the facts of
words it does not ask, about 17 kB more, compressed. Any edit of the changes written by hand means making all four files
again. The příručka's `noun-declension.json` and `verb-present-tense.json` are an exception, not the pattern: they stay
datasets named after their quizzes, since nothing in them is repeated and renaming them reaches into the scraper.
