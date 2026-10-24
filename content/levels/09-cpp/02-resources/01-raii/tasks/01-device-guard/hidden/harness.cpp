#include <cstdio>
#include <cstring>
#include <clearn.h>

#include "device.hpp"

static int next_handle = 3;

int dev_open(const char *name) {
    if (std::strncmp(name, "bad", 3) == 0) {
        std::printf("open %s: failed\n", name);
        return -1;
    }
    std::printf("open %s -> %d\n", name, next_handle);
    return next_handle++;
}

void dev_close(int handle) { std::printf("close %d\n", handle); }

static void use(const char *name) {
    Device d(name);
    if (!d.ok()) {
        std::puts("  skipped");
        return;
    }
    std::printf("  using %d\n", d.handle());
    if (std::strstr(name, "early")) {
        std::puts("  early return");
        return;
    }
    std::puts("  done");
}

static void pair(const char *first, const char *second) {
    Device a(first);
    Device b(second);
    std::printf("  pair: %s\n", a.ok() && b.ok() ? "ok" : "incomplete");
}

int main() {
    char op[16], x[32], y[32];
    clearn_measure_begin();
    while (std::scanf("%15s %31s", op, x) == 2) {
        if (std::strcmp(op, "use") == 0) use(x);
        else if (std::scanf("%31s", y) == 1) pair(x, y);
    }
    clearn_measure_end();
}
