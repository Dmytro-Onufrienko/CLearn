/** n targets scattered around the query point; the range covers them all, so every one is a candidate. */
export default function generate(n: number): string {
  let s = 77;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const lines: string[] = [`${n} 0 0 30000 5`];
  for (let i = 0; i < n; i++) lines.push(`${i} ${(next() % 20001) - 10000} ${(next() % 20001) - 10000}`);
  return lines.join("\n") + "\n";
}
