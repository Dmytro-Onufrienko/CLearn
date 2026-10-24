#include <stdio.h>
#include <string.h>
#include <sys/wait.h>
#include <unistd.h>

ssize_t read_timeout(int fd, void *buf, size_t n, int ms);

static char burst[32][1024];
static int burst_gap[32], bursts;

int main(void) {
    int gap;
    char text[100];
    while (scanf("%d %99[^\n]", &gap, text) == 2) {
        if (bursts == 0 || gap > 0) {
            if (bursts == 32) break;
            burst_gap[bursts++] = gap;
        }
        strcat(burst[bursts - 1], text);
        strcat(burst[bursts - 1], "\n");
    }
    int fds[2];
    if (pipe(fds) != 0) return 1;
    int first = 0;
    if (bursts > 0 && burst_gap[0] == 0) write(fds[1], burst[first++], strlen(burst[0]));
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {
        close(fds[0]);
        for (int b = first; b < bursts; b++) {
            usleep((useconds_t)burst_gap[b] * 1000);
            write(fds[1], burst[b], strlen(burst[b]));
        }
        _exit(0);
    }
    close(fds[1]);
    char line[128];
    int len = 0, waited = 0;
    for (;;) {
        char c;
        ssize_t r = read_timeout(fds[0], &c, 1, 100);
        if (r == -2) {
            waited = 1;
            continue;
        }
        if (r <= 0) break;
        if (c == '\n') {
            if (waited) printf("(no data for a while)\n");
            printf("line: %.*s\n", len, line);
            waited = len = 0;
        } else if (len < 127) {
            line[len++] = c;
        }
    }
    printf("end of stream\n");
    waitpid(pid, NULL, 0);
    return 0;
}
