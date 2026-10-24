#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <new>
#include <clearn.h>

#include "pool.hpp"

static int heap;

void *operator new(std::size_t n) {
    ++heap;
    if (void *p = std::malloc(n ? n : 1)) return p;
    std::abort();
}
void operator delete(void *p) noexcept { std::free(p); }
void operator delete(void *p, std::size_t) noexcept { std::free(p); }

int main() {
    static TrackPool pool;
    static Track *live[100];
    char op[16];
    int id;
    clearn_measure_begin();
    while (std::scanf("%15s %d", op, &id) == 2) {
        if (id < 0 || id >= 100) return 1;
        if (std::strcmp(op, "acquire") == 0) {
            Track *t = pool.acquire();
            if (!t) {
                std::printf("acquire %d: pool empty\n", id);
                continue;
            }
            if (reinterpret_cast<char *>(t) < reinterpret_cast<char *>(&pool) || reinterpret_cast<char *>(t) >= reinterpret_cast<char *>(&pool + 1)) std::puts("outside the pool!");
            for (auto *other : live)
                if (other == t) std::puts("slot handed out twice!");
            t->id = id;
            live[id] = t;
            std::printf("acquired %d (in use %d)\n", id, pool.in_use());
        } else {
            if (live[id]->id != id) std::puts("slot overwritten!");
            pool.release(live[id]);
            live[id] = nullptr;
            std::printf("released %d (in use %d)\n", id, pool.in_use());
        }
    }
    clearn_measure_end();
    std::printf("heap allocations %d\n", heap);
}
