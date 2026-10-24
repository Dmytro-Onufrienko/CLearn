/** n fields cycling through char, int32, int16 and double. */
export default function generate(n: number): string {
  const kinds = ["1 1", "4 4", "2 2", "8 8"];
  const fields: string[] = [];
  for (let i = 0; i < n; i++) fields.push(kinds[i % 4]!);
  return `${n}\n${fields.join("\n")}\n`;
}
