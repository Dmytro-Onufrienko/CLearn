/** A flat sum of n ones. */
export default function generate(n: number): string {
  return `${2 * n - 1}\n${Array(n).fill("1").join("+")}\n`;
}
