#include "targets.hpp"

#include <algorithm>
#include <utility>

std::vector<int> nearest(const std::vector<Target> &targets, int x, int y, long long max_range, std::size_t k) {
    std::vector<std::pair<long long, int>> candidates;
    candidates.reserve(targets.size());
    for (const auto &t : targets) {
        long long dx = t.x - x, dy = t.y - y;
        long long d2 = dx * dx + dy * dy;
        if (d2 <= max_range * max_range) candidates.emplace_back(d2, t.id);
    }
    std::sort(candidates.begin(), candidates.end());
    std::vector<int> ids;
    for (std::size_t i = 0; i < candidates.size() && i < k; i++) ids.push_back(candidates[i].second);
    return ids;
}
