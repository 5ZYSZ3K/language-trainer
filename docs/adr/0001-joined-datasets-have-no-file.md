# Joined datasets have no file

The sentence quizzes' datasets were committed files, joined from the noun and verb datasets, so the same nouns were in
the repo five times and every noun edit rewrote four files. A joined dataset is now made when its quiz opens, and the
build runs the same join to check it. A quiz type's id is therefore its data file name only where its dataset has a
file.

**Considered options:** one shared joined dataset, which is still a second copy to keep in step; joining during the
build without committing the result, which still ships every copy.

**Consequences:** a sentence quiz loads the whole noun and verb datasets, about 20–30 kB more compressed. `npm run dev`
does not run the checks, so a bad list entry shows there as a quiz that fails to open or misbehaves.
