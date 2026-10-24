/** n/2 pushes, then n/2 minimum queries: a scan per query would be O(n²). */
export default function generate(n: number): string {
  let s = 2024;
  const ops: string[] = [];
  for (let i = 0; i < n / 2; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    ops.push(`P ${((s >>> 8) % 2000) - 1000}`);
  }
  for (let i = 0; i < n / 2; i++) ops.push("M");
  return `${n}\n${ops.join("\n")}\n`;
}
