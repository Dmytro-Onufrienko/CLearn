/** n failure masks: mostly 0..127, a few with unknown bits. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const lines: string[] = [];
  for (let i = 0; i < n; i++) lines.push((next() % 16 === 0 ? next() % 1024 : next() % 128).toString(16));
  return `${n}\n${lines.join("\n")}\n`;
}
