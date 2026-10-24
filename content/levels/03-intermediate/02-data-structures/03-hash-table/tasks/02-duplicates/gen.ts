/** n ten-digit packet numbers from n/2 distinct ones. */
export default function generate(n: number): string {
  let s = 2024;
  const ids: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    ids.push(1000000000 + ((s >>> 8) % (n / 2)) * 7919);
  }
  return `${n}\n${ids.join(" ")}\n`;
}
