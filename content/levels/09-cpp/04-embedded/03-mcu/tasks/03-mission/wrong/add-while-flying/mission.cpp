#include "mission.hpp"

#include <charconv>

namespace {

constexpr std::size_t max_words = 8;

struct Words {
    std::array<std::string_view, max_words> w;
    std::size_t n = 0;
    bool overflow = false;
};

Words split(std::string_view line) {
    Words words;
    std::size_t i = 0;
    while (i < line.size()) {
        while (i < line.size() && line[i] == ' ') i++;
        std::size_t start = i;
        while (i < line.size() && line[i] != ' ') i++;
        if (i == start) continue;
        if (words.n == max_words) words.overflow = true;
        else words.w[words.n++] = line.substr(start, i - start);
    }
    return words;
}

bool to_int(std::string_view s, std::int32_t &out) {
    auto [end, ec] = std::from_chars(s.data(), s.data() + s.size(), out);
    return ec == std::errc{} && end == s.data() + s.size();
}

struct Verb {
    std::string_view name;
    std::size_t args;
    bool flying;   // needs Flying (otherwise Planning); status needs nothing
};

constexpr std::array<Verb, 7> verbs{{{"add", 3, false}, {"remove", 1, false}, {"clear", 0, false}, {"start", 0, false}, {"next", 0, true}, {"abort", 0, true}, {"status", 0, false}}};

}  // namespace

Result<Status, MissionError> Mission::execute(std::string_view line) {
    using R = Result<Status, MissionError>;
    Words words = split(line);
    if (words.n == 0) return R::fail(MissionError::UnknownCommand);
    const Verb *verb = nullptr;
    for (const auto &v : verbs)
        if (v.name == words.w[0]) verb = &v;
    if (!verb) return R::fail(MissionError::UnknownCommand);
    if (words.overflow || words.n - 1 != verb->args) return R::fail(MissionError::BadArguments);
    std::array<std::int32_t, 3> a{};
    for (std::size_t i = 0; i < verb->args; i++)
        if (!to_int(words.w[i + 1], a[i])) return R::fail(MissionError::BadArguments);

    if (verb->name != "status" && verb->name != "add" && state_ != (verb->flying ? State::Flying : State::Planning)) return R::fail(MissionError::WrongState);

    if (verb->name == "add") {
        if (count_ == max_waypoints) return R::fail(MissionError::Full);
        route_[count_++] = Waypoint{a[0], a[1], a[2]};
    } else if (verb->name == "remove") {
        if (a[0] < 0 || static_cast<std::size_t>(a[0]) >= count_) return R::fail(MissionError::BadIndex);
        for (std::size_t i = static_cast<std::size_t>(a[0]); i + 1 < count_; i++) route_[i] = route_[i + 1];
        --count_;
    } else if (verb->name == "clear") {
        count_ = 0;
    } else if (verb->name == "start") {
        if (count_ == 0) return R::fail(MissionError::Empty);
        state_ = State::Flying;
        current_ = 0;
    } else if (verb->name == "next") {
        if (++current_ == count_) state_ = State::Done;
    } else if (verb->name == "abort") {
        state_ = State::Returning;
    }
    return Status{state_, current_, count_};
}
