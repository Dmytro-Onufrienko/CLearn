/** n queries: base in [-10, 10], exponent in [0, 18]. */
export default function generate(n: number): string {
  let s = 2024;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    out.push(`${rnd(21) - 10} ${rnd(19)}`);
  }
  return `${n}\n${out.join("\n")}\n`;
}
