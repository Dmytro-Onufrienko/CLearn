/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "add 5045010 3052340 120\nadd 5045200 3052900 150\nstart\nadd 1 2 3\nnext\nstatus\nnext\nremove 0\n";
}
