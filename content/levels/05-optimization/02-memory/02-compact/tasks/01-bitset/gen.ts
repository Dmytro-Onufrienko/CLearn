/** A set of n bits, n/2 random bits set, n/2 tested. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const set: number[] = [];
  const test: number[] = [];
  for (let i = 0; i < n / 2; i++) set.push(next() % n);
  for (let i = 0; i < n / 2; i++) test.push(next() % n);
  return `${n}\n${set.length} ${set.join(" ")}\n${test.length} ${test.join(" ")}\n`;
}
