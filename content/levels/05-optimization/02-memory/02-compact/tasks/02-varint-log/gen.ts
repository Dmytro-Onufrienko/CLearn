/** n timestamps growing by small random steps. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const times: number[] = [];
  let t = 1000000;
  for (let i = 0; i < n; i++) {
    t += next() % 300;
    times.push(t);
  }
  return `${n}\n${times.join(" ")}\n`;
}
