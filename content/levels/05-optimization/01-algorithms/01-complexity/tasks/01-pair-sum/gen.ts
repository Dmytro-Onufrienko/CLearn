/** n random readings and a target no pair reaches: every pair has to be ruled out. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 2000001) - 1000000);
  return `${n} 5000000\n${values.join(" ")}\n`;
}
