/** An n x n matrix of readings. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const rows: string[] = [];
  for (let i = 0; i < n; i++) {
    const row: number[] = [];
    for (let j = 0; j < n; j++) row.push((next() % 2001) - 1000);
    rows.push(row.join(" "));
  }
  return `${n} ${n}\n${rows.join("\n")}\n`;
}
