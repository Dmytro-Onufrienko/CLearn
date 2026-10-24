#include <cstdio>
#include <map>
#include <string>

struct Stats {
    int count = 0;
    long first = 0, last = 0;
};

int main() {
    std::map<std::string, Stats> by_type;
    long t;
    char name[64];
    int total = 0;
    while (std::scanf("%ld %63s", &t, name) == 2) {
        auto [it, inserted] = by_type.try_emplace(name);
        Stats &s = it->second;
        (void)inserted;
        s.first = t;
        s.count++;
        s.last = t;
        total++;
    }
    for (const auto &[type, s] : by_type) std::printf("%s: count %d, first %ld, last %ld\n", type.c_str(), s.count, s.first, s.last);
    std::printf("total %d\n", total);
}
