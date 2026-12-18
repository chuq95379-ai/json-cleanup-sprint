// JSON Cleanup Sprint entrypoint: writes the solution program's source to
// /output/entry.txt (the text the judge compares, at most 1000 characters).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const solution = `// JSON cleanup: keep the first record per id, sort by ascending numeric id,
// preserve every field. Node.js 22, standard library only.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(cleaned));
`;

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), solution);
