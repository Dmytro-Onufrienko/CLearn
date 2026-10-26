/** n projects of three features each. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const features = ["line-comments", "mixed-declarations", "long-long", "implicit-int", "kr-definition", "gets", "static-assert", "generic", "typeof", "binary-literals"];
  const lines: string[] = [];
  for (let i = 0; i < n; i++) {
    const row: string[] = [];
    for (let j = 0; j < 3; j++) row.push(features[next() % features.length]!);
    lines.push(`3 ${row.join(" ")}`);
  }
  return `${n}\n${lines.join("\n")}\n`;
}
