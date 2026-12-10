import { mkdirSync, writeFileSync } from "node:fs";

// One line in the team channel, moments after the Friday 5 PM incident.
const entry = "just deleted prod at 5pm on a friday. sev 1 open, root cause: me, eta: undefined.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(`wrote ${entry.length} characters to /output/entry.txt`);
