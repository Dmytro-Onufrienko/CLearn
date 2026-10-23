/** The numbers 1..n without one of them, shuffled. */
export default function generate(n: number): string {
  const missing = Math.floor((n * 2) / 3);
  const values: number[] = [];
  for (let v = 1; v <= n; v++) if (v !== missing) values.push(v);
  let s = 2024;
  for (let i = values.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    const j = (s >>> 8) % (i + 1);
    const t = values[i]!;
    values[i] = values[j]!;
    values[j] = t;
  }
  return `${n}\n${values.join(" ")}\n`;
}
