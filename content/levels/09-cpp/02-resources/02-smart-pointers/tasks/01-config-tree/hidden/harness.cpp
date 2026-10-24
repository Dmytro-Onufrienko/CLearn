#include <cstdio>
#include <cstring>
#include <clearn.h>

#include "config.hpp"

static void dump(const Node &node, int depth) {
    for (auto &c : node.children) {
        std::printf("%*s%s", depth * 2, "", c->name.c_str());
        if (!c->value.empty()) std::printf(" = %s", c->value.c_str());
        std::puts("");
        dump(*c, depth + 1);
    }
}

int main() {
    Node root;
    char op[16], path[128], value[128];
    clearn_measure_begin();
    while (std::scanf("%15s", op) == 1) {
        if (std::strcmp(op, "set") == 0) {
            if (std::scanf("%127s %127[^\n]", path, value) != 2) return 1;
            set(root, path, value);
        } else if (std::strcmp(op, "get") == 0) {
            if (std::scanf("%127s", path) != 1) return 1;
            const Node *n = find(root, path);
            if (!n) std::printf("%s: missing\n", path);
            else std::printf("%s = %s\n", path, n->value.empty() ? "(empty)" : n->value.c_str());
        } else {
            dump(root, 0);
        }
    }
    clearn_measure_end();
}
