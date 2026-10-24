#include <fcntl.h>
#include <stdio.h>
#include <sys/stat.h>
#include <unistd.h>

int list_dir(const char *path);

int main(void) {
    mkdir("data", 0755);
    mkdir("data/archive", 0755);
    char name[64];
    long size;
    while (scanf("%63s %ld", name, &size) == 2) {
        char path[80];
        snprintf(path, sizeof path, "data/%s", name);
        int fd = open(path, O_WRONLY | O_CREAT | O_TRUNC, 0644);
        if (fd < 0) return 1;
        for (long i = 0; i < size; i++) write(fd, "x", 1);
        close(fd);
    }
    int n = list_dir("data");
    printf("%d files\n", n);
    return 0;
}
