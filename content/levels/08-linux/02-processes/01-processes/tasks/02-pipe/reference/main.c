#include <stdint.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int fds[2];
    if (pipe(fds) != 0) return 1;
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        close(fds[1]);
        int32_t v;
        long long sum = 0;
        long count = 0;
        while (read(fds[0], &v, sizeof v) == sizeof v) {
            sum += v;
            count++;
        }
        printf("child: %ld values, sum %lld\n", count, sum);
        fflush(stdout);
        _exit(0);
    }
    close(fds[0]);
    long x;
    while (scanf("%ld", &x) == 1) {
        int32_t v = (int32_t)x;
        if (write(fds[1], &v, sizeof v) != sizeof v) return 1;
    }
    close(fds[1]);
    int status;
    waitpid(pid, &status, 0);
    printf("parent: child exited with %d\n", WEXITSTATUS(status));
    return 0;
}
