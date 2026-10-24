#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <new>
#include <clearn.h>

#include "mission.hpp"

static int heap;

void *operator new(std::size_t n) {
    ++heap;
    if (void *p = std::malloc(n ? n : 1)) return p;
    std::abort();
}
void operator delete(void *p) noexcept { std::free(p); }
void operator delete(void *p, std::size_t) noexcept { std::free(p); }

static const char *state_name(State s) {
    switch (s) {
    case State::Planning: return "planning";
    case State::Flying: return "flying";
    case State::Done: return "done";
    case State::Returning: return "returning";
    }
    return "?";
}

static const char *error_name(MissionError e) {
    switch (e) {
    case MissionError::UnknownCommand: return "unknown-command";
    case MissionError::BadArguments: return "bad-arguments";
    case MissionError::WrongState: return "wrong-state";
    case MissionError::Full: return "full";
    case MissionError::BadIndex: return "bad-index";
    case MissionError::Empty: return "empty";
    }
    return "?";
}

int main() {
    static Mission mission;
    char buf[160];
    clearn_measure_begin();
    while (std::fgets(buf, sizeof buf, stdin)) {
        std::size_t n = std::strcspn(buf, "\n");
        buf[n] = '\0';
        auto r = mission.execute(std::string_view(buf, n));
        if (r) std::printf("%s: ok %s %zu/%zu\n", buf, state_name(r.value().state), r.value().current, r.value().count);
        else std::printf("%s: error %s\n", buf, error_name(r.error()));
    }
    clearn_measure_end();
    std::printf("heap allocations %d\n", heap);
}
