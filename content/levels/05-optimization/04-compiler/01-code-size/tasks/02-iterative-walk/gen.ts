/** A complete tree of n nodes (children of i are 2i+1 and 2i+2) with keys 0..n-1. */
export default function generate(n: number): string {
  const lines: string[] = [];
  for (let i = 0; i < n; i++) lines.push(`${i} ${2 * i + 1 < n ? 2 * i + 1 : -1} ${2 * i + 2 < n ? 2 * i + 2 : -1}`);
  return `${n}\n${lines.join("\n")}\n`;
}
