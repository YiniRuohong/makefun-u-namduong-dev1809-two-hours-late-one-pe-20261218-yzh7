import { validateExcuse } from "./validate.ts";

type Case = { name: string; input: string; shouldPass: boolean };

const cases: Case[] = [
  { name: "empty is rejected", input: "", shouldPass: false },
  { name: "too long is rejected", input: "x".repeat(200), shouldPass: false },
  { name: "trailing space is rejected", input: "late   ", shouldPass: false },
  { name: "over 25 words is rejected", input: Array(26).fill("word").join(" "), shouldPass: false },
  { name: "valid excuse passes", input: "Sorry boss, my alarm respected my boundaries.", shouldPass: true },
];

let failures = 0;
for (const item of cases) {
  let passed = true;
  try {
    validateExcuse(item.input);
  } catch {
    passed = false;
  }
  const ok = passed === item.shouldPass;
  if (!ok) failures += 1;
  console.log(`${ok ? "ok" : "FAIL"} - ${item.name}`);
}

if (failures > 0) {
  console.error(`${failures} case(s) failed`);
  process.exit(1);
}
console.log("PASS");