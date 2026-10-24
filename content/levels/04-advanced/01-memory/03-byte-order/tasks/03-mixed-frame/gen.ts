/** A frame of n records with random IDs and values. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const bytes = [0x43, 0x4c, (n >> 8) & 255, n & 255];
  for (let i = 0; i < n; i++) {
    const id = next() % 65536;
    const value = (next() % 2000001) - 1000000;
    bytes.push(id >> 8, id & 255, value & 255, (value >> 8) & 255, (value >> 16) & 255, (value >>> 24) & 255);
  }
  return `${bytes.length}\n${bytes.map((b) => b.toString(16).padStart(2, "0")).join(" ")}\n`;
}
