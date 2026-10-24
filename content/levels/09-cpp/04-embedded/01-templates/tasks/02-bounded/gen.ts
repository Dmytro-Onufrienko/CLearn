/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "throttle add 30\nthrottle add 90\nroll set 10\nroll sub 100\n";
}
