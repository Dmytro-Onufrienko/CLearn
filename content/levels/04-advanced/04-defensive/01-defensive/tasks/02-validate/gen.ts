/** A valid packet with an n-byte payload. */
export default function generate(n: number): string {
  let s = 2024;
  const bytes = [0xaa, 3, (n >> 8) & 255, n & 255];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    bytes.push((s >>> 8) & 255);
  }
  bytes.push(bytes.reduce((x, b) => x ^ b, 0));
  return `${bytes.length}\n${bytes.map((b) => b.toString(16).padStart(2, "0")).join(" ")}\n`;
}
