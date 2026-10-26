/** Two sorted logs of n / 2 timestamps each. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const log = () => {
    const t: number[] = [];
    let now = 0;
    for (let i = 0; i < n / 2; i++) t.push((now += next() % 10));
    return t;
  };
  const a = log(), b = log();
  return `${a.length}\n${a.join(" ")}\n${b.length}\n${b.join(" ")}\n`;
}
