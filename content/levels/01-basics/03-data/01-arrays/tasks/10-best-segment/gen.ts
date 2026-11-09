/** n changes in [-10^9, 10^9]. */
export default function generate(n: number): string {
  let s = 1010;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(rnd(2000000001) - 1000000000);
  return `${n}\n${a.join(" ")}\n`;
}
