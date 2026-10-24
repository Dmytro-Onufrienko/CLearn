/** n insertions of random nine-digit keys, n lookups, then the height. */
export default function generate(n: number): string {
  let s = 2024;
  const keys: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    keys.push(100000000 + (s % 900000000));
  }
  const ops = keys.map((k) => `I ${k}`).concat(keys.map((k, i) => `F ${i % 2 ? k : k + 1}`), ["H"]);
  return `${ops.length}\n${ops.join("\n")}\n`;
}
