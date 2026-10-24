#include <cstdio>
#include <cstring>
#include <clearn.h>

#include "static_vector.hpp"

struct Tracker {
    static inline int alive = 0;
    int v;
    explicit Tracker(int v) : v(v) { ++alive; }
    Tracker(const Tracker &o) : v(o.v) { ++alive; }
    Tracker &operator=(const Tracker &) = default;
    ~Tracker() { --alive; }
};

static_assert(StaticVector<Tracker, 4>::capacity() == 4);

int main() {
    {
        StaticVector<int, 3> ints;
        bool all = ints.push_back(1) && ints.push_back(2) && ints.push_back(3);
        bool fourth = ints.push_back(4);
        int sum = 0;
        for (int v : ints) sum += v;
        std::printf("ints: sum %d, %s\n", sum, all && !fourth ? "full at 3" : "wrong capacity");
    }
    clearn_measure_begin();
    {
        StaticVector<Tracker, 4> v;
        char op[16];
        while (std::scanf("%15s", op) == 1) {
            if (std::strcmp(op, "push") == 0) {
                int x;
                if (std::scanf("%d", &x) != 1) return 1;
                bool ok = v.push_back(Tracker(x));
                std::printf("push %d: %s (size %zu, alive %d)\n", x, ok ? "ok" : "full", v.size(), Tracker::alive);
            } else if (std::strcmp(op, "pop") == 0) {
                v.pop_back();
                std::printf("pop (size %zu, alive %d)\n", v.size(), Tracker::alive);
            } else if (std::strcmp(op, "clear") == 0) {
                v.clear();
                std::printf("clear (size %zu, alive %d)\n", v.size(), Tracker::alive);
            } else {
                std::printf("[");
                for (std::size_t i = 0; i < v.size(); i++) std::printf(i ? " %d" : "%d", v[i].v);
                std::puts("]");
            }
        }
    }
    clearn_measure_end();
    std::printf("alive after scope %d\n", Tracker::alive);
}
