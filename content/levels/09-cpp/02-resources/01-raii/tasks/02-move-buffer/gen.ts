/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "new a 3\nfill a 7\nmove b a\nshow a\nshow b\n";
}
