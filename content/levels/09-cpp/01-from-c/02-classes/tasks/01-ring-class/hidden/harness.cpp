#include <cstdio>
#include <cstring>
#include <clearn.h>

#include "ring.hpp"

int main() {
    Ring r;
    const Ring &view = r;   // size() must work through a const reference
    char op[16];
    clearn_measure_begin();
    while (std::scanf("%15s", op) == 1) {
        if (std::strcmp(op, "push") == 0) {
            int v;
            if (std::scanf("%d", &v) != 1) return 1;
            std::printf("push %d: %s\n", v, r.push(v) ? "ok" : "full");
        } else if (std::strcmp(op, "pop") == 0) {
            int v;
            if (r.pop(v)) std::printf("pop: %d\n", v);
            else std::puts("pop: empty");
        } else {
            std::printf("size %zu\n", view.size());
        }
    }
    clearn_measure_end();
}
