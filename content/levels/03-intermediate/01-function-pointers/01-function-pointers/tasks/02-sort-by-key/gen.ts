/** n records with random IDs, times and values, sorted by value. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const lines: string[] = [];
  for (let i = 0; i < n; i++) lines.push(`${i + 1} ${next() % 100000} ${(next() % 2000000) - 1000000}`);
  return `${n} 2\n${lines.join("\n")}\n`;
}
