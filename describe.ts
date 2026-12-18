// Summarizes an entry: size, closing punctuation, and the 25-word budget.

const WORD_LIMIT = 25;
const ENDS_WITH_PUNCTUATION = /[.!?]$/;

export function describeEntry(text: string): string[] {
  const count = Array.from(text).length;
  const words = text.trim().split(/\s+/).filter((word) => word.length > 0);
  const closed = ENDS_WITH_PUNCTUATION.test(text.trimEnd());
  return [
    `${count} characters`,
    closed ? "ends with punctuation" : "no closing punctuation",
    words.length <= WORD_LIMIT
      ? `${words.length} words, within ${WORD_LIMIT}`
      : `${words.length} words, over ${WORD_LIMIT}`,
  ];
}