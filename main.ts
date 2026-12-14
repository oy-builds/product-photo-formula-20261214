import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `PRODUCT PHOTO FORMULA — fill [slots], change nothing else:
'[PRODUCT: material, color, size, detail], centered hero shot on [BACKGROUND: seamless matte color], [ANGLE: straight-on/45°/top-down], [LENS: 85mm f/8, tack-sharp label], [LIGHT: big softbox left, white bounce right, soft shadow below], [STYLE: clean e-commerce, true color, no props/one scale prop], photorealistic, 4K, no hands/text/watermark'
EXAMPLE: 'amber-glass soy candle, cream label, 200g, centered hero shot on warm-beige backdrop, 45° angle, 85mm f/8 tack-sharp label, big softbox left, white bounce right, soft shadow below, clean e-commerce, true color, matchbox for scale, photorealistic, 4K, no hands/text/watermark'
Swap slots only; fixed light+lens+negatives = matching catalogue.`;

function writeEntry(): string {
  for (const target of ["/output/entry.txt", "./output/entry.txt"]) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, entry, "utf8");
      return target;
    } catch {
      // try fallback
    }
  }
  throw new Error("could not write entry.txt");
}

const path = writeEntry();
const words = entry.trim().split(/\s+/).filter(Boolean).length;
console.log(`wrote ${path}: ${entry.length} chars, ${words} words`);
