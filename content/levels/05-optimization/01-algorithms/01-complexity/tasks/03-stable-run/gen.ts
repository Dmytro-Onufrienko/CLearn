/** A random walk of n readings: stable runs are long, so trying every start would be O(n²). */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  let v = 0;
  for (let i = 0; i < n; i++) {
    v += (next() % 5) - 2;
    values.push(v);
  }
  return `${n} 40\n${values.join(" ")}\n`;
}
