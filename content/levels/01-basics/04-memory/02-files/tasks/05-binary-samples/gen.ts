/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "samples.bin 4\n1000 -1 300 -32768\n";
}
