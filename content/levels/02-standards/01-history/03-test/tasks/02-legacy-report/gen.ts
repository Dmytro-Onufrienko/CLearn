/** n readings in [-10000, 10000), the limit 0. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 20000) - 10000);
  return `${n} 0\n${values.join(" ")}\n`;
}
