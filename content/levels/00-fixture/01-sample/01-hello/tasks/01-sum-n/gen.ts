/** Deterministic input of size n: n, then n numbers in [-1000, 1000). */
export default function generate(n: number): string {
  let s = 12345;
  const values: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    values.push(((s >>> 8) % 2000) - 1000);
  }
  return `${n}\n${values.join(" ")}\n`;
}
