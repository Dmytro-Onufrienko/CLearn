/** n/4 sensor registrations, then readings for random registered sensors (some out of range). */
export default function generate(n: number): string {
  let s = 2024;
  const next = () => {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    return s >>> 8;
  };
  const sensors = n / 4;
  const id = (i: number) => (Math.imul(i + 1, 2654435761) >>> 0) || 1;
  const packets: string[] = [];
  for (let i = 0; i < sensors; i++) packets.push(`0 ${id(i)} 1000`);
  for (let i = sensors; i < n; i++) packets.push(`1 ${id(next() % sensors)} ${(next() % 2101) - 1050}`);
  return `${n}\n${packets.join("\n")}\n`;
}
