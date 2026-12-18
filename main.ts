// Writes the bounty entry to MAKEFUN_OUTPUT, defaulting to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { describeEntry } from "./describe.ts";
import { formatCount, formatPath, tag } from "./log.ts";
import { EXCUSE } from "./sentence.ts";

const MESSAGE = EXCUSE;

export function validateEntry(text: string): string | null {
  if (text.length < 1 || text.length > 199) {
    return `length must be 1-199 characters, got ${text.length}`;
  }
  if (text !== text.trimEnd()) {
    return "message must not end with whitespace";
  }
  return null;
}

function assertSentence(text: string): void {
  const clean = text === text.trimEnd();
  const sized = text.length >= 1 && text.length <= 199;
  if (!clean || !sized) {
    throw new Error("sentence must be 1-199 characters with no trailing whitespace");
  }
}

function main(): void {
  const target = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";

  assertSentence(MESSAGE);

  const problem = validateEntry(MESSAGE);
  if (problem !== null) throw new Error(problem);

  for (const line of describeEntry(MESSAGE)) console.log(line);

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, MESSAGE, "utf8");
  console.log(`message length: ${formatCount(MESSAGE.length)} characters`);
  console.error(`${tag("output")} ${formatPath(target)}`);
}

const direct =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;
if (direct) main();
