// Genera los 10 carteles HTML del pack HUMANOS en out/humanos/.
import { OUT } from "./humanos/base.mjs";
import { s01, s02, s03 } from "./humanos/escenas-a.mjs";
import { s04, s05 } from "./humanos/escenas-b.mjs";
import { s06, s07 } from "./humanos/escenas-c.mjs";
import { s08, s09, s10 } from "./humanos/escenas-d.mjs";

[s01, s02, s03, s04, s05, s06, s07, s08, s09, s10].forEach((fn) => fn());
console.log("HTML HUMANOS generados en", OUT);
