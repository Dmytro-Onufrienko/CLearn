/** n sorted readings and n queries. */
export default function generate(n: number): string {
  let s = 707;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const a: number[] = [], qs: string[] = [];
  let v = 0;
  for (let i = 0; i < n; i++) { v += rnd(3); a.push(v); }
  for (let i = 0; i < n; i++) { const x = rnd(v + 2), y = rnd(v + 2); qs.push(`${Math.min(x, y)} ${Math.max(x, y)}`); }
  return `${n}\n${a.join(" ")}\n${n}\n${qs.join("\n")}\n`;
}
