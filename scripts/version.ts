// Diktett's version lives in three files that must agree: the bundler reads
// tauri.conf.json, the app compares releases with Cargo.toml's.
//
//   bun run version          checks that they agree
//   bun run version 0.2.0    sets a new version in all of them

import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const root = join(import.meta.dirname, "..");
const FILES: [path: string, pattern: RegExp][] = [
  ["package.json", /^(  "version": ")([^"]+)(")/m],
  ["src-tauri/tauri.conf.json", /^(  "version": ")([^"]+)(")/m],
  ["src-tauri/Cargo.toml", /^(version = ")([^"]+)(")/m],
  ["src-tauri/Cargo.lock", /^(name = "handy"\nversion = ")([^"]+)(")/m],
];

const next = process.argv[2];
if (next && !/^\d+\.\d+\.\d+$/.test(next)) {
  console.error(`"${next}" is not a version like 0.2.0`);
  process.exit(1);
}

const versions = FILES.map(([path, pattern]) => {
  const file = join(root, path);
  const text = readFileSync(file, "utf8");
  const match = text.match(pattern);
  if (!match) throw new Error(`No version found in ${path}`);
  if (next) writeFileSync(file, text.replace(pattern, `$1${next}$3`));
  return { path, version: next ?? match[2] };
});

for (const { path, version } of versions) console.log(`${version}  ${path}`);
if (new Set(versions.map((v) => v.version)).size > 1) {
  console.error("The versions differ. Set one with: bun run version <version>");
  process.exit(1);
}
