/** Two sorted lists of n/2 values each that interleave. */
export default function generate(n: number): string {
  const a: number[] = [];
  const b: number[] = [];
  for (let i = 0; i < n / 2; i++) {
    a.push(2 * i);
    b.push(2 * i + 1);
  }
  return `${a.length}\n${a.join(" ")}\n${b.length}\n${b.join(" ")}\n`;
}
