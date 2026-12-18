// Tiny formatting helpers. No dependencies, no state.

export function tag(name: string): string {
  return `[${name}]`;
}

export function formatCount(n: number): string {
  return n.toLocaleString("en-US");
}

export function formatPath(p: string): string {
  const parts = p.split("/").filter((part) => part.length > 0);
  if (parts.length <= 2) return p;
  return `.../${parts.slice(-2).join("/")}`;
}