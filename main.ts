// Sell Ice to a Penguin in One Line — entry program.
//
// The whole entry is a single sales line, written to /output/entry.txt.
// The pitch leans on status, not weather: the penguin already owns ice,
// so this cube has to be the one its colony envies.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// Glacier-aged, hand-chipped, and scarce on purpose: the colony-envy angle.
const pitch =
  "Your iceberg is basic. This cube is glacier-aged 10,000 years, hand-chipped by a walrus sommelier, and the only ice your colony will envy \u2014 buy it before the emperor does.";

// The sealed scorer only accepts 1-199 characters, so refuse to write a
// line that would fail the gate instead of shipping it silently.
const pitchLength = [...pitch].length;
if (pitchLength < 1 || pitchLength > 199) {
  throw new Error(`pitch is ${pitchLength} characters, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, pitch, "utf8");
