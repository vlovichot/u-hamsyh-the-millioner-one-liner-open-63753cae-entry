import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Everyone wants to be a millionaire; nobody wants to be the person who said no to brunch for nine years.";

function writeEntry(line: string, out: string): void {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, line + "\n", "utf8");
}

const out = process.argv[2] ?? "/output/entry.txt";
writeEntry(LINE, out);
console.log(LINE);
