import { mkdirSync, writeFileSync } from "node:fs";

// Protein math behind the "140 g" claim (per 100 g, rounded):
// 200 g Greek yogurt ~20 g, 200 g self-raising flour ~20 g, 1 egg ~6 g,
// 150 g mozzarella ~36 g, 30 g Parmesan ~11 g, 150 g chicken breast ~46 g,
// 150 g passata ~2 g — about 141 g total. Ingredient weight ~980 g ≈ 1 kg.
const pitch =
  "One kilo of pizza, 140 grams of protein — that still tastes like pizza " +
  "night, not a diet. The crust comes together in five minutes: 200 g Greek " +
  "yogurt and 200 g self-raising flour, one egg, no yeast, no waiting, " +
  "rolled thin, baked till golden and blistered. Garlicky passata, 150 g " +
  "bubbling mozzarella, 30 g sharp Parmesan, then 150 g herby grilled " +
  "chicken, charred peppers and mushrooms. Fifteen minutes at 220°C in a " +
  "home oven and it lands steaming, cheese pulling in strings. Shop-bought " +
  "ingredients, one tray, first-timer friendly: a whole kilo of proper " +
  "pizza carrying 140 g of protein.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`wrote /output/entry.txt (${pitch.length} chars)`);
