/** n readings in [-1000, 1000) and a window of a quarter of them: recounting every window would be O(n²). */
export default function generate(n: number): string {
  let s = 2024;
  const values: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    values.push(((s >>> 8) % 2000) - 1000);
  }
  return `${n} ${n / 4}\n${values.join(" ")}\n`;
}
