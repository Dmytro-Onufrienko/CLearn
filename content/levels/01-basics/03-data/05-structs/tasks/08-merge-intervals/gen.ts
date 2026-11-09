/** n windows sorted by start. */
export default function generate(n: number): string {
  let s = 2222;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < n; i++) { start += rnd(20); out.push(`${start} ${start + rnd(30)}`); }
  return `${n}\n${out.join("\n")}\n`;
}
