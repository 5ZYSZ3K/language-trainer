# A join may read files that are no dataset

> [ADR 3](0003-data-by-source.md) replaces what this says about the facts being in the repo twice, and a join file being
> made for a join alone: the facts are there once, in a join file that both word quizzes read. The rest stands.

Words from sentences is made of Tatoeba's sentences (CC BY 2.0 FR) and Wikislovník's facts (CC BY-SA 4.0), and each
licence has to stay with its own data. So a join may now read **join files**: data files made for a join alone, which no
pool has. Each lies under the source its data comes from, beside that source's licence notice. The joined dataset itself
still has no file (ADR 1).

**Considered options:** one file with both, which mixes two licences; making each file a dataset of a quiz type of its
own, which would put a quiz that nobody can open into the registries; reading the facts from the dataset of words from
definitions, which lacks the words that have no usable definition.

**Consequences:** the facts of about 1,200 words are in the repo twice. `check-data` knows a join file only through the
join that names it, and asks for the licence notice and the credits of its source.
