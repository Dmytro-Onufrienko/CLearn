/** n noisy readings and alpha = 0.1. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 20001) - 10000);
  return `${n} 6554\n${values.join(" ")}\n`;
}
