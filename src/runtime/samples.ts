/** Programs run by the Node tests and by the browser smoke tests (e2e/runtimes.spec.ts), which compare results. */

export const WASM_SAMPLES = [
  { name: "hello", source: `#include <stdio.h>\nint main(void) { puts("hello"); return 0; }`, stdin: "" },
  {
    name: "sort input",
    source: `#include <stdio.h>\n#include <stdlib.h>\nstatic int cmp(const void *a, const void *b) { return *(const int *)a - *(const int *)b; }\nint main(void) { int n; scanf("%d", &n); int *a = malloc(n * sizeof *a); for (int i = 0; i < n; i++) scanf("%d", &a[i]); qsort(a, n, sizeof *a, cmp); for (int i = 0; i < n; i++) printf("%d ", a[i]); free(a); return 0; }`,
    stdin: "5\n3 1 4 1 5\n",
  },
  { name: "null pointer", source: `int main(void) { volatile int *p = 0; return *p; }`, stdin: "" },
];

/** fork + pipe, TCP loopback and poll: the system calls level 8 depends on. */
export const LINUX_SYSCALLS_SAMPLE = {
  source: `#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <poll.h>
#include <sys/socket.h>
#include <sys/wait.h>
#include <netinet/in.h>
#include <arpa/inet.h>
int main(void) {
  int fds[2]; char p[8] = {0}; pipe(fds);
  if (fork() == 0) { write(fds[1], "pipe", 4); _exit(0); }
  read(fds[0], p, 4); wait(0);
  int s = socket(AF_INET, SOCK_STREAM, 0), one = 1; setsockopt(s, SOL_SOCKET, SO_REUSEADDR, &one, sizeof one);
  struct sockaddr_in a = {0}; a.sin_family = AF_INET; a.sin_port = htons(9000); a.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
  if (bind(s, (struct sockaddr *)&a, sizeof a) || listen(s, 1)) { perror("bind/listen"); return 1; }
  if (fork() == 0) { int c = socket(AF_INET, SOCK_STREAM, 0); connect(c, (struct sockaddr *)&a, sizeof a); write(c, "ping", 4); close(c); _exit(0); }
  struct pollfd pf = { s, POLLIN, 0 }; int ready = poll(&pf, 1, 5000);
  int c = accept(s, 0, 0); char b[8] = {0}; read(c, b, 4); wait(0);
  printf("pipe '%s' tcp '%s' poll %d\\n", p, b, ready); return 0; }`,
  stdout: "pipe 'pipe' tcp 'ping' poll 1\n",
};
