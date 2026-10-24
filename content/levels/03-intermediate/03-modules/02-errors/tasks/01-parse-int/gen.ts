/** A number with n leading zeros: strtol has to read every one of them. */
export default function generate(n: number): string {
  return `${n + 3}\n${"0".repeat(n)}123\n`;
}
