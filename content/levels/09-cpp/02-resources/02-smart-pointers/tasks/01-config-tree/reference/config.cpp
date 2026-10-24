#include "config.hpp"

static std::string_view next_part(std::string_view &path) {
    auto dot = path.find('.');
    auto part = path.substr(0, dot);
    path = dot == std::string_view::npos ? std::string_view{} : path.substr(dot + 1);
    return part;
}

static Node *child(const Node &node, std::string_view name) {
    for (auto &c : node.children)
        if (c->name == name) return c.get();
    return nullptr;
}

void set(Node &root, std::string_view path, std::string_view value) {
    Node *node = &root;
    while (!path.empty()) {
        auto name = next_part(path);
        Node *next = child(*node, name);
        if (!next) {
            node->children.push_back(std::make_unique<Node>());
            next = node->children.back().get();
            next->name = std::string(name);
        }
        node = next;
    }
    node->value = std::string(value);
}

const Node *find(const Node &root, std::string_view path) {
    const Node *node = &root;
    while (node && !path.empty()) node = child(*node, next_part(path));
    return node;
}
