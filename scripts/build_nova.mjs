// Genera los 10 carteles HTML del pack NOVA en out/nova/.
import { OUT } from "./nova/base.mjs";
import { s01, s02, s03 } from "./nova/escenas-a.mjs";
import { s04, s05 } from "./nova/escenas-b.mjs";
import { s06, s07 } from "./nova/escenas-c.mjs";
import { s08, s09, s10 } from "./nova/escenas-d.mjs";

[s01, s02, s03, s04, s05, s06, s07, s08, s09, s10].forEach((fn) => fn());
console.log("HTML NOVA generados en", OUT);
