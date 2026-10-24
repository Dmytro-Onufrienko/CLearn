/** A search tree built from n random keys. */
export default function generate(n: number): string {
  let s = 2024;
  const keys: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    keys.push(100000000 + (s % 900000000));
  }
  return `${n}\n${keys.join(" ")}\n`;
}
