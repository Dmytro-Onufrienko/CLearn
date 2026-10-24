#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int run_all(int n, const int codes[]) {
    pid_t pids[16];
    for (int i = 0; i < n; i++) {
        pids[i] = fork();
        if (pids[i] == 0) _exit(codes[i]);
    }
    int failed = 0;
    for (int i = 0; i < n; i++) {
        int status;
        waitpid(pids[i], &status, 0);
        int code = WIFEXITED(status) ? WEXITSTATUS(status) : -1;
        printf("child %d: exit %d\n", i, code);
        if (code != 0) failed++;
    }
    return failed;
}
