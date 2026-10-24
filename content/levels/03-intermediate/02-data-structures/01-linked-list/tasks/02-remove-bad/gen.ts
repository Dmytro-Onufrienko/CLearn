/** A list of n readings, every other one negative (corrupted). */
export default function generate(n: number): string {
  let s = 2024;
  const values: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    values.push(i % 2 ? -1 - ((s >>> 8) % 1000) : (s >>> 8) % 1000);
  }
  return `${n}\n${values.join(" ")}\n`;
}
