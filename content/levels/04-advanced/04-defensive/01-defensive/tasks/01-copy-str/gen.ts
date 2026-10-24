/** A source of n letters into a buffer of n bytes: one character is cut. */
export default function generate(n: number): string {
  return `${n} ${n}\n${"x".repeat(n)}\n`;
}
