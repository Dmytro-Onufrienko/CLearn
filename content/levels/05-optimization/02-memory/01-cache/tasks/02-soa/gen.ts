/** n readings as three separate arrays. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const lines: string[] = [];
  for (let i = 0; i < n; i++) lines.push(`${next() % 65536} ${(next() % 2001) - 1000} ${i}`);
  return `${n} 500\n${lines.join("\n")}\n`;
}
