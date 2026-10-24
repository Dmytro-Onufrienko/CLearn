#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <clearn.h>

#include "dispatcher.hpp"

int main() {
    Dispatcher d;
    int heartbeats = 0;
    const int low = 20;
    d.on("heartbeat", [&heartbeats](std::string_view) { ++heartbeats; });
    d.on("gps", [](std::string_view p) { std::printf("  gps: %.*s\n", static_cast<int>(p.size()), p.data()); });
    d.on("gps", [fix = 0](std::string_view) mutable { std::printf("  gps fix #%d\n", ++fix); });
    d.on("battery", [low](std::string_view p) {
        int v = std::atoi(std::string(p).c_str());
        if (v < low) std::printf("  battery low: %d%%\n", v);
    });
    char buf[256];
    clearn_measure_begin();
    while (std::fgets(buf, sizeof buf, stdin)) {
        std::string_view line(buf, std::strcspn(buf, "\n"));
        std::size_t space = line.find(' ');
        std::string_view type = line.substr(0, space);
        std::string_view payload = space == std::string_view::npos ? std::string_view{} : line.substr(space + 1);
        int n = d.dispatch(type, payload);
        std::printf("%.*s -> %d handlers\n", static_cast<int>(type.size()), type.data(), n);
    }
    clearn_measure_end();
    std::printf("heartbeats %d\n", heartbeats);
}
