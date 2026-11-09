/** n readings and n queries. */
export default function generate(n: number): string {
  let s = 606;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const a: number[] = [], qs: string[] = [];
  for (let i = 0; i < n; i++) a.push(rnd(1000000001));
  for (let i = 0; i < n; i++) { const x = rnd(n), y = rnd(n); qs.push(`${Math.min(x, y)} ${Math.max(x, y)}`); }
  return `${n}\n${a.join(" ")}\n${n}\n${qs.join("\n")}\n`;
}
