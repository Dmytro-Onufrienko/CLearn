/** n random 16-bit readings and a limit. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 65536) - 32768);
  return `${n} 20000\n${values.join(" ")}\n`;
}
