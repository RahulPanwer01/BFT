import fs from "node:fs";
import path from "node:path";

const sourceDir = path.resolve(process.cwd(), "../database/seed-data");
const snapshotDir = path.resolve(process.cwd(), "./seed-snapshots");

fs.mkdirSync(snapshotDir, { recursive: true });

for (const file of ["categories.json", "products.json", "pages.json"]) {
  fs.copyFileSync(path.join(sourceDir, file), path.join(snapshotDir, file));
}

console.log("Seed snapshots generated in backend/seed-snapshots");
