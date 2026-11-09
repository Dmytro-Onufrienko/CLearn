/** n groups of 4 random bytes in hex. */
export default function generate(n: number): string {
  let s = 2024;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    out.push(`${rnd(256).toString(16)} ${rnd(256).toString(16)} ${rnd(256).toString(16)} ${rnd(256).toString(16)}`);
  }
  return `${n}\n${out.join("\n")}\n`;
}
