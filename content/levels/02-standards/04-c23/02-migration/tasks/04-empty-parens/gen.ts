/** n random bytes in hex. */
export default function generate(n: number): string {
  let s = 2024;
  const next = (): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const bytes: string[] = [];
  for (let i = 0; i < n; i++) bytes.push((next() % 256).toString(16).padStart(2, "0"));
  return `${n}\n${bytes.join(" ")}\n`;
}
