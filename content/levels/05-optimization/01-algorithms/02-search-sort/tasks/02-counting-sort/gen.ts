/** n random bytes. */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const bytes: string[] = [];
  for (let i = 0; i < n; i++) bytes.push((next() & 255).toString(16));
  return `${n}\n${bytes.join(" ")}\n`;
}
