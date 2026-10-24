#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <optional>
#include <utility>
#include <clearn.h>

#include "buffer.hpp"

static int live;

void *operator new[](std::size_t n) {
    ++live;
    if (void *p = std::malloc(n ? n : 1)) return p;
    std::abort();
}
void operator delete[](void *p) noexcept {
    if (p) {
        --live;
        std::free(p);
    }
}
void operator delete[](void *p, std::size_t) noexcept { operator delete[](p); }

int main() {
    {
        std::optional<Buffer> slot[4];
        char op[16], x, y;
        clearn_measure_begin();
        while (std::scanf("%15s %c", op, &x) == 2) {
            auto &a = slot[x - 'a'];
            if (std::strcmp(op, "new") == 0) {
                std::size_t n;
                if (std::scanf("%zu", &n) != 1) return 1;
                a.reset();
                a.emplace(n);
            } else if (std::strcmp(op, "fill") == 0) {
                int v;
                if (std::scanf("%d", &v) != 1) return 1;
                std::memset(a->data(), v, a->size());
            } else if (std::strcmp(op, "move") == 0) {
                if (std::scanf(" %c", &y) != 1) return 1;
                auto &b = slot[y - 'a'];
                if (a) *a = std::move(*b);
                else a.emplace(std::move(*b));
            } else if (a->size() == 0) {
                std::printf("%c: %s\n", x, a->data() == nullptr ? "empty" : "broken (size 0, data not null)");
            } else {
                std::printf("%c: size %zu [", x, a->size());
                for (std::size_t i = 0; i < a->size(); i++) std::printf(i ? " %u" : "%u", a->data()[i]);
                std::puts("]");
            }
        }
        clearn_measure_end();
    }
    std::printf("live buffers %d\n", live);
}
