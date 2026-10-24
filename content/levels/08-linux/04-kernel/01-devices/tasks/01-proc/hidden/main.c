#include <signal.h>
#include <stdio.h>
#include <string.h>
#include <sys/prctl.h>
#include <sys/sysinfo.h>
#include <sys/wait.h>
#include <unistd.h>

#include "procinfo.h"

static pid_t odd_child(int stop) {
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        prctl(PR_SET_NAME, "cam (main) 1", 0, 0, 0);
        if (stop) raise(SIGSTOP);
        _exit(0);
    }
    return pid;
}

int main(void) {
    struct sysinfo si;
    sysinfo(&si);
    long want = (long)((unsigned long long)si.totalram * si.mem_unit / 1024);
    printf("memory: %s\n", mem_total_kb() == want ? "matches the kernel" : "differs");
    double up = uptime_seconds();
    sysinfo(&si);
    printf("uptime: %s\n", up > si.uptime - 2 && up < si.uptime + 2 ? "matches the kernel" : "differs");
    char word[16];
    while (scanf("%15s", word) == 1) {
        int status;
        if (strcmp(word, "self") == 0) {
            printf("self: %c\n", process_state(getpid()));
        } else if (strcmp(word, "stopped") == 0) {
            pid_t pid = odd_child(1);
            waitpid(pid, &status, WUNTRACED);
            printf("stopped: %c\n", process_state(pid));
            kill(pid, SIGKILL);
            waitpid(pid, &status, 0);
        } else if (strcmp(word, "zombie") == 0) {
            pid_t pid = odd_child(0);
            siginfo_t info;
            waitid(P_PID, (id_t)pid, &info, WEXITED | WNOWAIT);
            printf("zombie: %c\n", process_state(pid));
            waitpid(pid, &status, 0);
        } else if (strcmp(word, "missing") == 0) {
            printf("missing: %c\n", process_state(0));
        }
    }
    return 0;
}
