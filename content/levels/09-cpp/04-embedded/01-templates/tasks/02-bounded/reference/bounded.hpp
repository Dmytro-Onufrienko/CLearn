#pragma once
#include <concepts>

template <std::integral T, T Lo, T Hi>
class Bounded {
    static_assert(Lo <= Hi, "the lower bound must not exceed the upper bound");

public:
    constexpr Bounded(long long v = Lo) : v_(clamp(v)) {}

    constexpr T value() const { return v_; }
    static constexpr T min() { return Lo; }
    static constexpr T max() { return Hi; }

    constexpr Bounded &operator+=(long long d) {
        v_ = clamp(static_cast<long long>(v_) + d);
        return *this;
    }
    constexpr Bounded &operator-=(long long d) {
        v_ = clamp(static_cast<long long>(v_) - d);
        return *this;
    }

private:
    static constexpr T clamp(long long v) {
        return static_cast<T>(v < static_cast<long long>(Lo) ? Lo : v > static_cast<long long>(Hi) ? Hi : v);
    }

    T v_;
};
