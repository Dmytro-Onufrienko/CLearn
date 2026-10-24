/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "set nav.gps.rate 10\nset nav.mode loiter\nget nav.gps.rate\ndump\n";
}
