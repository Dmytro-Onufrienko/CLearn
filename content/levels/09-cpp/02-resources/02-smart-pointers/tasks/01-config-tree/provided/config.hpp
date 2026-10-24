#pragma once
#include <memory>
#include <string>
#include <string_view>
#include <vector>

struct Node {
    std::string name;
    std::string value;
    std::vector<std::unique_ptr<Node>> children;   // in the order they were created
};

void set(Node &root, std::string_view path, std::string_view value);   // "nav.gps.rate": creates missing nodes
const Node *find(const Node &root, std::string_view path);              // nullptr if there is no such node
