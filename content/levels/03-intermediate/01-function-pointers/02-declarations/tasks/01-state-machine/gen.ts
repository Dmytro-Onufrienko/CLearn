/** The cycle ATLG repeated: every event changes the state. */
export default function generate(n: number): string {
  return `${n}\n${"ATLG".repeat(n / 4)}\n`;
}
