/** A line of n characters: letters, digits, spaces and dashes. */
export default function generate(n: number): string {
  let s = 2024;
  const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 -";
  const chars: string[] = [];
  for (let i = 0; i < n; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    chars.push(alphabet.charAt((s >>> 8) % alphabet.length));
  }
  return `${n}\n${chars.join("")}\n`;
}
