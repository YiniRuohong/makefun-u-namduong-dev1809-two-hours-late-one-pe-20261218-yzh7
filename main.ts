import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { describeExcuse } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";
import { EXCUSE } from "./sentence.ts";
import { validateExcuse } from "./validate.ts";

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
