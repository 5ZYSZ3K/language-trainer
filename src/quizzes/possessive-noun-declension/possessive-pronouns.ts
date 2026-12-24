// Forms and order follow the teacher's handout (Handout 5, p. 1), except
// LESS_COMMON_REMARK, which comes from SSJČ.

// The handout gives mí/moji as equal, but SSJČ gives "moji, řidč. mí" and
// "svoji, zř. sví": the short nominative plural of an animate noun is rarer.
const LESS_COMMON_REMARK = "less-commonly-used" as const;

// Each pronoun is its stem plus an ending of the table.
const stems = { můj: "m", tvůj: "tv", svůj: "sv" } as const;

const grammarCaseGenderEndings = {
  nominativ: {
    singular: {
      "m. živ.": ["ůj"],
      "m. neživ.": ["ůj"],
      "ž.": ["á", "oje"],
      "s.": ["é", "oje"],
    },
    plural: {
      "m. živ.": [{ value: "í", remarks: [LESS_COMMON_REMARK] }, "oji"],
      "m. neživ.": ["é", "oje"],
      "ž.": ["é", "oje"],
      "s.": ["á", "oje"],
    },
  },
  genitiv: {
    singular: {
      "m. živ.": ["ého"],
      "m. neživ.": ["ého"],
      "ž.": ["é", "ojí"],
      "s.": ["ého"],
    },
    plural: {
      "m. živ.": ["ých"],
      "m. neživ.": ["ých"],
      "ž.": ["ých"],
      "s.": ["ých"],
    },
  },
  dativ: {
    singular: {
      "m. živ.": ["ému"],
      "m. neživ.": ["ému"],
      "ž.": ["é", "ojí"],
      "s.": ["ému"],
    },
    plural: {
      "m. živ.": ["ým"],
      "m. neživ.": ["ým"],
      "ž.": ["ým"],
      "s.": ["ým"],
    },
  },
  akuzativ: {
    singular: {
      "m. živ.": ["ého"],
      "m. neživ.": ["ůj"],
      "ž.": ["ou", "oji"],
      "s.": ["é", "oje"],
    },
    plural: {
      "m. živ.": ["é", "oje"],
      "m. neživ.": ["é", "oje"],
      "ž.": ["é", "oje"],
      "s.": ["á", "oje"],
    },
  },
  lokál: {
    singular: {
      "m. živ.": ["ém"],
      "m. neživ.": ["ém"],
      "ž.": ["é", "ojí"],
      "s.": ["ém"],
    },
    plural: {
      "m. živ.": ["ých"],
      "m. neživ.": ["ých"],
      "ž.": ["ých"],
      "s.": ["ých"],
    },
  },
  instrumentál: {
    singular: {
      "m. živ.": ["ým"],
      "m. neživ.": ["ým"],
      "ž.": ["ou", "ojí"],
      "s.": ["ým"],
    },
    plural: {
      "m. živ.": ["ými"],
      "m. neživ.": ["ými"],
      "ž.": ["ými"],
      "s.": ["ými"],
    },
  },
} as const;

// Paired body parts (noha, ruka, oko, ucho) keep the old dual in the instrumental plural,
// and the pronoun follows it: mýma nohama, svýma rukama. Other cases use the plural.
const dualInstrumentalEndings = ["ýma"] as const;

export type GrammarCase = keyof typeof grammarCaseGenderEndings;
export type GrammarNumber = keyof (typeof grammarCaseGenderEndings)[GrammarCase];
export type GrammarGender =
  keyof (typeof grammarCaseGenderEndings)[GrammarCase][GrammarNumber];
export type PossessivePronoun = keyof typeof stems;

export function possessivePronoun(
  pronoun: PossessivePronoun,
  grammarCase: GrammarCase,
  grammarNumber: GrammarNumber,
  grammarGender: GrammarGender,
  dual = false,
) {
  const stem = stems[pronoun];
  const endings =
    dual && grammarCase === "instrumentál" && grammarNumber === "plural"
      ? dualInstrumentalEndings
      : grammarCaseGenderEndings[grammarCase][grammarNumber][grammarGender];
  return endings.map((ending) =>
    typeof ending === "string"
      ? `${stem}${ending}`
      : { value: `${stem}${ending.value}`, remarks: ending.remarks },
  );
}
