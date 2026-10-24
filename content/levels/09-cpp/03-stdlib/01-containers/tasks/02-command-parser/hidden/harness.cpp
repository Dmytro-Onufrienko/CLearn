#include <cstdio>
#include <cstring>
#include <clearn.h>

#include "command.hpp"

int main() {
    char buf[256];
    clearn_measure_begin();
    while (std::fgets(buf, sizeof buf, stdin)) {
        std::size_t n = std::strcspn(buf, "\n");
        buf[n] = '\0';
        std::string_view line(buf, n);
        auto words = split(line);
        bool inside = true;
        std::printf("[");
        for (std::size_t i = 0; i < words.size(); i++) {
            std::printf(i ? "|%.*s" : "%.*s", static_cast<int>(words[i].size()), words[i].data());
            if (words[i].data() < buf || words[i].data() + words[i].size() > buf + n) inside = false;
        }
        Command c;
        if (parse_command(line, c)) {
            std::printf("] -> %.*s(", static_cast<int>(c.verb.size()), c.verb.data());
            for (int i = 0; i < c.argc; i++) std::printf(i ? ", %d" : "%d", c.args[static_cast<std::size_t>(i)]);
            std::printf(")");
        } else {
            std::printf("] -> invalid");
        }
        std::printf("%s\n", inside ? "" : " (copies!)");
    }
    clearn_measure_end();
}
