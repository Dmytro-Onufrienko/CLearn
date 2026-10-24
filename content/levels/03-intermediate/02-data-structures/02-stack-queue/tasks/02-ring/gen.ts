/** n operations: two pushes and a pop in turn, so the buffer fills up and keeps rejecting. */
export default function generate(n: number): string {
  const ops: string[] = [];
  for (let i = 0; i < n; i++) ops.push(i % 3 === 2 ? "G" : `P ${i % 100}`);
  return `${n}\n${ops.join("\n")}\n`;
}
