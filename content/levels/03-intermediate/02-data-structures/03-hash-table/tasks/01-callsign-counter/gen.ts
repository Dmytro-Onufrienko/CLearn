/** n callsigns drawn from n/2 distinct ones: a linear search per word would be O(n²). */
export default function generate(n: number): string {
  let s = 2024;
  const words: string[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    words.push(`S${(((s >>> 8) % (n / 2)) + 100000).toString(36).toUpperCase()}`);
  }
  return `${n}\n${words.join("\n")}\n`;
}
