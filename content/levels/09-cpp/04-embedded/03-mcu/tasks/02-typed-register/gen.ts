/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "0xA8000000\nmode 5 output\nmode 5 alternate\nget 5\nget 15\n";
}
