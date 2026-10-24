#include "pid.hpp"

Pid::Pid(double kp, double ki, double kd, double out_min, double out_max) : kp_(kp), ki_(ki), kd_(kd), min_(out_min), max_(out_max) {}

double Pid::update(double setpoint, double measured, double dt) {
    double error = setpoint - measured;
    integral_ += error * dt;
    double derivative = first_ ? 0.0 : (error - prev_error_) / dt;
    double out = kp_ * error + ki_ * integral_ + kd_ * derivative;
    if (out > max_) {
        out = max_;
        integral_ -= error * dt;
    } else if (out < min_) {
        out = min_;
        integral_ -= error * dt;
    }
    prev_error_ = error;
    first_ = false;
    return out;
}

void Pid::reset() {
    integral_ = 0;
    prev_error_ = 0;
    first_ = true;
}
