#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int capture(void (*fn)(void), const char *path) {
    fn();
    return 0;
}
