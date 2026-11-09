/** n waypoints: id and altitude in [-500, 10000). */
export default function generate(n: number): string {
  let s = 2024;
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    out.push(`${i + 1} ${((s >>> 8) % 10500) - 500}`);
  }
  return `${n}\n${out.join("\n")}\n`;
}
