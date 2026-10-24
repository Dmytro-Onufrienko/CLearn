#pragma once

// The shape of C++23 std::expected<T, E>: either a value or the reason for an error.
template <typename T, typename E>
class Result {
public:
    Result(T value) : ok_(true), value_(value) {}
    static Result fail(E error) {
        Result r;
        r.error_ = error;
        return r;
    }

    bool has_value() const { return ok_; }
    explicit operator bool() const { return ok_; }
    const T &value() const { return value_; }
    E error() const { return error_; }

private:
    Result() = default;
    bool ok_ = false;
    T value_{};
    E error_{};
};
