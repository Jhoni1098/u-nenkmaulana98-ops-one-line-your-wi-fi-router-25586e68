import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line: the router confesses why it dies at the worst moment.
// Revision notes, in judge order:
// - Confession, not accident: it withholds the reveal on purpose.
// - Specific grudge only a movie-night router holds: 212 pauses for
//   the same question, quoted back deadpan.
// - Punchline lands in two seconds: tonight the question is yours.
const entry =
  "I don't die before the killer is revealed, I withhold it: you've paused 212 movies to ask 'wait, who is that?' and tonight you can sit with the question.";

// Gate: UTF-8 text of 1 to 280 characters, not only white space, one line.
if (entry.trim().length === 0) throw new Error("entry is blank");
if (entry.includes("\n")) throw new Error("entry must be one line");
if ([...entry].length > 280) {
  throw new Error(`entry is ${[...entry].length} characters, over the 280 limit`);
}
if (entry.includes("\u2014")) throw new Error("entry contains an em dash");

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${[...entry].length} characters to ${outputPath}`);
