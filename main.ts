// Writes the bounty entry to MAKEFUN_OUTPUT, defaulting to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { EXCUSE } from "./sentence.ts";

export function validateEntry(text: string): string | null {
  if (text.length < 1 || text.length > 199) {
    return `length must be 1-199 characters, got ${text.length}`;
  }
  if (text !== text.trimEnd()) {
    return "message must not end with whitespace";
  }
  return null;
}

function main(): void {
  const target = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";

  const problem = validateEntry(EXCUSE);
  if (problem !== null) throw new Error(problem);

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, EXCUSE, "utf8");
  console.log(`message length: ${EXCUSE.length} characters`);
}

const direct =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;
if (direct) main();