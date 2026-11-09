/** n random messages, some of unknown types. */
export default function generate(n: number): string {
  let s = 2121;
  const rnd = (m: number): number => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return (s >>> 8) % m;
  };
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const k = rnd(4);
    if (k === 0) out.push(`G ${rnd(180000000) - 90000000} ${rnd(360000000) - 180000000}`);
    else if (k === 1) out.push(`B ${9000 + rnd(4000)}`);
    else if (k === 2) out.push(`S ${(1 << rnd(31)).toString(16)}`);
    else out.push(`X ${4 + rnd(100)} ${rnd(100000)}`);
  }
  return `${n}\n${out.join("\n")}\n`;
}
