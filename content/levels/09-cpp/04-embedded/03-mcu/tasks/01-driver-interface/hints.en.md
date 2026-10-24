## Direction

A reference field is initialised only in the initialiser list: `AltitudeEstimator::AltitudeEstimator(Barometer &baro) : baro_(baro) {}`.

## Key idea

`baro_.read_pa()` is a virtual call: which implementation runs is decided by the object, not the estimator. Check the result (`if (!p) return std::nullopt;`), and only then the ground.

## Near solution

`if (!ground_pa_) ground_pa_ = *p; return 44330.0 * (1.0 - std::pow(*p / *ground_pa_, 1.0 / 5.255));`
