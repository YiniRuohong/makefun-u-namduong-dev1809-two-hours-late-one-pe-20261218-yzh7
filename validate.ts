import { EntryError } from "./errors.ts";

const CHARACTER_LIMIT = 199;
const WORD_LIMIT = 25;

export function validateExcuse(text: string): string {
  if (text.length === 0) {
    throw new EntryError("text is empty");
  }
  if (text.length > CHARACTER_LIMIT) {
    throw new EntryError(`text is ${text.length} characters, limit is ${CHARACTER_LIMIT}`);
  }
  if (text !== text.trimEnd()) {
    throw new EntryError("text ends with whitespace");
  }
  const words = text.trim().split(/\s+/).filter((word) => word.length > 0);
  if (words.length > WORD_LIMIT) {
    throw new EntryError(`text has ${words.length} words, limit is ${WORD_LIMIT}`);
  }
  return text;
}
