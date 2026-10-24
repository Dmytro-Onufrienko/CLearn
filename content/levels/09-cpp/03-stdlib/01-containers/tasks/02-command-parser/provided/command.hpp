#pragma once
#include <array>
#include <string_view>
#include <vector>

std::vector<std::string_view> split(std::string_view line);   // words separated by one or more spaces

struct Command {
    std::string_view verb;
    std::array<int, 3> args{};
    int argc = 0;
};

bool parse_command(std::string_view line, Command &out);   // a verb and up to 3 integer arguments
