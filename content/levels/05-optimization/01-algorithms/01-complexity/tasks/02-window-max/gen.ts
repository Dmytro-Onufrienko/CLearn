/** n random readings and a window of a quarter of them: recomputing every window is O(n²). */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 2001) - 1000);
  return `${n} ${n / 4}\n${values.join(" ")}\n`;
}
