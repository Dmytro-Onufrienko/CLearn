/** One line with about n characters: words of 1-5 letters separated by 1-3 spaces. */
export default function generate(n: number): string {
  let s = 2024;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  let line = "";
  while (line.length < n) {
    line += " ".repeat(rnd(3) + 1);
    for (let k = rnd(5) + 1; k > 0; k--) line += String.fromCharCode(97 + rnd(26));
  }
  return `${line}\n`;
}
