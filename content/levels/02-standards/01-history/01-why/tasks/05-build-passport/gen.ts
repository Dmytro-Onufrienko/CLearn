/** n builds of three flags each, picked from a fixed set. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const flags = ["-O2", "-Wall", "-std=c99", "-std=gnu11", "-std=c17", "-pedantic", "-ansi", "-std=c2x", "-g"];
  const lines: string[] = [];
  for (let i = 0; i < n; i++) {
    const row: string[] = [];
    for (let j = 0; j < 3; j++) row.push(flags[next() % flags.length]!);
    lines.push(`3 ${row.join(" ")}`);
  }
  return `${n}\n${lines.join("\n")}\n`;
}
