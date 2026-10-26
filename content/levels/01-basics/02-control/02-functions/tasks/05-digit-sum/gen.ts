/** n queries from 0 to about 2*10^9. */
export default function generate(n: number): string {
  let s = 2024;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    out.push(String(rnd(2000000) * 1000 + rnd(1000)));
  }
  return `${n}\n${out.join("\n")}\n`;
}
