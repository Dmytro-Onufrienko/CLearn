/** n random readings; the 16 largest are wanted. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 2000001) - 1000000);
  return `${n} 16\n${values.join(" ")}\n`;
}
