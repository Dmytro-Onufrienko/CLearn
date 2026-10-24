/** n/2 opening brackets of all three kinds, then the matching closing ones: the stack grows to n/2. */
export default function generate(n: number): string {
  const open = "([{";
  const close = ")]}";
  let left = "";
  let right = "";
  for (let i = 0; i < n / 2; i++) {
    left += open[i % 3];
    right = close[i % 3] + right;
  }
  return `${n}\n${left}${right}\n`;
}
