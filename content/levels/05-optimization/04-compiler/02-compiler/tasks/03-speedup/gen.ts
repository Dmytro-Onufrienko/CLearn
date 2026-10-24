/** n readings around a slowly drifting level with occasional spikes. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push(i % 50 === 49 ? 9000 : (next() % 2001) - 1000);
  return `${n} 5000\n${values.join(" ")}\n`;
}
