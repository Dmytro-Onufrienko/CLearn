#pragma once
#include <cstddef>
#include <vector>

struct Target {
    int id;
    int x, y;
};

// The ids of up to k targets within max_range of (x, y) (distance <= max_range),
// nearest first; equal distances in increasing id order.
std::vector<int> nearest(const std::vector<Target> &targets, int x, int y, long long max_range, std::size_t k);
