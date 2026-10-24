/** An n x n matrix of values in [-1000, 1000). */
export default function generate(n: number): string {
  let s = 2024;
  const rows: string[] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) {
      s = (Math.imul(s, 1103515245) + 12345) >>> 0;
      row.push(((s >>> 8) % 2000) - 1000);
    }
    rows.push(row.join(" "));
  }
  return `${n}\n${rows.join("\n")}\n`;
}
