// source/backend_full.json (manba) -> src/data/curriculum.json (ilova ishlatadigan nusxa)
import { copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const at = (p) => fileURLToPath(new URL(p, import.meta.url));
copyFileSync(at("../source/backend_full.json"), at("../src/data/curriculum.json"));
console.log("curriculum yangilandi");
