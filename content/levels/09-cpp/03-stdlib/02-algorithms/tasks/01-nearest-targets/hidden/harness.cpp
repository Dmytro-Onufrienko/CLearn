#include <cstdio>
#include <vector>
#include <clearn.h>

#include "targets.hpp"

int main() {
    std::size_t n, k;
    int x, y;
    long long range;
    if (std::scanf("%zu %d %d %lld %zu", &n, &x, &y, &range, &k) != 5) return 1;
    std::vector<Target> targets(n);
    for (auto &t : targets)
        if (std::scanf("%d %d %d", &t.id, &t.x, &t.y) != 3) return 1;
    clearn_measure_begin();
    std::vector<int> ids = nearest(targets, x, y, range, k);
    clearn_measure_end();
    if (ids.empty()) std::puts("none");
    for (std::size_t i = 0; i < ids.size(); i++) std::printf(i + 1 < ids.size() ? "%d " : "%d\n", ids[i]);
}
