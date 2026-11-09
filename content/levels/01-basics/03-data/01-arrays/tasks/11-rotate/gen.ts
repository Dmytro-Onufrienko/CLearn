/** n values and a large k. */
export default function generate(n: number): string {
  let s = 1111;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(rnd(100000));
  return `${n} ${rnd(1000000000)}\n${a.join(" ")}\n`;
}
