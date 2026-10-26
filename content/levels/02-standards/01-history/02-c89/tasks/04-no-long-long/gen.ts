/** n pulse counts up to 4e9. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: string[] = [];
  for (let i = 0; i < n; i++) values.push(String((next() % 4000) * 1000000 + (next() % 1000000)));
  return `${n}\n${values.join(" ")}\n`;
}
