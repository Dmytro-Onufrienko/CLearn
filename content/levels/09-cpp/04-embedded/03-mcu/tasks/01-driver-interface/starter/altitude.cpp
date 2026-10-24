#include "baro.hpp"

#include <cmath>

AltitudeEstimator::AltitudeEstimator(Barometer &baro) : baro_(baro) {}

std::optional<double> AltitudeEstimator::update() {
    return std::nullopt;
}
