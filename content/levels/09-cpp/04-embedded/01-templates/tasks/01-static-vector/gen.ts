/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "push 10\npush 20\npop\nshow\n";
}
