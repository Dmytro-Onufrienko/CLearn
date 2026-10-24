/** A complete tree of n nodes (children of i are 2i+1, 2i+2) with keys assigned in order: a valid search tree. */
export default function generate(n: number): string {
  const keys = new Array<number>(n).fill(0);
  let next = 0;
  const stack: Array<[number, boolean]> = [[0, false]];
  while (stack.length) {
    const [i, visited] = stack.pop()!;
    if (i >= n) continue;
    if (visited) {
      keys[i] = 2 * next++;
    } else {
      stack.push([2 * i + 2, false], [i, true], [2 * i + 1, false]);
    }
  }
  const lines = keys.map((k, i) => `${k} ${2 * i + 1 < n ? 2 * i + 1 : -1} ${2 * i + 2 < n ? 2 * i + 2 : -1}`);
  return `${n}\n${lines.join("\n")}\n`;
}
