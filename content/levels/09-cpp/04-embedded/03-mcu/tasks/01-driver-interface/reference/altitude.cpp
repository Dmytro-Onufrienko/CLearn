#include "baro.hpp"

#include <cmath>

AltitudeEstimator::AltitudeEstimator(Barometer &baro) : baro_(baro) {}

std::optional<double> AltitudeEstimator::update() {
    auto p = baro_.read_pa();
    if (!p) return std::nullopt;
    if (!ground_pa_) ground_pa_ = *p;
    return 44330.0 * (1.0 - std::pow(*p / *ground_pa_, 1.0 / 5.255));
}
