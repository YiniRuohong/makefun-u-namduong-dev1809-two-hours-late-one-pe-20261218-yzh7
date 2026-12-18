// Writes the late-excuse message to MAKEFUN_OUTPUT (default /output/entry.txt).
// Validates the message, creates the output directory, then prints its length.
// Reports the written path, and exits non-zero through EntryError on failure.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { describeExcuse } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";
import { EXCUSE } from "./sentence.ts";
import { EntryError } from "./errors.ts";
import { validateExcuse } from "./validate.ts";

async function run(): Promise<void> {
  function main(): void {
    const target = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";

    const message = validateExcuse(EXCUSE);

    for (const line of describeExcuse(message)) {
      console.log(`${tag("entry")} ${line}`);
    }

    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, `${message}\n`, "utf8");

    console.log(`message length: ${formatCount(Array.from(message).length)} characters`);
    console.log(`${tag("output")} ${formatPath(target)}`);
  }

  const direct = process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
  if (direct) main();
}

run().catch((error: unknown) => {
  if (error instanceof EntryError) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }
  throw error;
});
