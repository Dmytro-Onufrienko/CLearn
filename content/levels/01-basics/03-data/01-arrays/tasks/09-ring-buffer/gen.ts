/** n random push/pop commands, pushes slightly more frequent. */
export default function generate(n: number): string {
  let s = 909;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const out: string[] = [];
  for (let i = 0; i < n; i++) out.push(rnd(9) < 5 ? `+ ${rnd(256)}` : "-");
  return `${n}\n${out.join("\n")}\n`;
}
