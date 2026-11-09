/** two sorted logs of n / 2 timestamps each. */
export default function generate(n: number): string {
  let s = 808;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const mk = (len: number): number[] => { const r: number[] = []; let v = 0; for (let i = 0; i < len; i++) { v += rnd(5); r.push(v); } return r; };
  const a = mk(n >> 1), b = mk(n - (n >> 1));
  return `${a.length}\n${a.join(" ")}\n${b.length}\n${b.join(" ")}\n`;
}
