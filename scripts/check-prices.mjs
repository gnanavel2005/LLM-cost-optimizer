// Lists every model row that a human has not yet confirmed. Run: npm run check:prices
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/data/models.ts", import.meta.url), "utf8");
const json = src.slice(src.indexOf("= [") + 2, src.lastIndexOf("];") + 1);
const models = JSON.parse(json);
const open = models.filter((m) => !m.verified);
console.log(`${models.length - open.length}/${models.length} rows verified`);
for (const m of open) console.log(`  unverified: ${m.name}  ${m.pricingUrl}`);
