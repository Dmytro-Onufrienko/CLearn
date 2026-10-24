/** A table of n points 0, 3, 6, … and a value near its end. */
export default function generate(n: number): string {
  return `${n}\n1\n${3 * (n - 2) + 1}\n`;
}
