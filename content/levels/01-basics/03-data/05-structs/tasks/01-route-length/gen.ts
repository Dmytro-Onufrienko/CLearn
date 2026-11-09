/** n waypoints with coordinates in [-1000, 1000). */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return ((s >>> 8) % 2000) - 1000;
  };
  const points: string[] = [];
  for (let i = 0; i < n; i++) points.push(`${next()} ${next()}`);
  return `${n}\n${points.join("\n")}\n`;
}
