/** The same small input at every size: the task's work does not depend on n. */
export default function generate(): string {
  return "acquire 1\nacquire 2\nrelease 1\nacquire 3\n";
}
