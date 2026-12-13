// The Coco Mademoiselle Copycat Perfume Recipe Contest — make.fun entry.
// Original inspired-by blend built base-first from the public notes:
// orange/bergamot top, rose/jasmine/lychee heart, patchouli/vetiver/
// vanilla/white musk base, with household equipment and a safety note.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Inspired-by (not a copy) Coco Mademoiselle-style spray, 30 ml.",
  "You need: small glass spray bottle, dropper, 25 ml vodka or perfumer's alcohol, 5 ml distilled water, essential/fragrance oils below.",
  "In the bottle, base first: 3 drops patchouli, 2 vetiver, 4 vanilla, 4 white musk fragrance oil.",
  "Heart: 5 drops rose, 4 jasmine, 3 lychee fragrance oil.",
  "Top: 6 drops sweet orange, 5 bergamot. Add alcohol, shake, rest 7 days in the dark, add water, shake again.",
  "Patch-test first; with undiluted essential oils spray clothes, not skin, and keep bergamot off sun-exposed skin.",
].join("\n");
const GATE_MAX = 800;

function assertValid(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > GATE_MAX) {
    throw new Error(`entry must be 1-${GATE_MAX} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only white space");
}

assertValid(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
assertValid(readFileSync(outPath, "utf8").replace(/\n$/, ""));
console.log(`entry.txt written (${[...ENTRY].length}/${GATE_MAX} characters)`);
