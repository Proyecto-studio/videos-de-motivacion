// Genera los 10 carteles HTML de personajes en out/personajes/.
import { OUT } from "./personajes/base.mjs";
import { s01, s02, s03, s04, s05 } from "./personajes/escenas-a.mjs";
import { s06, s07, s08, s09, s10 } from "./personajes/escenas-b.mjs";

[s01, s02, s03, s04, s05, s06, s07, s08, s09, s10].forEach((fn) => fn());
console.log("HTML generados en", OUT);
