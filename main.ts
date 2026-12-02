import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Midnight Ember Toast: one thick slice of white bread, four pantry
// staples — salted butter, honey, chilli flakes, flaky sea salt.
// Browned butter, honey ribbons, a whisper of heat and a salty crunch.
// The twist is sweet heat: honey + chilli over nutty butter, finished
// with flaky salt so every bite is sweet, smoky and crunchy at once.
const RECIPE =
  "Midnight Ember Toast — one thick slice of white bread. You need: salted butter, honey, chilli flakes, flaky sea salt. Toast the bread until deep golden and crisp at the edges. Melt a knob of butter in a pan until it smells nutty, then brush it over the hot toast so it soaks in. Drizzle honey in slow ribbons, scatter a pinch of chilli flakes and a few crystals of sea salt. Sweet, smoky heat over salty crunch — eat it warm, standing in the kitchen, before the honey cools.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = RECIPE + "\n";
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry length ${text.length} is outside 1..600`);
}
if (!RECIPE.trim()) {
  throw new Error("entry text must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
