#include "modes.hpp"

std::string_view to_string(Mode m) {
    switch (m) {
    case Mode::Disarmed: return "disarmed";
    case Mode::Stabilize: return "stabilize";
    case Mode::Loiter: return "loiter";
    case Mode::Rtl: return "rtl";
    case Mode::Land: return "land";
    }
    return "?";
}

bool can_switch(Mode from, Mode to) {
    if (from == to) return true;
    switch (from) {
    case Mode::Disarmed: return to == Mode::Stabilize;
    case Mode::Stabilize: return true;
    case Mode::Loiter: return to != Mode::Disarmed;
    case Mode::Rtl: return to == Mode::Land || to == Mode::Loiter;
    case Mode::Land: return to == Mode::Disarmed || to == Mode::Stabilize;
    }
    return false;
}
