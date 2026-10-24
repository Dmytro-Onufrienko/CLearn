#include <unistd.h>

int main(void) {
    char buf[64] = { 0 };
    ssize_t n;
    while ((n = read(0, buf, sizeof buf)) > 0)
        if (write(1, buf, sizeof buf) < 0) return 1;
    return 0;
}
