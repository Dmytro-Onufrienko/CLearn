/** A frame of n values formatted into a 64-byte buffer. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const values: number[] = [];
  for (let i = 0; i < n; i++) values.push((next() % 2000) - 1000);
  return `64 5000000000 -5 ${n}\n${values.join(" ")}\n`;
}
