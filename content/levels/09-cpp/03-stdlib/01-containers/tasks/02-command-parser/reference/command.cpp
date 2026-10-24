#include "command.hpp"

#include <charconv>

std::vector<std::string_view> split(std::string_view line) {
    std::vector<std::string_view> words;
    std::size_t i = 0;
    while (i < line.size()) {
        while (i < line.size() && line[i] == ' ') i++;
        std::size_t start = i;
        while (i < line.size() && line[i] != ' ') i++;
        if (i > start) words.push_back(line.substr(start, i - start));
    }
    return words;
}

bool parse_command(std::string_view line, Command &out) {
    auto words = split(line);
    if (words.empty() || words.size() > 4) return false;
    out.verb = words[0];
    out.argc = static_cast<int>(words.size()) - 1;
    for (int i = 0; i < out.argc; i++) {
        std::string_view w = words[static_cast<std::size_t>(i) + 1];
        auto [end, ec] = std::from_chars(w.data(), w.data() + w.size(), out.args[static_cast<std::size_t>(i)]);
        if (ec != std::errc{} || end != w.data() + w.size()) return false;
    }
    return true;
}
