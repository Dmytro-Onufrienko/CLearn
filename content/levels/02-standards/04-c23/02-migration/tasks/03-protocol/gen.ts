/** A frame with an n-byte payload and room for it on the wire. */
export default function generate(n: number): string {
  let s = 2024;
  const bytes: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    bytes.push((s >>> 8) % 256);
  }
  return `2 300 ${n} ${n + 7} -1\n${bytes.join(" ")}\n`;
}
