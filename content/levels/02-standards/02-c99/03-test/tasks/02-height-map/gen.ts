/** An n x n height map (n even) with heights in [-10000, 10000). */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const rows: string[] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) row.push((next() % 20000) - 10000);
    rows.push(row.join(" "));
  }
  return `${n} ${n}\n${rows.join("\n")}\n`;
}
