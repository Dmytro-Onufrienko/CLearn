#include "mission.hpp"

#include <charconv>

Result<Status, MissionError> Mission::execute(std::string_view line) {
    using R = Result<Status, MissionError>;
    return R::fail(MissionError::UnknownCommand);
}
