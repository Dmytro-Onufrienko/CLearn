#include <signal.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

#include "sig.h"

int main(void) {
    install_handlers();
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        usleep(50000);
        kill(getppid(), SIGTERM);
        _exit(0);
    }
    long rounds = 0;
    while (!should_stop()) {
        usleep(1000);
        rounds++;
    }
    waitpid(pid, NULL, 0);
    printf("SIGTERM received, state saved, %s\n", rounds > 0 ? "worked before it" : "never worked");
    return 0;
}
