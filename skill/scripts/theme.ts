// Writes the sheet of a theme of one's own from the tokens.css of the project.
//   bun theme.ts --main '#1f3b57' [--highlight '#f3d07d'] [--warmth 0.5] [--name own] [--tokens src/ui/tokens.css] > src/theme.css
import { existsSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import {
  goldLetters,
  leastForEdges,
  leastForLetters,
  edges,
  letters,
  sheetOf,
  sides,
  themeOf,
  tokensOf,
  tooLow,
} from "./theme-colours";

function main(): number {
  const { values } = parseArgs({
    options: {
      main: { type: "string" },
      highlight: { type: "string" },
      warmth: { type: "string", default: "0.5" },
      name: { type: "string", default: "own" },
      tokens: { type: "string", default: "src/ui/tokens.css" },
    },
  });
  const warmth = Number(values.warmth);
  const wrong =
    values.main === undefined
      ? "--main is missing: the main colour in hex, such as '#1f3b57'"
      : Number.isNaN(warmth) || Math.abs(warmth) > 1
        ? "--warmth goes from -1, cool, to 1, warm"
        : !/^[a-z][a-z\d-]*$/.test(values.name)
          ? "--name is a word in small letters"
          : !existsSync(values.tokens)
            ? `${values.tokens} is not there: name the tokens.css of the project with --tokens`
            : undefined;
  if (wrong !== undefined || values.main === undefined) {
    console.error(wrong);
    return 2;
  }
  const theme = themeOf(tokensOf(readFileSync(values.tokens, "utf8")), {
    main: values.main,
    ...(values.highlight === undefined ? {} : { highlight: values.highlight }),
    warmth,
  });
  const inGold = new Map([...theme.page, ...theme.gold]);
  const unreadable = [
    ...sides.flatMap((side) => [
      ...tooLow(theme.page, letters, side, leastForLetters),
      ...tooLow(theme.page, edges, side, leastForEdges),
    ]),
    ...tooLow(inGold, goldLetters, "dark", leastForLetters),
  ];
  const given = [values.main, values.highlight, `warmth ${warmth}`]
    .filter((each) => each !== undefined)
    .join(", ");
  console.log(sheetOf(values.name, theme, `A theme made of ${given}.`));
  for (const each of unreadable) console.error(`cannot be read: ${each}`);
  return unreadable.length > 0 ? 1 : 0;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 2;
}
