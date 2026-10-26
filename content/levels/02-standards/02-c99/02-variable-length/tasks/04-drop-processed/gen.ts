/** n samples, the first quarter is dropped. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 2000) - 1000);
  return `${n} ${Math.floor(n / 4)}\n${values.join(" ")}\n`;
}
