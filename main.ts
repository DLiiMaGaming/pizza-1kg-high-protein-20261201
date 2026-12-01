// Pitch the 1 kg High-Protein Pizza — make.fun program/v1 entry.
// Writes the pitch to /output/entry.txt (1-600 UTF-8 chars, gate-checked).
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "One kilo of pizza, about 140 grams of protein — and it still tastes like pizza night. " +
  "The crust is 200 g Greek yogurt, 200 g self-raising flour and one egg, kneaded in five minutes: no yeast, no waiting. " +
  "Spread 150 g tomato passata, then 150 g mozzarella and 30 g Parmesan until it bubbles golden. " +
  "Top with 150 g sliced chicken breast, mushrooms and sweet red peppers. " +
  "Bake 15 minutes at 220°C in your home oven until the edges blister. " +
  "Soft inside, crisp underneath, cheesy all the way through — a whole kilo built to share, or to keep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`wrote /output/entry.txt (${[...pitch].length} chars)`);
