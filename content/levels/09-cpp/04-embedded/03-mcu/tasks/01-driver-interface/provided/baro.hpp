#pragma once
#include <optional>

class Barometer {
public:
    virtual ~Barometer() = default;
    virtual std::optional<double> read_pa() = 0;   // the pressure in pascals, or nullopt if the reading failed
};

class AltitudeEstimator {
public:
    explicit AltitudeEstimator(Barometer &baro);
    std::optional<double> update();   // metres above the first successful reading, or nullopt

private:
    Barometer &baro_;
    std::optional<double> ground_pa_;
};
